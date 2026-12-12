import { useEffect, useRef, useState } from 'react'
import { BASE, get, post, store, usd, useSnapshot } from './store'
import { Icon } from './icons'

/** Reasoning-effort tiers (POST /effort); the wire vocabulary is closed. */
export const EFFORT_OPTIONS = [
	{ value: 'none', short: '无' },
	{ value: 'minimal', short: '极简' },
	{ value: 'low', short: '低' },
	{ value: 'medium', short: '中' },
	{ value: 'high', short: '高' },
	{ value: 'xhigh', short: '超高' },
	{ value: 'max', short: '最大' },
	{ value: 'ultra', short: '拉满' }
]

/** Approval modes the panel may pick (POST /mode); MSP owns the semantics. */
export const APPROVAL_MODES = [
	{ value: 'onRequest', label: '按需审批（默认）', short: '按需审批' },
	{ value: 'promptUnmatched', label: '未匹配规则时询问', short: '未匹配询问' },
	{ value: 'allowAll', label: '全部允许（不询问）', short: '全部允许' },
	{ value: 'denyUnmatched', label: '未匹配规则时拒绝', short: '未匹配拒绝' }
]

function FoldSection({ id, title, summary, open, onToggle, children }: any) {
	const name = id.slice('mc-fold-'.length)
	return <section className="mc-fold" data-open={open}>
		<button type="button" className="mc-btn mc-fold-head" data-fold={title}
			aria-expanded={open} aria-controls={open ? id : undefined} onClick={onToggle}>
			<Icon name={name === 'workspace' ? 'folder' : name} size={18} />
			<span className="mc-fold-title">{title}</span>
			<span className="mc-fold-summary" title={summary}>{summary || '默认'}</span>
			<Icon name="down" size={15}/>
		</button>
		{open && <div className="mc-fold-body" id={id}>{children}</div>}
	</section>
}

