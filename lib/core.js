/**
 * Compile the bundled Rust module once. Each session or guard gets private
 * state, and releasing its closure also releases the entire instance.
 * A missing or invalid core must prevent startup, never bypass the guard.
 */
import { readFileSync } from 'node:fs'

const module = new WebAssembly.Module(readFileSync(new URL('./muse_core.wasm', import.meta.url)))

export function createCore(domain) {
	const { memory, prepare, invoke, response_len } = new WebAssembly.Instance(module).exports
	return (operation, args = null) => {
		const input = Buffer.from(JSON.stringify([domain, operation, args]))
		const start = prepare(input.byteLength)
		new Uint8Array(memory.buffer, start, input.byteLength).set(input)
		const ptr = invoke()
		const response = JSON.parse(Buffer.from(memory.buffer, ptr, response_len()).toString('utf8'))
		if (Object.hasOwn(response, 'Err')) throw new Error(response.Err)
		return response.Ok
	}
}
