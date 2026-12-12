import { useEffect, useState } from 'react'

export const BASE = '/plugins/dsh-muse-code'

/** Desktop injects its preload bridge before React mounts. The DSH entry
 * never installs a bridge and keeps its original HTTP and SSE transport. */
export interface DesktopTransport {
	request(path: string, body?: object): Promise<any>
	subscribe(listener: (event: any) => void): () => void
}

let desktop: DesktopTransport | undefined

export function connectDesktop(bridge: DesktopTransport) {
	desktop = bridge
	const unsubscribe = bridge.subscribe(event => store.apply(event))
	return () => {
		unsubscribe()
		desktop = undefined
	}
}

export async function get(path: string) {
	if (desktop) return desktop.request(path)
	const response = await fetch(path, { credentials: 'same-origin', cache: 'no-store' })
	return response.json()
}

/**
 * Fold a streamed delta into an item, exactly like the host does.
 * @param {object} item - the item to mutate.
 * @param {string} field - dotted field path.
 * @param {string} delta - appended text.
 */
function applyDelta(item: any, field: string, delta: string) {
	const path = (typeof field === 'string' && field !== '' ? field : 'text').split('.')
	if (path.length > 24 || ['itemId', 'revision', 'kind'].includes(path[0])) return
	if (path.some(key => ['', '__proto__', 'constructor', 'prototype'].includes(key) || (/^\d+$/.test(key) && Number(key) >= 4096))) return
	let target: any = item
	for (let index = 0; index < path.length - 1; index += 1) {
		const key = path[index]
		const nextIsIndex = /^\d+$/.test(path[index + 1])
		const child = target[key]
		target[key] = Array.isArray(child) ? child.slice()
			: child !== null && typeof child === 'object' ? { ...child }
			: nextIsIndex ? [] : {}
		target = target[key]
	}
	const last = path[path.length - 1]
	if (/^\d+$/.test(last)) {
		if (!Array.isArray(target)) return
		target[Number(last)] = String(target[Number(last)] ?? '') + delta
		return
	}
	target[last] = String(target[last] ?? '') + delta
}

/** Housekeeping item kinds the panel does not show. */
export const HIDDEN_KINDS = new Set(['reminderChild', 'hookRun', 'monitorFeed', 'scheduledFire', 'damagedRange'])

