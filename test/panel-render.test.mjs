/**
 * Render-level test for the Muse Code panel (Liquid Glass build).
 *
 * Loads the built `lib/client.js` bundle into a vm sandbox with the mini
 * React runtime from `test/mini-harness.mjs` and drives the actual
 * components (`Panel`, `Toggle`, `ApprovalCard`, `QuestionCard`,
 * `BudgetBar`, `SandboxNotice`, plus the vendored Liquid Glass controls
 * they render) through the states the panel has to survive:
 *
 *  - slot/tab registration (`conversation.input.left`,
 *    `sidebar.right.pane.tab` key `muse-code`, tab type);
 *  - idle session with the sandbox unavailable (amber strip + probe);
 *  - unsandboxed mode on (red strip + the only control that can turn it off);
 *  - sandbox available (no strip at all);
 *  - locked spend guard (budget card, preset chips + slider raise the cap,
 *    composer disabled, slide-to-confirm reset present);
 *  - approval cards (decision buttons, feedback only where declared);
 *  - multi-question cards (every question answered, one submit, one POST);
 *  - transcript item kinds, including the filtered housekeeping kinds;
 *  - the composer toggle's badge and pressed state;
 *  - the approval-mode picker carrying the host's mode options.
 *
 * It never starts Muse, never touches the DSH host and never writes files.
 * Run `npm run build` first, then: node test/panel-render.test.mjs
 */
import assert from 'node:assert/strict'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { createRenderer, findAll, loadClientBundle, textOf } from './mini-harness.mjs'

const HERE = dirname(fileURLToPath(import.meta.url))
const CLIENT_PATH = join(HERE, '..', 'lib', 'client.js')

const { exports: clientExports, fetchCalls: calls, eventSources, internals } = loadClientBundle(CLIENT_PATH)
assert.equal(typeof clientExports.apply, 'function', 'bundle exports apply')
assert.equal(Array.from(clientExports.inject).join(','), 'slots', 'bundle exports inject [slots]')
const { store, Toggle, Panel, ApprovalCard, QuestionCard, BudgetBar } = clientExports.__test
assert.ok(store && Toggle && Panel && ApprovalCard && QuestionCard && BudgetBar, '__test handle exposes components')

const mount = (component, props) => createRenderer(internals).mount(component, props)

// ── registration capture ────────────────────────────────────────────────────
const slotEntries = []
const tabTypes = []
const sidebarCalls = { openTab: [], close: [] }
clientExports.apply({
	effect(fn) { const cleanup = fn(); if (typeof cleanup === 'function') cleanup() },
	slots: {
		inject(seat, factory) { factory(); return () => {} },
		register(registration, component) { slotEntries.push({ ...registration, component }); return () => {} }
	},
	inject(names, callback) { callback({ get: () => ({ register: (definition) => { tabTypes.push(definition); return () => {} } }) }) },
	get: (name) => (name === 'sidebarRight'
		? { openTab: (kind, options) => sidebarCalls.openTab.push({ kind, options }), close: (id) => sidebarCalls.close.push(id) }
		: undefined)
})

// ── interaction helpers ─────────────────────────────────────────────────────
const flush = () => new Promise((resolve) => setTimeout(resolve, 0))
const fakeEvent = () => {
	const event = {
		preventDefault() {},
		stopPropagation() {},
		currentTarget: {},
		target: {},
		persist() {},
		isDefaultPrevented: () => event.defaultPrevented,
		defaultPrevented: false,
		button: 0,
		buttons: 0,
		pointerId: 1,
		pointerType: 'mouse',
		clientX: 0,
		clientY: 0,
		detail: 1,
		type: 'click',
		// UI SDK's Button press handler reads syntheticEvent.nativeEvent first.
		nativeEvent: null
	}
	event.nativeEvent = event
	return event
}

/**
 * Button label text as a reader sees it: glass components render invisible
 * measuring copies and aria-hidden letter animations next to the real label,
 * so skip <style> rules, `invisible` measuring spans and aria-hidden subtrees.
 */
function labelText(node) {
	if (typeof node === 'string') return node
	if (typeof node === 'number') return String(node)
	if (node === null || node === undefined || typeof node !== 'object') return ''
	if (Array.isArray(node)) return node.map(labelText).join('')
	if (node.type === 'style') return ''
	if (node.props?.['aria-hidden'] === true) return ''
	if (typeof node.props?.className === 'string' && node.props.className.includes('invisible')) return ''
	return (node.children ?? []).map(labelText).join('')
}

