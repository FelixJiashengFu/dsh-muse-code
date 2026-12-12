import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import { createDesktopHost } from '../desktop/host.mjs'

const route = name => '/plugins/dsh-muse-code/' + name

function fixture(t, cost = '0.01') {
	const root = mkdtempSync(join(tmpdir(), 'muse-desktop-'))
	const stateDir = join(root, 'desktop')
	const workspace = join(root, '有 空格的工作区')
	const pidFile = join(root, 'child.pid')
	const script = join(root, 'fake.mjs')
	const bin = process.platform === 'win32' ? join(root, 'muse.cmd') : script
	const catalog = join(root, '.local', 'share', 'muse', 'model-catalog')
	for (const path of [stateDir, workspace, catalog]) mkdirSync(path, { recursive: true })
	writeFileSync(join(catalog, 'test.json'), JSON.stringify({ rows: [
		{ model_id: 'muse-spark-1.3-contributor', is_default: true, cost: { input: '0.1', output: '0.2' } }
	] }))
	const fake = new URL('./fake-muse-serve.mjs', import.meta.url)
	writeFileSync(script, `#!/usr/bin/env node
		import { writeFileSync } from 'node:fs'
		writeFileSync(${JSON.stringify(pidFile)}, String(process.pid))
		await import(${JSON.stringify(fake.href)})`, { mode: 0o700 })
	if (bin !== script) writeFileSync(bin, `@echo off\r\n"${process.execPath}" "${script}" %*\r\n`)
	const env = {
		HOME: root, USERPROFILE: root, MUSE_BIN: bin, MUSE_FAKE_SERVE: '1',
		MUSE_FAKE_COST_USD: cost, MUSE_FAKE_MODEL_ID: 'muse-spark-1.3-contributor', META_API_KEY: ''
	}
	const saved = { ...process.env }
	Object.assign(process.env, env)
	const instances = []
	t.after(async () => {
		for (const host of instances) await host.dispose()
		for (const key of Object.keys(env)) {
			if (saved[key] === undefined) delete process.env[key]
			else process.env[key] = saved[key]
		}
		rmSync(root, { recursive: true, force: true })
	})
	assert.equal(homedir(), root, 'use only the isolated catalog')
	return {
		stateDir, workspace, root, pidFile, bin, catalog,
		start(selected) {
			const host = createDesktopHost({ stateDir, workspace: selected })
			instances.push(host)
			return host
		}
	}
}

async function until(check) {
	for (let i = 0; i < 200; ++i) {
		if (check()) return
		await sleep(20)
	}
	assert.fail('Timed out waiting for the fake Muse host')
}

test('独立端不自动启用，也不回落到旧 DSH 项目或进程目录', async t => {
	const f = fixture(t)
	writeFileSync(join(f.stateDir, 'muse-code.json'), JSON.stringify({
		enabled: true, workspace: f.workspace, workspacePinned: join(f.root, 'removed')
	}))
	const host = f.start()
	const events = []
	const remove = host.subscribe(event => events.push(event))
	const response = await host.request(route('state'))
	assert.equal(response.loading, false)
	assert.equal(response.snapshot.enabled, false)
	assert.equal(response.snapshot.workspacePinned, null)
	assert.equal(response.snapshot.workspacePref, null)
	assert.deepEqual(events[0], { type: 'snapshot', snapshot: response.snapshot })
	for (const path of [null, '.', '', join(f.root, 'not-a-directory'), f.bin]) {
		assert.equal((await host.request(route('workspace'), { path })).ok, false)
	}
	assert.equal((await host.request(route('enable'), { enabled: true })).ok, false)
	assert.equal((await host.request(route('prompt'), { text: 'hi' })).ok, false)
	remove()
	const saved = await host.request(route('workspace'), { path: f.workspace })
	assert.equal(saved.snapshot.workspacePinned, f.workspace)
	assert.equal(events.length, 1)
	assert.match((await host.request(route('prompt'), { text: 'hi' })).error, /手动开启/)
	assert.equal(existsSync(f.pidFile), false)
})

test('桌面桥只接收明确允许的路径、方法与 64 KiB 内的 JSON 请求', async t => {
	const f = fixture(t)
	const host = f.start()
	for (const path of ['/other', route('../state'), route('events'), route('state?x=1'), route('enable')]) {
		assert.equal((await host.request(path)).ok, false)
	}
	for (const path of ['workspace?x=1', 'x/../workspace', '/workspace', '%77orkspace', 'workspace/']) {
		assert.equal((await host.request(route(path), { path: f.workspace })).ok, false)
	}
	assert.equal((await host.request(route('state'))).snapshot.workspacePinned, null)
	assert.equal((await host.request(route('state'), {})).ok, false)
	assert.equal((await host.request(route('enable'), null)).ok, false)
	assert.match((await host.request(route('interrupt'), { text: '中'.repeat(22_000) })).error, /64 KiB/)
	assert.equal((await host.request(route('budget'), { action: 'reset' })).ok, false)
	assert.equal(existsSync(join(f.root, '.dsh')), false)
	assert.equal(existsSync(f.pidFile), false)
})

