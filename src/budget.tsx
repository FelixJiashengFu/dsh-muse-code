import { useEffect, useState } from 'react'
import { GlassSlideToConfirm } from '../vendor/liquid-glass/glass-slide-to-confirm'
import { BASE, post, store, usd } from './store'
import { Icon } from './icons'

/** Preset spending caps (USD) offered as one-tap chips in the budget card. */
const CAP_PRESETS = [5, 10, 25, 50, 100]

/** Human label for a cap source (`budget.capSource` from the host guard). */
function capSourceLabel(source: any) {
	switch (source) {
		case 'config': return '插件配置（cordis.patch.yml）'
		case 'panel': return '面板里保存的值'
		case 'ledger': return '本地账本'
		case 'default': return '默认值 $10'
		default: return '本地账本'
	}
}

/**
 * The spend card: spent / cap, the worst-case reserve held for the next
 * call, and the user-only controls that move the ceiling — one-tap presets,
 * a glass slider + exact input, and (locked or not) a slide-to-confirm
 * ledger reset. It deliberately renders in both panel states: a locked
 * guard also turns the switch off, so the unlock controls have to stay
 * reachable while the panel says "已关闭".
 * @param {object} props - `budget` snapshot (or null before the first push).
 * @returns {object|null} React element, or null while the guard is unknown.
 */
