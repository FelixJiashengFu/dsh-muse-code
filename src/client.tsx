/** DSH client entry. The tab, composer switch and chat tools share the host SSE stream. */
import { useCallback, useEffect, useState } from 'react'
import { GlassButton } from '../vendor/liquid-glass/glass-button'
import { BASE, post, store, useSnapshot } from './store'
import { ApprovalCard, QuestionCard, SandboxNotice } from './notices'
import { BudgetBar } from './budget'
import { SettingsStrip } from './settings'
import { Panel } from './panel'
import utilitiesCss from './glass-utilities.css'
import CSS from './panel.css'

const SEAT = 'conversation.input.left'
const ENTRY_ID = 'dsh-muse-code-toggle'
const TAB_ID = 'muse-code'
const TAB_KIND = 'muse-code'
const STYLE_ID = 'dsh-muse-code/panel.css'

/** @returns {object} the Muse glyph. */
function Glyph() {
	return (
		<svg width={14} height={14} viewBox="0 0 16 16" aria-hidden={true} fill="none">
			<path d="M2.6 13V4.2c0-.7.8-1 1.3-.55L8 7.9l4.1-4.25c.5-.52 1.3-.15 1.3.55V13" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
			<circle cx={13.1} cy={12.4} r={1.2} fill="currentColor" />
		</svg>
	)
}

/**
 * The on/off switch: a small Liquid Glass button in the composer dock.
 * Tinted blue while Muse is on, clear glass while off.
 * @returns {object} React element.
 */
function Toggle(props: any) {
	const snapshot = useSnapshot()
	const [busy, setBusy] = useState(false)
	const [error, setError] = useState('')
	const on = snapshot.enabled === true
	// The badge counts everything waiting on the user, approvals and
	// questions alike — the panel's pending strip treats them the same way.
	const pending = snapshot.approvals.length + snapshot.questions.length
	const locked = snapshot.budget !== null && snapshot.budget !== undefined && snapshot.budget.locked === true
	const sessionId = props === undefined || props === null ? undefined : props.sessionId

	useEffect(() => {
		store.openPanel = () => openPanel()
		store.closePanel = () => closePanel()
		if (snapshot.enabled) openPanel()
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [])

	const flip = useCallback(() => {
		if (busy) return Promise.resolve()
		if (locked && !on) { openPanel(); return Promise.resolve() }
		const next = !on
		setBusy(true)
		setError('')
		return post(BASE + '/enable', { enabled: next, sessionId })
			.then((payload: any) => {
				const body = payload?.snapshot
				if (body !== undefined) store.set({ ...store.get(), ...body })
				if (next) openPanel()
				else closePanel()
			})
			.catch((reason: any) => {
				const message = reason instanceof Error ? reason.message : String(reason)
				setError(message)
				store.patch({ lastError: message })
				openPanel()
			})
			.finally(() => setBusy(false))
	}, [busy, on, sessionId, locked])

	const title = busy
		? '正在启动 Muse Code…'
		: error !== ''
			? `Muse Code 开关失败：${error}`
			: locked
				? '花费上限已锁定：Muse Code 已强制停止。打开右侧边栏面板提高上限或重置花费记录。'
				: on
					? 'Muse Code 已开启：右侧边栏显示实时会话。点击关闭。'
					: 'Muse Code 已关闭。点击开启，在右侧边栏使用 Muse Code。'

	return (
		<span className="dsw-mc-toggle-wrap">
			<GlassButton
				size="sm"
				aria-pressed={on}
				title={title}
				disabled={busy}
				icon={busy ? <span className="dsw-mc-spinner" /> : <Glyph />}
				iconPosition="start"
				{...(locked
					? { material: 'tinted', className: 'bg-rose-600 text-white' }
					: on ? { material: 'tinted', className: 'bg-blue-600 text-white' } : {})}
				onClick={() => flip()}
			>
				Muse{pending > 0 ? <span className="dsw-mc-badge">{String(pending)}</span> : null}
			</GlassButton>
		</span>
	)
}

/**
 * Open the Muse Code tab, creating it if needed.
 */
function openPanel() {
	try {
		const sidebar = ctxRef.get('sidebarRight')
		sidebar?.openTab?.(TAB_KIND, { params: {} })
	} catch (error) {
		console.warn('[dsh-muse-code] openTab failed', error)
	}
}

/** Close the Muse Code tab if it is mounted. */
function closePanel() {
	try {
		const sidebar = ctxRef.get('sidebarRight')
		if (store.tabId !== undefined) sidebar?.close?.(store.tabId)
	} catch (error) {
		console.warn('[dsh-muse-code] close failed', error)
	}
}

/** @type {object} the client context captured in `apply`. */
let ctxRef: any = undefined

/**
 * Inject the stylesheet once: the panel's own rules plus the generated
 * Tailwind utilities the vendored glass components rely on.
 * @returns {() => void} cleanup.
 */
function installStyles() {
	if (document.getElementById(STYLE_ID) !== null) return () => {}
	const style = document.createElement('style')
	style.id = STYLE_ID
	style.textContent = utilitiesCss + '\n' + CSS
	document.head.appendChild(style)
	return () => { style.remove() }
}

/**
 * Plugin entry point.
 * @param {object} ctx - client context with `slots`.
 */
export function apply(ctx: any) {
	ctxRef = ctx
	ctx.effect(installStyles, 'muse-code styles')

	// The SSE stream is a plugin-owned resource: close it when this
	// client half is disposed (disable, reload, uninstall) so no dead
	// EventSource keeps reconnecting against a torn-down host.
	ctx.effect(() => () => {
		store.source?.close()
		store.source = undefined
	}, 'muse-code sse')

	ctx.slots.inject(SEAT, () => ctx.slots.register({
		name: SEAT,
		id: ENTRY_ID,
		order: -100
	}, Toggle))

	ctx.inject(['sidebarRightTabs'], (injected: any) => {
		const tabs = injected.get('sidebarRightTabs')
		if (tabs === undefined) return
		ctx.effect(() => tabs.register({
			id: TAB_ID,
			kind: TAB_KIND,
			keepMounted: true,
			priority: 'extension',
			title: () => 'Muse Code'
		}), 'muse-code tab type')
	})

	ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
		name: 'sidebar.right.pane.tab',
		key: TAB_ID,
		inject: (sessionId: any) => ({ sessionId })
	}, Panel))
}

export const inject = ['slots']

/**
 * Test handle: the render-level suite (`test/panel-render.test.mjs`) drives
 * the real components through the shared store instead of re-implementing
 * them. Not used by the host.
 */
export const __test = { store, Toggle, Panel, ApprovalCard, QuestionCard, BudgetBar, SandboxNotice, SettingsStrip }