function buttonByText(handle, text) {
	return findAll(handle.tree, (el) => el.type === 'button' && labelText(el).trim() === text)[0]
}

/** The native fold toggle of a collapsible panel/section, by its data-fold title. */
function foldButton(handle, title) {
	return findAll(handle.tree, (el) => el.type === 'button' && el.props['data-fold'] === title)[0]
}

function inputByPlaceholder(handle, placeholder) {
	return findAll(handle.tree, (el) => (el.type === 'input' || el.type === 'textarea') && el.props.placeholder === placeholder)[0]
}

function inputByLabel(handle, label) {
	return findAll(handle.tree, (el) => (el.type === 'input' || el.type === 'textarea') && el.props['aria-label'] === label)[0]
}

async function press(handle, button) {
	assert.ok(button, 'button to press must exist')
	assert.notEqual(button.props.disabled, true, 'pressed button must be enabled')
	try {
		button.props.onClick(fakeEvent())
	} catch (error) {
		// UI SDK's Button runs its press bookkeeping after the consumer's
		// onClick; that bookkeeping reads the activation event a real
		// pointerdown would have stored, which the mini DOM never produced.
		// The consumer handler has already run by then — every press below
		// asserts its fetch, so a genuinely broken handler still fails.
		if (!/defaultPrevented/.test(String(error?.message ?? error))) throw error
	}
	handle.rerender()
	await flush()
	handle.rerender()
}

function type(handle, field, value) {
	assert.ok(field, 'field to type into must exist')
	const event = { target: { value }, currentTarget: { value } }
	field.props.onChange(event)
	handle.rerender()
}

/** Reset the shared store to one complete snapshot. */
function seed(overrides = {}) {
	store.set({
		enabled: true,
		status: 'idle',
		session: { sessionId: 'session-1', modelId: 'muse-wonder-1.0', providerId: 'meta', workspaceRoot: 'K:\\Redshift', approvalMode: 'onRequest' },
		items: [],
		approvals: [],
		questions: [],
		usage: null,
		lastTurn: null,
		lastError: null,
		budget: null,
		host: { version: '1.4.12', platformFamily: 'windows', sandbox: 'unavailable', sandboxReason: null, schemaVersion: 1, schemaFingerprint: 'sha256:test' },
		disableSandbox: false,
		...overrides
	})
}

const results = []
async function check(name, fn) {
	await fn()
	results.push(name)
	console.log(`PASS  ${name}`)
}

// ── 0. registration ─────────────────────────────────────────────────────────
await check('slot-and-tab-registration', () => {
	assert.ok(slotEntries.some((entry) => entry.name === 'conversation.input.left' && typeof entry.component === 'function'), 'composer toggle slot')
	assert.ok(slotEntries.some((entry) => entry.name === 'sidebar.right.pane.tab' && entry.key === 'muse-code'), 'panel slot key muse-code')
	const tabType = tabTypes.find((definition) => definition?.id === 'muse-code')
	assert.ok(tabType !== undefined && tabType.kind === 'muse-code', 'tab type { id: muse-code, kind: muse-code }')
})

// ── 1. idle panel with the sandbox unavailable ──────────────────────────────
await check('panel-idle-sandbox-unavailable', () => {
	seed()
	const handle = mount(Panel, { sessionId: 'session-1', useTabInfo: () => ({ tab: { id: 'tab-9' } }) })
	const text = textOf(handle.tree)
	assert.ok(text.includes('Muse Code'), 'header present')
	assert.ok(text.includes('muse-wonder-1.0'), 'model shown')
	assert.ok(text.includes('空闲'), 'idle state shown')
	assert.ok(text.includes('Muse 无法在本机启用沙箱'), 'amber strip shown')
	assert.ok(text.includes('sandboxAvailability = unavailable'), 'reason shown')
	assert.ok(buttonByText(handle, '检测沙箱'), 'probe button present')
	assert.ok(text.includes('滑动开启无沙箱模式（危险）'), 'slide-to-confirm enable present')
	assert.equal(store.tabId, 'tab-9', 'tab id captured for closePanel')
	assert.ok(inputByLabel(handle, '给 Muse 的任务'), 'composer placeholder')
})

