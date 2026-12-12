/**
 * The Muse Code session as DeepSeek Harness sees it.
 *
 * One controller owns one `muse serve` child and one MSP session: it starts the
 * session on demand, folds the view stream into a small transcript, keeps the
 * pending approvals / user questions that the panel renders, and exposes the
 * operations chat tools and the panel both call. Approvals and answers are
 * only ever *decided* by the browser panel — the tools can read them but never
 * resolve them.
 *
 * @module dsh-muse-code/controller
 */

import { MspConnection, MspError, resolveMuseLaunch, uuidv7 } from './msp.js'
import { createCore } from './core.js'

// The stateless formatting operations share one instance. Live controllers
// each own their own transcript, cursors and settled-request memory.
const format = createCore('session')
const limits = format('limits')
export const EFFORT_TIERS = Object.freeze(limits.efforts)
export const MAX_TOOL_TEXT = limits.maxToolText

export function describeSubject(subject) {
	return format('subject', subject)
}

export function renderItemLine(item) {
	return format('render', item)
}

/**
 * One live Muse session plus its folded transcript.
 */
export class MuseController {
	#call = createCore('session')
	#itemCache

	// Streaming only invalidates this projection. Neither text deltas nor
	// muse_read materialise the complete transcript on the JavaScript side.
	get items() { return this.#itemCache ??= this.#call('items') }
	get index() { return new Map(this.items.map(item => [item.itemId, item])) }
	get loadStatus() { return this.#call('view').loadStatus ?? undefined }
	get attention() { return this.#call('view').attention }
	get usage() { return this.#call('view').usage ?? undefined }
	get lastTurn() { return this.#call('view').lastTurn ?? undefined }
	get viewCursor() { return this.#call('view').viewCursor ?? undefined }

	/**
	 * @param {object} options - wiring.
	 * @param {(spec: object) => object} options.spawn - `ctx.subprocess.spawn`.
	 * @param {object} options.logger - host logger.
	 * @param {() => string} options.resolveWorkspace - the workspace root to open the session in.
	 * @param {(event: object) => void} options.emit - fan-out to the panel stream.
	 * @param {string} [options.approvalMode] - MSP approval mode, default `onRequest`.
	 * @param {string} [options.modelId] - optional model override.
	 * @param {string} [options.effort] - reasoning-effort tier applied as the session default right after start.
	 * @param {boolean} [options.disableSandbox] - launch the host with `--disable-sandbox`.
	 * @param {(reason: string) => void} [options.onStopped] - called once when the host
	 *   exits or the session unloads without the user having pressed stop.
	 * @param {object} [options.budget] - optional `SpendGuard`; when present every
	 *   start and every prompt is refused once the spend cap is reached, and the
	 *   session is torn down as soon as a completed call crosses it.
	 * @param {{argv: string[]}} [options.launch] - launch plan override; tests use
	 *   it to point the controller at a fake `muse serve`.
	 */
	constructor({ spawn, logger, resolveWorkspace, emit, approvalMode = 'onRequest', modelId, effort, disableSandbox = false, onStopped, budget, launch }) {
		this.spawn = spawn
		this.logger = logger
		this.resolveWorkspace = resolveWorkspace
		this.emitEvent = emit
		this.onStopped = onStopped ?? (() => {})
		this.approvalMode = approvalMode
		this.modelId = modelId
		/** Reasoning-effort tier applied to each new session (undefined = host default). */
		this.effortPref = effort === undefined || effort === '' ? undefined : effort
		/** Standing session-default tier once known (set from our calls/notifications). */
		this.effort = undefined
		this.disableSandbox = disableSandbox
		/** Optional spend guard (`lib/budget.js`); undefined when the host has none. */
		this.budget = budget
		/** Launch plan override, mostly for the fake-server tests. */
		this.launch = launch
		/** True while the spend cap is tearing this session down. */
		this.enforcing = false
		this.workspaceOverride = undefined
		this.host = undefined
		this.connection = undefined
		this.enabled = false
		this.starting = undefined
		this.pendingPrompts = 0
		this.session = undefined
		/** Turn state: `starting` | `idle` | `running` | `off` | `error`. */
		this.status = 'off'
		/** True while the user's stop is driving the shutdown. */
		this.stopping = false
		/** Guards the one-shot `onStopped` handoff. */
		this.stopNotified = false
		/** True when the session unloaded and needs a restart. */
		this.needsRestart = false
		this.approvals = new Map()
		this.questions = new Map()
		this.lastError = undefined
	}

	/** @returns {object} the panel-facing snapshot. */
	snapshot() {
		const budget = this.budget?.snapshot() ?? null
		return {
			enabled: this.enabled,
			status: this.status,
			...this.#call('view'),
			needsRestart: this.needsRestart,
			session: this.session === undefined ? null : {
				sessionId: this.session.sessionId,
				modelId: this.session.modelId,
				providerId: this.session.providerId,
				status: this.session.status,
				workspaceRoot: this.session.workspaceRoot,
				approvalMode: this.session.approvalMode?.mode,
				turnCount: this.session.turnCount,
				reasoningEffort: this.effort ?? null
			},
			items: this.items,
			approvals: [...this.approvals.values()],
			questions: [...this.questions.values()],
			// Once the user restores the budget, only the restart action remains.
			lastError: this.enforcing && budget?.locked === false ? null : this.lastError ?? null,
			// Preferences that apply to the *next* session (panel selectors show
			// these while the switch is off): the requested model and workspace.
			modelIdPref: this.modelId ?? null,
			workspacePref: this.workspaceOverride ?? this.session?.workspaceRoot ?? null,
			// Standing reasoning-effort default (null = host default, never set
			// by us) and the persisted preference applied at each start.
			effort: this.effort ?? null,
			effortPref: this.effortPref ?? null,
			host: this.host === undefined ? null : {
				version: this.host.serverInfo?.version ?? null,
				platformFamily: this.host.platformFamily ?? null,
				sandbox: this.host.sandboxAvailability ?? null,
				sandboxReason: this.host.sandboxUnavailableReason ?? null,
				schemaVersion: this.host.schema?.version ?? null,
				schemaFingerprint: this.host.schema?.fingerprint ?? null
			},
			disableSandbox: this.disableSandbox,
			budget
		}
	}

	/**
	 * Emit one event to the panel stream.
	 * @param {object} event - `{type, ...}` payload.
	 */
	#emit(event) {
		try {
			this.emitEvent(event)
		} catch (error) {
			this.logger?.warn?.('muse-code: emit failed: ' + String(error?.message ?? error))
		}
	}

	/**
	 * Start the host child and open one session.
	 * @returns {Promise<object>} the panel snapshot.
	 */
	async start() {
		if (this.enabled && this.session !== undefined) return this.snapshot()
		if (this.starting !== undefined) return this.starting
		this.starting = this.#start().finally(() => { this.starting = undefined })
		return this.starting
	}

	/** @returns {Promise<object>} the started snapshot. */
	async #start() {
		if (this.budget?.locked === true) {
			throw new MspError('花费上限已锁定：' + (this.budget.snapshot().lockedReason ?? '已达上限') + '。请在面板里提高上限或重置花费记录。', -32000, { budgetReason: 'locked' })
		}
		// `session/closed` and `session/statusChanged: notLoaded` turn the switch
		// off but deliberately leave the child running, so reopening the panel can
		// reuse it. Starting a new session therefore has to retire the previous
		// child first: otherwise the old process becomes an orphan whose late exit
		// would overwrite the new session's state. Retiring happens after the
		// budget gate so a refused start never kills a live connection.
		if (this.connection !== undefined) await this.#retire()
		this.enforcing = false
		this.status = 'starting'
		this.lastError = undefined
		this.stopping = false
		this.stopNotified = false
		this.needsRestart = false
		this.effort = undefined
		this.#call('detach')
		this.#emit({ type: 'status', status: this.status })
		const launch = this.launch ?? resolveMuseLaunch()
		const workspace = this.workspaceOverride ?? this.resolveWorkspace()
		try {
			const connection = new MspConnection({
				spawn: this.spawn,
				cwd: workspace,
				argv: [...launch.argv, '--provider', 'meta', '--trust-workspace', ...(this.disableSandbox ? ['--disable-sandbox'] : [])],
				logger: this.logger,
				// Every callback is bound to the connection it belongs to and
				// ignored once that connection is no longer the active one. A late
				// frame or a late `done` from a retired child must never fold into
				// (or tear down) the session that replaced it.
				onNotification: (method, params) => {
					if (this.connection !== connection) return
					this.#onNotification(method, params)
				},
				onServerRequest: (method, params) => {
					if (this.connection !== connection) return {}
					return this.#onServerRequest(method, params)
				},
				onExit: (code) => {
					if (this.connection !== connection) return
					this.connection = undefined
					const wasStopping = this.stopping
					this.stopping = false
					this.session = undefined
					this.status = 'off'
					this.enabled = false
					this.#detachView()
					if (wasStopping) {
						// A user-initiated stop: no failure text, just the state change.
						// `lastError` is left untouched (stop() clears it up front).
						this.#emit({ type: 'status', status: 'off' })
						this.#emit({ type: 'snapshot', snapshot: this.snapshot() })
						return
					}
					this.lastError = `Muse Code 进程已退出（code ${String(code)}）`
					this.#notifyStopped(this.lastError)
					this.#emit({ type: 'status', status: 'off', error: this.lastError })
					this.#emit({ type: 'snapshot', snapshot: this.snapshot() })
				}
			})
			this.connection = connection
			const init = await connection.connect()
			this.host = init
			this.logger?.info?.('muse-code: host ready ' + JSON.stringify(init?.serverInfo ?? {}))
			if (init?.sandboxAvailability === 'unavailable') {
				this.logger?.warn?.('muse-code: Muse cannot enforce its sandbox on this host; shell tools will fail unless the user enables the unsandboxed mode')
			}
			const started = await connection.request('session/start', {
				commandId: uuidv7(),
				workspaceRoot: workspace,
				approvalMode: this.approvalMode,
				...(this.modelId === undefined ? {} : { modelId: this.modelId })
			}, { timeoutMs: 120_000 })
			this.session = started?.session
			this.#call('start', { viewCursor: started?.viewCursor, status: this.session?.status })
			this.#itemCache = undefined
			this.status = 'idle'
			this.enabled = true
			this.approvals.clear()
			this.questions.clear()
			const verdict = this.#budgetPreflight()
			if (verdict !== undefined && verdict.allowed !== true) {
				// The session itself came up, but the guard refuses to spend on it:
				// publish and (for a spend lock) tear down in the background. Never
				// throw here, because the caller would then mistake a live session
				// for a failed start and the child would be orphaned.
				this.#applyBudgetVerdict(verdict)
			} else if (this.effortPref !== undefined) {
				// Apply the persisted effort tier as the standing session default.
				// Best-effort: an older host without the method must not fail the
				// whole start over a preference.
				try {
					await this.setReasoningEffort(this.effortPref)
				} catch (error) {
					this.logger?.warn?.('muse-code: could not apply reasoning effort ' + this.effortPref + ': ' + String(error?.message ?? error))
				}
			}
			this.#emit({ type: 'status', status: this.status })
			this.#emit({ type: 'snapshot', snapshot: this.snapshot() })
			return this.snapshot()
		} catch (error) {
			this.stopping = true
			this.lastError = error instanceof Error ? error.message : String(error)
			this.status = 'error'
			this.enabled = false
			this.session = undefined
			this.#detachView()
			await this.#teardown()
			// Nothing observed the forced stop, so the flag must not stay armed:
			// the next session/closed on a live connection would otherwise be read
			// as a user stop.
			this.stopping = false
			this.#emit({ type: 'status', status: this.status, error: this.lastError })
			throw error
		}
	}

	/**
	 * Hand the one-shot "the session is gone" signal to the host wiring.
	 * @param {string} reason - short human reason.
	 */
	#notifyStopped(reason) {
		if (this.stopNotified) return
		this.stopNotified = true
		this.enabled = false
		this.needsRestart = true
		try {
			this.onStopped(reason)
		} catch (error) {
			this.logger?.warn?.('muse-code: onStopped handler failed: ' + String(error?.message ?? error))
		}
	}

	/** Close the session and the child. */
	async stop() {
		const connection = this.connection
		const session = this.session
		this.stopping = true
		this.connection = undefined
		this.session = undefined
		this.enabled = false
		this.host = undefined
		this.status = 'off'
		this.lastError = undefined
		this.#detachView()
		this.needsRestart = false
		this.#emit({ type: 'status', status: 'off' })
		this.#emit({ type: 'snapshot', snapshot: this.snapshot() })
		if (connection === undefined) {
			this.stopping = false
			return
		}
		try {
			if (session !== undefined) {
				await connection.request('session/leave', { sessionId: session.sessionId, commandId: uuidv7() }, { timeoutMs: 10_000 })
			}
		} catch {
			/* leaving is best effort */
		}
		await connection.stop()
		// `stop()` detached the connection, so its `onExit` will never run and
		// reset the flag; reset it here to keep `this.stopping` from staying armed.
		this.stopping = false
	}

	/** Drop the child without a graceful leave (used on failed starts). */
	async #teardown() {
		const connection = this.connection
		this.connection = undefined
		if (connection !== undefined) await connection.stop()
	}

	/**
	 * Stop the child a previous session left behind before a restart.
	 *
	 * The connection is detached from the controller first, so nothing it
	 * reports while it drains (including its exit) can reach the new session.
	 * A failure here is logged and ignored: refusing to start because an old
	 * child could not be killed would be worse than a lingering process.
	 *
	 * @returns {Promise<void>} resolves once the old child was asked to stop.
	 */
	async #retire() {
		const connection = this.connection
		this.connection = undefined
		if (connection === undefined) return
		this.logger?.debug?.('muse-code: retiring the previous host before a restart')
		try {
			await connection.stop()
		} catch (error) {
			this.logger?.warn?.('muse-code: could not stop the previous host: ' + String(error?.message ?? error))
		}
	}

	/**
	 * Start one turn.
	 * @param {string} text - prompt text.
	 * @param {object} [options] - turn knobs.
	 * @param {boolean} [options.steer] - steer the running turn instead of queueing.
	 * @returns {Promise<object>} the turn ack.
	 */
	async prompt(text, { steer = false } = {}) {
		const value = String(text ?? '').trim()
		if (value === '') throw new MspError('提示词不能为空', -32602)
		if (this.session === undefined) await this.start()
		const verdict = this.#budgetPreflight()
		if (verdict !== undefined && verdict.allowed !== true) {
			this.#applyBudgetVerdict(verdict)
			throw new MspError(verdict.reasonMessage, -32000, { budgetReason: verdict.reasonCode })
		}
		const connection = this.#connection()
		this.pendingPrompts += 1
		try {
			const result = await connection.request('turn/start', {
				commandId: uuidv7(),
				sessionId: this.session.sessionId,
				input: [{ type: 'text', text: value }],
				ifBusy: steer ? 'steer' : 'queue'
			}, { timeoutMs: 120_000 })
			this.#emit({ type: 'prompt-ack', ack: result })
			return result
		} finally {
			this.pendingPrompts -= 1
		}
	}

	/**
	 * Restart the session in place with a new model and/or workspace.
	 *
	 * This is the mechanism behind the panel's model picker and behind
	 * opening Muse from a different DSH session's project: `session/start`
	 * takes the model and workspace only once, so changing either means a
	 * fresh session (the Muse-side transcript history is cleared, the spend
	 * ledger is untouched). Refused while a turn runs or while approvals /
	 * questions are pending — those belong to the live session and must be
	 * settled by the user first, never silently dropped. A `modelId` of
	 * `''` clears the preference (Muse's own default model applies).
	 *
	 * @param {object} [options] - restart knobs.
	 * @param {string} [options.modelId] - model for the new session; omit to keep the current preference.
	 * @param {string} [options.workspace] - workspace root for the new session.
	 * @returns {Promise<object>} the restarted snapshot.
	 */
	async restart({ modelId, workspace } = {}) {
		if (this.status === 'running' || this.pendingPrompts > 0) {
			throw new MspError('Muse 正在运行回合，无法切换模型/工作区：请先在面板点「停止」或等回合结束。', -32000)
		}
		if (this.approvals.size > 0 || this.questions.size > 0) {
			throw new MspError('还有待审批/待回答的问题未处理，无法切换模型/工作区：请先在面板里处理完它们。', -32000)
		}
		if (modelId !== undefined) this.modelId = modelId === '' ? undefined : String(modelId)
		if (typeof workspace === 'string' && workspace !== '') this.workspaceOverride = workspace
		await this.stop()
		return this.start()
	}

	/**
	 * Switch the model. Live sessions use MSP `session/setModel` (durable,
	 * applies at the next model-call boundary, transcript preserved); older
	 * hosts without the method fall back to a restart. Clearing the model
	 * (`''`) has no live spelling, so it always restarts into the host default.
	 * After a live switch the spend guard re-reserves for the new model and
	 * may lock+tear down exactly like a usage report would.
	 * @param {string} modelId - catalog or custom model id; '' clears the preference.
	 * @returns {Promise<object>} the resulting snapshot.
	 */
	async setModel(modelId) {
		const value = typeof modelId === 'string' ? modelId.trim() : ''
		this.modelId = value === '' ? undefined : value
		if (this.session === undefined || value === '') {
			if (this.session === undefined) return this.snapshot()
			return this.restart({ modelId: value })
		}
		try {
			const connection = this.#connection()
			await connection.request('session/setModel', {
				commandId: uuidv7(),
				sessionId: this.session.sessionId,
				model: { modelId: value }
			}, { timeoutMs: 30_000 })
		} catch (liveError) {
			// A running turn keeps the old model under setModel; restart would
			// refuse it, so surface the live-switch failure as-is in that case.
			if (this.status === 'running') throw liveError
			this.logger?.warn?.('muse-code: session/setModel failed, restarting instead: ' + String(liveError?.message ?? liveError))
			return this.restart({ modelId: value })
		}
		if (this.session !== undefined) this.session.modelId = value
		const verdict = this.#budgetPreflight()
		if (verdict !== undefined && verdict.allowed !== true) this.#applyBudgetVerdict(verdict)
		this.#emit({ type: 'snapshot', snapshot: this.snapshot() })
		return this.snapshot()
	}

	/**
	 * Set the standing reasoning-effort default for this session (and remember
	 * it as the preference for the next one). Applies to turns launched after
	 * admission; a running turn keeps its resolved options.
	 * @param {string} tier - one of {@link EFFORT_TIERS}.
	 * @returns {Promise<object>} the resulting snapshot (or the ack when offline-only pref).
	 */
	async setReasoningEffort(tier) {
		if (!EFFORT_TIERS.includes(tier)) {
			throw new MspError('未知的推理档位：' + String(tier) + '（应为 ' + EFFORT_TIERS.join('/') + '）', -32602)
		}
		this.effortPref = tier
		if (this.session === undefined) return this.snapshot()
		const connection = this.#connection()
		const ack = await connection.request('session/setReasoningEffort', {
			commandId: uuidv7(),
			sessionId: this.session.sessionId,
			reasoningEffort: tier
		}, { timeoutMs: 30_000 })
		this.effort = tier
		this.#emit({ type: 'snapshot', snapshot: this.snapshot() })
		return ack
	}

	/**
	 * Interrupt the running turn (the "stop" gesture). When no turn is
	 * running this is a harmless no-op that says so, instead of sending a
	 * turn-less interrupt the host would reject.
	 * @returns {Promise<object>} the interrupt ack, or a friendly no-op note.
	 */
	async interrupt() {
		if (this.session === undefined) throw new MspError('Muse Code 会话尚未启动', -32000)
		const turnId = this.lastTurn?.turnId
		if (this.status !== 'running') {
			return { turnId: turnId ?? null, status: this.status, interrupted: false, note: '当前没有运行中的回合，无需打断。' }
		}
		const connection = this.#connection()
		const result = await connection.request('turn/interrupt', {
			commandId: uuidv7(),
			sessionId: this.session.sessionId,
			...(turnId === undefined ? {} : { turnId })
		}, { timeoutMs: 30_000 })
		return result
	}

	/**
	 * Resolve one pending approval. Only the panel calls this.
	 * @param {object} input - decision.
	 * @param {string} input.approvalId - approval to decide.
	 * @param {string} input.choiceId - one of the offered choices.
	 * @param {string} input.requirementId - the requirement stage the panel saw.
	 * @param {string} [input.feedback] - denial guidance.
	 * @returns {Promise<object>} the decide ack.
	 */
	async decide({ approvalId, choiceId, requirementId, feedback }) {
		if (this.session === undefined) throw new MspError('Muse Code 会话尚未启动', -32000)
		const connection = this.#connection()
		return connection.request('approval/decide', {
			sessionId: this.session.sessionId,
			approvalId,
			choiceId,
			requirementId,
			commandId: uuidv7(),
			...(feedback === undefined || feedback === '' ? {} : { feedback })
		}, { timeoutMs: 30_000 })
	}

	/**
	 * Answer one pending user-input prompt. Only the panel calls this.
	 * @param {object} input - answers.
	 * @param {string} input.userInputId - prompt id.
	 * @param {Array<object>} input.answers - one answer per question.
	 * @returns {Promise<object>} the answer ack.
	 */
	async answer({ userInputId, answers }) {
		if (this.session === undefined) throw new MspError('Muse Code 会话尚未启动', -32000)
		const connection = this.#connection()
		return connection.request('userInput/answer', {
			sessionId: this.session.sessionId,
			userInputId,
			answers,
			commandId: uuidv7()
		}, { timeoutMs: 30_000 })
	}

	/**
	 * Select a preconfigured approval mode. A user-only action.
	 * @param {string} mode - `allowAll` | `promptUnmatched` | `onRequest` | `denyUnmatched`.
	 * @returns {Promise<object>} the mode ack.
	 */
	async setApprovalMode(mode) {
		if (this.session === undefined) throw new MspError('Muse Code 会话尚未启动', -32000)
		const connection = this.#connection()
		const ack = await connection.request('session/setApprovalMode', {
			sessionId: this.session.sessionId,
			commandId: uuidv7(),
			mode
		}, { timeoutMs: 30_000 })
		// Fold the effective mode back immediately: the ack carries it, and
		// the panel (which highlights the standing mode) must not wait for —
		// or miss — the audit notification. Without this the buttons looked
		// dead: the switch succeeded but the snapshot kept the startup mode.
		if (this.session !== undefined && ack?.effectiveMode?.mode !== undefined) {
			this.session.approvalMode = ack.effectiveMode
		}
		if (this.session !== undefined) this.#emit({ type: 'snapshot', snapshot: this.snapshot() })
		return ack
	}

	/**
	 * The current connection or a clear error.
	 * @returns {MspConnection} live connection.
	 */
	#connection() {
		if (this.connection === undefined || !this.connection.alive) {
			throw new MspError('Muse Code 连接已断开', -32000)
		}
		return this.connection
	}

