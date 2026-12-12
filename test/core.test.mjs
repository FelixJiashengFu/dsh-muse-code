import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { createCore } from '../lib/core.js'

test('打包的 Rust 模块可以独立实例化，不导入主机能力', () => {
	const bytes = readFileSync(new URL('../lib/muse_core.wasm', import.meta.url))
	const core = new WebAssembly.Module(bytes)
	assert.deepEqual(WebAssembly.Module.imports(core), [])
	assert.throws(() => createCore('unknown')('init'), /Unknown Muse domain/)
	const call = createCore('session')
	assert.throws(() => call('missing'), /Unknown session operation/)
	assert.deepEqual(call('items'), [])
})

test('内存扩容后仍能完整往返 Unicode 消息，实例间状态隔离', () => {
	const call = createCore('session')
	const other = createCore('session')
	const first = { kind: 'agentMessage', itemId: '1', text: '测试 🌿'.repeat(150_000) }
	call('notice', { method: 'item/started', params: { item: first } })
	assert.deepEqual(call('items'), [first])
	assert.deepEqual(other('items'), [])
	assert.equal(call('notice', { method: 'item/delta', params: { itemId: '1', delta: '追加' } }).events[0].delta, '追加')
	assert.equal(call('items')[0].text, first.text + '追加')
	call('start', {})
	assert.deepEqual(call('items'), [])
})
