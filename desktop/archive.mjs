// Package the native Electron output on the runner that built it.
import { execFileSync } from 'node:child_process'
import { appendFileSync, readFileSync, statSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const { platform } = process
const arch = process.argv.find(arg => arg.startsWith('--arch='))?.slice(7) ?? process.arch
const ci = process.env.GITHUB_ACTIONS === 'true'
const os = { darwin: 'macOS', linux: 'Linux', win32: 'Windows' }[platform]
if (!os || !(arch === 'x64' || (platform === 'darwin' && arch === 'arm64'))) {
	throw new Error('Unsupported desktop target: ' + platform + '-' + arch)
}
const { version } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
if (!/^\d+\.\d+\.\d+(?:-[\w.-]+)?$/.test(version)) throw new Error('Invalid package version')

// CI never takes an upload path from a user environment variable.
const dist = !ci && process.env.MUSE_BUILD_DIR ? resolve(process.env.MUSE_BUILD_DIR) : join(root, 'dist')
const bundle = join(dist, `Muse Code-${platform}-${arch}`)
const app = platform === 'darwin' ? join(bundle, 'Muse Code.app') : bundle
let binary = join(app, platform === 'win32' ? 'Muse Code.exe' : 'muse-code')
if (platform === 'darwin') {
	const executable = execFileSync('plutil', [
		'-extract', 'CFBundleExecutable', 'raw', join(app, 'Contents/Info.plist')
	], { encoding: 'utf8' }).trim()
	if (!executable || basename(executable) !== executable) throw new Error('Invalid CFBundleExecutable')
	binary = join(app, 'Contents/MacOS', executable)
}
if (!statSync(binary).isFile()) throw new Error('Missing desktop executable: ' + binary)

if (process.argv.includes('--smoke-test')) {
	// Only the disposable Linux CI runner needs an X server and the
	// Chromium sandbox override. Neither flag is baked into the app.
	const headless = platform === 'linux' && ci
	const cmd = headless ? 'xvfb-run' : binary
	const args = headless ? ['-a', binary, '--no-sandbox', '--smoke-test'] : ['--smoke-test']
	const stdout = execFileSync(cmd, args, { timeout: 90_000, encoding: 'utf8', windowsHide: true })
	// Windows GUI executables may exit successfully without a console.
	if (!stdout.includes('MUSE_DESKTOP_READY') && !(platform === 'win32' && !stdout.trim())) {
		throw new Error('The packaged application did not report MUSE_DESKTOP_READY')
	}
	console.log('Desktop smoke test passed')
}

// Archive one application, never the dist directory or the checkout.
// ditto retains the framework symlinks. Windows ships libarchive's tar.exe.
const ext = platform === 'linux' ? 'tar.gz' : 'zip'
const filename = `Muse-Code-v${version}-${os}-${arch}.${ext}`
const output = join(dist, filename)
const opts = { cwd: dirname(app), stdio: 'inherit' }
if (platform === 'darwin') {
	execFileSync('ditto', ['-c', '-k', '--sequesterRsrc', '--keepParent', basename(app), output], opts)
} else if (platform === 'win32') {
	execFileSync('tar.exe', ['-c', '--format=zip', '-f', output, basename(app)], opts)
} else {
	execFileSync('tar', ['-czf', output, basename(app)], opts)
}
if (!statSync(output).size) throw new Error('Empty archive: ' + filename)
if (ci && process.env.GITHUB_OUTPUT) {
	appendFileSync(process.env.GITHUB_OUTPUT, 'archive=dist/' + filename + '\n')
}
console.log(output)
