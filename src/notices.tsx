import { useState } from 'react'
import { GlassActionButton } from '../vendor/liquid-glass/glass-action-button'
import { GlassButton } from '../vendor/liquid-glass/glass-button'
import { GlassSlideToConfirm } from '../vendor/liquid-glass/glass-slide-to-confirm'
import { BASE, post, useSnapshot } from './store'

/**
 * One readable line for an approval subject.
 * @param {object} subject - `ApprovalSubject`.
 * @returns {string} label.
 */
function subjectText(subject: any) {
	if (subject === undefined || subject === null) return '未知操作'
	const what = subject.kind === 'shell'
		? subject.command
		: subject.kind === 'fileAccess'
			? subject.path
			: subject.kind === 'network'
				? [subject.host, subject.port].filter((part: any) => part !== undefined).join(':')
				: subject.target ?? subject.toolName ?? subject.path ?? ''
	return String(what ?? subject.kind ?? '')
}

/**
 * The approval card: the only place a Muse approval can be decided.
 * @param {object} props - approval record.
 * @returns {object} React element.
 */
export function ApprovalCard({ approval }: any) {
	const [busy, setBusy] = useState('')
	const [error, setError] = useState('')
	const [note, setNote] = useState('')
	const choices = Array.isArray(approval.choices) ? approval.choices : []
	const acceptsFeedback = choices.some((choice: any) => choice.acceptsFeedback === true)

	const decide = (choice: any) => {
		setBusy(choice.choiceId)
		setError('')
		return post(BASE + '/approval', {
			approvalId: approval.approvalId,
			choiceId: choice.choiceId,
			requirementId: approval.requirementId,
			// The note is denial guidance: MSP only accepts it on a
			// choice that declares `acceptsFeedback`, so a note typed
			// next to an approve button is never sent.
			feedback: choice.acceptsFeedback === true && note !== '' ? note : undefined
		}).catch((reason: any) => setError(reason instanceof Error ? reason.message : String(reason))).finally(() => setBusy(''))
	}

	return (
		<div className="mc-card">
			<div className="mc-card-title">{`需要你批准：${String(approval.toolName ?? '')}`}</div>
			<div className="mc-card-body">{subjectText(approval.subject)}</div>
			{acceptsFeedback ? (
				<input
					className="mc-input"
					aria-label="拒绝说明（可选）" placeholder="可选：拒绝时给 Muse 的说明"
					value={note}
					onChange={(event: any) => setNote(event.target.value)}
				/>
			) : null}
			<div className="mc-card-actions">
				{choices.map((choice: any) => {
					const denied = String(choice.decision ?? '').startsWith('denied')
					return (
						<GlassButton
							key={choice.choiceId}
							size="sm"
							material="tinted"
							className={denied ? 'bg-rose-600 text-white' : 'bg-blue-600 text-white'}
							disabled={busy !== ''}
							onClick={() => decide(choice)}
						>
							{busy === choice.choiceId ? '提交中…' : String(choice.label ?? choice.decision)}
						</GlassButton>
					)
				})}
			</div>
			{error === '' ? null : <div className="mc-error" role="alert">{error}</div>}
		</div>
	)
}

/**
 * The question card: the only place a Muse question can be answered.
 *
 * MSP sends every question of one request together and expects every
 * answer back in a single `userInput/answer` call. The card therefore
 * collects one answer per question (single label, multiple labels, or
 * free text) and only enables Submit once all of them are usable. A
 * failed POST keeps every selection and every typed character, so the
 * user can retry without re-entering anything.
 *
 * @param {object} props - question record.
 * @returns {object} React element.
 */
