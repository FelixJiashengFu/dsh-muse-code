/**
 * Main-process adapter for the shared Muse host. Routes receive in-memory
 * streams only. No port is opened and no renderer-provided command is run.
 */
import { spawn } from 'node:child_process'
import { EventEmitter } from 'node:events'
import { accessSync, constants, statSync } from 'node:fs'
import { basename, delimiter, dirname, isAbsolute, join, parse } from 'node:path'
import { Readable } from 'node:stream'
import { MAX_BODY, mountHost } from '../lib/index.js'
import { resolveMuseLaunch } from '../lib/msp.js'

const BASE = '/plugins/dsh-muse-code/'
const paths = names => new Set(names.map(name => BASE + name))
const GET = paths(['state', 'auth', 'budget'])
const POST = paths([
	'workspace', 'enable', 'prompt', 'interrupt', 'approval', 'answer',
	'mode', 'model', 'effort', 'auth', 'options', 'budget', 'sandbox-check'
])
const failure = error => ({ ok: false, error: String(error?.message ?? error) })

const windows = process.platform === 'win32'
const absolute = file => typeof file === 'string' && isAbsolute(file) && (!windows || parse(file).root.length > 1)
const system32 = join(absolute(process.env.SystemRoot) ? process.env.SystemRoot : 'C:/Windows', 'System32')

