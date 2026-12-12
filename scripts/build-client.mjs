/**
 * Build the browser half (`lib/client.js`) from `src/client.tsx`.
 *
 * Pipeline:
 *  1. Tailwind v4 generates ONLY the utilities layer (no preflight — the DSH
 *     host owns its reset) for the classes used by the vendored Liquid Glass
 *     components and the client source → `src/glass-utilities.css`.
 *  2. esbuild bundles `src/client.tsx` (including the vendored components
 *     under `vendor/liquid-glass`, copied byte-for-byte from upstream, and
 *     `@ui-sdk/react`/`@ui-sdk/core` at the exact beta versions the kit's
 *     install adds) with `react`, `react-dom` and `react/jsx-runtime` left
 *     external — the DSH client module table provides them at runtime.
 *  3. The CJS bundle is wrapped in the `window.__ModuleLoader__.load`
 *     factory registration the host loader expects.
 *
 * The built `lib/client.js` is committed: installing the package (npm name
 * or GitHub) must work without a build step. Contributors run
 * `npm install && npm run build` after touching `src/` or `vendor/`.
 *
 * @module dsh-muse-code/scripts/build-client
 */
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { build } from 'esbuild'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = join(HERE, '..')
const SRC = join(ROOT, 'src')
const ENTRY = join(SRC, 'client.tsx')
const CSS_ENTRY = join(SRC, 'glass.css')
const CSS_OUT = join(SRC, 'glass-utilities.css')
const OUT = join(ROOT, 'lib', 'client.js')

// 1. Tailwind utilities -------------------------------------------------------
const tailwindBin = join(ROOT, 'node_modules', '@tailwindcss', 'cli', 'dist', 'index.mjs')
try {
	execFileSync(process.execPath, [tailwindBin, '-i', CSS_ENTRY, '-o', CSS_OUT], { stdio: 'inherit' })
} catch (error) {
	console.error('build-client: tailwindcss failed. Run `npm install` first (devDependencies), then retry.')
	throw error
}

// 2. Bundle -------------------------------------------------------------------
const result = await build({
	entryPoints: [ENTRY],
	bundle: true,
	format: 'cjs',
	platform: 'browser',
	target: ['es2022'],
	jsx: 'automatic',
	minify: true,
	loader: { '.css': 'text' },
	external: ['react', 'react-dom', 'react/jsx-runtime'],
	write: false,
	logLevel: 'warning'
})
const bundle = result.outputFiles[0].text

// 3. Wrap in the ModuleLoader factory ----------------------------------------
const wrapped =
	"window.__ModuleLoader__.load({id:'dsh-muse-code',factory:(require)=>{\n" +
	'var module={exports:{}};var exports=module.exports;\n' +
	bundle +
	'\nreturn module.exports;}})\n'

writeFileSync(OUT, wrapped, 'utf8')
const cssBytes = Buffer.byteLength(readFileSync(CSS_OUT, 'utf8'))
console.log(`build-client: lib/client.js ${(Buffer.byteLength(wrapped) / 1024).toFixed(1)} KiB, utilities css ${(cssBytes / 1024).toFixed(1)} KiB`)
