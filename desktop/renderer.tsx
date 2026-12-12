import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { Panel } from '../src/panel'
import { BudgetBar } from '../src/budget'
import { Icon, Mark, Wave } from '../src/icons'
import { BASE, connectDesktop, post, store, usd, useSnapshot, type DesktopTransport } from '../src/store'
import utilities from '../src/glass-utilities.css'
import panelStyles from '../src/panel.css'
import desktopStyles from './desktop.css'

type AppInfo = { version: string, cliVersion: string | null, platform: string }
interface DesktopBridge extends DesktopTransport {
	pickFolder(): Promise<string | null>
	info(): Promise<AppInfo>
	openMuseSite(): Promise<void>
}
declare global { interface Window { museDesktop: DesktopBridge } }
const bridge = window.museDesktop

function projectName(path: string) {
	return path.split(/[\\/]/).filter(Boolean).pop() ?? path
}

function Modal({ title, children, close }: { title: string, children: ReactNode, close: () => void }) {
	const dialog = useRef<HTMLDialogElement>(null)
	useEffect(() => {
		const node = dialog.current!
		node.showModal()
		return () => node.close()
	}, [])
	return <dialog className="desk-dialog" ref={dialog} onCancel={close} aria-labelledby="dialog-title">
		<div className="mc-root">
			<div className="desk-dialog-head">
				<h2 id="dialog-title">{title}</h2>
				<button className="mc-btn" aria-label="关闭" onClick={close}><Icon name="close" size={19} /></button>
			</div>
			{children}
		</div>
	</dialog>
}

function LoginCommand() {
	const [label, setLabel] = useState('复制命令')
	const timeout = useRef<ReturnType<typeof setTimeout>>(undefined)
	useEffect(() => () => clearTimeout(timeout.current), [])
	async function copy() {
		try {
			await navigator.clipboard.writeText('muse login')
			setLabel('已复制')
		} catch {
			setLabel('请手动复制')
		}
		clearTimeout(timeout.current)
		timeout.current = setTimeout(() => setLabel('复制命令'), 2200)
	}
	return <div className="desk-login">
		<Icon name="terminal" size={17}/><code>muse login</code>
		<button className="mc-btn" onClick={copy}><Icon name="copy" size={14}/><span role="status">{label}</span></button>
	</div>
}

function Usage({ budget, open }: { budget: any, open: () => void }) {
	const fraction = budget?.capUsd ? Math.min(1, budget.spentUsd / budget.capUsd) : 0
	return <button className="desk-usage" data-desktop="budget" title="管理花费上限" onClick={open}
		disabled={!budget} data-tone={budget?.status}>
		<span className="desk-row"><Icon name="budget" size={17}/>桌面版花费<span className="desk-link">管理</span></span>
		{budget ? <>
			<span className="desk-amount"><strong>{usd(budget.spentUsd)}</strong> / {usd(budget.capUsd)}</span>
			<span className="desk-track"><span style={{ width: fraction * 100 + '%' }} /></span>
			<span className="desk-available">{budget.locked ? '已锁定 · 调整上限' : '剩余 ' + usd(budget.remainingUsd)}</span>
		</> : <span className="desk-available">正在读取本地账本…</span>}
	</button>
}

type ModalState = { kind: 'budget' | 'end' } | { kind: 'switch', path: string }

