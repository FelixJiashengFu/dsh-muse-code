import test from 'node:test'
import assert from 'node:assert/strict'
import { PassThrough } from 'node:stream'
import { setImmediate as tick } from 'node:timers/promises'

import { MuseController, describeSubject, renderItemLine } from '../lib/controller.js'

// Drive the shipped Wasm through the real MSP adapter, with an in-memory host.
async function connect(t, budget) {
	const stdin = new PassThrough()
	const stdout = new PassThrough()
	const events = []
	const requests = []
	const send = frame => stdout.write(JSON.stringify({ jsonrpc: '2.0', ...frame }) + '\n')
	const done = new Promise(resolve => stdin.on('finish', () => resolve({ exitCode: 0 })))
	stdin.on('data', data => {
		const frame = JSON.parse(data)
		requests.push(frame)
		if (!frame.method || frame.id === undefined || frame.method === 'approval/listPending') return
		const result = frame.method === 'session/start'
			? { session: { sessionId: 's', status: 'idle', modelId: 'm' }, viewCursor: 'c1' }
			: {}
		send({ id: frame.id, result })
	})
	const controller = new MuseController({
		spawn: () => ({ stdin, stdout, done }), launch: { argv: ['fake'] },
		resolveWorkspace: () => '.', emit: event => events.push(event), budget
	})
	t.after(() => controller.stop())
	await controller.start()
	return { controller, events, requests, send, notify: (method, params) => send({ method, params }) }
}

test('MSP 消息流只推增量，历史、筛选和游标在各个会话隔离', async t => {
	const { controller, events, notify } = await connect(t)
	const second = await connect(t)
	notify('item/started', { item: { itemId: 'a', revision: 3, kind: 'agentMessage', status: 'inProgress' } })
	const before = controller.snapshot()
	notify('item/delta', { itemId: 'a', delta: '第一行\n', viewCursor: 'c2' })
	notify('item/updated', { item: { itemId: 'a', revision: 2, text: '旧内容' } })
	notify('item/delta', { itemId: 'a', delta: '第二行 🌱' })
	assert.deepEqual(events.at(-1), { type: 'delta', itemId: 'a', field: 'text', delta: '第二行 🌱' })
	assert.equal(controller.transcriptText(), 'Muse: 第一行\n第二行 🌱')
	assert.equal(controller.transcriptText({ kinds: 'userMessage' }), '（暂无对话内容）')
	assert.equal(before.items[0].text, undefined)
	assert.equal(controller.snapshot().viewCursor, 'c2')
	assert.equal(controller.items[0].text, '第一行\n第二行 🌱')
	assert.equal(second.controller.snapshot().viewCursor, 'c1')
	assert.equal(second.controller.items.length, 0)
	assert.equal(renderItemLine({ kind: 'userShell', status: 'completed', commandText: 'pwd', exitCode: 0 }), '[终端 (completed)] $ pwd → exit 0')
	assert.equal(describeSubject({ kind: 'network', host: 'example.test', port: 443 }), 'example.test:443')
})

test('待办回补忽略已处理项目，更新不改变原审批身份或权限标志', async t => {
	const { controller, requests, send, notify } = await connect(t)
	notify('approval/updated', { approvalId: 'a', currentRequirementId: 'r2' })
	const pending = requests.find(frame => frame.method === 'approval/listPending')
	notify('userInput/settled', { userInputId: 'q' })
	send({ id: pending.id, result: {
		approvals: [{ approvalId: 'a', toolName: 'write', protectedWrite: true }],
		userInputs: [{ userInputId: 'q' }, { userInputId: 'r' }]
	} })
	await tick()
	assert.equal(controller.approvals.get('a').requirementId, 'r2')
	assert.deepEqual([...controller.questions.keys()], ['r'])
	notify('approval/updated', { approvalId: 'a', toolName: 'read', protectedWrite: false, availableChoices: ['deny'] })
	const approval = controller.approvals.get('a')
	assert.equal(approval.toolName, 'write')
	assert.equal(approval.protectedWrite, true)
	assert.deepEqual(approval.choices, ['deny'])
	notify('session/closed', {})
	const snapshot = controller.snapshot()
	assert.equal(snapshot.needsRestart, true)
	assert.equal(snapshot.session, null)
	assert.deepEqual(snapshot.approvals, [])
	assert.deepEqual(snapshot.questions, [])
})

test('只收到 turn/completed 也重新检查花费，达到上限则停机', async t => {
	let locked = false
	let charged = false
	const budget = {
		snapshot: () => ({ locked }), reserveFor: () => 1, setReserve() {},
		evaluate: () => ({ allowed: !charged, reasonCode: charged ? 'cap-reached' : null }),
		recordTurnUsage({ turnId, usage }) {
			charged = turnId === 't' && usage.inputTokens === 100
			return { changed: true, snapshot: this.snapshot() }
		},
		lock(code) { locked = code === 'cap-reached' }
	}
	const { notify, controller } = await connect(t, budget)
	notify('turn/started', { turnId: 't' })
	notify('turn/completed', { turnId: 't', usage: { inputTokens: 100 }, terminal: { status: 'completed' } })
	await tick()
	assert.equal(charged, true)
	assert.equal(locked, true)
	assert.equal(controller.status, 'off')
	assert.match(controller.snapshot().lastError, /花费上限/)
})