await check('composer-native-send-and-ime', async () => {
	seed()
	const handle = mount(Panel, { sessionId: 'session-1' })
	const button = buttonByText(handle, '发送')
	assert.ok(button.props.className.split(' ').includes('mc-send'))
	assert.equal(button.props.disabled, true)
	const field = () => inputByLabel(handle, '给 Muse 的任务')
	const before = calls.length
	await press(handle, buttonByText(handle, '了解项目结构'))
	assert.match(field().props.value, /README/)
	assert.equal(calls.length, before, 'suggestions only populate a draft')
	type(handle, field(), '检查冒烟测试')
	const enter = (props = {}) => field().props.onKeyDown({ key: 'Enter', ...fakeEvent(), ...props })
	enter({ nativeEvent: { isComposing: true } })
	enter({ keyCode: 229 })
	enter({ shiftKey: true })
	enter({ repeat: true })
	assert.equal(calls.length, before)
	enter()
	enter()
	type(handle, field(), '还在输入')
	await flush()
	handle.rerender()
	assert.equal(calls.length, before + 1, 'repeated submit sends only one prompt')
	assert.deepEqual(calls.at(-1).body, { text: '检查冒烟测试', steer: false, sessionId: 'session-1' })
	assert.equal(field().props.value, '还在输入', 'a slow reply preserves new input')
})

await check('snapshot-stream-bounds-and-immutable-deltas', () => {
	seed({ lastError: 'old error' })
	store.apply({ type: 'turn', turn: { terminal: { status: 'completed' } } })
	assert.equal(store.get().lastError, null)
	for (let id = 0; id < 401; id++) store.apply({ type: 'item', item: { itemId: id, summary: ['旧'] } })
	const old = store.get().items
	assert.equal(old.length, 400)
	assert.equal(old[0].itemId, 1)
	store.apply({ type: 'delta', itemId: 1, field: 'summary.0', delta: '的' })
	assert.equal(old[0].summary[0], '旧')
	assert.equal(store.get().items[0].summary[0], '旧的')
	store.apply({ type: 'delta', itemId: 1, field: '__proto__.bad', delta: 'ignore' })
	assert.equal(store.get().items[0].bad, undefined)
})

await check('fenced-code-renders-as-inert-text', () => {
	seed({ items: [{ itemId: 'i', kind: 'agentMessage', text: '示例\n```html\n<img src=x>\n```' }] })
	const handle = mount(Panel, { sessionId: 'session-1' })
	assert.equal(findAll(handle.tree, el => el.type === 'img').length, 0)
	assert.ok(textOf(handle.tree).includes('<img src=x>'))
	assert.ok(findAll(handle.tree, el => el.props['aria-label'] === '复制代码').length)
})

// ── 2. unsandboxed mode: red strip and the only way back ────────────────────
await check('panel-unsandboxed-mode', async () => {
	seed({ disableSandbox: true })
	const handle = mount(Panel, { sessionId: 'session-1' })
	const text = textOf(handle.tree)
	assert.ok(text.includes('无沙箱模式已开启'), 'red strip shown')
	assert.ok(!text.includes('Muse 无法在本机启用沙箱'), 'amber strip replaced')
	const off = buttonByText(handle, '关闭无沙箱模式')
	assert.ok(off, 'turn-off control present')
	await press(handle, off)
	assert.equal(calls[calls.length - 1].url, '/plugins/dsh-muse-code/options')
	assert.equal(calls[calls.length - 1].body.disableSandbox, false)
})

// ── 3. sandbox available: nothing to warn about ─────────────────────────────
await check('panel-sandbox-available', () => {
	seed({ host: { version: '1.4.12', sandbox: 'available', sandboxReason: null } })
	const text = textOf(mount(Panel, { sessionId: 'session-1' }).tree)
	assert.ok(!text.includes('Muse 无法在本机启用沙箱'), 'no amber strip')
	assert.ok(!text.includes('无沙箱模式已开启'), 'no red strip')
})

