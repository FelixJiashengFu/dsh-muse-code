import { useEffect, useRef, useState } from 'react'
import { BASE, HIDDEN_KINDS, post, store, useSnapshot } from './store'
import { Icon, Mark } from './icons'
import { ApprovalCard, QuestionCard, SandboxNotice } from './notices'
import { BudgetBar } from './budget'
import { APPROVAL_MODES, SettingsStrip } from './settings'
import { Item, Welcome } from './transcript'

const statuses: Record<string, string> = {
	idle: '空闲', starting: '启动中', running: '运行中', error: '出错', off: '已关闭'
}

function errorText(error: unknown) {
	return error instanceof Error ? error.message : String(error)
}

function Composer({ snapshot, sessionId, onOpen, onSent, input, draft, setDraft, desktop }: any) {
	const [error, setError] = useState('')
	const [sending, setSending] = useState(false)
	const [stopping, setStopping] = useState(false)
	const busy = useRef(false)
	const running = snapshot.status === 'running'
	const locked = snapshot.budget?.locked
	const disabled = locked || snapshot.disconnected || snapshot.status === 'starting'
	const model = snapshot.session?.modelId ?? snapshot.modelIdPref ?? '默认模型'
	const mode = APPROVAL_MODES.find(option => option.value === snapshot.session?.approvalMode)
	const workspace = snapshot.session?.workspaceRoot ?? snapshot.workspacePref ?? ''
	const folder = workspace.split(/[\\/]/).filter(Boolean).pop() ?? '跟随 DSH'

	const modeButton = mode && <button type="button" className="mc-btn mc-mode-button" data-shortcut="mode"
		onClick={() => onOpen('mode')} title={mode.label}>
		<Icon name="mode" size={15}/>{mode.short}
	</button>

	async function send() {
		if (busy.current || disabled || !draft.trim()) return
		busy.current = true
		setSending(true)
		setError('')
		try {
			await post(BASE + '/prompt', { text: draft.trim(), steer: running, sessionId })
			// A slow response must not erase the next message.
			setDraft((current: string) => current === draft ? '' : current)
			store.patch({ lastError: null })
			onSent()
		} catch (reason) {
			setError(errorText(reason))
		} finally {
			busy.current = false
			setSending(false)
		}
	}

	return <div className="mc-compose">
		{error || snapshot.lastError ? <div className="mc-error" role="alert">{error || String(snapshot.lastError)}</div> : null}
		{!desktop && <div className="mc-context">
			<button type="button" className="mc-btn" data-shortcut="workspace" title={workspace || '跟随 DSH'} aria-label={'切换工作区，当前为 ' + folder} onClick={() => onOpen('workspace')}>
				<Icon name="folder" size={15} /><span>{folder}</span>
			</button>
			{modeButton}
		</div>}
		<div className="mc-editor">
			<textarea ref={input} rows={2} value={draft} aria-label="给 Muse 的任务" disabled={disabled}
				placeholder={locked ? '已触发花费上限，请先解锁。' : running ? '补充这一轮的要求…' : '描述任务，或粘贴代码…'}
				onChange={event => setDraft(event.target.value)}
				onKeyDown={event => {
					if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing || event.keyCode === 229) return
					event.preventDefault()
					if (!event.repeat) void send()
				}}
			/>
			<div className="mc-toolbar">
				<button type="button" className="mc-btn mc-model" data-shortcut="model" title={model} aria-label={'切换模型，当前为 ' + model} onClick={() => onOpen('model')}>
					<Icon name="model" /><span>{model}</span><Icon name="down" size={13} />
				</button>
				{desktop && modeButton}
				<div className="mc-actions">
					{running && <button type="button" className="mc-btn mc-stop" disabled={stopping} onClick={async () => {
						setStopping(true)
						try { await post(BASE + '/interrupt') } catch (reason) { setError(errorText(reason)) }
						finally { setStopping(false) }
					}}><Icon name="stop" size={13} />停止</button>}
					<button type="button" className="mc-btn mc-primary mc-send" disabled={disabled || sending || !draft.trim()}
						onClick={send} title={running ? '插入当前回合' : '回车发送'}>
						{sending ? '发送中' : running ? '补充' : '发送'}<Icon name="up" size={16} />
					</button>
				</div>
			</div>
		</div>
		<div className="mc-foot">
			{snapshot.usage?.usedTokens != null && <span title="上下文用量">
				{Math.round(snapshot.usage.usedTokens / 100) / 10}k / {snapshot.usage.windowTokens ? Math.round(snapshot.usage.windowTokens / 1000) + 'k' : '?'}
			</span>}
			<span>回车发送　Shift + 回车换行</span>
		</div>
	</div>
}

function StartSession({ sessionId, snapshot }: any) {
	const [starting, setStarting] = useState(false)
	const [error, setError] = useState('')
	async function start() {
		setStarting(true)
		setError('')
		try {
			const payload = await post(BASE + '/enable', { enabled: true, sessionId })
			if (payload.snapshot) store.patch(payload.snapshot)
		} catch (reason) {
			setError(errorText(reason))
		} finally {
			setStarting(false)
		}
	}
	return <div className="mc-off">
		<h2>{snapshot.needsRestart ? '会话已结束' : 'Muse Code 已关闭'}</h2>
		{error || snapshot.lastError ? <div className="mc-error" role="alert">{error || String(snapshot.lastError)}</div> : null}
		<button type="button" className="mc-btn mc-primary" onClick={start} disabled={starting || snapshot.disconnected}>
			{starting ? '正在启动…' : snapshot.needsRestart ? '重新启动 Muse 会话' : '开启 Muse 会话'}
		</button>
	</div>
}

