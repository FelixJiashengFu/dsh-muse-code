/**
 * Client-half verification for dsh-muse-code (Liquid Glass bundle).
 *
 * Loads the built `lib/client.js` into a vm sandbox with the mini React
 * runtime (`test/mini-harness.mjs`) and checks what the browser half must
 * get right before any live smoke test:
 *
 *  1. the bundle is a `window.__ModuleLoader__.load` registration with id
 *     `dsh-muse-code` exporting `apply`/`inject`;
 *  2. `apply` registers the composer switch on `conversation.input.left`,
 *     the right-Sidebar body on `sidebar.right.pane.tab` with key
 *     `muse-code`, and the tab type `{ id: 'muse-code', kind: 'muse-code' }`;
 *  3. clicking the switch POSTs to `/plugins/dsh-muse-code/enable` carrying
 *     the anti-CSRF headers the host requires (`content-type:
 *     application/json` + `x-muse-code: 1`);
 *  4. static surface checks: the `/budget` route + `budget` SSE event, the
 *     `mc-budget` card, `open-panel` handling, vendored glass markers
 *     (`data-glass-host`), and the host half's SpendGuard wiring.
 *
 * Run `npm run build` first, then: node test/verify-client.mjs
 * Exit code 0 = every check passed, 1 = at least one failed.
 *
 * @module dsh-muse-code/test/verify-client
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { createRenderer, findAll, loadClientBundle } from './mini-harness.mjs'

const HERE = dirname(fileURLToPath(import.meta.url))
const PACKAGE_ROOT = join(HERE, '..')
const CLIENT_PATH = join(PACKAGE_ROOT, 'lib', 'client.js')
const INDEX_PATH = join(PACKAGE_ROOT, 'lib', 'index.js')

const results = []
function check(name, passed, detail = '') {
	results.push({ name, passed, detail })
}

let source
try {
	source = readFileSync(CLIENT_PATH, 'utf8')
} catch (error) {
	check('读取 lib/client.js', false, String(error?.message ?? error))
}
let indexSource = ''
try {
	indexSource = readFileSync(INDEX_PATH, 'utf8')
} catch (error) {
	check('读取 lib/index.js', false, String(error?.message ?? error))
}

if (source !== undefined) {
	check('bundle 注册 id 为 dsh-muse-code', source.includes("load({id:'dsh-muse-code'"))
	check('bundle 包含 /budget 调用', source.includes('/budget'))
	check('bundle 处理 budget SSE 事件', source.includes('budget'))
	check('bundle 包含 mc-budget 花费卡', source.includes('mc-budget'))
	check('bundle 包含 open-panel 处理', source.includes('open-panel'))
	check('bundle 带 Liquid Glass 标记 (data-glass-host)', source.includes('data-glass-host'))
	// Regression pin: utilities-only Tailwind import silently drops every
	// theme-derived class (spacing/colors); glass.css must import theme.css.
	check('bundle 含主题工具类 .size-4/.h-12/.bg-blue-600', source.includes('.size-4') && source.includes('.h-12') && source.includes('.bg-blue-600'))
	check('bundle 带防跨站头 x-muse-code', source.includes('x-muse-code'))
	check('bundle 带 application/json', source.includes('application/json'))
	check('Host 引入 SpendGuard', indexSource.includes('SpendGuard'))
	check('Host 使用 muse-code-spend.json 账本', indexSource.includes('muse-code-spend.json'))
	check('Host 注册 /budget 路由', indexSource.includes('${ROUTE_BASE}/budget'))
	check('Host 导出 Config（capUsd 可在 patch 里调整）', indexSource.includes('export const Config'))
	check('Host 注册 /model 路由（模型选择）', indexSource.includes('/model'))
	check('Host 注册 /effort 路由（推理档位）', indexSource.includes('/effort'))
	check('Host 注册 /auth 路由（API 密钥）', indexSource.includes('/auth'))
}

let loaded
try {
	loaded = loadClientBundle(CLIENT_PATH)
	check('bundle 可在迷你运行时加载', loaded !== undefined && typeof loaded.exports?.apply === 'function')
} catch (error) {
	check('bundle 可在迷你运行时加载', false, String(error?.message ?? error))
}

if (loaded !== undefined) {
	const { exports, fetchCalls, internals } = loaded
	check('导出 apply/inject', typeof exports.apply === 'function' && Array.isArray(exports.inject))

	const slotEntries = []
	const tabTypes = []
	try {
		exports.apply({
			effect(fn) { const cleanup = fn(); return typeof cleanup === 'function' ? cleanup : () => {} },
			slots: {
				inject(_seat, callback) { callback(); return () => {} },
				register(options, component) { slotEntries.push({ ...options, component }); return () => {} }
			},
			inject(_names, callback) {
				callback({ get: () => ({ register: (definition) => { tabTypes.push(definition); return () => {} } }) })
				return () => {}
			},
			get: () => undefined
		})
		check('apply 可执行', true)
	} catch (error) {
		check('apply 可执行', false, String(error?.message ?? error))
	}

	const toggleEntry = slotEntries.find((entry) => entry.name === 'conversation.input.left')
	check('注册 conversation.input.left 开关', toggleEntry !== undefined && typeof toggleEntry.component === 'function')
	const panelEntry = slotEntries.find((entry) => entry.name === 'sidebar.right.pane.tab' && entry.key === 'muse-code')
	check('注册 sidebar.right.pane.tab，key 为 muse-code', panelEntry !== undefined && typeof panelEntry.component === 'function')
	const tabType = tabTypes.find((definition) => definition?.id === 'muse-code')
	check('侧栏 tab 类型为 { id: muse-code, kind: muse-code }', tabType !== undefined && tabType.kind === 'muse-code', JSON.stringify(tabTypes))

	// Click the switch and observe the POST it sends.
	if (toggleEntry !== undefined && typeof toggleEntry.component === 'function') {
		try {
			const handle = createRenderer(internals).mount(toggleEntry.component, { sessionId: 'verify-session' })
			const button = findAll(handle.tree, (el) => el.type === 'button')[0]
			check('开关渲染出按钮', button !== undefined && typeof button.props.onClick === 'function')
			if (button !== undefined) {
				try {
					const event = {
						preventDefault() {}, stopPropagation() {}, currentTarget: {}, target: {},
						defaultPrevented: false, button: 0, buttons: 0, pointerId: 1, pointerType: 'mouse', type: 'click',
						isDefaultPrevented: () => event.defaultPrevented, nativeEvent: null
					}
					event.nativeEvent = event
					button.props.onClick(event)
				} catch (error) {
					// UI SDK press bookkeeping after the consumer handler (see
					// panel-render.test.mjs): tolerated only when the POST fired.
					if (!/defaultPrevented/.test(String(error?.message ?? error))) throw error
				}
				handle.rerender()
				await new Promise((resolve) => setTimeout(resolve, 25))
				const postCall = fetchCalls.find((call) => String(call.url).includes('/plugins/dsh-muse-code/'))
				check('点击开关发出 POST 请求', postCall !== undefined && postCall.init?.method === 'POST', JSON.stringify(fetchCalls.map((call) => call.url)))
				if (postCall !== undefined) {
					const headers = postCall.init?.headers ?? {}
					const read = (name) => {
						for (const key of Object.keys(headers)) {
							if (key.toLowerCase() === name) return String(headers[key])
						}
						return undefined
					}
					check('POST 携带 content-type: application/json', String(read('content-type') ?? '').includes('application/json'), String(read('content-type')))
					check('POST 携带 x-muse-code: 1（防跨站）', read('x-muse-code') === '1', String(read('x-muse-code')))
				}
			}
		} catch (error) {
			check('开关组件可渲染并可点击', false, String(error?.message ?? error))
		}
	}
}

let failed
try {
	assert.ok(results.length > 0)
	failed = results.filter((entry) => entry.passed === false)
} catch {
	failed = results
}
const passedCount = results.filter((entry) => entry.passed === true).length
for (const entry of results) {
	const status = entry.passed === true ? 'PASS' : 'FAIL'
	const detail = entry.passed === true || entry.detail === '' ? '' : ` — ${entry.detail}`
	console.log(`[${status}] ${entry.name}${detail}`)
}
console.log(`\n${passedCount} passed, ${failed.length} failed`)
if (failed.length > 0) {
	console.error('\nverify-client: FAILED')
	process.exitCode = 1
} else {
	console.log('verify-client: OK')
}
