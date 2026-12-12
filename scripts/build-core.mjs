// Read Cargo's artifact path instead of assuming a default target directory.
import { execFileSync } from 'node:child_process'
import { chmodSync, copyFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { resolve } from 'node:path'

// Keep the builder's local directories out of panic locations in the package.
// Cargo's encoded flags preserve spaces in native paths.
const env = { ...process.env }
if (!env.RUSTFLAGS && !env.CARGO_ENCODED_RUSTFLAGS) {
	env.CARGO_ENCODED_RUSTFLAGS = [
		'--remap-path-prefix=' + resolve(env.CARGO_HOME || resolve(homedir(), '.cargo')) + '=/cargo',
		'--remap-path-prefix=' + resolve('core') + '=/muse-core'
	].join('\x1f')
}

const build = execFileSync('cargo', [
	'build', '--locked', '--release', '--target', 'wasm32-unknown-unknown',
	'--manifest-path', 'core/Cargo.toml', '--message-format=json-render-diagnostics'
], { env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] })
const wasm = build.trim().split('\n').map(line => JSON.parse(line))
	.flatMap(record => record.filenames ?? [])
	.find(name => name.endsWith('muse_core.wasm'))
if (!wasm) throw new Error('Cargo did not emit muse_core.wasm')
copyFileSync(wasm, 'lib/muse_core.wasm')
chmodSync('lib/muse_core.wasm', 0o644)