export function SettingsStrip({ sessionId, initial, desktop }: any) {
	const snapshot = useSnapshot()
	const [error, setError] = useState('')
	const [customDraft, setCustomDraft] = useState('')
	const [auth, setAuth] = useState<any>(null)
	const [keyDraft, setKeyDraft] = useState('')
	const [authBusy, setAuthBusy] = useState(false)
	const [section, setSection] = useState(initial)
	const [workspaceDraft, setWorkspaceDraft] = useState(snapshot.session?.workspaceRoot ?? snapshot.workspacePref ?? '')
	const [updating, setUpdating] = useState(false)
	const toggle = (name: string) => {
		setSection(section === name ? '' : name)
		setError('')
		if (name === 'workspace') setWorkspaceDraft(workspace ?? '')
		if (name !== 'key' || section === 'key') setKeyDraft('')
	}
	const [workspaceBusy, setWorkspaceBusy] = useState(false)
	const [workspaceError, setWorkspaceError] = useState('')
	const list = useRef<HTMLDivElement>(null)

	// Disabled or removed buttons can drop keyboard focus onto the document
	// during a save. Keep Escape and Tab local to the active section.
	useEffect(() => {
		if (document.activeElement === document.body && list.current) {
			list.current.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus({ preventScroll: true })
		}
	}, [updating, workspaceBusy, authBusy])

	// Credential presence is host-local state (Muse owns the secret), fetched
	// once per mount; save/clear refresh it from their own replies.
	useEffect(() => {
		let alive = true
		get(BASE + '/auth')
			.then((payload: any) => {
				if (alive && payload?.ok === true) {
					setAuth({ envKeyPresent: payload.status?.envKeyPresent === true, stored: payload.status?.stored === true })
				}
			})
			.catch(() => {})
		return () => { alive = false }
	}, [])
	const budget = snapshot.budget
	const models = Array.isArray(budget?.models) ? budget.models : []
	const liveModel = snapshot.session?.modelId ?? null
	const prefModel = snapshot.modelIdPref ?? null
	const mode = snapshot.session?.approvalMode
	const running = snapshot.status === 'running'
	const workspace = snapshot.session?.workspaceRoot ?? snapshot.workspacePref ?? null
	const pinnedWorkspace = snapshot.workspacePinned ?? null
	const workspaceBlocked = running || snapshot.status === 'starting' || snapshot.approvals.length > 0 || snapshot.questions.length > 0

	const hasMode = mode !== undefined && mode !== null
	const currentModel = liveModel ?? prefModel ?? models.find((model: any) => model.isDefault)?.modelId ?? models[0]?.modelId ?? ''
	const modelOptions = models.map((model: any) => ({ value: model.modelId, label: String(model.modelId) }))
	if (currentModel !== '' && !modelOptions.some((option: any) => option.value === currentModel)) {
		modelOptions.push({ value: currentModel, label: `${currentModel}（当前）` })
	}
	const currentRow = models.find((model: any) => model.modelId === currentModel)

	const changeWorkspace = async (path: string | null) => {
		if (workspaceBusy || workspaceBlocked) return
		setWorkspaceBusy(true)
		setWorkspaceError('')
		try {
			const payload: any = await post(BASE + '/workspace', { path, sessionId })
			if (payload.snapshot !== undefined) {
				store.patch(payload.snapshot)
				setWorkspaceDraft(payload.snapshot.workspacePref ?? '')
			}
		} catch (reason: any) {
			setWorkspaceError(reason instanceof Error ? reason.message : String(reason))
		} finally {
			setWorkspaceBusy(false)
		}
	}

	const currentEffort = snapshot.effort ?? snapshot.session?.reasoningEffort ?? snapshot.effortPref ?? ''
	const update = async (path: string, body: object) => {
		if (updating) return
		setUpdating(true)
		setError('')
		try {
			const payload = await post(BASE + '/' + path, body)
			if (payload?.snapshot) store.patch(payload.snapshot)
			if (path === 'model') setCustomDraft('')
		} catch (reason) {
			setError(reason instanceof Error ? reason.message : String(reason))
		} finally {
			setUpdating(false)
		}
	}
	const changeModel = (modelId: string) => {
		if (modelId && modelId !== currentModel && !running) void update('model', { modelId })
	}
	const changeMode = (value: string) => {
		if (value !== mode) void update('mode', { mode: value })
	}
	const changeEffort = (effort: string) => {
		if (effort !== currentEffort) void update('effort', { effort })
	}
	const applyCustom = () => changeModel(customDraft.trim())

	const saveKey = () => {
		const apiKey = keyDraft.trim()
		if (apiKey === '' || authBusy) return
		setAuthBusy(true)
		setError('')
		post(BASE + '/auth', { action: 'set', apiKey })
			.then((payload: any) => {
				setKeyDraft('')
				if (payload?.status !== undefined) {
					setAuth({ envKeyPresent: payload.status.envKeyPresent === true, stored: payload.status.stored === true })
				}
			})
			.catch((reason: any) => setError(reason instanceof Error ? reason.message : String(reason)))
			.finally(() => setAuthBusy(false))
	}

	const clearKey = () => {
		if (authBusy) return
		setAuthBusy(true)
		setError('')
		post(BASE + '/auth', { action: 'clear' })
			.then((payload: any) => {
				if (payload?.status !== undefined) {
					setAuth({ envKeyPresent: payload.status.envKeyPresent === true, stored: payload.status.stored === true })
				}
			})
			.catch((reason: any) => setError(reason instanceof Error ? reason.message : String(reason)))
			.finally(() => setAuthBusy(false))
	}

	// Folded heads carry the current value, so a fully folded strip still
	// answers "which model / mode / tier / key state" at a glance.
	const modeSummary = APPROVAL_MODES.find((option) => option.value === mode)?.short ?? ''
	const effortSummary = EFFORT_OPTIONS.find((option) => option.value === currentEffort)?.short ?? currentEffort
	const keySummary = auth === null
		? '状态未知…'
		: auth.envKeyPresent
			? '环境变量已设置'
			: auth.stored
				? '已保存'
				: '未保存'

	return (
		<div className="mc-mode" ref={list}>
			<div className="mc-section-title">工作环境</div>
			<div className="mc-mode-inner">
				<FoldSection
					id="mc-fold-workspace"
					title="工作区"
					summary={desktop ? desktop.workspace || '尚未选择' : pinnedWorkspace === null ? '跟随 DSH' : workspace}
					open={section === 'workspace'}
					onToggle={() => toggle('workspace')}
				>
					{desktop ? <>
						{desktop.workspace && <div className="mc-mode-hint">{desktop.workspace}</div>}
						<div className="mc-opt-row">
							<button type="button" className="mc-btn" data-desktop="settings-folder"
								disabled={!desktop.canChoose} onClick={desktop.chooseFolder}>
								<Icon name="folder" />{desktop.workspace ? '切换项目' : '选择项目文件夹'}
							</button>
						</div>
						<div className="mc-mode-hint">{workspaceBlocked
							? '请等当前回合结束，并处理完待审批或待回答的事项。'
							: '只选择你信任的本地目录。切换项目会清空当前会话，花费记录会保留。'}</div>
					</> : <form className="mc-fold-body" onSubmit={(event: any) => {
						event.preventDefault()
						const path = workspaceDraft.trim()
						if (path !== '' && path !== pinnedWorkspace) void changeWorkspace(path)
					}}>
						<input
							className="mc-input"
							aria-label="工作区路径"
							placeholder="输入本机目录的绝对路径"
							spellCheck={false}
							value={workspaceDraft}
							disabled={workspaceBusy || workspaceBlocked}
							onChange={(event: any) => setWorkspaceDraft(event.target.value)}
						/>
						<div className="mc-opt-row">
							<button type="submit" className="mc-btn mc-primary"
								disabled={workspaceBusy || workspaceBlocked || workspaceDraft.trim() === '' || workspaceDraft.trim() === pinnedWorkspace}>
								{workspaceBusy ? '应用中…' : '使用此目录'}
							</button>
							{pinnedWorkspace === null ? null : (
								<button type="button" className="mc-btn" disabled={workspaceBusy || workspaceBlocked} onClick={() => changeWorkspace(null)}>
									恢复跟随 DSH
								</button>
							)}
						</div>
						<div className="mc-mode-hint">{workspaceBlocked
							? '请等当前回合结束，并处理完待审批或待回答的事项。'
							: '更换目录会新建 Muse 会话，面板历史会清空，花费记录会保留。'}</div>
						{workspaceError === '' ? null : <div className="mc-error" role="alert">{workspaceError}</div>}
					</form>}
				</FoldSection>
				<FoldSection id="mc-fold-model" title="模型" summary={currentModel} open={section === 'model'} onToggle={() => toggle('model')}>
					<div className="mc-mode-hint">{running ? '当前回合结束后可以切换模型。' : '每次调用的最高预留金额'}</div>
					<div className="mc-opt-row mc-models">
						{modelOptions.map((option: any) => {
							const row = models.find((model: any) => model.modelId === option.value)
							const active = option.value === currentModel
							return (
								<button type="button"
									key={option.value}
									className="mc-btn"
									aria-pressed={active}
									aria-description={row ? '最坏单次预留 ' + usd(row.worstUsd) : undefined}
									title={row === undefined ? option.label : `${option.label} · 最坏单次预留 ${usd(row.worstUsd)}${row.priced === false ? ' · 无目录价格（按最贵预留）' : ''}`}
									disabled={running || updating}
									onClick={() => changeModel(option.value)}
								>
									<span>{option.label}</span>
									{row && <span className="mc-price" aria-hidden={true}>{row.priced === false ? '估算 ' : ''}{usd(row.worstUsd)}</span>}
									{active && <Icon name="check" size={16}/>}
								</button>
							)
						})}
					</div>
					<div className="mc-custom-row">
						<input
							className="mc-input"
							placeholder="自定义模型名，如 muse-ember-1.1"
							aria-label="自定义模型名"
							value={customDraft}
							disabled={running || updating}
							onChange={(event: any) => setCustomDraft(event.target.value)}
							onKeyDown={(event: any) => {
								if (event.key !== 'Enter' || event.nativeEvent?.isComposing) return
								event.preventDefault()
								applyCustom()
							}}
						/>
						<button type="button" className="mc-btn" disabled={running || updating || customDraft.trim() === ''} onClick={() => applyCustom()}>
							使用自定义
						</button>
					</div>
					<div className="mc-mode-hint">下一轮使用新模型。旧版 Muse 可能会重启会话。未标价的模型按目录最高价估算。</div>
				</FoldSection>
				{hasMode ? (
					<FoldSection id="mc-fold-mode" title="审批模式" summary={modeSummary} open={section === 'mode'} onToggle={() => toggle('mode')}>
						<div className="mc-opt-row">
							{APPROVAL_MODES.map((option) => {
								const active = option.value === mode
								return (
									<button type="button"
										key={option.value}
										className="mc-btn"
										aria-pressed={active}
										title={option.label}
										disabled={updating} onClick={() => changeMode(option.value)}
									>
										{option.short}
									</button>
								)
							})}
						</div>
					</FoldSection>
				) : null}
				<FoldSection id="mc-fold-effort" title="推理档位" summary={effortSummary} open={section === 'effort'} onToggle={() => toggle('effort')}>
					<div className="mc-opt-row">
						{EFFORT_OPTIONS.map((option) => {
							const active = option.value === currentEffort
							return (
								<button type="button"
									key={option.value}
									className="mc-btn"
									aria-pressed={active}
									title={option.value}
									disabled={updating} onClick={() => changeEffort(option.value)}
								>
									{option.short}
								</button>
							)
						})}
					</div>
				</FoldSection>
			</div>
			{currentRow && <div className="mc-mode-hint mc-reserve">{'当前模型最坏单次预留 ' + usd(currentRow.worstUsd)}</div>}
			<div className="mc-section-title">账户</div>
			<div className="mc-mode-inner">
				<FoldSection id="mc-fold-key" title="Meta API 密钥" summary={keySummary} open={section === 'key'} onToggle={() => toggle('key')}>
					<div className="mc-mode-hint">
						{auth === null
							? '密钥状态未知…'
							: auth.envKeyPresent
								? '环境变量 META_API_KEY 已设置（优先于已保存密钥）。'
								: auth.stored
									? '已保存密钥（muse auth）。'
									: '使用已登录的 Muse 账号，或在这里粘贴 API 密钥。'}
					</div>
					<div className="mc-custom-row">
						<input
							className="mc-input"
							type="password"
							placeholder="粘贴 Meta API 密钥"
							aria-label="Meta API 密钥"
							autoComplete="off"
							value={keyDraft}
							disabled={authBusy}
							onChange={(event: any) => setKeyDraft(event.target.value)}
							onKeyDown={(event: any) => {
								if (event.key !== 'Enter' || event.nativeEvent?.isComposing) return
								event.preventDefault()
								saveKey()
							}}
						/>
						<button type="button" className="mc-btn mc-primary" disabled={authBusy || keyDraft.trim() === ''} onClick={() => saveKey()}>
							{authBusy ? '保存中…' : '保存密钥'}
						</button>
						{auth !== null && auth.stored === true ? (
							<button type="button" className="mc-btn mc-stop" disabled={authBusy} onClick={() => clearKey()}>
								清除
							</button>
						) : null}
					</div>
					<div className="mc-mode-hint">密钥通过本机标准输入交给 muse auth。保存后，下次启动会话时生效。</div>
				</FoldSection>
			</div>
			{snapshot.session?.sessionId && <div className="mc-mode-hint mc-reserve" title={snapshot.session.sessionId}>
				会话 {String(snapshot.session.sessionId).slice(0, 8)}
			</div>}
			{error && <div className="mc-error" role="alert">{error}</div>}
		</div>
	)
}
