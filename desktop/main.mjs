import { app, BrowserWindow, dialog, ipcMain, Menu, nativeImage, protocol, session, shell } from 'electron'
import { execFile } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { promisify } from 'node:util'
import { createDesktopHost, resolveDesktopLaunch } from './host.mjs'

const smoke = process.argv.includes('--smoke-test')
const scratch = smoke ? mkdtempSync(join(tmpdir(), 'muse-smoke-')) : undefined
if (scratch) {
	app.setPath('userData', scratch)
	app.commandLine.appendSwitch('disable-http-cache')
	app.commandLine.appendSwitch('disable-gpu-shader-disk-cache')
}
const entry = 'museapp://local/index.html'
const website = 'https://muse.meta.ai/'
let window
let host
let unsub
let selected
let quitting = false

protocol.registerSchemesAsPrivileged([{
	scheme: 'museapp', privileges: { standard: true, secure: true, supportFetchAPI: true }
}])

// Never serve arbitrary file paths. The renderer receives two packaged assets
// and cannot make network requests, invoke Node, or navigate away.
function serveUI() {
	const files = new Map([[entry, ['index.html', 'text/html']], ['museapp://local/renderer.js', ['renderer.js', 'text/javascript']]])
	protocol.handle('museapp', async request => {
		const asset = files.get(request.url)
		if (!asset || request.method !== 'GET') return new Response(null, {status: 404})
		const [file, type] = asset
		return new Response(await readFile(join(import.meta.dirname, file)), {headers: {
			'Content-Type': type + '; charset=utf-8',
			'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
			'X-Content-Type-Options': 'nosniff'
		}})
	})
	session.defaultSession.setPermissionRequestHandler((_contents, _permission, callback) => callback(false))
	session.defaultSession.setPermissionCheckHandler(() => false)
}