// ── 4. locked spend guard ───────────────────────────────────────────────────
const lockedBudget = {
	capUsd: 10,
	spentUsd: 10,
	remainingUsd: 0,
	reservedUsd: 6.591988,
	availableUsd: 0,
	locked: true,
	lockedCode: 'cap-reached',
	lockedReason: '已达到花费上限。',
	status: 'locked',
	calls: 3,
	capSource: 'panel'
}

await check('panel-budget-locked', () => {
	seed({ status: 'off', budget: lockedBudget })
	const handle = mount(Panel, { sessionId: 'session-1' })
	const text = textOf(handle.tree)
	assert.ok(text.includes('花费 $10.00 / $10.00'), 'spend card shown')
	assert.ok(text.includes('已达到花费上限'), 'reason shown')
	assert.ok(buttonByText(handle, '$25'), 'preset raise-cap chip present while locked')
	const textarea = findAll(handle.tree, (el) => el.type === 'textarea' && String(el.props.placeholder ?? '').includes('已触发花费上限'))[0]
	assert.ok(textarea, 'locked composer textarea present (glass inputs render mirror textareas too)')
	assert.equal(textarea.props.disabled, true, 'composer disabled while locked')
})

await check('budget-preset-and-slider-raise-cap', async () => {
	const handle = mount(BudgetBar, { budget: lockedBudget })
	// Slide-to-confirm reset is present with its real promise handler.
	const slide = findAll(handle.tree, (el) => el.type === 'component' && el.props.children === '滑动重置花费记录')[0]
	assert.ok(slide, 'slide-to-confirm reset present')
	assert.equal(typeof slide.props.onConfirm, 'function', 'reset carries a real onConfirm promise')

	// One-tap preset.
	await press(handle, buttonByText(handle, '$25'))
	let call = calls[calls.length - 1]
	assert.equal(call.url, '/plugins/dsh-muse-code/budget')
	assert.deepEqual(call.body, { action: 'set-cap', capUsd: 25 })

	// Slider drags the draft; the exact input shows it; 保存上限 posts it.
	// (Native range input: the kit's canvas slider mis-measures in this host.)
	const slider = findAll(handle.tree, (el) => el.type === 'input' && el.props.type === 'range')[0]
	assert.ok(slider, 'native range slider present')
	slider.props.onChange({ target: { value: '42' }, currentTarget: { value: '42' } })
	handle.rerender()
	const field = inputByLabel(handle, '花费上限（美元）')
	assert.ok(field, 'exact cap input present')
	assert.equal(String(field.props.value), '42', 'slider moved the draft input')
	await press(handle, buttonByText(handle, '保存上限'))
	call = calls[calls.length - 1]
	assert.equal(call.url, '/plugins/dsh-muse-code/budget')
	assert.deepEqual(call.body, { action: 'set-cap', capUsd: 42 })
})

// ── 5. approval cards ───────────────────────────────────────────────────────
await check('approval-card-feedback-rule', async () => {
	const approval = {
		approvalId: 'a1',
		requirementId: 'r1',
		toolName: 'shell',
		subject: { kind: 'shell', command: 'npm test' },
		choices: [
			{ choiceId: 'c1', decision: 'approved', label: '允许' },
			{ choiceId: 'c2', decision: 'denied', label: '拒绝', acceptsFeedback: true }
		]
	}
	const handle = mount(ApprovalCard, { approval })
	const text = textOf(handle.tree)
	assert.ok(text.includes('需要你批准：shell'), 'title')
	assert.ok(text.includes('npm test'), 'subject rendered')
	const note = inputByPlaceholder(handle, '可选：拒绝时给 Muse 的说明')
	assert.ok(note, 'feedback input appears because a choice accepts it')
	type(handle, note, '先别跑测试')
	await press(handle, buttonByText(handle, '拒绝'))
	const call = calls[calls.length - 1]
	assert.equal(call.url, '/plugins/dsh-muse-code/approval')
	assert.equal(call.body.choiceId, 'c2')
	assert.equal(call.body.requirementId, 'r1')
	assert.equal(call.body.feedback, '先别跑测试')

	const noFeedback = mount(ApprovalCard, {
		approval: { ...approval, choices: [{ choiceId: 'c3', decision: 'approved', label: '允许' }] }
	})
	assert.equal(inputByPlaceholder(noFeedback, '可选：拒绝时给 Muse 的说明'), undefined, 'no feedback field without acceptsFeedback')
})