export function QuestionCard({ question }: any) {
	const [busy, setBusy] = useState(false)
	const [error, setError] = useState('')
	const [answers, setAnswers] = useState<any>({})
	const questions = Array.isArray(question.questions) ? question.questions : []

	/** Store one question's draft answer. */
	const setAnswer = (id: any, value: any) => setAnswers((previous: any) => ({ ...previous, [id]: value }))

	/** @returns {boolean} whether this question accepts several labels. */
	const multipleOf = (entry: any) => entry?.selection?.mode === 'multiple' && (entry.options ?? []).length > 0

	/** @returns {number} the declared minimum number of selections. */
	const minimumOf = (entry: any) => {
		const declared = entry?.selection?.minSelections
		return typeof declared === 'number' && declared >= 0 ? declared : 1
	}

	/** @returns {number|undefined} the declared maximum number of selections. */
	const maximumOf = (entry: any) => {
		const declared = entry?.selection?.maxSelections
		return typeof declared === 'number' && declared > 0 ? declared : undefined
	}

	/** @returns {boolean} whether one question already has a usable answer. */
	const answered = (entry: any) => {
		const answer = answers[entry.id]
		if (answer === undefined) return false
		if (answer.kind === 'multiple') return answer.labels.length >= minimumOf(entry)
		if (answer.kind === 'text') return answer.value.trim() !== ''
		return typeof answer.label === 'string' && answer.label !== ''
	}

	const complete = questions.length > 0 && questions.every(answered)

	/** Pick or toggle one option, never exceeding `selection.maxSelections`. */
	const choose = (entry: any, option: any) => {
		if (busy) return
		if (!multipleOf(entry)) {
			setAnswer(entry.id, { kind: 'single', label: option.label })
			return
		}
		const current = answers[entry.id]?.kind === 'multiple' ? answers[entry.id].labels : []
		const selected = current.includes(option.label)
		const next = selected ? current.filter((label: any) => label !== option.label) : [...current, option.label]
		const limit = maximumOf(entry)
		if (!selected && limit !== undefined && next.length > limit) return
		setAnswer(entry.id, { kind: 'multiple', labels: next })
	}

	/** @returns {boolean} whether one option is currently picked. */
	const picked = (entry: any, option: any) => {
		const answer = answers[entry.id]
		if (answer === undefined) return false
		if (answer.kind === 'multiple') return answer.labels.includes(option.label)
		return answer.kind === 'single' && answer.label === option.label
	}

	/** Submit every answer at once, as MSP requires. Returns the real promise. */
	const submit = () => {
		if (busy || !complete) return Promise.resolve()
		const payload = questions.map((entry: any) => {
			const answer = answers[entry.id]
			if (answer.kind === 'multiple') return { questionId: entry.id, selectedLabels: answer.labels }
			if (answer.kind === 'text') return { questionId: entry.id, freeText: answer.value.trim() }
			return { questionId: entry.id, selectedLabel: answer.label }
		})
		setBusy(true)
		setError('')
		return post(BASE + '/answer', { userInputId: question.userInputId, answers: payload })
			.catch((reason: any) => {
				setError(reason instanceof Error ? reason.message : String(reason))
				throw reason
			})
			.finally(() => setBusy(false))
	}

	return (
		<div className="mc-card" data-kind="question">
			<div className="mc-card-title">{questions.length > 1 ? `Muse 在问你（${questions.length} 个问题）` : 'Muse 在问你'}</div>
			{questions.map((entry: any) => {
				const multiple = multipleOf(entry)
				const limit = maximumOf(entry)
				const hint = (entry.options ?? []).length === 0
					? ''
					: multiple
						? `可多选${limit === undefined ? '' : `（最多 ${limit} 项）`}`
						: '单选'
				return (
					<div key={entry.id} className="mc-card">
						<div className="mc-card-body">{`${entry.header ?? ''} ${entry.question ?? ''}`.trim()}</div>
						{hint === '' ? null : <div className="mc-who">{hint}</div>}
						{(entry.options ?? []).length > 0 ? (
							<div className="mc-card-actions">
								{(entry.options ?? []).map((option: any) => (
									<GlassButton
										key={option.label}
										size="sm"
										aria-pressed={picked(entry, option)}
										{...(picked(entry, option) ? { material: 'tinted', className: 'bg-blue-600 text-white' } : {})}
										disabled={busy}
										onClick={() => choose(entry, option)}
									>
										{String(option.label)}
									</GlassButton>
								))}
							</div>
						) : (
							<input
								className="mc-input"
								aria-label={entry.question ?? "回答"} placeholder="输入回答"
								value={answers[entry.id]?.kind === 'text' ? answers[entry.id].value : ''}
								onChange={(event: any) => setAnswer(entry.id, { kind: 'text', value: event.target.value })}
								onKeyDown={(event: any) => {
									if (event.key !== 'Enter' || event.nativeEvent?.isComposing) return
									event.preventDefault()
									void submit().catch(() => {})
								}}
							/>
						)}
					</div>
				)
			})}
			<div className="mc-card-actions">
				<GlassActionButton
					size="sm"
					material="tinted"
					className="bg-blue-600 text-white"
					disabled={busy || !complete}
					pendingLabel="提交中"
					successLabel="已提交"
					resetAfter={1400}
					onAction={() => submit()}
					onActionError={(reason: any) => setError(reason instanceof Error ? reason.message : String(reason))}
				>
					提交回答
				</GlassActionButton>
				{complete || questions.length === 0 ? null : <span className="mc-hint">每个问题都选好后再一起提交</span>}
			</div>
			{error === '' ? null : <div className="mc-error" role="alert">{error}</div>}
		</div>
	)
}