	/**
	 * Ask the spend guard whether one more call may start.
	 *
	 * The raw `reserveFor()` answer is handed to `evaluate()` on purpose: a
	 * `null` reserve means "the catalog cannot price this call", and it has to
	 * reach the guard as `catalog-missing`. Going through `snapshot()` would
	 * flatten that `null` into a `0` and silently allow the call.
	 *
	 * @returns {object | undefined} the verdict, or `undefined` without a guard.
	 */
	#budgetPreflight() {
		if (this.budget === undefined) return undefined
		const modelId = this.session?.modelId ?? this.modelId
		const reserveUsd = this.budget.reserveFor(modelId)
		// evaluate updates the standing reserve atomically with the verdict.
		return this.budget.evaluate(reserveUsd)
	}

	/**
	 * Start the one-shot budget shutdown. Repeated calls inside one session are
	 * ignored; `#start()` clears the flag when a new session comes up.
	 */
	#enforceBudgetLock() {
		if (this.budget === undefined || this.enforcing) return
		this.enforcing = true
		void this.#stopForBudget()
	}

	/**
	 * React to a preflight the guard did not allow.
	 *
	 * A spend or ledger lock is terminal for this session: latch it and tear the
	 * child down. A missing model catalog is different — the guard cannot price
	 * the next call, so the call is refused, but nothing is latched and the child
	 * stays up; the contract asks for fail-closed refusal there, not for a lock
	 * that would need a manual reset once the catalog is back.
	 *
	 * @param {object} verdict - a verdict whose `allowed` is not `true`.
	 */
	#applyBudgetVerdict(verdict) {
		if (verdict.reasonCode === 'catalog-missing') {
			this.logger?.warn?.('muse-code: spend guard cannot price the next call: ' + String(verdict.reasonMessage))
			this.#emit({ type: 'budget', budget: this.budget.snapshot() })
			return
		}
		this.budget.lock(verdict.reasonCode)
		this.#emit({ type: 'budget', budget: this.budget.snapshot() })
		this.#enforceBudgetLock()
	}

	/**
	 * Tear the session down after the cap was hit: interrupt (best effort),
	 * stop the child, then publish the reason.
	 *
	 * `stop()` clears `lastError` and emits its own status, so the failure text
	 * has to be set *after* it returns and published again — otherwise the panel
	 * would show a clean "off" for a session that was killed by the cap.
	 *
	 * @returns {Promise<void>} resolves once the panel was told.
	 */
	async #stopForBudget() {
		const reason = this.budget.snapshot().lockedReason ?? '已达到花费上限'
		this.logger?.warn?.('muse-code: spend cap locked: ' + String(reason))
		try {
			await this.interrupt()
		} catch {
			/* the turn may already be over */
		}
		try {
			await this.stop()
		} catch {
			/* 尽力关停 */
		}
		this.needsRestart = true
		this.lastError = '花费上限已触发：' + String(reason) + ' Muse Code 已强制停止，不会再发起任何模型调用。'
		this.#emit({ type: 'status', status: 'off', error: this.lastError })
		this.#emit({ type: 'snapshot', snapshot: this.snapshot() })
	}

	#detachView() {
		this.#call('detach')
		this.approvals.clear()
		this.questions.clear()
	}

	/** Translate the reducer's changes into the public host Maps and SSE. */
	#publish(events = []) {
		for (const event of events) {
			switch (event.type) {
				case 'item':
				case 'delta':
					this.#itemCache = undefined
					break
				case 'approval':
					this.approvals.set(event.approval.approvalId, event.approval)
					break
				case 'approval-resolved':
					this.approvals.delete(event.approvalId)
					break
				case 'question':
					this.questions.set(event.question.userInputId, event.question)
					break
				case 'question-settled':
					this.questions.delete(event.userInputId)
					break
			}
			this.#emit(event)
		}
	}

	/** Apply an MSP notification, keeping process and ledger effects in Node. */
	#onNotification(method, params) {
		// The cumulative report is exclusively for the guard. The session
		// reducer only needs its cursor, if the notification carries one.
		if (method === 'session/tokenUsage') {
			if (this.budget !== undefined && params.cumulative !== undefined) {
				this.#account(this.budget.recordUsage({
					sessionId: params.sessionId ?? this.session?.sessionId,
					cumulative: params.cumulative,
					usage: params.usage,
					modelId: params.modelId ?? this.session?.modelId
				}))
			}
			if (typeof params.viewCursor === 'string') this.#call('notice', { method, params: { viewCursor: params.viewCursor } })
			return
		}

		let change
		try {
			change = this.#call('notice', {
				method, params, now: Date.now(),
				previous: method === 'approval/updated' ? this.approvals.get(params.approvalId) : undefined,
				mode: method === 'session/approvalModeChanged' ? this.session?.approvalMode : undefined
			})
			if (change.status !== undefined) this.status = change.status
			if (change.session !== undefined && this.session !== undefined) Object.assign(this.session, change.session)
		} finally {
			// A completed turn can be the only usage report. Even a malformed
			// display field in the same frame must not suppress that charge.
			if (this.budget !== undefined && method === 'turn/completed') {
				this.#account(this.budget.recordTurnUsage({
					sessionId: params.sessionId ?? this.session?.sessionId,
					usage: params.usage,
					modelId: this.session?.modelId,
					turnId: params.turnId
				}))
			}
		}
		if (change.session?.modelId !== undefined) {
			this.modelId = change.session.modelId
			this.#account() // Re-price changes made by another client too.
		}
		if (change.effort !== undefined) this.effort = change.effort
		if (change.unload) {
			this.session = undefined
			this.enabled = false
			this.needsRestart = true
			this.approvals.clear()
			this.questions.clear()
			if (change.closed && !this.stopping) this.#notifyStopped('Muse Code 会话已被关闭')
		}
		if (change.backfill) void this.#backfillPending(params)
		this.#publish(change.events)
		if (change.snapshot) this.#emit({ type: 'snapshot', snapshot: this.snapshot() })
	}

	#account(recorded) {
		if (recorded?.changed) this.#emit({ type: 'budget', budget: recorded.snapshot })
		if (this.enforcing) return
		const verdict = this.#budgetPreflight()
		if (verdict !== undefined && verdict.allowed !== true) this.#applyBudgetVerdict(verdict)
	}

	/** Only acknowledge presentation. Decisions must come from the panel. */
	#onServerRequest(method, params) {
		if (method === 'approval/request' || method === 'userInput/request') this.#onNotification(method, params)
		return {}
	}

	/** A partial approval after a gap needs the authoritative pending list. */
	async #backfillPending(params) {
		const sessionId = params.sessionId ?? this.session?.sessionId
		const connection = this.connection
		if (sessionId === undefined || !connection?.alive) return
		try {
			const result = await connection.request('approval/listPending', { sessionId }, { timeoutMs: 15_000 })
			// A late list cannot populate the next session or overwrite newer cards.
			if (this.connection !== connection || this.session?.sessionId !== sessionId) return
			const change = this.#call('pending', {
				result, params, now: Date.now(),
				approvals: [...this.approvals.keys()], questions: [...this.questions.keys()]
			})
			this.#publish(change.events)
		} catch (error) {
			this.logger?.warn?.('muse-code: approval/listPending failed: ' + String(error?.message ?? error))
		}
	}

	/** Render only the selected transcript lines for a chat tool. */
	transcriptText({ limit = 40, kinds } = {}) {
		return this.#call('text', { limit: Number(limit), kinds })
	}
}