function DesktopApp() {
	const snapshot = useSnapshot()
	const [info, setInfo] = useState<AppInfo>()
	const [checking, setChecking] = useState(false)
	const [busy, setBusy] = useState('')
	const [error, setError] = useState('')
	const [dialog, setDialog] = useState<ModalState>()
	const ready = Boolean(snapshot.budget)
	const workspace: string = snapshot.workspacePinned || snapshot.session?.workspaceRoot || ''
	const active = !!snapshot.enabled
	const locked = snapshot.budget?.locked
	const pending = snapshot.approvals.length + snapshot.questions.length
	const inProgress = snapshot.status === 'running' || pending > 0
	const disabled = !ready || !!busy || snapshot.status === 'starting' || snapshot.disconnected
	const canChoose = !disabled && !inProgress
	const canStart = !active && !!workspace && !disabled && !!info?.cliVersion && !locked
	const showBudget = () => setDialog({ kind: 'budget' })
	const close = () => setDialog(undefined)
	const fail = (reason: unknown) => setError(reason instanceof Error ? reason.message : String(reason))

	async function refresh() {
		setChecking(true)
		setError('')
		try { setInfo(await bridge.info()) }
		catch (reason) { fail(reason) }
		finally { setChecking(false) }
	}
	useEffect(() => { void refresh() }, [])

	async function perform(action: string, run: () => Promise<void>) {
		if (busy) return
		setBusy(action)
		setError('')
		try { await run() }
		catch (reason) { fail(reason) }
		finally { setBusy('') }
	}

	async function update(route: string, body: object) {
		const reply = await post(BASE + route, body)
		if (reply.snapshot) store.patch(reply.snapshot)
	}
	async function chooseFolder() {
		if (!canChoose) return
		await perform('pick', async () => {
			const path = await bridge.pickFolder()
			if (!path || path === workspace) return
			if (store.get().enabled) {
				setDialog({ kind: 'switch', path })
			} else {
				await update('/workspace', { path })
			}
		})
	}
	function start() {
		if (canStart) void perform('start', () => update('/enable', { enabled: true }))
	}
	function end() {
		close()
		void perform('end', () => update('/enable', { enabled: false }))
	}
	function switchProject(path: string) {
		if (!canChoose) return
		close()
		void perform('switch', () => update('/workspace', { path }))
	}
	function download() {
		void perform('download', async () => { await bridge.openMuseSite() })
	}

	const startPage = <section className="desk-welcome">
		<Wave />
		{!ready || (!info && !error) ? <p role="status">正在连接本机服务…</p> : locked ? <>
			<h2>会话已暂停</h2>
			<p>{snapshot.budget.lockedReason}</p>
			<button className="mc-btn mc-primary" onClick={showBudget}><Icon name="budget" />管理花费上限</button>
		</> : !info?.cliVersion ? <>
			<h2>连接 Muse Code CLI</h2>
			<p>未在本机检测到 Muse。安装命令行工具后，在终端运行以下命令登录，再重新检测。</p>
			<LoginCommand />
			<div className="desk-row">
				<button className="mc-btn mc-primary" onClick={download} disabled={!!busy} data-desktop="download">下载 Muse CLI</button>
				<button className="mc-btn desk-secondary" onClick={refresh} disabled={checking}>{checking ? '检测中…' : '重新检测'}</button>
			</div>
		</> : <>
			<h2>{workspace ? '准备好开始了吗？' : '打开一个项目'}</h2>
			{workspace && <div className="desk-folder-name" title={workspace}><Icon name="folder" size={18}/><span>{projectName(workspace)}</span></div>}
			<p>{workspace ? '请确认你信任这个项目。' : '请选择你信任的本地文件夹。'}启动后，Muse 可读取和修改项目文件，并根据审批设置执行命令。</p>
			{snapshot.disableSandbox && <p className="mc-error" role="alert">当前已关闭沙箱。启动后，命令将直接执行，不会逐条请求审批。</p>}
			{workspace
				? <button className="mc-btn mc-primary" data-desktop="start" onClick={start} disabled={!canStart}>
					{busy === 'start' ? '正在启动…' : '启动 Muse'}<Icon name="back" />
				</button>
				: <button className="mc-btn mc-primary" data-desktop="pick" onClick={chooseFolder} disabled={!canChoose}>
					<Icon name="folder" size={18}/>选择项目文件夹
				</button>}
			{snapshot.lastError && !error && <div className="mc-error" role="alert">{snapshot.lastError}</div>}
			{(snapshot.lastError || error) && <><p>若还未登录，请在终端运行</p><LoginCommand /></>}
		</>}
	</section>

	return <div className="desktop-shell">
		<aside className="desk-rail" aria-label="项目与会话">
			<header className="desk-brand"><Mark/><h1>Muse Code</h1>{info && <small>v{info.version}</small>}</header>
			<div className="desk-project">
				<h2>当前项目</h2>
				<div className="desk-row desk-project-name"><Icon name="folder" size={19}/><strong title={workspace}>{workspace ? projectName(workspace) : '尚未选择'}</strong></div>
				{workspace && <div className="desk-path" title={workspace}>{workspace}</div>}
				<button className="desk-rail-button" data-desktop="switch" onClick={chooseFolder} disabled={!canChoose}>
					<Icon name="folder" size={17}/>{workspace ? '切换项目' : '打开文件夹'}
				</button>
				{active ? <button className="desk-rail-button" data-desktop="stop" onClick={() => inProgress ? setDialog({ kind: 'end' }) : end()} disabled={disabled}>
					<Icon name="stop" size={17}/>{busy === 'end' ? '正在结束…' : '结束会话'}
				</button> : workspace && <button className="desk-rail-button" disabled={!canStart} onClick={start}>
					<Icon name="terminal" size={17}/>开启会话
				</button>}
				{inProgress && <p className="desk-note">{pending ? '请先处理待办事项，再切换项目。' : '任务结束后可以切换项目。'}</p>}
			</div>
			<div className="desk-bottom">
				<Usage budget={snapshot.budget} open={showBudget} />
				<div className="desk-cli">
					<span className="desk-row"><i data-ready={!!info?.cliVersion}/>Muse CLI</span>
					<small title={info?.cliVersion || ''}>{checking ? '检测中…' : info?.cliVersion || '未检测到'}</small>
					<button title="重新检测 Muse CLI" aria-label="重新检测 Muse CLI" data-desktop="refresh" disabled={checking} onClick={refresh}>
						<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
							<path d="M20 10a8 8 0 1 0-.8 6M20 4v6h-6" />
						</svg>
					</button>
				</div>
			</div>
		</aside>
		<main>
			{error && <div className="desk-alert" role="alert"><span>{error}</span><button onClick={() => setError('')} aria-label="关闭提示"><Icon name="close" /></button></div>}
			<Panel key={workspace} desktop={{ workspace, canChoose, chooseFolder, startPage }} />
		</main>
		{dialog?.kind === 'budget' && <Modal title="花费管理" close={close}>
			<BudgetBar budget={snapshot.budget} desktop />
		</Modal>}
		{dialog?.kind === 'switch' && <Modal title="切换项目并启动新会话？" close={close}>
			<p className="desk-destination">{dialog.path}</p>
			<p>只打开你信任的项目。切换后 Muse 可以在新项目中读写文件和执行命令。当前对话会清空，花费记录会保留。</p>
			<div className="desk-confirm">
				<button className="mc-btn" onClick={close}>取消</button>
				<button className="mc-btn mc-primary" disabled={!canChoose} onClick={() => switchProject(dialog.path)}>切换并启动</button>
			</div>
		</Modal>}
		{dialog?.kind === 'end' && <Modal title="结束当前会话？" close={close}>
			<p>正在执行的任务会停止，未处理的审批和提问会关闭。</p>
			<div className="desk-confirm">
				<button className="mc-btn" onClick={close}>取消</button>
				<button className="mc-btn mc-stop" onClick={end}>确认结束</button>
			</div>
		</Modal>}
	</div>
}

const style = document.createElement('style')
style.textContent = [utilities, panelStyles, desktopStyles].join('\n')
document.head.appendChild(style)
const container = document.getElementById('root')!
if (bridge) {
	const unsubscribe = connectDesktop(bridge)
	window.addEventListener('pagehide', unsubscribe, { once: true })
	createRoot(container).render(<DesktopApp />)
} else {
	container.textContent = '无法连接桌面服务，请重新打开 Muse Code。'
}