// ── 6. multi-question cards ─────────────────────────────────────────────────
await check('question-card-multi-question', async () => {
	const question = {
		userInputId: 'u1',
		questions: [
			{
				id: 'q1',
				header: '范围',
				question: '要改哪些包？',
				selection: { mode: 'multiple', minSelections: 1, maxSelections: 2 },
				options: [{ label: 'core' }, { label: 'web' }, { label: 'docs' }]
			},
			{ id: 'q2', header: '备注', question: '还有什么要补充？', options: [] }
		]
	}
	const handle = mount(QuestionCard, { question })
	const text = textOf(handle.tree)
	assert.ok(text.includes('Muse 在问你（2 个问题）'), 'multi header')
	assert.ok(text.includes('要改哪些包？'), 'first question')
	assert.ok(text.includes('可多选（最多 2 项）'), 'multi hint')
	assert.ok(text.includes('每个问题都选好后再一起提交'), 'incomplete hint')

	const before = calls.length
	const guardedSubmit = buttonByText(handle, '提交回答')
	assert.ok(guardedSubmit, 'submit button present')
	assert.equal(guardedSubmit.props.disabled, true, 'submit disabled until every answer is usable')
	assert.equal(calls.length, before, 'no POST before completion')

	await press(handle, buttonByText(handle, 'core'))
	await press(handle, buttonByText(handle, 'web'))
	const field = inputByPlaceholder(handle, '输入回答')
	assert.ok(field, 'free-text field present')
	type(handle, field, '顺手更新 README')
	await press(handle, buttonByText(handle, '提交回答'))
	const call = calls[calls.length - 1]
	assert.equal(call.url, '/plugins/dsh-muse-code/answer')
	assert.equal(call.body.userInputId, 'u1')
	assert.deepEqual(call.body.answers, [
		{ questionId: 'q1', selectedLabels: ['core', 'web'] },
		{ questionId: 'q2', freeText: '顺手更新 README' }
	])
})

// ── 7. transcript item kinds ────────────────────────────────────────────────
await check('transcript-item-kinds', () => {
	seed({
		items: [
			{ itemId: 'i1', kind: 'userMessage', status: 'completed', revision: 1, text: '把测试跑一遍' },
			{ itemId: 'i2', kind: 'agentMessage', status: 'completed', revision: 1, text: '好的，先看仓库结构。' },
			{ itemId: 'i3', kind: 'reasoning', status: 'completed', revision: 1, summary: ['先读 README', '再看 package.json'] },
			{ itemId: 'i4', kind: 'toolCall', status: 'completed', revision: 2, tool: 'shell', displayLabel: 'ls -la', statusLine: 'exit 0', visibleOutput: 'total 12' },
			{ itemId: 'i5', kind: 'userShell', status: 'completed', revision: 1, commandText: 'git status', exitCode: 0, visibleOutput: 'clean' },
			{ itemId: 'i6', kind: 'mysteryKind', status: 'completed', revision: 1, fallbackText: '未知条目' },
			{ itemId: 'i7', kind: 'reminderChild', status: 'completed', revision: 1, text: 'housekeeping-should-hide' }
		]
	})
	const text = textOf(mount(Panel, { sessionId: 'session-1' }).tree)
	assert.ok(text.includes('把测试跑一遍'), 'user message')
	assert.ok(text.includes('好的，先看仓库结构。'), 'agent message')
	assert.ok(text.includes('先读 README'), 'reasoning summary')
	assert.ok(text.includes('ls -la'), 'tool label')
	assert.ok(text.includes('total 12'), 'tool output')
	assert.ok(text.includes('git status'), 'shell command')
	assert.ok(text.includes('未知条目'), 'unknown kind falls back to fallbackText')
	assert.ok(!text.includes('housekeeping-should-hide'), 'housekeeping kind filtered')
})

// ── 8. composer toggle ──────────────────────────────────────────────────────
await check('toggle-badge-and-state', () => {
	seed({
		status: 'running',
		// 待办徽标数审批+提问两者（1+1=2），不只是审批。
		approvals: [{ approvalId: 'a1', choices: [], toolName: 'shell' }],
		questions: [{ userInputId: 'u1', questions: [] }]
	})
	const handle = mount(Toggle, { sessionId: 'session-1' })
	const button = findAll(handle.tree, (el) => el.type === 'button')[0]
	assert.ok(button, 'toggle renders a host button')
	assert.equal(button.props['aria-pressed'], true, 'pressed while enabled')
	const text = textOf(handle.tree)
	assert.ok(text.includes('Muse'), 'toggle label')
	assert.ok(text.includes('2'), 'approval badge count')
	assert.match(String(button.props.title), /已开启/)
})