test('独立端通过真实子进程完成 MSP、事件、花费和退出，重启只恢复偏好', async t => {
	const f = fixture(t)
	const host = f.start()
	const events = []
	host.subscribe(event => events.push(event))
	await host.request(route('workspace'), { path: f.workspace })
	const opened = await host.request(route('enable'), { enabled: true })
	assert.equal(opened.ok, true, opened.error)
	assert.equal(opened.snapshot.session.workspaceRoot, f.workspace)
	assert.equal(opened.snapshot.session.sessionId, 'ses_fake')
	const pid = Number(readFileSync(f.pidFile, 'utf8'))
	assert.equal(process.kill(pid, 0), true)
	assert.equal((await host.request(route('prompt'), { text: 'offline' })).ok, true)
	await until(() => events.some(event => event.type === 'turn'))
	assert.ok(events.some(event => event.type === 'budget' && event.budget.spentUsd === 0.01))
	assert.equal((await host.request(route('effort'), { effort: 'high' })).snapshot.effort, 'high')
	assert.equal((await host.request(route('budget'), { action: 'set-cap', capUsd: 25 })).budget.capUsd, 25)
	await Promise.all([host.dispose(), host.dispose()])
	assert.throws(() => process.kill(pid, 0), { code: 'ESRCH' })
	assert.equal((await host.request(route('state'))).ok, false)
	const { snapshot } = await f.start().request(route('state'))
	assert.equal(snapshot.enabled, false)
	assert.equal(snapshot.workspacePinned, f.workspace)
	assert.equal(snapshot.effortPref, 'high')
	assert.equal(snapshot.budget.spentUsd, 0.01)
	assert.equal(snapshot.budget.capUsd, 25)
	assert.equal(existsSync(join(f.root, '.dsh')), false)
})

test('桌面端保留 Rust 预算锁定并拒绝重启', async t => {
	const f = fixture(t, '9.99')
	const host = f.start(f.workspace)
	const events = []
	host.subscribe(event => events.push(event))
	assert.equal((await host.request(route('enable'), { enabled: true })).ok, true)
	assert.equal((await host.request(route('prompt'), { text: 'cap' })).ok, true)
	await until(() => events.some(event => event.type === 'status' && event.error?.includes('花费上限')))
	const { snapshot } = await host.request(route('state'))
	assert.equal(snapshot.budget.locked, true)
	assert.equal(snapshot.enabled, false)
	assert.match((await host.request(route('enable'), { enabled: true })).error, /花费上限/)
})


test('拒绝相对 MUSE_BIN，不能在打开的项目中搜索命令', async t => {
	const f = fixture(t)
	process.env.MUSE_BIN = './muse'
	const host = f.start(f.workspace)
	assert.match((await host.request(route('enable'), { enabled: true })).error, /Muse Code CLI/)
	assert.equal(existsSync(f.pidFile), false)
})

test('安装 CLI 和模型目录后在同一宿主中可以直接重试', async t => {
	const f = fixture(t)
	renameSync(f.bin, f.bin + '.pending')
	renameSync(f.catalog, f.catalog + '.pending')
	const host = f.start(f.workspace)
	assert.equal((await host.request(route('state'))).snapshot.budget.catalogOk, false)
	assert.equal((await host.request(route('enable'), { enabled: true })).ok, false)
	renameSync(f.bin + '.pending', f.bin)
	renameSync(f.catalog + '.pending', f.catalog)
	const opened = await host.request(route('enable'), { enabled: true })
	assert.equal(opened.ok, true, opened.error)
	assert.equal(opened.snapshot.budget.catalogOk, true)
	assert.equal(opened.snapshot.budget.reservedUsd, 0.1264)
})

test('退出期间也能收回没有完成握手的子进程', async t => {
	const f = fixture(t)
	writeFileSync(join(f.root, 'fake.mjs'), `#!/usr/bin/env node
		import { writeFileSync } from 'node:fs'
		writeFileSync(${JSON.stringify(f.pidFile)}, String(process.pid))
		setInterval(() => {}, 10000)`)
	const host = f.start(f.workspace)
	const starting = host.request(route('enable'), { enabled: true })
	await until(() => existsSync(f.pidFile))
	const pid = Number(readFileSync(f.pidFile, 'utf8'))
	await host.dispose()
	assert.equal((await starting).ok, false)
	assert.throws(() => process.kill(pid, 0), { code: 'ESRCH' })
})