/**
 * The output of one read-only `muse sandbox windows check`, rendered as a
 * monospace block: the command's own words, never a summary of them.
 * @param {object} props - `{ probe }`.
 * @returns {object|null} React element, or null while idle.
 */
function SandboxProbeOutput({ probe }: any) {
	if (probe === null || probe === undefined) return null
	if (probe.phase === 'running') {
		return <div className="mc-warn-body">正在运行 muse sandbox windows check（只读，最长 20 秒）…</div>
	}
	if (probe.phase === 'error') {
		return <div className="mc-error" role="alert">{probe.message}</div>
	}
	const meta = probe.exitCode === null || probe.exitCode === undefined
		? '命令已结束（未报告退出码）'
		: `退出码 ${probe.exitCode}`
	const empty = probe.stdout === '' && probe.stderr === ''
	return (
		<div className="mc-warn-body">
			<div className="mc-probe-meta">{`${meta}${typeof probe.durationMs === 'number' ? ` · ${probe.durationMs} ms` : ''}`}</div>
			{probe.stdout === '' ? null : <pre className="mc-probe-out">{probe.stdout}</pre>}
			{probe.stderr === '' ? null : <pre className="mc-probe-err">{probe.stderr}</pre>}
			{empty ? <div>（命令没有输出）</div> : null}
		</div>
	)
}

/**
 * The sandbox posture strip. This is the only surface that can flip the
 * unsandboxed mode: no Muse tool and no agent-facing route reaches it.
 * Turning the escape hatch on takes a deliberate slide; turning it off is a
 * plain press (the safe direction never needs ceremony).
 *
 * It also carries the read-only diagnostic: the panel can run
 * `muse sandbox windows check` and show its raw output, because that
 * check and the `serve` runtime verdict are two different decisions.
 * @returns {object|null} React element, or null when nothing is wrong.
 */