async function mountSettings() {
	const handle = mount(Panel, { sessionId: 'session-1' })
	assert.equal(foldButton(handle, '工作区'), undefined, 'settings stay out of chat')
	await press(handle, findAll(handle.tree, el => el.props['aria-label'] === '会话设置')[0])
	return handle
}

// ── 9. approval-mode picker ────────────────────────────
await check('mode-picker-present', async () => {
	seed()
	const handle = await mountSettings()
	await press(handle, foldButton(handle, '审批模式'))
	const active = buttonByText(handle, '按需审批')
	assert.ok(active, 'approval mode buttons rendered')
	assert.equal(active.props['aria-pressed'], true, 'live session mode is pressed')
	assert.ok(buttonByText(handle, '未匹配询问'), 'promptUnmatched option offered')
	assert.ok(buttonByText(handle, '全部允许'), 'allowAll option offered')
	assert.ok(buttonByText(handle, '未匹配拒绝'), 'denyUnmatched option offered')
	await press(handle, buttonByText(handle, '未匹配询问'))
	const call = calls[calls.length - 1]
	assert.equal(call.url, '/plugins/dsh-muse-code/mode')
	assert.deepEqual(call.body, { mode: 'promptUnmatched' })
})

// ── 9b. session settings strip: model picker + workspace ────────────────────
await check('settings-strip-model-picker', async () => {
	seed({
		budget: {
			capUsd: 10, spentUsd: 0, remainingUsd: 10, reservedUsd: 6.592, availableUsd: 3.408,
			locked: false, status: 'ok', calls: 0, capSource: 'panel',
			models: [
				{ modelId: 'muse-spark-1.3-contributor', label: 'Spark Contributor', inputUsd: 0.1, outputUsd: 0.2, worstUsd: 0.1264, isDefault: true },
				{ modelId: 'muse-wonder-1.0', label: 'Wonder', inputUsd: 4, outputUsd: 20, worstUsd: 6.592, isDefault: false }
			]
		}
	})
	const handle = await mountSettings()
	const text = textOf(handle.tree)
	assert.ok(text.includes('跟随 DSH'), 'workspace mode is visible while folded')
	assert.ok(text.includes('最坏单次预留'), 'current model reserve hint shown')
	await press(handle, foldButton(handle, '模型'))
	const live = buttonByText(handle, 'muse-wonder-1.0')
	assert.ok(live, 'model buttons rendered')
	assert.equal(live.props['aria-pressed'], true, 'shows the live session model, not the catalog default')
	assert.ok(buttonByText(handle, 'muse-spark-1.3-contributor'), 'catalog models offered')
	await press(handle, buttonByText(handle, 'muse-spark-1.3-contributor'))
	const call = calls[calls.length - 1]
	assert.equal(call.url, '/plugins/dsh-muse-code/model')
	assert.deepEqual(call.body, { modelId: 'muse-spark-1.3-contributor' })
})

await check('workspace-settings', async () => {
	seed()
	const handle = await mountSettings()
	await press(handle, foldButton(handle, '工作区'))
	const field = inputByLabel(handle, '工作区路径')
	assert.equal(field.props.value, 'K:\\Redshift', 'the active path is populated when opened')
	type(handle, field, 'K:\\Second Project')
	const [form] = findAll(handle.tree, (el) => el.type === 'form')
	form.props.onSubmit(fakeEvent())
	await flush()
	assert.equal(calls.at(-1).url, '/plugins/dsh-muse-code/workspace')
	assert.deepEqual(calls.at(-1).body, { path: 'K:\\Second Project', sessionId: 'session-1' })

	seed({ workspacePinned: 'K:\\Second Project' })
	const pinned = await mountSettings()
	await press(pinned, foldButton(pinned, '工作区'))
	await press(pinned, buttonByText(pinned, '恢复跟随 DSH'))
	assert.deepEqual(calls.at(-1).body, { path: null, sessionId: 'session-1' })

	seed({ status: 'running' })
	const running = await mountSettings()
	await press(running, foldButton(running, '工作区'))
	assert.equal(inputByLabel(running, '工作区路径').props.disabled, true)
})