/** One snapshot shared by the toggle and the panel. */
export const store: any = {
	snapshot: {
		enabled: false,
		status: 'off',
		session: null,
		items: [],
		approvals: [],
		questions: [],
		usage: null,
		lastTurn: null,
		lastError: null,
		budget: null
	},
	listeners: new Set<any>(),
	source: undefined,
	opening: false,
	tabId: undefined,
	openPanel: () => {},
	closePanel: () => {},

	/** @returns {object} the current snapshot. */
	get(this: any) { return this.snapshot },

	/**
	 * Subscribe a React component to snapshot changes.
	 * @param {Function} fn - listener.
	 * @returns {Function} unsubscribe.
	 */
	subscribe(this: any, fn: any) {
		this.listeners.add(fn)
		this.connect()
		return () => { this.listeners.delete(fn) }
	},

	/** @param {object} next - replacement snapshot. */
	set(this: any, next: any) {
		this.snapshot = next
		for (const fn of [...this.listeners]) fn(next)
	},

	/** @param {object} patch - shallow patch. */
	patch(this: any, patch: any) {
		this.set({ ...this.snapshot, ...patch })
	},

	/** Open the SSE stream once. */
	connect(this: any) {
		if (desktop || this.source !== undefined) return
		const source = new EventSource(BASE + '/events')
		this.source = source
		source.onerror = () => this.patch({ disconnected: true })
		source.onopen = () => this.patch({ disconnected: false })
		source.onmessage = (message: any) => {
			let payload
			try { payload = JSON.parse(message.data) } catch { return }
			this.apply(payload)
		}
	},

	/**
	 * Apply one host event.
	 * @param {object} event - `{type, ...}` payload.
	 */
	apply(this: any, event: any) {
		const current = this.snapshot
		if (event.type === 'snapshot') {
			const next = { ...current, ...event.snapshot }
			const wasEnabled = current.enabled
			this.set(next)
			if (next.enabled && !wasEnabled && this.opening === false) this.openPanel()
			return
		}
		if (event.type === 'open-panel') {
			this.openPanel()
			return
		}
		if (event.type === 'enabled') {
			const wasEnabled = current.enabled
			this.patch({ enabled: event.enabled, lastError: event.enabled ? null : current.lastError })
			if (event.enabled && !wasEnabled) this.openPanel()
			if (!event.enabled) this.closePanel()
			return
		}
		if (event.type === 'status') {
			if (event.status === 'off') {
				// A closed session must not leave a stale switch, a stale
				// transcript or stale approval cards on screen.
				this.patch({
					status: 'off',
					enabled: false,
					session: null,
					items: [],
					usage: null,
					lastTurn: null,
					approvals: [],
					questions: [],
					lastError: event.error ?? null
				})
				return
			}
			this.patch({ status: event.status, lastError: event.error ?? current.lastError })
			return
		}
		if (event.type === 'usage') { this.patch({ usage: event.usage }); return }
		if (event.type === 'budget') { this.patch({ budget: event.budget }); return }
		if (event.type === 'turn') {
			const terminal = event.turn === null || event.turn === undefined ? undefined : event.turn.terminal
			this.patch({ lastTurn: event.turn, lastError: terminal === 'completed' || terminal?.status === 'completed' ? null : current.lastError })
			return
		}
		if (event.type === 'item') {
			const items = current.items.slice()
			const at = items.findIndex((item: any) => item.itemId === event.item.itemId)
			if (at >= 0) items[at] = event.item
			else {
				items.push(event.item)
				if (items.length > 400) items.shift()
			}
			this.patch({ items })
			return
		}
		if (event.type === 'delta') {
			const items = current.items.slice()
			const at = items.findIndex((item: any) => item.itemId === event.itemId)
			if (at < 0) return
			const copy = { ...items[at] }
			applyDelta(copy, event.field, event.delta)
			items[at] = copy
			this.patch({ items })
			return
		}
		if (event.type === 'approval') {
			const approvals = current.approvals.filter((entry: any) => entry.approvalId !== event.approval.approvalId)
			approvals.push(event.approval)
			this.patch({ approvals })
			return
		}
		if (event.type === 'approval-resolved') {
			this.patch({ approvals: current.approvals.filter((entry: any) => entry.approvalId !== event.approvalId) })
			return
		}
		if (event.type === 'question') {
			const questions = current.questions.filter((entry: any) => entry.userInputId !== event.question.userInputId)
			questions.push(event.question)
			this.patch({ questions })
			return
		}
		if (event.type === 'question-settled') {
			this.patch({ questions: current.questions.filter((entry: any) => entry.userInputId !== event.userInputId) })
		}
	}
}

/**
 * POST a JSON body to one plugin route.
 *
 * Every HTTP mutation carries the same two markers the host checks
 * before it will act: `content-type: application/json` and the
 * `x-muse-code: 1` header (a plain HTML form or a cross-site fetch
 * cannot produce both). There is no other fetch path in this module.
 *
 * @param {string} path - route path.
 * @param {object} body - payload.
 * @returns {Promise<object>} decoded reply.
 */
export async function post(path: string, body?: any) {
	if (desktop) {
		const reply = await desktop.request(path, body ?? {})
		if (reply?.ok !== true) throw new Error(String(reply?.error ?? '本机请求失败'))
		return reply
	}
	const response = await fetch(path, {
		method: 'POST',
		credentials: 'same-origin',
		cache: 'no-store',
		headers: {
			'content-type': 'application/json',
			'x-muse-code': '1'
		},
		body: JSON.stringify(body ?? {})
	})
	const payload: any = await response.json().catch(() => ({}))
	if (!response.ok || payload?.ok !== true) {
		throw new Error(String(payload?.error ?? `HTTP ${response.status}`))
	}
	return payload
}

/**
 * Format a USD amount exactly like the host's `formatUsd`, so the panel
 * and the chat tools never disagree on the same ledger number.
 * @param {number} value - amount in dollars.
 * @returns {string} display text.
 */
export function usd(value: any) {
	const amount = Number(value)
	if (!Number.isFinite(amount)) return '$?'
	return Math.abs(amount) < 0.01 && amount !== 0 ? `$${amount.toFixed(4)}` : `$${amount.toFixed(2)}`
}

/**
 * Subscribe to the shared snapshot.
 * @returns {object} the current snapshot.
 */
export function useSnapshot() {
	const [value, setValue] = useState(store.get())
	useEffect(() => {
		setValue(store.get())
		return store.subscribe(setValue)
	}, [])
	return value
}