export function SandboxNotice() {
	const snapshot = useSnapshot()
	const [busy, setBusy] = useState(false)
	const [error, setError] = useState('')
	// `null` until the user runs the check; then `{ phase, … }`.
	const [probe, setProbe] = useState<any>(null)
	const host = snapshot.host

	// Never rejects (same contract as BudgetBar.submit): the slide-to-confirm
	// re-throws explicitly, plain buttons just show the error text.
	const apply = async (next: boolean) => {
		setBusy(true)
		setError('')
		try {
			await post(BASE + '/options', { disableSandbox: next })
			return { ok: true }
		} catch (reason: any) {
			setError(reason instanceof Error ? reason.message : String(reason))
			return { ok: false, error: reason }
		} finally {
			setBusy(false)
		}
	}

	const runProbe = () => {
		if (probe !== null && probe.phase === 'running') return
		setProbe({ phase: 'running' })
		post(BASE + '/sandbox-check', {})
			.then((payload: any) => setProbe({
				phase: 'done',
				stdout: String(payload?.stdout ?? ''),
				stderr: String(payload?.stderr ?? ''),
				exitCode: typeof payload?.exitCode === 'number' ? payload.exitCode : null,
				durationMs: typeof payload?.durationMs === 'number' ? payload.durationMs : undefined,
				passed: payload?.passed === true
			}))
			.catch((reason: any) => setProbe({ phase: 'error', message: reason instanceof Error ? reason.message : String(reason) }))
	}

	if (host === null || host === undefined) return null

	if (snapshot.disableSandbox === true) {
		return (
			<div className="mc-warn" data-tone="danger">
				<div className="mc-warn-title">无沙箱模式已开启</div>
				<div className="mc-warn-body">Muse 的命令会直接执行，也不会逐条请求审批。只在你信任当前任务时保持开启。</div>
				<div className="mc-warn-actions">
					<GlassButton size="sm" material="tinted" className="bg-rose-600 text-white" disabled={busy} onClick={() => apply(false)}>
						{busy ? '切换中…' : '关闭无沙箱模式'}
					</GlassButton>
				</div>
				{error === '' ? null : <div className="mc-error" role="alert">{error}</div>}
			</div>
		)
	}

	if (host.sandbox === 'available') return null

	const reason = host.sandboxReason === null || host.sandboxReason === undefined ? '' : ` (${host.sandboxReason})`
	const running = probe !== null && probe.phase === 'running'
	const isWindows = String(host.platformFamily ?? '').includes('win')
	return (
		<div className="mc-warn">
			<div className="mc-warn-title">Muse 无法在本机启用沙箱</div>
			<div className="mc-warn-body">
				{`sandboxAvailability = ${String(host.sandbox ?? 'unavailable')}${reason}：Muse 的 shell 工具会直接失败。`}
			</div>
			<div className="mc-warn-body">
				「检测沙箱」会运行只读的 <code>muse sandbox windows check</code> 并原样显示输出
				{isWindows ? <>；修复安装产物请运行 <code>muse sandbox windows setup</code>。</> : <>（Windows 沙箱检查命令，非 Windows 平台会如实报告不需要 Windows）。</>}
			</div>
			<div className="mc-warn-body">
				注意：check 校验的是安装产物（backend / runner_trusted / sandbox_users_ready / wfp_ready 等）；
				serve 在 initialize 时会按运行时判定另算一次 sandboxAvailability，二者可能不一致——check 全绿也不等于 serve 可用。
			</div>
			<SandboxProbeOutput probe={probe} />
			<div className="mc-warn-actions">
				<GlassButton size="sm" disabled={running} onClick={() => runProbe()}>
					{running ? '检测中…' : '检测沙箱'}
				</GlassButton>
			</div>
			<div className="mc-warn-body">开启后没有沙箱，命令会直接执行且不逐条审批。下面滑动确认才会开启：</div>
			<GlassSlideToConfirm
				size="sm"
				pendingLabel="开启中"
				successLabel="已开启"
				errorLabel="开启失败，滑动重试"
				fillClassName="bg-rose-600 text-white"
				onConfirm={() => apply(true).then((result: any) => { if (!result.ok) throw result.error })}
				onConfirmError={(reason: any) => setError(reason instanceof Error ? reason.message : String(reason))}
			>
				滑动开启无沙箱模式（危险）
			</GlassSlideToConfirm>
			{error === '' ? null : <div className="mc-error" role="alert">{error}</div>}
		</div>
	)
}