// Resolve before switching to the project cwd. In particular cmd.exe must
// never search an open project's files for something named muse.
function launchFile(file) {
	if (!absolute(file) || /[\x00-\x1f]/.test(file)) return
	try {
		accessSync(file, constants.X_OK)
		if (!statSync(file).isFile()) return
	} catch {
		return
	}
	if (windows && basename(file).toLowerCase() === 'muse.cmd') {
		if (/["%!^]/.test(file)) return
		return {
			kind: 'wrapper', dir: dirname(file),
			argv: [join(system32, 'cmd.exe'), '/d', '/s', '/c', `""${file}" serve"`]
		}
	}
	if (windows && !file.toLowerCase().endsWith('.exe')) return
	return { kind: 'binary', dir: dirname(file), argv: [file, 'serve'] }
}

export function resolveDesktopLaunch() {
	if (process.env.MUSE_BIN) return launchFile(process.env.MUSE_BIN)
	const plan = resolveMuseLaunch()
	if (plan.kind === 'binary') return launchFile(plan.argv[0])
	if (plan.kind === 'wrapper') return launchFile(join(plan.dir, 'muse.cmd'))
	for (const entry of (process.env.PATH ?? '').split(delimiter)) {
		if (!absolute(entry)) continue
		for (const name of windows ? ['muse.exe', 'muse.cmd'] : ['muse']) {
			const launch = launchFile(join(entry, name))
			if (launch) return launch
		}
	}
}

function validWorkspace(path) {
	if (!absolute(path) || /[\x00-\x1f]/.test(path)) return false
	try {
		accessSync(path, constants.R_OK | constants.X_OK)
		return statSync(path).isDirectory()
	} catch {
		return false
	}
}

// Match the subprocess contract used by both MSP and short CLI commands.
// Run in a private process group on Unix so a hung helper can be reaped too.
function startChild({ argv, cwd, stdio, env }, children) {
	const [command, ...args] = argv
	const wrapper = windows && /(?:^|[\\/])cmd\.exe$/i.test(command) && args[2] === '/c'
	if (wrapper && args[3]?.startsWith('""') && args.length > 4) {
		// Preserve cmd /s /c's outer quotes around the whole fixed command.
		args[3] = args[3].slice(0, -1) + ' ' + args.splice(4).join(' ') + '"'
	}
	const child = spawn(command, args, {
		cwd, env: { ...process.env, ...env }, shell: false, detached: !windows,
		windowsHide: true, windowsVerbatimArguments: wrapper,
		stdio: [stdio.stdin, stdio.stdout, stdio.stderr]
	})
	// The child can exit between a request and a write to its stdin.
	child.stdin?.on('error', () => {})
	let forceTimer
	function signal(force) {
		if (!child.pid) return
		if (windows) {
			if (child.exitCode !== null || child.signalCode !== null) return
			// The Windows launcher may own the real CLI as a child process.
			const killer = spawn(join(system32, 'taskkill.exe'), ['/PID', String(child.pid), '/T', '/F'], { windowsHide: true, stdio: 'ignore' })
			killer.once('error', () => child.kill())
			killer.once('close', code => { if (code !== 0) child.kill() })
		} else {
			try { process.kill(-child.pid, force ? 'SIGKILL' : 'SIGTERM') } catch { /* already gone */ }
		}
	}
	function terminate() {
		if (!children.has(child) || forceTimer) return
		signal(false)
		if (!windows) forceTimer = setTimeout(() => signal(true), 750)
	}
	const done = new Promise(resolveDone => {
		let failure
		child.once('error', error => { failure = error })
		child.once('close', (exitCode, signal) => {
			clearTimeout(forceTimer)
			children.delete(child)
			resolveDone({ exitCode, signal, failure })
		})
	})
	const handle = { stdin: child.stdin, stdout: child.stdout, stderr: child.stderr, done, terminate }
	children.set(child, handle)
	return handle
}

function localRequest(bytes) {
	return Object.assign(Readable.from(bytes ? [bytes] : []), {
		method: bytes ? 'POST' : 'GET',
		socket: { remoteAddress: '127.0.0.1' },
		headers: { 'content-type': 'application/json', 'x-muse-code': '1' }
	})
}

export function createDesktopHost({ stateDir, workspace } = {}) {
	if (!absolute(stateDir)) throw new Error('需要独立的桌面应用数据目录。')
	const routes = new Map()
	const children = new Map()
	const disposers = []
	const subscriptions = new Set()
	let closing
	const webServer = {
		register({ path, handler }) {
			routes.set(path, handler)
			return () => routes.delete(path)
		}
	}
	const subprocess = {
		spawn(spec) {
			if (closing) throw new Error('应用正在退出。')
			return startChild(spec, children)
		}
	}
	const ctx = {
		webServer,
		tools: { register() {} },
		get: name => ({ webServer, subprocess })[name],
		inject: (_services, mount) => mount(ctx),
		effect(setup) {
			const cleanup = setup()
			if (typeof cleanup === 'function') disposers.push(cleanup)
		}
	}
	const ready = mountHost(ctx, {}, {
		stateDir, workspace, validWorkspace,
		// Users can install or update the CLI while the desktop app is open.
		get launch() {
			const plan = resolveDesktopLaunch()
			if (!plan) throw new Error('找不到可执行的 Muse Code CLI。请安装并登录 Muse，再重新检测。')
			return plan
		}
	})

	async function request(path, body) {
		if (!(body === undefined ? GET : POST).has(path)) return failure('不支持此操作。')
		try {
			const bytes = body === undefined ? undefined : Buffer.from(JSON.stringify(body))
			if (bytes?.length > MAX_BODY) return failure('请求体超过 64 KiB')
			if (bytes && (!body || typeof body !== 'object' || Array.isArray(body))) return failure('请求体必须为 JSON 对象。')
			await ready
			if (closing) return failure('应用正在退出。')
			let response
			await routes.get(path)(localRequest(bytes), {
				writeHead() {},
				end(payload, cb) { response = JSON.parse(payload); cb?.() }
			})
			return response ?? failure('Muse 未返回结果。')
		} catch (error) {
			return failure(error)
		}
	}

	function subscribe(listener) {
		if (closing || typeof listener !== 'function') return () => {}
		const response = new EventEmitter()
		function remove() {
			if (subscriptions.delete(remove)) response.emit('close')
		}
		subscriptions.add(remove)
		response.writeHead = () => {}
		response.end = remove
		response.write = chunk => {
			// The shared SSE route emits one complete frame per write.
			if (!chunk.startsWith('data: ')) return
			const event = JSON.parse(chunk.slice(6))
			queueMicrotask(() => {
				if (!subscriptions.has(remove)) return
				try { listener(event) } catch { remove() }
			})
		}
		// Defer the first snapshot until persisted preferences are loaded.
		void ready.then(() => {
			if (subscriptions.has(remove)) routes.get(BASE + 'events')(localRequest(), response)
		})
		return remove
	}

	function dispose() {
		closing ??= (async () => {
			await ready
			for (const remove of subscriptions) remove()
			const stopChildren = () => {
				for (const handle of children.values()) handle.terminate()
			}
			// Prefer session/leave, but bound shutdown if a child stops answering.
			const deadline = setTimeout(stopChildren, 1500)
			try {
				for (const cleanup of disposers.reverse()) await cleanup()
			} finally {
				clearTimeout(deadline)
				stopChildren()
				await Promise.all([...children.values()].map(handle => handle.done))
			}
		})()
		return closing
	}
	return { request, subscribe, dispose }
}