async function cliVersion() {
	if (smoke) return null
	const launch = resolveDesktopLaunch()
	if (!launch) return null
	const {argv, kind} = launch
	// Launcher wrappers on Windows run a fixed subcommand, never user input.
	if (kind === 'binary' || kind === 'path-unix') argv[1] = '--version'
	else argv[argv.length - 1] = argv.at(-1).replace(/serve("?\s*)$/, '--version$1')
	try {
		const {stdout} = await promisify(execFile)(argv[0], argv.slice(1), {
			cwd: app.getPath('home'), timeout: 9000, maxBuffer: 32768, windowsHide: true,
			windowsVerbatimArguments: kind === 'wrapper' || kind === 'path'
		})
		return stdout.match(/\d+\.\d+\.\d+(?:-[\w.]+)?/)?.[0] ?? null
	} catch { return null }
}

function trusted(event) {
	const wc = window?.webContents
	return !!wc && event.sender === wc && event.senderFrame === wc.mainFrame && event.senderFrame.url === entry
}

function registerIPC() {
	const handle = (name, callback) => ipcMain.handle('muse:' + name, (event, ...args) => {
		if (!trusted(event)) throw new Error('Untrusted Muse window')
		return callback(...args)
	})
	handle('info', async () => ({ version: app.getVersion(), platform: process.platform, cliVersion: await cliVersion() }))
	handle('website', () => shell.openExternal(website))
	handle('folder', async () => {
		const result = await dialog.showOpenDialog(window, {
			title: '选择可信任的项目文件夹', buttonLabel: '选择此项目',
			message: 'Muse 将能读取和修改所选项目。只选择你信任的文件夹。',
			properties: ['openDirectory']
		})
		selected = result.canceled ? null : result.filePaths[0]
		return selected
	})
	handle('request', async (path, body) => {
		if (path === '/plugins/dsh-muse-code/workspace') {
			if (!selected || body?.path !== selected) return {ok: false, error: '请先用文件夹选择器选定项目。'}
			selected = null
		}
		return host.request(path, body)
	})
	ipcMain.on('muse:subscribe', event => {
		if (!trusted(event)) return
		unsub?.()
		unsub = host.subscribe(payload => {
			if (window && !window.isDestroyed()) window.webContents.send('muse:event', payload)
		})
	})
	ipcMain.on('muse:unsubscribe', event => { if (trusted(event)) unsubscribe() })
}

function unsubscribe() {
	unsub?.()
	unsub = undefined
}

function createWindow() {
	window = new BrowserWindow({
		width: 1100, height: 802, minWidth: 760, minHeight: 560,
		show: false, backgroundColor: '#f6f8fb', title: 'Muse Code',
		...(process.platform === 'linux' ? {icon: nativeImage.createFromPath(join(import.meta.dirname, 'icon.png'))} : {}),
		webPreferences: {
			preload: join(import.meta.dirname, 'preload.cjs'),
			nodeIntegration: false, contextIsolation: true, sandbox: true, webviewTag: false,
			spellcheck: false, devTools: !app.isPackaged
		}
	})
	const wc = window.webContents
	wc.setWindowOpenHandler(() => ({ action: 'deny' }))
	wc.on('will-navigate', event => event.preventDefault())
	wc.on('will-attach-webview', event => event.preventDefault())
	wc.on('did-start-navigation', (_event, _url, _inPlace, mainFrame) => {
		if (mainFrame) { unsubscribe(); selected = null }
	})
	window.on('closed', () => { unsubscribe(); window = undefined })
	if (!smoke) window.once('ready-to-show', () => window.show())
	return window.loadURL(entry)
}

function setupMenu() {
	const mac = process.platform === 'darwin'
	Menu.setApplicationMenu(Menu.buildFromTemplate([
		...(mac ? [{role:'appMenu'}] : []),
		{ label:'文件', submenu:[mac ? {role:'close'} : {role:'quit'}] },
		{ label:'编辑', submenu:[{role:'undo'},{role:'redo'},{type:'separator'},{role:'cut'},{role:'copy'},{role:'paste'},{role:'selectAll'}] },
		{ label:'视图', submenu:[{role:'resetZoom'},{role:'zoomIn'},{role:'zoomOut'},{role:'togglefullscreen'}] },
		{ label:'帮助', submenu:[
			{label:'使用说明书',click:()=>shell.openExternal('https://github.com/FelixJiashengFu/dsh-muse-code/blob/main/docs/user-guide.md')},
			{label:'Muse Code 官网',click:()=>shell.openExternal(website)}
		]}
	]))
}

async function launch() {
	await app.whenReady()
	serveUI()
	setupMenu()
	host = await createDesktopHost({ stateDir: join(app.getPath('userData'), 'state') })
	registerIPC()
	await createWindow()
	if (smoke) {
		// Exercise the packaged renderer, sandboxed preload, host and Wasm
		// without starting Muse, accessing any project, or requiring credentials.
		const deadline = Date.now() + 12000
		do {
			const ready = await window.webContents.executeJavaScript(`(async () => {
				if (!document.querySelector('[data-desktop="download"]')) return false
				const state = await window.museDesktop.request('/plugins/dsh-muse-code/state')
				return state.ok && state.snapshot?.budget?.capUsd === 10 && !state.snapshot.enabled
			})()`)
			if (ready) {
				console.log('MUSE_DESKTOP_READY')
				app.quit()
				return
			}
			await new Promise(resolve => setTimeout(resolve, 100))
		} while (Date.now() < deadline)
		throw new Error('Desktop renderer or host failed smoke test')
	}
}

if (!app.requestSingleInstanceLock()) {
	app.quit()
} else {
	app.on('second-instance', () => {
		if (window?.isMinimized()) window.restore()
		window?.show()
		window?.focus()
	})
	app.on('window-all-closed', () => app.quit())
	app.on('before-quit', event => {
		if (quitting || !host) return
		event.preventDefault()
		quitting = true
		unsubscribe()
		Promise.resolve(host.dispose()).finally(() => app.quit())
	})
	if (scratch) app.on('quit', () => { try { rmSync(scratch, {recursive:true, force:true}) } catch {} })
	launch().catch(error => {
		if (smoke) { console.error(error); app.exit(1); return }
		else dialog.showErrorBox('Muse Code 无法启动', String(error.message ?? error))
		process.exitCode = 1
		app.quit()
	})
}