// ── 9c. custom model entry (models the catalog does not know yet) ────────────
await check('settings-strip-custom-model', async () => {
	seed({
		budget: {
			capUsd: 10, spentUsd: 0, remainingUsd: 10, reservedUsd: 6.592, availableUsd: 3.408,
			locked: false, status: 'ok', calls: 0, capSource: 'panel',
			models: [
				{ modelId: 'muse-ember-1.0', label: 'muse-ember-1.0', priced: false, inputUsd: null, outputUsd: null, worstUsd: 6.592, isDefault: false },
				{ modelId: 'muse-wonder-1.0', label: 'Wonder', priced: true, inputUsd: 4, outputUsd: 20, worstUsd: 6.592, isDefault: false }
			]
		}
	})
	const handle = await mountSettings()
	await press(handle, foldButton(handle, '模型'))
	assert.ok(buttonByText(handle, 'muse-ember-1.0'), 'unpriced catalog model (ember) is listed')
	const field = inputByPlaceholder(handle, '自定义模型名，如 muse-ember-1.1')
	assert.ok(field, 'custom model input present')
	type(handle, field, 'muse-ember-1.1')
	await press(handle, buttonByText(handle, '使用自定义'))
	const call = calls[calls.length - 1]
	assert.equal(call.url, '/plugins/dsh-muse-code/model')
	assert.deepEqual(call.body, { modelId: 'muse-ember-1.1' })
})

await check('budget-config-fixed-hint', () => {
	const handle = mount(BudgetBar, { budget: { ...lockedBudget, capSource: 'config' } })
	const text = textOf(handle.tree)
	assert.ok(text.includes('cordis.patch.yml 里改上限'), 'config-fixed cap explains itself in the panel')
})

// ── 9d. reasoning-effort tiers ──────────────────────────────────────────────
await check('effort-tier-buttons', async () => {
	seed({ effort: 'high' })
	const handle = await mountSettings()
	await press(handle, foldButton(handle, '推理档位'))
	const active = buttonByText(handle, '高')
	assert.ok(active, 'effort tier buttons rendered')
	assert.equal(active.props['aria-pressed'], true, 'standing effort tier is_highlighted')
	for (const label of ['无', '极简', '低', '中', '超高', '最大', '拉满']) {
		assert.ok(buttonByText(handle, label), 'tier offered: ' + label)
	}
	await press(handle, buttonByText(handle, '拉满'))
	const call = calls[calls.length - 1]
	assert.equal(call.url, '/plugins/dsh-muse-code/effort')
	assert.deepEqual(call.body, { effort: 'ultra' })
})