export function BudgetBar({ budget, desktop = false }: any) {
	const [expanded, setExpanded] = useState(desktop)
	const [cardOpen, setCardOpen] = useState(desktop)
	const [draft, setDraft] = useState('')
	const [busy, setBusy] = useState('')
	const [error, setError] = useState('')

	// Keep the draft in sync with the authoritative cap until the user edits.
	const capFromServer = Number(budget?.capUsd ?? 0)
	useEffect(() => {
		setDraft(String(capFromServer))
	}, [capFromServer])

	if (budget === null || budget === undefined) return null

	const locked = budget.locked === true
	const cap = Number(budget.capUsd ?? 0)
	const spent = Number(budget.spentUsd ?? 0)
	const remaining = Number(budget.remainingUsd ?? 0)
	const reserved = Number(budget.reservedUsd ?? 0)
	const ratio = cap > 0 ? Math.max(0, Math.min(1, spent / cap)) : 0
	const tone = locked ? 'danger' : budget.status === 'near' ? 'warn' : 'ok'
	// The adjust area opens by default once locked: raising the cap is the way out.
	const open = expanded || locked
	// The whole card folds to its head + progress track. Locked stays forced
	// open (the unlock controls must stay reachable); the toggle is hidden
	// in that state so it never looks dead.
	const cardExpanded = cardOpen || locked

	/**
	 * Send one guard mutation and fold its reply into the shared store.
	 * Never rejects: the result object carries failure, so plain buttons
	 * (presets, save) log no unhandled rejection while the slide-to-confirm
	 * re-throws explicitly to spring its thumb back.
	 * @param {string} action - the action being sent, for the busy label.
	 * @param {object} payload - request body.
	 * @returns {Promise<{ok: boolean, skipped?: boolean, error?: any}>} the outcome.
	 */
	const submit = async (action: string, payload: any) => {
		if (busy !== '') return { ok: true, skipped: true }
		setBusy(action)
		setError('')
		try {
			const reply: any = await post(BASE + '/budget', payload)
			if (reply?.budget !== undefined) store.patch({ budget: reply.budget })
			return { ok: true }
		} catch (reason: any) {
			setError(reason instanceof Error ? reason.message : String(reason))
			return { ok: false, error: reason }
		} finally {
			setBusy('')
		}
	}

	const applyCap = (value: number) => submit('set-cap', { action: 'set-cap', capUsd: value })

	const saveDraft = () => {
		const value = Number(draft)
		if (!Number.isFinite(value) || value <= 0 || value > 100000) {
			setError('上限必须是 0 到 100000 之间的数字')
			return Promise.resolve({ ok: false })
		}
		return applyCap(value)
	}

	// The slider's track grows past $100 when the cap itself does, so it never
	// sits pinned at the end while the exact input says otherwise.
	const sliderMax = Math.max(100, Math.ceil(cap) || 100)
	const sliderValue = Math.max(1, Math.min(sliderMax, Math.round(Number(draft) || cap || 10)))

	const summary = <>
		<Icon name="budget" size={16}/>
		<span className="mc-budget-title">{'花费 ' + usd(spent) + ' / ' + usd(cap)}</span>
		<span className="mc-budget-track" aria-hidden={true}>
			<span className="mc-budget-fill" style={{ width: (ratio * 100) + '%' }} />
		</span>
		<span className="mc-budget-remain">{'剩余 ' + usd(remaining)}</span>
		{!locked && <Icon name="down" size={14}/>}
	</>
	return (
		<section aria-label="花费护栏" className="mc-budget" data-tone={tone} data-open={cardExpanded}>
			{locked ? <div className="mc-budget-head">{summary}</div> : (
				<button type="button" className="mc-btn mc-budget-head" data-fold="花费"
					aria-expanded={cardExpanded} aria-controls={cardExpanded ? 'mc-fold-budget' : undefined}
					onClick={() => setCardOpen(!cardOpen)}>
					{summary}
				</button>
			)}
			{cardExpanded ? (
				<div id="mc-fold-budget" className="mc-fold-body">
					<div className="mc-budget-sub">
						<span>安全预留 <strong>{usd(reserved)}</strong></span>
						<span>{budget.calls ?? 0} 次调用</span>
						<span>上限来自{capSourceLabel(budget.capSource)}</span>
					</div>
					{locked && <div className="mc-warn-body" role="alert">
						{budget.lockedReason ?? '已达到花费上限。'}
						{budget.lockedCode !== 'ledger-corrupt' && ' 请将上限调至足以覆盖已花费和安全预留的金额，或重置花费记录。'}
					</div>}
					{open ? (
						<>
							{budget.capSource === 'config' ? (
								<div className="mc-hint">重启时会恢复配置中的 capUsd。要永久调整，请在 cordis.patch.yml 里改上限。</div>
							) : null}
							<div className="mc-presets">
								<span className="mc-hint">上限</span>
								{CAP_PRESETS.map((preset) => (
									<button type="button"
										key={preset}
										className="mc-btn"
										aria-pressed={cap === preset}
										disabled={busy !== ''}
										onClick={() => applyCap(preset)}
									>
										{`$${preset}`}
									</button>
								))}
							</div>
							<div className="mc-hint">花费上限（美元）</div>
							<div className="mc-cap-row">
								<input
									type="range"
									className="mc-range"
									aria-label="花费上限（美元）滑杆"
									min={1}
									max={sliderMax}
									step={1}
									value={sliderValue}
									disabled={busy !== ''}
									onChange={(event: any) => setDraft(event.target.value)}
								/>
								<div className="mc-cap-input">
									<input
										className="mc-input"
										type="number"
										step="0.01"
										min="0.01"
										aria-label="花费上限（美元）"
										value={draft}
										disabled={busy !== ''}
										onChange={(event: any) => setDraft(event.target.value)}
									/>
								</div>
							</div>
							<div className="mc-budget-actions">
								<button type="button" className="mc-btn mc-primary" disabled={busy !== ''} onClick={() => saveDraft()}>
									{busy === 'set-cap' ? '保存中…' : '保存上限'}
								</button>
								<GlassSlideToConfirm
									size="sm" disabled={busy !== ''}
									pendingLabel="重置中"
									successLabel="已重置"
									errorLabel="重置失败，滑动重试"
									fillClassName="bg-rose-600 text-white"
									onConfirm={() => submit('reset', { action: 'reset', confirm: true }).then((result: any) => { if (!result.ok) throw result.error })}
									onConfirmError={(reason: any) => setError(reason instanceof Error ? reason.message : String(reason))}
								>
									滑动重置花费记录
								</GlassSlideToConfirm>
							</div>
						</>
					) : (
						<div className="mc-budget-hint">
							<span>{`上限 ${usd(cap)}，可随时调整`}</span>
							<button type="button" className="mc-btn" disabled={busy !== ''} onClick={() => setExpanded(true)}>
								调整上限
							</button>
						</div>
					)}
					<div className="mc-hint">{desktop
						? '花费在此桌面应用内累计。达到上限时会停止当前会话，不影响单独启动的其他 Muse 进程。'
						: '达到上限时会停止此插件的 Muse 会话。终端里单独启动的 Muse 不受影响。'}</div>
				</div>
			) : null}
			{error === '' ? null : <div className="mc-error" role="alert">{error}</div>}
		</section>
	)
}
