import { memo, useEffect, useRef, useState } from 'react'
import { Icon, Mark, Wave } from './icons'

const suggestions = [
	{ icon: 'search', label: '了解项目结构', prompt: '请阅读项目目录和 README，说明主要模块、程序入口和本地启动步骤。' },
	{ icon: 'diff', label: '审查当前改动', prompt: '请审查当前工作区的代码改动，优先指出可能引入的错误，标明文件和行号。' },
	{ icon: 'test', label: '补充单元测试', prompt: '请检查现有测试，找出还没覆盖的边界情况，并为它们补充单元测试。' }
] as const

export function Welcome({ onChoose }: { onChoose: (task: string) => void }) {
	return <div className="mc-empty">
		<Wave />
		<h2>想从哪里开始？</h2>
		<p>选择一个任务，或在下方输入你的想法。</p>
		<div className="mc-suggestions">
			{suggestions.map(({ icon, label, prompt }) => (
				<button key={icon} type="button" className="mc-btn" onClick={() => onChoose(prompt)} title={prompt}>
					<Icon name={icon} size={17} />{label}<Icon name="insert" size={15} />
				</button>
			))}
		</div>
	</div>
}

function Copy({ text, label }: { text: string, label: string }) {
	const [status, setStatus] = useState('')
	const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
	useEffect(() => () => clearTimeout(timeout.current), [])
	async function copy() {
		try {
			await navigator.clipboard.writeText(text)
			setStatus('已复制')
		} catch {
			setStatus('请手动复制')
		}
		clearTimeout(timeout.current)
		timeout.current = setTimeout(() => setStatus(''), 2100)
	}
	return <button type="button" className="mc-btn mc-copy" title={label} aria-label={label} onClick={copy}>
		<Icon name={status === '已复制' ? 'check' : 'copy'} size={14} /><span role="status">{status}</span>
	</button>
}

// Only render code and emphasis as elements. Model output never becomes
// raw HTML, executable links, or remote images. Unclosed fences stream live.
function Message({ text }: { text: string }) {
	return <div className="mc-bubble">{text.split('```').map((part, i) => {
		if (i % 2 === 0) {
			const prose = (i ? part.replace(/^(?:\r?\n){1,2}/, '') : part).replace(/(?:\r?\n){1,2}$/, '')
			return <span key={i}>{prose.split(/(`[^`\n]+`|\*\*[^*\n]+\*\*)/g).map((piece, j) => {
				if (j % 2 === 0) return piece
				return piece.startsWith('`') ? <code key={j}>{piece.slice(1, -1)}</code> : <strong key={j}>{piece.slice(2, -2)}</strong>
			})}</span>
		}
		const lang = part.match(/^([\w+#.-]*)[ \t]*\r?\n/)
		const code = part.slice(lang?.[0].length ?? 0).replace(/\r?\n$/, '')
		return <div className="mc-code" key={i}>
			<div><span>{lang?.[1] || '代码'}</span><Copy text={code} label="复制代码" /></div>
			<pre tabIndex={0}><code>{code}</code></pre>
		</div>
	})}</div>
}

export const Item = memo(function Item({ item }: any) {
	const text = String(item.text ?? '')
	const live = item.status === 'inProgress'
	switch (item.kind) {
		case 'userMessage':
			return <div className="mc-item mc-user"><div className="mc-bubble">{text}</div></div>
		case 'agentMessage':
			return <article className="mc-item">
				<div className="mc-who"><Mark />Muse{live ? null : <Copy text={text} label="复制回复" />}</div>
				<Message text={text} />
			</article>
		case 'reasoning': {
			const summary = text || (Array.isArray(item.summary) ? item.summary.join('\n') : '')
			return summary ? <details className="mc-tool"><summary>思考过程</summary><div className="mc-bubble">{summary}</div></details> : null
		}
		case 'toolCall': {
			const status = live ? '运行中' : item.status === 'completed' ? '已完成' : String(item.status ?? '')
			return <details className="mc-tool">
				<summary>{String(item.displayLabel ?? item.tool ?? '工具')} · {status} {String(item.statusLine ?? '')}</summary>
				{item.visibleOutput ? <pre>{String(item.visibleOutput)}</pre> : null}
			</details>
		}
		case 'userShell':
			return <div className="mc-tool">
				<div><Icon name="terminal" /> {String(item.commandText ?? '')}</div>
				{item.exitCode === undefined ? null : <div>exit {String(item.exitCode)}</div>}
				{item.visibleOutput ? <pre>{String(item.visibleOutput)}</pre> : null}
			</div>
		case 'compaction':
			return <div className="mc-hint">上下文已压缩</div>
		default: {
			const fallback = String(item.fallbackText ?? text)
			return fallback ? <div className="mc-item"><div className="mc-who">{String(item.kind)}</div><div className="mc-bubble">{fallback}</div></div> : null
		}
	}
})