// ── 9e. collapsible panels ──────────────────────────────────────────────────
await check('panels-collapsible', async () => {
	// Budget card: folded by default (head + progress track only); expanding
	// reveals the detail and the adjust entry; re-folding hides them again.
	const unlocked = { ...lockedBudget, locked: false, status: 'ok', spentUsd: 1.5, remainingUsd: 8.5 }
	const budgetHandle = mount(BudgetBar, { budget: unlocked })
	const [surface] = findAll(budgetHandle.tree, (el) => el.type === 'section' && el.props['aria-label'] === '花费护栏')
	assert.ok(surface, 'one budget section owns the surface and its tone')
	assert.equal(surface.props['data-tone'], 'ok')
	assert.equal(findAll(surface, (el) => el.type === 'div' && Object.hasOwn(el.props, 'data-glass-host')).length, 0,
		'collapsed summary has no second glass surface')
	let text = textOf(budgetHandle.tree)
	assert.ok(text.includes('花费 $1.50 / $10.00'), 'budget head stays visible while folded')
	assert.ok(!text.includes('安全预留'), 'budget detail hidden while folded')
	assert.equal(buttonByText(budgetHandle, '调整上限'), undefined, 'adjust entry hidden while folded')
	const budgetFold = foldButton(budgetHandle, '花费')
	assert.ok(budgetFold, 'budget fold toggle present')
	assert.equal(budgetFold.props['aria-expanded'], false, 'budget starts folded')
	await press(budgetHandle, budgetFold)
	text = textOf(budgetHandle.tree)
	assert.ok(text.includes('安全预留'), 'budget detail shown after expand')
	assert.equal(foldButton(budgetHandle, '花费').props['aria-expanded'], true, 'budget aria-expanded flips')
	await press(budgetHandle, buttonByText(budgetHandle, '调整上限'))
	assert.ok(buttonByText(budgetHandle, '$25'), 'cap presets shown in the adjust area')
	await press(budgetHandle, foldButton(budgetHandle, '花费'))
	assert.ok(!textOf(budgetHandle.tree).includes('安全预留'), 'budget re-folds')

	// Locked budget never folds: no toggle, detail stays visible.
	const lockedHandle = mount(BudgetBar, { budget: lockedBudget })
	assert.equal(foldButton(lockedHandle, '花费'), undefined, 'no fold toggle while locked')
	assert.ok(textOf(lockedHandle.tree).includes('安全预留'), 'locked budget detail stays visible')

	// Settings sections: folded by default, heads carry the current values,
	// bodies render only while open (and leave the tree when re-folded).
	seed({
		budget: {
			capUsd: 10, spentUsd: 0, remainingUsd: 10, reservedUsd: 6.592, availableUsd: 3.408,
			locked: false, status: 'ok', calls: 0, capSource: 'panel',
			models: [
				{ modelId: 'muse-wonder-1.0', label: 'Wonder', inputUsd: 4, outputUsd: 20, worstUsd: 6.592, isDefault: false },
				{ modelId: 'muse-spark-1.3-contributor', label: 'Spark', inputUsd: 0.1, outputUsd: 0.2, worstUsd: 0.1264, isDefault: true }
			]
		}
	})
	const handle = await mountSettings()
	text = textOf(handle.tree)
	assert.equal(buttonByText(handle, 'muse-spark-1.3-contributor'), undefined, 'model buttons hidden while folded')
	assert.ok(text.includes('muse-wonder-1.0'), 'folded model head shows the live model')
	assert.ok(text.includes('按需审批'), 'folded mode head shows the current mode')
	assert.equal(buttonByText(handle, '未匹配询问'), undefined, 'mode buttons hidden while folded')
	assert.equal(inputByPlaceholder(handle, '粘贴 Meta API 密钥'), undefined, 'key field hidden while folded')
	for (const title of ['模型', '审批模式', '推理档位', 'Meta API 密钥']) {
		const head = foldButton(handle, title)
		assert.ok(head, 'fold head present: ' + title)
		assert.equal(head.props['aria-expanded'], false, 'section starts folded: ' + title)
	}
	await press(handle, foldButton(handle, '模型'))
	assert.ok(buttonByText(handle, 'muse-spark-1.3-contributor'), 'model buttons appear after expand')
	assert.equal(foldButton(handle, '模型').props['aria-expanded'], true, 'model aria-expanded flips')
	await press(handle, foldButton(handle, '模型'))
	assert.equal(buttonByText(handle, 'muse-spark-1.3-contributor'), undefined, 'model buttons hidden after re-fold')
})

// ── 9f. API key block ───────────────────────────────────────────────────────
await check('api-key-block', async () => {
	seed()
	const handle = await mountSettings()
	const text = textOf(handle.tree)
	assert.ok(text.includes('Meta API 密钥'), 'api key section labelled')
	await press(handle, foldButton(handle, 'Meta API 密钥'))
	const field = inputByPlaceholder(handle, '粘贴 Meta API 密钥')
	assert.ok(field, 'key password field present')
	assert.equal(field.props.type, 'password', 'key field is a password input')
	type(handle, field, 'META-KEY-TEST-1234')
	await press(handle, buttonByText(handle, '保存密钥'))
	const call = calls[calls.length - 1]
	assert.equal(call.url, '/plugins/dsh-muse-code/auth')
	assert.deepEqual(call.body, { action: 'set', apiKey: 'META-KEY-TEST-1234' })
})

// ── 10. nothing leaked (the store must have opened its EventSource) ─────────
await check('no-stray-eventsource', () => {
	assert.ok(eventSources.length >= 1, 'a stream was opened by subscribe')
})

console.log(`\n${results.length} render checks passed`)
