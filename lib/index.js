/**
 * Host half of the Muse Code plugin.
 *
 * Responsibilities:
 *  - own the composer switch (persisted under `~/.dsh`), and keep exactly one
 *    `muse serve` child alive while it is on;
 *  - translate the MSP view stream into a small snapshot the browser panel
 *    renders, and push it over a loopback SSE route;
 *  - expose the same operations to chat tools so the model can read the Muse
 *    transcript and drive the session, while approval decisions and answers
 *    stay reachable only from the user's panel.
 *
 * @module dsh-muse-code
 */

import { constants, existsSync, readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { access, mkdir, readFile, rename, stat, writeFile } from 'node:fs/promises'
import { isAbsolute, join, resolve } from 'node:path'
import Schema from '@deepseek-ai/schemastery'
import { SpendGuard, DEFAULT_CAP_USD, NEAR_RATIO, formatUsd } from './budget.js'
import { EFFORT_TIERS, MuseController, describeSubject } from './controller.js'
import { MspError, resolveMuseLaunch } from './msp.js'

export const name = 'muse-code'
export const inject = ['tools', 'webServer']

/**
 * Plugin configuration (set in `cordis.patch.yml` next to this row, or via
 * Settings). Both fields are optional:
 *
 *  - `capUsd`: the hard USD spending ceiling. When set, it wins over the
 *    ledger on every boot (`capSource: 'config'` in the budget snapshot), so
 *    editing the patch file is a reliable "adjust my cap" knob. When omitted,
 *    the panel value rules: the last cap saved in the panel is persisted in
 *    the ledger, and a brand-new ledger starts at $10.
 *  - `warnRatio`: the remaining-share threshold (0.05–0.9, default 0.2) at
 *    which the budget strip turns amber (`status: 'near'`).
 */
export const Config = Schema.object({
	capUsd: Schema.number().min(0.01).max(100000).description('硬性花费上限（美元）。填写后每次启动以它为准；不填则使用面板里保存的值（新账本默认 $10）。'),
	warnRatio: Schema.number().min(0.05).max(0.9).default(NEAR_RATIO).description('剩余额度低于上限的此比例时，花费栏提示偏高（默认 0.2）。')
})

const ROUTE_BASE = '/plugins/dsh-muse-code'
const ROUTES = {
	state: `${ROUTE_BASE}/state`,
	events: `${ROUTE_BASE}/events`,
	enable: `${ROUTE_BASE}/enable`,
	prompt: `${ROUTE_BASE}/prompt`,
	interrupt: `${ROUTE_BASE}/interrupt`,
	approval: `${ROUTE_BASE}/approval`,
	answer: `${ROUTE_BASE}/answer`,
	mode: `${ROUTE_BASE}/mode`,
	model: `${ROUTE_BASE}/model`,
	effort: `${ROUTE_BASE}/effort`,
	workspace: `${ROUTE_BASE}/workspace`,
	auth: `${ROUTE_BASE}/auth`,
	options: `${ROUTE_BASE}/options`,
	budget: `${ROUTE_BASE}/budget`,
	sandboxCheck: `${ROUTE_BASE}/sandbox-check`
}

export const MAX_BODY = 64 * 1024

/** Raised when a request body exceeds {@link MAX_BODY}. */
class BodyTooLargeError extends Error {
	constructor() {
		super('请求体超过 64 KiB')
		this.name = 'BodyTooLargeError'
	}
}

/**
 * Normalise an origin so the three loopback spellings a browser may use for the
 * same server (`localhost`, `[::1]`, `127.0.0.1`) compare equal, and drop any
 * trailing slash.
 * @param {string} value - origin or origin-like URL.
 * @returns {string} normalised origin.
 */
function normalizeOrigin(value) {
	return String(value)
		.replace(/\/+$/, '')
		.replace(/\/\/(?:localhost|\[::1\])(?=:|$)/, '//127.0.0.1')
}

/**
 * Decide whether two origins name the same page origin.
 * @param {string} left - first origin.
 * @param {string} right - second origin.
 * @returns {boolean} true when they match.
 */
function sameOrigin(left, right) {
	return normalizeOrigin(left) === normalizeOrigin(right)
}

/** How much of one stream the sandbox probe keeps (head + tail). */
const PROBE_LIMIT_BYTES = 8 * 1024

/** How long `muse sandbox windows check` may run before it is terminated. */
const PROBE_TIMEOUT_MS = 20_000

/**
 * Build the argv for one read-only `muse sandbox windows check` run from the
 * same launch plan the host itself uses, so the probe exercises the exact
 * installed artefact (binary, `muse.cmd` wrapper, or PATH lookup).
 *
 * `resolveMuseLaunch()` already returns the full `serve` argv:
 * `[binary, 'serve']`, `[comspec, '/d', '/s', '/c', '""<wrapper>" serve"']`,
 * or `[comspec, '/d', '/s', '/c', 'muse serve']`. For the two cmd.exe shapes
 * the command string is the LAST element and must be rewritten; the wrapper
 * quoting follows the comment in `resolveMuseLaunch()` (`cmd /s /c` strips one
 * outer quote pair, so the path keeps an extra layer).
 *
 * @param {{argv: string[], kind: string, dir: string}} launch - launch plan.
 * @returns {string[]} argv for `muse sandbox windows check`.
 */
function subcommandArgv(launch, args) {
	if (launch.kind === 'binary' || launch.kind === 'path-unix') return [launch.argv[0], ...args]
	const comspec = launch.argv[0]
	const tail = args.join(' ')
	if (launch.kind === 'wrapper') {
		const wrapper = join(launch.dir, 'muse.cmd')
		return [comspec, '/d', '/s', '/c', `""${wrapper}" ${tail}"`]
	}
	return [comspec, '/d', '/s', '/c', `muse ${tail}`]
}

function sandboxCheckArgv(launch) {
	return subcommandArgv(launch, ['sandbox', 'windows', 'check'])
}

/**
 * The longest prefix of `text` that fits in `maxBytes` UTF-8 bytes.
 *
 * Byte-aware on purpose: the child prints Chinese diagnostics on this machine,
 * and a character-count budget would let one stream exceed 8 KiB threefold.
 * @param {string} text - source text.
 * @param {number} maxBytes - byte budget (0 keeps nothing).
 * @returns {string} prefix (a surrogate pair is cut whole).
 */
function headBytes(text, maxBytes) {
	if (maxBytes <= 0) return ''
	if (Buffer.byteLength(text) <= maxBytes) return text
	let low = 0
	let high = text.length
	while (low < high) {
		const mid = Math.ceil((low + high) / 2)
		if (Buffer.byteLength(text.slice(0, mid)) <= maxBytes) low = mid
		else high = mid - 1
	}
	return text.slice(0, low)
}

/**
 * The longest suffix of `text` that fits in `maxBytes` UTF-8 bytes.
 * @param {string} text - source text.
 * @param {number} maxBytes - byte budget (0 keeps nothing).
 * @returns {string} suffix (a surrogate pair is cut whole).
 */
function tailBytes(text, maxBytes) {
	if (maxBytes <= 0) return ''
	if (Buffer.byteLength(text) <= maxBytes) return text
	let low = 0
	let high = text.length
	while (low < high) {
		const mid = Math.floor((low + high) / 2)
		if (Buffer.byteLength(text.slice(mid)) <= maxBytes) high = mid
		else low = mid + 1
	}
	// Never start on a low surrogate: that half belongs to the previous code point.
	if (low > 0 && /[\uDC00-\uDFFF]/.test(text[low])) return text.slice(low + 1)
	return text.slice(low)
}

/**
 * Keep the head and the tail of one child stream, bounded by a byte budget.
 *
 * The sandbox check prints a diagnostics block whose first lines name the
 * binary and whose last lines carry the verdict, so a plain tail truncation
 * would drop the context and a plain head truncation would drop the result.
 * Both ends are kept, and the elided middle is reported with its byte count.
 */
class OutputCollector {
	/**
	 * @param {number} [limitBytes] - total retained payload, split evenly.
	 */
	constructor(limitBytes = PROBE_LIMIT_BYTES) {
		/** @type {string} first half. */
		this.head = ''
		/** @type {string} last half. */
		this.tail = ''
		this.limit = Math.max(2, limitBytes)
		this.budget = Math.max(1, Math.floor(this.limit / 2))
		/** Total bytes the child printed, including the elided middle. */
		this.bytes = 0
	}

	/**
	 * Append one decoded chunk.
	 * @param {string} chunk - stream text.
	 */
	push(chunk) {
		if (chunk === '') return
		this.bytes += Buffer.byteLength(chunk)
		let rest = chunk
		const headRoom = this.budget - Buffer.byteLength(this.head)
		if (headRoom > 0) {
			const take = headBytes(rest, headRoom)
			this.head += take
			rest = rest.slice(take.length)
		}
		if (rest === '') return
		this.tail = tailBytes(this.tail + rest, this.budget)
	}

	/**
	 * The retained text: whole output when it fits, head + marker + tail when not.
	 * @returns {string} display text.
	 */
	value() {
		const retained = Buffer.byteLength(this.head) + Buffer.byteLength(this.tail)
		if (retained >= this.bytes) return this.head + this.tail
		const omitted = Math.max(0, this.bytes - retained)
		return `${this.head}\n…（中间省略约 ${omitted} 字节）…\n${this.tail}`
	}
}

/**
 * Wait for a child stream to finish flushing after the process exited.
 * @param {object | undefined} stream - readable stream.
 * @param {number} [capMs] - maximum wait.
 * @returns {Promise<void>} resolves on end/close or at the cap.
 */
async function drainStream(stream, capMs = 400) {
	if (stream === undefined || stream === null) return
	if (stream.readableEnded === true || stream.destroyed === true) return
	await new Promise((resolve) => {
		let settled = false
		const finish = () => {
			if (settled) return
			settled = true
			clearTimeout(timer)
			resolve()
		}
		const timer = setTimeout(finish, capMs)
		stream.once?.('end', finish)
		stream.once?.('close', finish)
	})
}


/**
 * Mount the plugin.
 * @param {object} ctx - host plugin context with `tools` and `webServer`.
 * @param {object} [config] - validated plugin config (see {@link Config}).
 */
export function apply(ctx, config = {}) {
	mountHost(ctx, config)
}

// Desktop supplies trusted, main-process-only options here. These must never
// come from plugin configuration or a renderer request.
export function mountHost(ctx, config = {}, desktop) {
	const STATE_DIR = desktop?.stateDir ?? join(homedir(), '.dsh')
	const STATE_FILE = join(STATE_DIR, 'muse-code.json')
	const SPEND_FILE = join(STATE_DIR, 'muse-code-spend.json')
	const logger = ctx.logger
	/** Live SSE responses. */
	const clients = new Set()
	let loading = true
	let busy = false
	/** Resolved once the persisted switch restore has finished (success or not). */
	let markRestored
	const restored = new Promise((resolve) => { markRestored = resolve })
	/** Guards the one-shot unexpected-stop handling. */
	let stopHandled = false
	/** True while a settings change deliberately restarts the host. */
	let restarting = false
	/** True while the plugin itself is unloading. */
	let shuttingDown = false

	/**
	 * Push one event to every connected panel.
	 * @param {object} event - `{type, ...}` payload.
	 */
	function broadcast(event) {
		if (event?.type === 'status' && event.status === 'off' && settings.enabled === true) {
			// The host died (or the session closed) while the switch still says on.
			void handleUnexpectedStop(event.error ?? 'Muse Code 主机已停止')
		}
		const payload = 'data: ' + JSON.stringify(event?.type === 'snapshot'
			? { ...event, snapshot: { ...event.snapshot, workspacePinned: settings.workspacePinned ?? null } }
			: event) + '\n\n'
		for (const res of clients) {
			try {
				res.write(payload)
			} catch {
				clients.delete(res)
			}
		}
	}

	/** @returns {string} the workspace root a Muse session should open in. */
	function resolveWorkspace() {
		try {
			const current = ctx.get('workingDirectory')?.get?.()
			if (typeof current === 'string' && current !== '') return current
		} catch {
			/* service not present */
		}
		return process.cwd()
	}

	/**
	 * Resolve the workspace for one DSH session: the live agent's committed
	 * project directory, so Muse edits the same project the chat is working in.
	 * @param {string} [sessionId] - the DSH session (agent) id that asked.
	 * @param {boolean} [followDSH] - ignore both remembered paths when clearing a manual choice.
	 * @returns {Promise<string>} absolute directory.
	 */
	async function resolveWorkspaceFor(sessionId, followDSH = false) {
		if (!followDSH && settings.workspacePinned !== undefined) return settings.workspacePinned
		if (typeof sessionId === 'string' && sessionId !== '') {
			try {
				const agents = ctx.get('agents')
				const directories = ctx.get('workingDirectory')
				const agent = agents?.get?.(sessionId)
				if (agent !== undefined && agent !== null && typeof directories?.ensure === 'function') {
					const directory = await directories.ensure(agent)
					if (typeof directory === 'string' && directory !== '') return directory
				}
			} catch (error) {
				logger?.warn?.('muse-code: could not resolve the session directory: ' + describe(error))
			}
		}
		if (!followDSH && settings.workspace !== undefined) return settings.workspace
		return resolveWorkspace()
	}

	// Never start Muse without an operational guard. A missing WASM
	// module or initialization failure must fail plugin activation.
	const budget = new SpendGuard({
		capUsd: DEFAULT_CAP_USD,
		forceCapUsd: typeof config?.capUsd === 'number' ? config.capUsd : undefined,
		nearRatio: typeof config?.warnRatio === 'number' ? config.warnRatio : undefined,
		stateFile: SPEND_FILE,
		logger
	})

	/**
	 * Best human-readable reason the guard is locked.
	 * @returns {string} lock reason (never empty).
	 */
	function budgetLockedReason() {
		const reason = budget.snapshot().lockedReason
		return typeof reason === 'string' && reason !== '' ? reason : '已达到花费上限'
	}

	const controller = new MuseController({
		// Resolve the CLI lazily on every launch, including restarts.
		launch: desktop && { get argv() { return desktop.launch.argv } },
		spawn: (spec) => {
			const subprocess = ctx.get('subprocess')
			if (subprocess === undefined || typeof subprocess.spawn !== 'function') {
				throw new MspError('subprocess 服务不可用，无法启动 Muse Code', -32000)
			}
			return subprocess.spawn(spec)
		},
		logger,
		resolveWorkspace,
		emit: broadcast,
		budget,
		onStopped: (reason) => { void handleUnexpectedStop(reason) }
	})

	/**
	 * Read the persisted switch state.
	 * @returns {Promise<{enabled: boolean, disableSandbox: boolean, workspace?: string, workspacePinned?: string, modelId?: string, effort?: string}>} persisted settings.
	 */
	async function loadState() {
		try {
			const parsed = JSON.parse(await readFile(STATE_FILE, 'utf8'))
			const workspace = typeof parsed?.workspace === 'string' && parsed.workspace !== '' ? parsed.workspace : undefined
			const workspacePinned = typeof parsed?.workspacePinned === 'string' && isAbsolute(parsed.workspacePinned) ? parsed.workspacePinned : undefined
			const modelId = typeof parsed?.modelId === 'string' && parsed.modelId !== '' ? parsed.modelId : undefined
			const effort = typeof parsed?.effort === 'string' && EFFORT_TIERS.includes(parsed.effort) ? parsed.effort : undefined
			return {
				enabled: parsed?.enabled === true,
				disableSandbox: parsed?.disableSandbox === true,
				workspace,
				workspacePinned,
				modelId,
				effort
			}
		} catch {
			return { enabled: false, disableSandbox: false, workspace: undefined, modelId: undefined, effort: undefined }
		}
	}

	/**
	 * Persist the switch state, ignoring filesystem failures.
	 * @param {{enabled: boolean, disableSandbox: boolean, workspace?: string, workspacePinned?: string, modelId?: string, effort?: string}} value - desired settings.
	 */
	async function saveState(value) {
		try {
			await mkdir(STATE_DIR, { recursive: true })
			const tmp = `${STATE_FILE}.tmp`
			const payload = { enabled: desktop ? false : value.enabled, disableSandbox: value.disableSandbox }
			if (typeof value.workspace === 'string' && value.workspace !== '') payload.workspace = value.workspace
			if (value.workspacePinned !== undefined) payload.workspacePinned = value.workspacePinned
			if (typeof value.modelId === 'string' && value.modelId !== '') payload.modelId = value.modelId
			if (typeof value.effort === 'string' && value.effort !== '') payload.effort = value.effort
			await writeFile(tmp, JSON.stringify(payload, null, 2), 'utf8')
			await rename(tmp, STATE_FILE)
		} catch (error) {
			logger?.warn?.('muse-code: could not persist state: ' + describe(error))
		}
	}

	/** Current settings, mirrored into the state file on every change. */
	const settings = { enabled: false, disableSandbox: false, workspace: undefined, workspacePinned: undefined, modelId: undefined, effort: undefined }

	function panelSnapshot() {
		return { ...controller.snapshot(), workspacePinned: settings.workspacePinned ?? null }
	}

	/**
	 * Wait until the persisted switch has been restored, so a request that
	 * arrives during start-up cannot race the restore (and have its change
	 * overwritten by the restore's own write).
	 * @returns {Promise<void>} resolves once the restore finished, successfully or not.
	 */
	async function waitForRestore() {
		if (loading === false) return
		await restored
	}

	/**
	 * React to the host disappearing without the user turning the switch off:
	 * persist the switch as off and push a fresh snapshot so the panel and the
	 * composer switch follow. Runs at most once per host lifetime, and never
	 * for the deliberate stops of `setEnabled(false)` / a settings restart / an
	 * unload.
	 * @param {string} reason - why the host stopped.
	 */
	async function handleUnexpectedStop(reason) {
		if (stopHandled || shuttingDown || restarting) return
		if (settings.enabled !== true) return
		stopHandled = true
		settings.enabled = false
		controller.enabled = false
		logger?.warn?.('muse-code: host stopped unexpectedly: ' + String(reason))
		await saveState(settings)
		broadcast({ type: 'snapshot', snapshot: controller.snapshot() })
	}

	/**
	 * Flip the switch.
	 * @param {boolean} next - desired state.
	 * @param {string} [sessionId] - the DSH session whose project Muse should open in.
	 * @returns {Promise<object>} the snapshot actually in force.
	 */
	async function setEnabled(next, sessionId) {
		await waitForRestore()
		if (desktop && next && !desktop.validWorkspace(settings.workspacePinned)) {
			throw new MspError('请先选择一个可访问的可信工作区。', -32600)
		}
		// A locked guard means every further model call could cross the cap, so
		// turning the switch (or reopening the panel) is refused until the user
		// raises the cap or resets the ledger from the panel.
		if (next && budget.locked === true) {
			throw new MspError(`花费上限已锁定：${budgetLockedReason()}。请在面板里提高上限或重置花费记录后再打开。`, -32000, { budgetReason: 'locked' })
		}
		if (busy) throw new MspError('开关正在切换，请稍候', -32000)
		busy = true
		try {
			// In follow mode, opening from a different DSH chat can move the
			// shared Muse session to that chat's directory if it is idle.
			if (next && controller.session !== undefined && typeof sessionId === 'string' && sessionId !== '') {
				const desired = await resolveWorkspaceFor(sessionId)
				if (desired !== controller.workspaceOverride) {
					await restartInWorkspace(desired)
					settings.workspace = desired
					await saveState(settings)
				}
			}
			if (next === settings.enabled && (next === false || controller.session !== undefined)) {
				if (next) broadcast({ type: 'open-panel' })
				return panelSnapshot()
			}
			if (next) {
				if (controller.session === undefined) {
					controller.workspaceOverride = await resolveWorkspaceFor(sessionId)
					settings.workspace = controller.workspaceOverride
				}
				controller.disableSandbox = settings.disableSandbox
				controller.modelId = settings.modelId
				controller.effortPref = settings.effort
				// Re-check after the awaited workspace resolution: the guard may
				// have latched in the meantime (a concurrent usage event), and a
				// second start must not slip past the cap.
				if (budget.locked === true) {
					throw new MspError(`花费上限已锁定：${budgetLockedReason()}。请在面板里提高上限或重置花费记录后再打开。`, -32000, { budgetReason: 'locked' })
				}
				if (desktop) budget.reloadCatalog()
				await controller.start()
				settings.enabled = true
				stopHandled = false
				await saveState(settings)
				broadcast({ type: 'enabled', enabled: true })
				broadcast({ type: 'open-panel' })
				return panelSnapshot()
			}
			settings.enabled = false
			await controller.stop()
			await saveState(settings)
			broadcast({ type: 'enabled', enabled: false })
			return panelSnapshot()
		} finally {
			busy = false
		}
	}

	/** Restart a live session while the caller holds the settings lock. */
	async function restartInWorkspace(workspace) {
		const previous = controller.workspaceOverride
		restarting = true
		try {
			await controller.restart({ workspace })
			stopHandled = false
		} catch (error) {
			// A refusal leaves the session live. If startup failed after the old
			// session stopped, keep its workspace preference for the next start.
			controller.workspaceOverride = previous
			if (controller.session === undefined) {
				settings.enabled = false
				await saveState(settings)
				broadcast({ type: 'snapshot', snapshot: controller.snapshot() })
			}
			throw error
		} finally {
			restarting = false
		}
	}

	/** A null path clears the manual choice and follows the current DSH chat. */
	async function setWorkspace(path, sessionId) {
		await waitForRestore()
		if (busy) throw new MspError('Muse 正在应用更改，请稍候。', -32000)
		busy = true
		try {
			let pinned
			if (desktop && !desktop.validWorkspace(path)) {
				throw new MspError('请先选择一个可访问的可信工作区。', -32600)
			}
			if (path !== null) {
				let input = typeof path === 'string' ? (desktop ? path : path.trim()) : ''
				if (input === '~') input = homedir()
				else if (/^~[\\/]/.test(input)) input = join(homedir(), input.slice(2))
				if (!isAbsolute(input) || /[\u0000-\u001f]/.test(input)) {
					throw new MspError('请输入本机目录的绝对路径。', -32600)
				}
				pinned = resolve(input)
				const directory = await stat(pinned).catch(() => undefined)
				if (directory?.isDirectory() !== true) {
					throw new MspError('找不到可访问的目录，请检查路径。', -32600)
				}
				await access(pinned, constants.R_OK | constants.X_OK).catch(() => {
					throw new MspError('无法访问此目录，请检查目录权限。', -32600)
				})
			}
			const workspace = pinned ?? await resolveWorkspaceFor(sessionId, true)
			if (controller.session !== undefined && workspace !== controller.workspaceOverride) {
				await restartInWorkspace(workspace)
			}
			controller.workspaceOverride = workspace
			settings.workspace = workspace
			settings.workspacePinned = pinned
			await saveState(settings)
			const snapshot = panelSnapshot()
			broadcast({ type: 'snapshot', snapshot })
			return snapshot
		} finally {
			busy = false
		}
	}

	/**
	 * Turn Muse's unsandboxed mode on or off — user-only, never reachable from a
	 * model tool. The switch is persisted and applied by restarting the host.
	 * @param {boolean} next - desired value.
	 * @returns {Promise<object>} the resulting snapshot.
	 */
	async function setDisableSandbox(next) {
		await waitForRestore()
		if (busy) throw new MspError('开关正在切换，请稍候', -32000)
		if (next === settings.disableSandbox) return controller.snapshot()
		busy = true
		restarting = true
		try {
			settings.disableSandbox = next
			await saveState(settings)
			controller.disableSandbox = next
			if (settings.enabled) {
				try {
					await controller.stop()
					await controller.start()
					stopHandled = false
				} catch (error) {
					// The restart failed: report the switch as off instead of leaving
					// a "on" switch in front of a dead host.
					settings.enabled = false
					await saveState(settings)
					broadcast({ type: 'snapshot', snapshot: controller.snapshot() })
					broadcast({ type: 'enabled', enabled: false })
					throw error
				}
			}
			broadcast({ type: 'snapshot', snapshot: controller.snapshot() })
			return controller.snapshot()
		} finally {
			restarting = false
			busy = false
		}
	}

	/**
	 * Choose the model for the next Muse session — user-only, from the panel
	 * picker. The choice is persisted and applies at `session/start`; while a
	 * session is live it restarts (idle only, the controller refuses during a
	 * turn or with pending cards). An empty string clears the preference so
	 * Muse's own default model applies. Unlike the cap, this is a plain
	 * preference, not an authority boundary — but it stays panel-only so the
	 * model the user picked is the model whose prices the guard reserved for.
	 * @param {string} modelId - catalog model id, or '' for Muse's default.
	 * @returns {Promise<object>} the resulting snapshot.
	 */
	async function setModel(modelId) {
		await waitForRestore()
		const value = typeof modelId === 'string' ? modelId.trim() : ''
		if (value.length > 200) throw new MspError('模型名过长', -32600)
		// Any well-formed model name is accepted, catalogued or not: the local
		// catalog lags the server (e.g. muse-ember-1.1 is served but not in the
		// shipped catalog file), and an unknown model simply reserves at the
		// most expensive catalog prices — the safe direction. Only the shape
		// is checked so a stray control character can never reach session/start.
		if (value !== '' && !/^[A-Za-z0-9._/-]+$/.test(value)) {
			throw new MspError('模型名只能包含字母、数字、点、下划线、斜杠和连字符', -32600)
		}
		if (busy) throw new MspError('开关正在切换，请稍候', -32000)
		if (value === (settings.modelId ?? '')) return controller.snapshot()
		busy = true
		// `restarting` suppresses unexpected-stop handling during the fallback
		// restart inside controller.setModel; a pure live switch never stops.
		restarting = true
		try {
			settings.modelId = value === '' ? undefined : value
			await saveState(settings)
			if (settings.enabled && controller.session !== undefined) {
				// Live `session/setModel` when the host supports it (transcript
				// preserved); the controller falls back to a restart otherwise.
				await controller.setModel(value)
				stopHandled = false
			} else {
				controller.modelId = settings.modelId
			}
			broadcast({ type: 'snapshot', snapshot: controller.snapshot() })
			return controller.snapshot()
		} catch (error) {
			if (settings.enabled && controller.session === undefined) {
				// The switch died after stop(): report the switch as off rather
				// than leaving an "on" switch in front of a dead host. (A refusal
				// before stop() leaves the session alive and skips this.)
				settings.enabled = false
				await saveState(settings)
				broadcast({ type: 'snapshot', snapshot: controller.snapshot() })
				broadcast({ type: 'enabled', enabled: false })
			}
			throw error
		} finally {
			restarting = false
			busy = false
		}
	}

	/**
	 * Choose the reasoning-effort tier — user-only, from the panel picker.
	 * Live sessions take it via `session/setReasoningEffort` (applies to the
	 * next turns, no restart, safe mid-turn); while off it is persisted and
	 * applied right after the next session starts. `''` clears the preference
	 * (only meaningful while off: a live session's standing default cannot be
	 * unset through the wire vocabulary, which has no "unset" tier).
	 * @param {string} tier - one of EFFORT_TIERS, or '' to clear the preference.
	 * @returns {Promise<object>} the resulting snapshot.
	 */
	async function setEffort(tier) {
		await waitForRestore()
		const value = typeof tier === 'string' ? tier.trim() : ''
		const live = settings.enabled && controller.session !== undefined
		if (value === '') {
			if (live) throw new MspError('运行中的会话无法清除档位，请选择具体档位', -32600)
			settings.effort = undefined
			controller.effortPref = undefined
			await saveState(settings)
			broadcast({ type: 'snapshot', snapshot: controller.snapshot() })
			return controller.snapshot()
		}
		if (!EFFORT_TIERS.includes(value)) {
			throw new MspError('未知的推理档位：' + value + '（应为 ' + EFFORT_TIERS.join('/') + '）', -32600)
		}
		if (busy) throw new MspError('开关正在切换，请稍候', -32000)
		busy = true
		try {
			settings.effort = value
			await saveState(settings)
			if (live) await controller.setReasoningEffort(value)
			else controller.effortPref = value
			broadcast({ type: 'snapshot', snapshot: controller.snapshot() })
			return controller.snapshot()
		} finally {
			busy = false
		}
	}

	// ── Muse API-key credentials (muse auth, never our own store) ──────────

	/**
	 * Candidate `auth.json` locations Muse may have written (presence only —
	 * the plugin never reads credential material out of them).
	 * @returns {string[]} paths to probe.
	 */
	function authFileCandidates() {
		const home = homedir()
		const paths = []
		if (process.platform === 'win32') {
			if (process.env.APPDATA) paths.push(join(process.env.APPDATA, 'muse', 'auth.json'))
			if (process.env.LOCALAPPDATA) paths.push(join(process.env.LOCALAPPDATA, 'muse', 'auth.json'))
		}
		if (process.env.XDG_CONFIG_HOME) paths.push(join(process.env.XDG_CONFIG_HOME, 'muse', 'auth.json'))
		paths.push(join(home, '.config', 'muse', 'auth.json'))
		return paths
	}

	/**
	 * Whether a Meta credential is already available, without ever reading the
	 * secret itself: `META_API_KEY` in our environment wins over Muse's own
	 * stored credential.
	 * @returns {{envKeyPresent: boolean, stored: boolean}} presence flags.
	 */
	function authStatus() {
		const envKeyPresent = typeof process.env.META_API_KEY === 'string' && process.env.META_API_KEY !== ''
		let stored = false
		for (const path of authFileCandidates()) {
			try {
				if (!existsSync(path)) continue
				const parsed = JSON.parse(readFileSync(path, 'utf8'))
				if (parsed?.providers?.meta !== undefined && parsed?.providers?.meta !== null) stored = true
				break
			} catch {
				// Unreadable/corrupt file: report not-stored rather than guessing.
			}
		}
		return { envKeyPresent, stored }
	}

	/**
	 * Run one short `muse` subcommand (auth set/logout), feeding optional text
	 * to its stdin and collecting bounded output. Mirrors the sandbox probe's
	 * spawn/timeout discipline; the secret only ever travels over the pipe.
	 * @param {string[]} args - subcommand argv (without the binary).
	 * @param {string} [stdinText] - optional stdin payload.
	 * @returns {Promise<{exitCode: number|null, signal: string|null, stdout: string, stderr: string, durationMs: number}>} the outcome.
	 */
	async function runMuseSubcommand(args, stdinText) {
		const subprocess = ctx.get('subprocess')
		if (subprocess === undefined || typeof subprocess.spawn !== 'function') {
			throw new MspError('subprocess 服务不可用，无法运行 muse 命令', -32000)
		}
		const launch = desktop?.launch ?? resolveMuseLaunch()
		const argv = subcommandArgv(launch, args)
		const startedAt = Date.now()
		const handle = subprocess.spawn({
			argv,
			cwd: homedir(),
			stdio: { stdin: 'pipe', stdout: 'pipe', stderr: 'pipe' },
			graceMs: 5_000
		})
		const out = new OutputCollector()
		const err = new OutputCollector()
		try { handle.stdout?.setEncoding?.('utf8'); handle.stderr?.setEncoding?.('utf8') } catch { /* String() still works */ }
		handle.stdout?.on?.('data', (chunk) => out.push(String(chunk)))
		handle.stderr?.on?.('data', (chunk) => err.push(String(chunk)))
		if (typeof stdinText === 'string' && stdinText !== '') {
			try { handle.stdin?.write(stdinText) } catch { /* child may already be gone */ }
		}
		try { handle.stdin?.end?.() } catch { /* already closed */ }
		let timedOut = false
		let timer
		const deadline = new Promise((resolve) => {
			timer = setTimeout(() => { timedOut = true; resolve(undefined) }, PROBE_TIMEOUT_MS)
		})
		let outcome
		try {
			outcome = await Promise.race([
				Promise.resolve(handle.done).catch((error) => ({ failure: error })),
				deadline
			])
		} finally {
			clearTimeout(timer)
		}
		if (timedOut) {
			try { handle.terminate?.() } catch { /* already gone */ }
			await drainStream(handle.stdout)
			await drainStream(handle.stderr)
			throw new MspError(`超时：muse ${args.join(' ')} 未在 ${Math.round(PROBE_TIMEOUT_MS / 1000)} 秒内结束，已终止`, -32001)
		}
		await drainStream(handle.stdout)
		await drainStream(handle.stderr)
		if (outcome?.failure !== undefined) throw outcome.failure
		return {
			exitCode: typeof outcome?.exitCode === 'number' ? outcome.exitCode : null,
			signal: outcome?.signal ?? null,
			durationMs: Date.now() - startedAt,
			stdout: out.value(),
			stderr: err.value()
		}
	}

	// ── HTTP surface for the browser half ──────────────────────────────────

	/**
	 * Serialise a JSON reply.
	 * @param {object} res - node response.
	 * @param {number} status - HTTP status.
	 * @param {object} body - payload.
	 */
	function sendJson(res, status, body) {
		const payload = JSON.stringify(body)
		res.writeHead(status, {
			'content-type': 'application/json; charset=utf-8',
			'cache-control': 'no-store',
			'content-length': Buffer.byteLength(payload)
		})
		res.end(payload)
	}

	/**
	 * Read and decode a small JSON request body.
	 * @param {object} req - node request.
	 * @returns {Promise<object>} decoded body.
	 */
	async function readJson(req) {
		const chunks = []
		let size = 0
		for await (const chunk of req) {
			size += chunk.length
			if (size > MAX_BODY) throw new BodyTooLargeError()
			chunks.push(chunk)
		}
		if (size === 0) return {}
		try {
			return JSON.parse(Buffer.concat(chunks).toString('utf8'))
		} catch {
			throw new MspError('请求体不是合法 JSON', -32600)
		}
	}

	/** @param {object} req - node request. @returns {boolean} loopback only. */
	function isLoopback(req) {
		const address = req.socket?.remoteAddress ?? ''
		return address === '127.0.0.1' || address === '::1' || address === '::ffff:127.0.0.1'
	}

	/**
	 * Reject a request that did not originate from this Harness page.
	 *
	 * Every route is loopback-only; on top of that the browser's own fetch adds
	 * `Origin` on non-GET requests and `Sec-Fetch-Site` on every request, and the
 * panel sends `x-muse-code: 1`. These checks reject cross-origin browser requests.
	 * Refusals are written here, so a caller only has to return on `false`.
	 *
	 * @param {object} req - node request.
	 * @param {object} res - node response.
	 * @param {'GET' | 'POST'} method - the method this route expects.
	 * @returns {boolean} true when the request may proceed.
	 */
	function guard(req, res, method) {
		if (!isLoopback(req)) {
			sendJson(res, 403, { ok: false, error: 'loopback only' })
			return false
		}
		if (req.method !== method) {
			sendJson(res, 405, { ok: false, error: 'method not allowed' })
			return false
		}
		const site = String(req.headers['sec-fetch-site'] ?? '')
		if (site === 'cross-site') {
			sendJson(res, 403, { ok: false, error: 'cross-site request refused' })
			return false
		}
		const origin = req.headers.origin
		if (typeof origin === 'string' && origin !== '') {
			let expected
			try {
				const value = ctx.get('webServer')?.getOrigin?.()
				expected = typeof value === 'string' ? value.replace(/\/+$/, '') : undefined
			} catch {
				expected = undefined
			}
			if (expected === undefined) {
				// Unknown origin shape (or an unexpected return type): fall back to a
				// plain same-origin test — a browser's Origin authority equals Host.
				try {
					const parsed = new URL(origin)
					expected = `${parsed.protocol}//${req.headers.host ?? parsed.host}`
				} catch {
					expected = undefined
				}
			}
			if (typeof expected === 'string' && expected !== '' && !sameOrigin(origin, expected)) {
				sendJson(res, 403, { ok: false, error: 'origin refused' })
				return false
			}
		}
		if (method === 'POST') {
			const type = String(req.headers['content-type'] ?? '').toLowerCase()
			if (!type.startsWith('application/json')) {
				sendJson(res, 415, { ok: false, error: 'content-type must be application/json' })
				return false
			}
			if (req.headers['x-muse-code'] !== '1') {
				sendJson(res, 403, { ok: false, error: 'missing x-muse-code header' })
				return false
			}
		}
		return true
	}

	/**
	 * Send the one JSON failure shape for a caught error.
	 *
	 * A request body over {@link MAX_BODY} gets its 413 written first and the
	 * request destroyed afterwards, because the client may still be uploading.
	 * A budget rejection is a conflict with the current ledger (409).
	 * Invalid requests get 400, unexpected host failures get 500.
	 *
	 * @param {object} req - node request.
	 * @param {object} res - node response.
	 * @param {unknown} error - caught value.
	 * @param {object} [extra] - extra fields merged into the body.
	 */
	function sendFailure(req, res, error, extra) {
		if (error instanceof BodyTooLargeError) {
			const payload = JSON.stringify({ ok: false, error: describe(error) })
			res.writeHead(413, {
				'content-type': 'application/json; charset=utf-8',
				'cache-control': 'no-store',
				'content-length': Buffer.byteLength(payload)
			})
			res.end(payload, () => {
				try { req.destroy() } catch { /* already gone */ }
			})
			return
		}
		let status = 500
		if (error instanceof MspError) {
			if (error.data?.budgetReason) status = 409
			else if (error.code === -32600 || error.code === -32602) status = 400
		}
		sendJson(res, status, { ok: false, error: describe(error), ...(extra ?? {}) })
	}

	/** True while one read-only sandbox probe owns the subprocess slot. */
	let sandboxCheckRunning = false

	/**
	 * Run one read-only `muse sandbox windows check`.
	 *
	 * This deliberately spawns a throwaway process instead of asking the live
	 * `muse serve` host: the check validates the installed artefacts
	 * (`backend`, `runner_trusted`, `sandbox_users_ready`, `wfp_ready`, …),
	 * while `serve` makes its own runtime availability decision on
	 * `initialize`. The two can disagree — that is exactly what the panel
	 * explains next to the output — and the probe must never disturb the
	 * session, the switch, or any persisted state.
	 *
	 * @returns {Promise<object>} `{ kind, version, command, exitCode, signal, passed, durationMs, stdout, stderr }`.
	 */
	async function runSandboxCheck() {
		const subprocess = ctx.get('subprocess')
		if (subprocess === undefined || typeof subprocess.spawn !== 'function') {
			throw new MspError('subprocess 服务不可用，无法运行 muse sandbox 检测', -32000)
		}
		const launch = desktop?.launch ?? resolveMuseLaunch()
		const argv = sandboxCheckArgv(launch)
		const startedAt = Date.now()
		const handle = subprocess.spawn({
			argv,
			cwd: homedir(),
			stdio: { stdin: 'ignore', stdout: 'pipe', stderr: 'pipe' },
			graceMs: 5_000
		})
		const out = new OutputCollector()
		const err = new OutputCollector()
		try {
			handle.stdout?.setEncoding?.('utf8')
			handle.stderr?.setEncoding?.('utf8')
		} catch {
			/* a provider may hand back a non-text stream; String() still works */
		}
		handle.stdout?.on?.('data', (chunk) => out.push(String(chunk)))
		handle.stderr?.on?.('data', (chunk) => err.push(String(chunk)))

		let timedOut = false
		/** @type {ReturnType<typeof setTimeout> | undefined} */
		let timer
		const deadline = new Promise((resolve) => {
			timer = setTimeout(() => {
				timedOut = true
				resolve(undefined)
			}, PROBE_TIMEOUT_MS)
		})
		let outcome
		try {
			outcome = await Promise.race([
				Promise.resolve(handle.done).catch((error) => ({ failure: error })),
				deadline
			])
		} finally {
			clearTimeout(timer)
		}
		if (timedOut) {
			try {
				handle.terminate?.()
			} catch {
				/* already gone */
			}
			await drainStream(handle.stdout)
			await drainStream(handle.stderr)
			throw new MspError(`超时：muse sandbox windows check 未在 ${Math.round(PROBE_TIMEOUT_MS / 1000)} 秒内结束，已终止`, -32001)
		}
		// A process can report its exit before the last stdout chunk reaches us.
		await drainStream(handle.stdout)
		await drainStream(handle.stderr)
		if (outcome?.failure !== undefined) throw outcome.failure
		const exitCode = typeof outcome?.exitCode === 'number' ? outcome.exitCode : null
		return {
			kind: launch.kind,
			version: launch.version,
			command: argv.join(' '),
			exitCode,
			signal: outcome?.signal ?? null,
			passed: exitCode === 0,
			durationMs: Date.now() - startedAt,
			stdout: out.value(),
			stderr: err.value()
		}
	}

	ctx.inject(['webServer'], (webCtx) => {
		webCtx.effect(() => webCtx.webServer.register({
			kind: 'exact',
			path: ROUTES.state,
			async handler(req, res) {
				if (!guard(req, res, 'GET')) return
				if (desktop && !budget.catalogOk) budget.reloadCatalog()
				sendJson(res, 200, { ok: true, loading, busy, snapshot: panelSnapshot() })
			}
		}), 'muse-code state route')

		webCtx.effect(() => webCtx.webServer.register({
			kind: 'exact',
			path: ROUTES.events,
			handler(req, res) {
				if (!guard(req, res, 'GET')) return
				res.writeHead(200, {
					'content-type': 'text/event-stream; charset=utf-8',
					'cache-control': 'no-store, no-transform',
					connection: 'keep-alive',
					'x-accel-buffering': 'no'
				})
				res.write(': muse-code\n\n')
				clients.add(res)
				const write = (event) => { res.write('data: ' + JSON.stringify(event) + '\n\n') }
				write({ type: 'snapshot', snapshot: panelSnapshot() })
				const keepAlive = setInterval(() => {
					try { res.write(': ping\n\n') } catch { /* closed */ }
				}, 15_000)
				const drop = () => {
					clearInterval(keepAlive)
					clients.delete(res)
				}
				req.on('close', drop)
				res.on('close', drop)
			}
		}), 'muse-code events route')

		webCtx.effect(() => webCtx.webServer.register({
			kind: 'exact',
			path: ROUTES.enable,
			async handler(req, res) {
				if (!guard(req, res, 'POST')) return
				try {
					const body = await readJson(req)
					if (typeof body.enabled !== 'boolean') { sendJson(res, 400, { ok: false, error: 'enabled must be a boolean' }); return }
					const snapshot = await setEnabled(body.enabled, typeof body.sessionId === 'string' ? body.sessionId : undefined)
					sendJson(res, 200, { ok: true, snapshot })
				} catch (error) {
					sendFailure(req, res, error, { snapshot: controller.snapshot() })
				}
			}
		}), 'muse-code enable route')

		webCtx.effect(() => webCtx.webServer.register({
			kind: 'exact',
			path: ROUTES.prompt,
			async handler(req, res) {
				if (!guard(req, res, 'POST')) return
				try {
					const body = await readJson(req)
					if (busy) throw new MspError('Muse 正在应用更改，请稍候再发送。', -32000)
					const sessionId = typeof body.sessionId === 'string' ? body.sessionId : undefined
					if (desktop && !desktop.validWorkspace(settings.workspacePinned)) {
						throw new MspError('请先选择一个可访问的可信工作区。', -32600)
					}
					if (settings.enabled !== true || controller.session === undefined) {
						if (desktop) throw new MspError('请先手动开启 Muse 会话。', -32000)
						await setEnabled(true, sessionId)
					}
					if (desktop && !budget.catalogOk) budget.reloadCatalog()
					const ack = await controller.prompt(String(body.text ?? ''), { steer: body.steer === true })
					sendJson(res, 200, { ok: true, ack })
				} catch (error) {
					sendFailure(req, res, error)
				}
			}
		}), 'muse-code prompt route')

		webCtx.effect(() => webCtx.webServer.register({
			kind: 'exact',
			path: ROUTES.interrupt,
			async handler(req, res) {
				if (!guard(req, res, 'POST')) return
				try {
					const ack = await controller.interrupt()
					sendJson(res, 200, { ok: true, ack })
				} catch (error) {
					sendFailure(req, res, error)
				}
			}
		}), 'muse-code interrupt route')

		webCtx.effect(() => webCtx.webServer.register({
			kind: 'exact',
			path: ROUTES.approval,
			async handler(req, res) {
				if (!guard(req, res, 'POST')) return
				try {
					const body = await readJson(req)
					const ack = await controller.decide({
						approvalId: String(body.approvalId ?? ''),
						choiceId: String(body.choiceId ?? ''),
						requirementId: body.requirementId ?? body.currentRequirementId,
						feedback: body.feedback
					})
					sendJson(res, 200, { ok: true, ack })
				} catch (error) {
					sendFailure(req, res, error)
				}
			}
		}), 'muse-code approval route')

		webCtx.effect(() => webCtx.webServer.register({
			kind: 'exact',
			path: ROUTES.answer,
			async handler(req, res) {
				if (!guard(req, res, 'POST')) return
				try {
					const body = await readJson(req)
					const ack = await controller.answer({
						userInputId: String(body.userInputId ?? ''),
						answers: Array.isArray(body.answers) ? body.answers : []
					})
					sendJson(res, 200, { ok: true, ack })
				} catch (error) {
					sendFailure(req, res, error)
				}
			}
		}), 'muse-code answer route')

		webCtx.effect(() => webCtx.webServer.register({
			kind: 'exact',
			path: ROUTES.mode,
			async handler(req, res) {
				if (!guard(req, res, 'POST')) return
				try {
					const body = await readJson(req)
					const ack = await controller.setApprovalMode(String(body.mode ?? 'onRequest'))
					sendJson(res, 200, { ok: true, ack })
				} catch (error) {
					sendFailure(req, res, error)
				}
			}
		}), 'muse-code mode route')

		webCtx.effect(() => webCtx.webServer.register({
			kind: 'exact',
			path: ROUTES.model,
			async handler(req, res) {
				if (!guard(req, res, 'POST')) return
				try {
					const body = await readJson(req)
					const snapshot = await setModel(String(body.modelId ?? ''))
					sendJson(res, 200, { ok: true, snapshot })
				} catch (error) {
					sendFailure(req, res, error, { snapshot: controller.snapshot() })
				}
			}
		}), 'muse-code model route')

		webCtx.effect(() => webCtx.webServer.register({
			kind: 'exact',
			path: ROUTES.effort,
			async handler(req, res) {
				if (!guard(req, res, 'POST')) return
				try {
					const body = await readJson(req)
					const snapshot = await setEffort(String(body.effort ?? ''))
					sendJson(res, 200, { ok: true, snapshot })
				} catch (error) {
					sendFailure(req, res, error, { snapshot: controller.snapshot() })
				}
			}
		}), 'muse-code effort route')

		webCtx.effect(() => webCtx.webServer.register({
			kind: 'exact',
			path: ROUTES.workspace,
			async handler(req, res) {
				if (!guard(req, res, 'POST')) return
				try {
					const body = await readJson(req)
					const snapshot = await setWorkspace(body?.path, body?.sessionId)
					sendJson(res, 200, { ok: true, snapshot })
				} catch (error) {
					sendFailure(req, res, error, { snapshot: panelSnapshot() })
				}
			}
		}), 'muse-code workspace route')

		// API-key surface: GET reports presence only; POST set feeds the key to
		// `muse auth set --api-key-stdin` over the child's stdin pipe (never
		// argv, never our own store — Muse keeps its credential). POST clear
		// runs `muse logout`. Both POSTs carry the usual panel-only guard.
		webCtx.effect(() => webCtx.webServer.register({
			kind: 'exact',
			path: ROUTES.auth,
			async handler(req, res) {
				if (req.method === 'POST') {
					if (!guard(req, res, 'POST')) return
					try {
						const body = await readJson(req)
						if (body.action === 'set') {
							const apiKey = typeof body.apiKey === 'string' ? body.apiKey.trim() : ''
							if (apiKey === '' || apiKey.length > 512 || /[\u0000-\u001f\u007f]/.test(apiKey)) {
								throw new MspError('密钥不能为空、不超过 512 字符且不含控制字符', -32600)
							}
							const result = await runMuseSubcommand(['auth', 'set', '--provider', 'meta', '--api-key-stdin'], apiKey + '\n')
							if (result.exitCode !== 0) {
								throw new MspError('muse auth set 失败（exit ' + String(result.exitCode) + '）：' + (result.stderr.trim() || result.stdout.trim() || '无输出'), -32000)
							}
						} else if (body.action === 'clear') {
							const result = await runMuseSubcommand(['logout'])
							if (result.exitCode !== 0) {
								throw new MspError('muse logout 失败（exit ' + String(result.exitCode) + '）：' + (result.stderr.trim() || result.stdout.trim() || '无输出'), -32000)
							}
						} else {
							throw new MspError('未知的 auth action', -32600)
						}
						sendJson(res, 200, { ok: true, status: authStatus() })
					} catch (error) {
						sendFailure(req, res, error)
					}
					return
				}
				if (!guard(req, res, 'GET')) return
				sendJson(res, 200, { ok: true, status: authStatus() })
			}
		}), 'muse-code auth route')

		webCtx.effect(() => webCtx.webServer.register({
			kind: 'exact',
			path: ROUTES.options,
			async handler(req, res) {
				if (!guard(req, res, 'POST')) return
				try {
					const body = await readJson(req)
					if (typeof body.disableSandbox !== 'boolean') { sendJson(res, 400, { ok: false, error: 'disableSandbox must be a boolean' }); return }
					const snapshot = await setDisableSandbox(body.disableSandbox)
					sendJson(res, 200, { ok: true, snapshot })
				} catch (error) {
					sendFailure(req, res, error, { snapshot: controller.snapshot() })
				}
			}
		}), 'muse-code options route')

		// Read-only sandbox diagnostics. The user clicked a button in the panel;
		// nothing here touches the Muse session, the switch or the state file.
		webCtx.effect(() => webCtx.webServer.register({
			kind: 'exact',
			path: ROUTES.sandboxCheck,
			async handler(req, res) {
				if (!guard(req, res, 'POST')) return
				if (sandboxCheckRunning) {
					sendJson(res, 409, { ok: false, error: '已有一次沙箱检测正在进行，请等它结束' })
					return
				}
				sandboxCheckRunning = true
				try {
					// Drain the (empty) JSON body so a malformed request fails
					// before a process is spawned, and a keep-alive connection
					// never stalls with an unread body.
					await readJson(req)
					const result = await runSandboxCheck()
					sendJson(res, 200, { ok: true, ...result })
				} catch (error) {
					sendFailure(req, res, error)
				} finally {
					sandboxCheckRunning = false
				}
			}
		}), 'muse-code sandbox-check route')

		// One route per path: the web server rejects a duplicate `(kind, path)`
		// pair, so the spend guard's read and its two mutations share one exact
		// route and are split on the method (the same shape the host itself
		// uses). GET is read-only; POST is guarded like every other mutation,
		// including `x-muse-code: 1`.
		webCtx.effect(() => webCtx.webServer.register({
			kind: 'exact',
			path: ROUTES.budget,
			async handler(req, res) {
				if (req.method === 'POST') {
					if (!guard(req, res, 'POST')) return
					try {
						const body = await readJson(req)
						if (body.action === 'set-cap') {
							const capUsd = Number(body.capUsd)
							if (!Number.isFinite(capUsd) || capUsd <= 0 || capUsd > 100000) {
								throw new MspError('上限必须是 0 到 100000 之间的数字', -32600)
							}
							budget.setCap(capUsd)
						} else if (body.action === 'reset') {
							if (body.confirm !== true) throw new MspError('重置需要 confirm: true', -32600)
							budget.reset()
						} else {
							throw new MspError('未知的 budget action', -32600)
						}
						const budgetSnapshot = budget.snapshot()
						broadcast({ type: 'budget', budget: budgetSnapshot })
						broadcast({ type: 'snapshot', snapshot: controller.snapshot() })
						sendJson(res, 200, { ok: true, budget: budgetSnapshot })
					} catch (error) {
						sendFailure(req, res, error)
					}
					return
				}
				if (!guard(req, res, 'GET')) return
				sendJson(res, 200, { ok: true, budget: budget.snapshot() })
			}
		}), 'muse-code budget route')
	})

	// ── model-facing tools ──────────────────────────────────────────────────

	/**
	 * Refuse a Muse operation while the switch is off.
	 * @returns {MuseController} the controller.
	 */
	function requireEnabled() {
		if (!settings.enabled || controller.session === undefined) {
			throw new MspError('Muse Code 当前是关闭状态：请让用户在输入框左侧打开「Muse Code」开关，或先调用 muse_open。', -32000)
		}
		return controller
	}

	const textOutput = {
		schema: {
			type: 'object',
			additionalProperties: false,
			required: ['text'],
			properties: { text: { type: 'string', description: '要展示给模型的文本。' } }
		},
		render: (_args, value) => [{ type: 'text', text: String(value.text).slice(0, 24_000) }]
	}

	const disposers = []

	/**
	 * Register one tool and remember its disposer.
	 * @param {object} definition - normalized tool definition.
	 */
	function addTool(definition) {
		const disposable = ctx.tools.register(definition)
		if (typeof disposable === 'function') disposers.push(disposable)
		else if (disposable !== undefined && disposable !== null && typeof disposable.dispose === 'function') disposers.push(() => disposable.dispose())
	}

	ctx.effect(() => {
		addTool({
			name: 'muse_open',
			description: '打开 Muse Code：启动（或复用）一个 Muse Code 会话，并在右侧边栏显示实时面板。用户点击开关时做的是同一件事。',
			parameters: { type: 'object', additionalProperties: false, properties: {} },
			output: textOutput,
			async execute(_args, exec) {
				const snapshot = await setEnabled(true, exec?.agent?.id)
				return { text: `Muse Code 已打开。\n会话: ${snapshot.session?.sessionId ?? '(无)'}\n模型: ${snapshot.session?.modelId ?? snapshot.modelIdPref ?? '(未知)'}\n工作区: ${snapshot.session?.workspaceRoot ?? snapshot.workspacePref ?? resolveWorkspace()}\n审批模式: ${snapshot.session?.approvalMode ?? 'onRequest'}\n面板：右侧边栏「Muse Code」。` }
			}
		})

		addTool({
			name: 'muse_status',
			description: '查看 Muse Code 的状态：开关、会话、当前回合、上下文用量、待审批与待回答的问题。审批和回答只能由用户在面板里操作，本工具只读。',
			parameters: { type: 'object', additionalProperties: false, properties: {} },
			output: textOutput,
			async execute() {
				const snapshot = controller.snapshot()
				const spend = snapshot.budget ?? budget.snapshot()
				const lines = [
					`开关: ${snapshot.enabled ? '开' : '关'}`,
					`状态: ${snapshot.status}`,
					`会话: ${snapshot.session?.sessionId ?? '(无)'}`,
					`模型: ${snapshot.session?.modelId ?? snapshot.modelIdPref ?? '(未知)'} / provider ${snapshot.session?.providerId ?? '?'}`,
					`工作区: ${snapshot.session?.workspaceRoot ?? snapshot.workspacePref ?? resolveWorkspace()}`,
					`审批模式: ${snapshot.session?.approvalMode ?? '?'}`,
					`当前回合: ${snapshot.lastTurn === null ? '(尚未运行)' : `${snapshot.lastTurn.turnId} → ${snapshot.lastTurn.terminal?.status ?? snapshot.lastTurn.terminal ?? 'running'}`}`,
					`上下文: ${snapshot.usage === null ? '(未知)' : `${snapshot.usage.usedTokens}/${snapshot.usage.windowTokens ?? '?'} tokens (${snapshot.usage.pressure})`}`,
					`花费: ${spend === undefined ? '(不可用)' : `${formatUsd(spend.spentUsd)} / ${formatUsd(spend.capUsd)}（剩余 ${formatUsd(spend.remainingUsd)}，下次调用预留 ${formatUsd(spend.reservedUsd)}，上限来源：${{ config: '插件配置（cordis.patch.yml）', panel: '面板里保存的值', ledger: '本地账本', default: '默认值 $10' }[spend.capSource] ?? spend.capSource ?? '默认'}）`}`,
					`沙箱: ${snapshot.host === null ? '(尚未启动)' : snapshot.host.sandbox === 'available' ? '可用' : `不可用${snapshot.host.sandboxReason === null ? '' : ` (${snapshot.host.sandboxReason})`}`}`,
					`无沙箱模式: ${snapshot.disableSandbox ? '已开启（危险，仅用户可在面板切换）' : '关闭'}`,
					`推理档位: ${snapshot.effort ?? snapshot.session?.reasoningEffort ?? '(host 默认)'}${snapshot.effortPref !== null && snapshot.effortPref !== undefined && snapshot.effortPref !== (snapshot.effort ?? snapshot.session?.reasoningEffort) ? `（偏好 ${snapshot.effortPref}，下次会话生效）` : ''}`,
					`API 密钥: ${authStatus().envKeyPresent ? '环境变量 META_API_KEY 已设置' : authStatus().stored ? '已保存（muse auth）' : '未保存（当前用账号登录；可在面板里粘贴密钥）'}`
				]
				if (snapshot.host !== null && snapshot.host.sandbox !== 'available' && !snapshot.disableSandbox) {
					lines.push('注意: Muse 在本机无法启用沙箱，shell 工具会失败。用户在面板里可以点「检测沙箱」运行只读的 `muse sandbox windows check`，开启「无沙箱模式」，或先运行 `muse sandbox windows setup` 修复。')
				}
				if (snapshot.lastError !== null) lines.push(`最近错误: ${snapshot.lastError}`)
				if (spend !== undefined && spend.locked === true) lines.push(`花费锁定: ${spend.lockedReason ?? '已达到花费上限'}`)
				if (snapshot.approvals.length > 0) {
					lines.push(`待审批 ${snapshot.approvals.length} 条（只能由用户在面板里决定）:`)
					for (const approval of snapshot.approvals) lines.push(`- ${approval.toolName}: ${describeSubject(approval.subject)}`)
				}
				if (snapshot.questions.length > 0) {
					lines.push(`待回答 ${snapshot.questions.length} 条（只能由用户在面板里回答）:`)
					for (const question of snapshot.questions) {
						for (const item of question.questions) lines.push(`- ${item.header ?? ''} ${item.question}`.trim())
					}
				}
				return { text: lines.join('\n') }
			}
		})

		addTool({
			name: 'muse_prompt',
			description: '把一条任务发给 Muse Code 会话并开始一个新回合。同一个会话会实时同步到右侧边栏面板；用 muse_read 读取它返回的内容。',
			parameters: {
				type: 'object',
				additionalProperties: false,
				required: ['text'],
				properties: {
					text: { type: 'string', description: '发给 Muse Code 的完整任务描述。' },
					steer: { type: 'boolean', description: '为 true 时把内容插入正在运行的回合（steer），而不是排队等下一个回合。' }
				}
			},
			output: textOutput,
			async execute(args) {
				if (busy) throw new MspError('Muse 正在应用更改，请稍候再发送。', -32000)
				const live = requireEnabled()
				const ack = await live.prompt(String(args.text ?? ''), { steer: args.steer === true })
				return { text: `已提交给 Muse Code。\ncommandId: ${ack.commandId}\nturnId: ${ack.turnId}\ndisposition: ${ack.disposition}\n\n用 muse_read 查看 Muse 的回复（面板会自动刷新）。` }
			}
		})

		addTool({
			name: 'muse_read',
			description: '读取 Muse Code 会话最近的对话：用户消息、Muse 回复、工具调用、终端输出。用于在聊天里跟进 Muse 的进展。',
			parameters: {
				type: 'object',
				additionalProperties: false,
				properties: {
					limit: { type: 'number', description: '返回最后多少条，默认 40，最多 200。' },
					kinds: { type: 'string', description: '可选，只看这些类型，逗号分隔：userMessage,agentMessage,toolCall,userShell,reasoning。' }
				}
			},
			output: textOutput,
			async execute(args) {
				const live = requireEnabled()
				const status = live.status === 'running' ? '（Muse 正在运行）' : '（Muse 空闲）'
				return { text: `${status}\n` + live.transcriptText({ limit: Number(args.limit ?? 40), kinds: args.kinds }) }
			}
		})

		addTool({
			name: 'muse_interrupt',
			description: '打断 Muse Code 当前正在运行的回合（相当于在面板里点停止）。',
			parameters: { type: 'object', additionalProperties: false, properties: {} },
			output: textOutput,
			async execute() {
				const live = requireEnabled()
				const ack = await live.interrupt()
				if (ack.interrupted === false && typeof ack.note === 'string') {
					return { text: `没有打断：${ack.note}\nturnId: ${ack.turnId ?? '(无)'}\nstatus: ${ack.status}` }
				}
				return { text: `已发送打断请求。\nturnId: ${ack.turnId}\nstatus: ${ack.status}` }
			}
		})

		return () => {
			for (let index = disposers.length - 1; index >= 0; index -= 1) {
				try { disposers[index]() } catch { /* already gone */ }
			}
			disposers.length = 0
		}
	}, 'muse-code tools')

	ctx.effect(() => async () => {
		shuttingDown = true
		await controller.stop()
		for (const res of clients) {
			try { res.end() } catch { /* closed */ }
		}
		clients.clear()
	}, 'muse-code shutdown')

	// Restore the switch after a restart, without blocking plugin start-up.
	// Requests that arrive while this runs wait for `restored` (see
	// `waitForRestore`), so the persisted value can never overwrite a change the
	// user made in the meantime.
	void loadState().then(async (persisted) => {
		if (desktop) {
			// A previous explicit choice can be offered again. Never start the
			// CLI on launch or inherit a DSH workspace / process.cwd().
			const selected = desktop.workspace ?? persisted.workspacePinned
			persisted.enabled = false
			persisted.workspacePinned = desktop.validWorkspace(selected) ? selected : undefined
			persisted.workspace = persisted.workspacePinned
		}
		settings.enabled = persisted.enabled
		settings.disableSandbox = persisted.disableSandbox
		settings.workspace = persisted.workspace
		settings.workspacePinned = persisted.workspacePinned
		settings.modelId = persisted.modelId
		settings.effort = persisted.effort
		controller.disableSandbox = persisted.disableSandbox
		controller.modelId = persisted.modelId
		controller.effortPref = persisted.effort
		controller.workspaceOverride = settings.workspacePinned ?? settings.workspace
		if (persisted.enabled && budget.locked === true) {
			// A restart must not resurrect a session that already burned through
			// the cap: keep the switch off and push the locked snapshot so the
			// panel shows the lock and its unlock controls.
			settings.enabled = false
			await saveState(settings)
			logger?.warn?.('muse-code: spend cap locked; not restarting')
			broadcast({ type: 'snapshot', snapshot: controller.snapshot() })
			return
		}
		if (persisted.enabled) {
			try {
				settings.enabled = true
				if (controller.session === undefined) {
					controller.workspaceOverride = await resolveWorkspaceFor(undefined)
				}
				await controller.start()
				stopHandled = false
				logger?.info?.('muse-code: restored enabled state')
			} catch (error) {
				settings.enabled = false
				logger?.warn?.('muse-code: could not restore enabled state: ' + describe(error))
			}
		}
	}).finally(() => {
		loading = false
		markRestored()
		broadcast({ type: 'snapshot', snapshot: panelSnapshot() })
	})
	return restored
}

/**
 * Turn anything into a short message.
 * @param {unknown} error - caught value.
 * @returns {string} message text.
 */
function describe(error) {
	return error instanceof Error ? error.message : String(error)
}