export function Panel(props: any) {
	const desktop = props.desktop
	const snapshot = useSnapshot()
	const [draft, setDraft] = useState('')
	const [settings, setSettings] = useState('')
	const [away, setAway] = useState(false)
	const scroller = useRef<HTMLDivElement>(null)
	const input = useRef<HTMLTextAreaElement>(null)
	const back = useRef<HTMLButtonElement>(null)
	const chat = useRef<HTMLDivElement>(null)
	const previous = useRef('')
	const useTabInfo = props.useTabInfo ?? (() => undefined)
	const info = useTabInfo()
	const locked = snapshot.budget?.locked === true
	const pending = snapshot.approvals.length + snapshot.questions.length
	const running = snapshot.status === 'running'
	const items = snapshot.items.filter((item: any) => !HIDDEN_KINDS.has(item.kind))
	const status = locked ? '已锁定' : snapshot.disconnected ? '重连中' : statuses[snapshot.status] ?? '已关闭'

	useEffect(() => { store.tabId = info?.tab?.id }, [info?.tab?.id])
	useEffect(() => {
		if (settings) back.current?.focus()
		else if (previous.current) {
			// A workspace change restarts Muse and remounts the composer.
			// Locate the new trigger rather than focusing a detached node.
			const trigger = chat.current?.querySelector<HTMLButtonElement>('[data-shortcut="' + previous.current + '"]')
			const target = trigger ?? chat.current?.querySelector<HTMLButtonElement>('[data-shortcut="all"]')
			target?.focus()
		}
	}, [settings])
	useEffect(() => {
		if (locked || pending > 0) setSettings('')
	}, [locked, pending])
	const open = (section: string) => {
		previous.current = section
		setSettings(section)
	}
	const latest = () => {
		if (scroller.current) scroller.current.scrollTop = scroller.current.scrollHeight
		setAway(false)
	}
	useEffect(() => {
		if (!away && !settings && snapshot.items.length) latest()
	}, [snapshot.items, pending, settings, away])
	// Expanding the budget or changing panel height should not hide the
	// newest reply. Readers inspecting earlier messages retain their place.
	useEffect(() => {
		const node = scroller.current
		if (!node || away || settings || !items.length || typeof ResizeObserver === 'undefined') return
		const observer = new ResizeObserver(() => { node.scrollTop = node.scrollHeight })
		observer.observe(node)
		return () => observer.disconnect()
	}, [away, settings, items.length, snapshot.enabled])
	const choose = (task: string) => {
		setDraft(current => current.trim() ? current + '\n' + task : task)
		input.current?.focus()
	}

	return <div className="mc-root" onKeyDown={event => {
		if (event.key === 'Escape' && settings && !event.nativeEvent.isComposing) {
			event.stopPropagation()
			setSettings('')
		}
	}}>
		{settings && <div className="mc-settings">
			<div className="mc-head">
				<button className="mc-btn mc-back" type="button" ref={back} aria-label="返回会话" onClick={() => setSettings('')}><Icon name="back" size={19} /></button>
				<strong>会话设置</strong>
				<button className="mc-btn mc-settings-btn" type="button" onClick={() => setSettings('')}>完成</button>
			</div>
			<SettingsStrip sessionId={props.sessionId} initial={settings} desktop={desktop} />
		</div>}
		<div className="mc-chat" ref={chat} hidden={!!settings}>
			<div className="mc-head">
				{desktop ? <strong className="desktop-title">项目会话</strong> : <><Mark /><strong>Muse Code</strong></>}
				<span role="status" className="mc-status" data-status={locked || snapshot.disconnected ? 'error' : snapshot.status}>{status}</span>
				{pending > 0 && <span className="dsw-mc-badge">{pending}</span>}
				<button type="button" className="mc-btn mc-settings-btn" data-shortcut="all" aria-label="会话设置" title="会话设置" onClick={() => open('all')}>
					<Icon name="settings" size={18} /><span>设置</span>
				</button>
			</div>
			{!desktop && <BudgetBar budget={snapshot.budget} />}
			{snapshot.enabled ? <>
				<SandboxNotice />
				{pending > 0 && <div className="mc-attention">
					{snapshot.approvals.map((approval: any) => <ApprovalCard key={approval.approvalId} approval={approval} />)}
					{snapshot.questions.map((question: any) => <QuestionCard key={question.userInputId} question={question} />)}
				</div>}
				<div className="mc-history">
					<div className="mc-scroll" ref={scroller} role="log" aria-label="Muse 会话" onScroll={({ currentTarget: node }) => {
						setAway(node.scrollHeight - node.scrollTop - node.clientHeight > 60)
					}}>
						{items.length === 0 && !running && !locked && !pending && <Welcome onChoose={choose} />}
						{items.map((item: any) => <Item key={item.itemId} item={item} />)}
						{running && <div className="mc-live" role="status"><span className="dsw-mc-spinner" />{pending ? '等待你的回复' : 'Muse 正在处理…'}</div>}
					</div>
					{away && <button type="button" className="mc-btn mc-jump" onClick={latest}><Icon name="jump" size={14}/>回到最新</button>}
				</div>
				<Composer {...{ snapshot, draft, setDraft, input, desktop }} sessionId={props.sessionId} onOpen={open} onSent={latest} />
			</> : desktop ? desktop.startPage : !locked && <StartSession sessionId={props.sessionId} snapshot={snapshot} />}
		</div>
	</div>
}
