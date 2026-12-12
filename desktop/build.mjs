// Bundle only the application entry points. Never package the working tree,
// credentials, node_modules, local ledgers, or any Muse executable.
import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { Resvg } from '@resvg/resvg-js'
import { packager } from '@electron/packager'
import { flipFuses, FuseVersion, FuseV1Options as fuse } from '@electron/fuses'
import { build } from 'esbuild'

const root = resolve(import.meta.dirname, '..')
const appName = 'Muse Code'
const out = resolve(process.env.MUSE_BUILD_DIR || join(root, 'dist'))
const { platform } = process
const arch = process.argv.find(s => s.startsWith('--arch='))?.split('=')[1] ?? process.arch
const {version} = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const temp = mkdtempSync(join(tmpdir(), 'muse-build-'))
const stage = join(temp, 'app')
const mac = platform === 'darwin'
const windows = platform === 'win32'

// Reuse the project mark at native resolutions. ICNS and ICO can store
// complete PNGs, so the Windows build does not require a macOS toolchain.
function icons() {
	const svg = readFileSync(join(root, 'icon.svg'))
	const png = width => new Resvg(svg, {fitTo:{mode:'width',value:width}}).render().asPng()
	writeFileSync(join(stage, 'icon.png'), png(512))
	if (mac) {
		const block = (type, data) => {
			const header = Buffer.alloc(8)
			header.write(type)
			header.writeUInt32BE(data.length + 8, 4)
			return Buffer.concat([header, data])
		}
		const entries = [['icp4',16],['icp5',32],['icp6',64],['ic07',128],['ic08',256],['ic09',512],['ic10',1024]]
		const path = join(temp, 'icon.icns')
		writeFileSync(path, block('icns', Buffer.concat(entries.map(([type,size]) => block(type,png(size))))))
		return path
	}
	if (windows) {
		const sizes = [16, 24, 32, 48, 64, 128, 256]
		const header = Buffer.alloc(6 + 16 * sizes.length)
		header.writeUInt16LE(1, 2)
		header.writeUInt16LE(sizes.length, 4)
		let offset = header.length
		const chunks = sizes.map((size, index) => {
			const data = png(size)
			const at = 6 + 16 * index
			header[at] = header[at + 1] = size % 256
			header.writeUInt16LE(1, at + 4)
			header.writeUInt16LE(32, at + 6)
			header.writeUInt32LE(data.length, at + 8)
			header.writeUInt32LE(offset, at + 12)
			offset += data.length
			return data
		})
		const path = join(temp, 'icon.ico')
		writeFileSync(path, Buffer.concat([header, ...chunks]))
		return path
	}
	return join(stage, 'icon.png')
}

async function bundle() {
	mkdirSync(stage)
	// Use Node directly so the CLI also works on Windows without a shell shim.
	execFileSync(process.execPath, [join(root, 'node_modules/@tailwindcss/cli/dist/index.mjs'),
		'-i', 'src/glass.css', '-o', 'src/glass-utilities.css'], { cwd:root, stdio:'inherit' })
	for (const file of ['index.html', 'preload.cjs']) copyFileSync(join(import.meta.dirname,file), join(stage,file))
	copyFileSync(join(root,'lib/muse_core.wasm'),join(stage,'muse_core.wasm'))
	writeFileSync(join(stage, 'package.json'), JSON.stringify({
		name:'muse-code-desktop', productName:appName, version, main:'main.mjs', type:'module'
	}))
	const options = { absWorkingDir:root, bundle:true, logLevel:'info', legalComments:'inline', define:{'process.env.NODE_ENV':'"production"'} }
	await build({ ...options, entryPoints:['desktop/main.mjs'], platform:'node', format:'esm',
		target:'node22', external:['electron'], outfile:join(stage,'main.mjs') })
	await build({ ...options, entryPoints:['desktop/renderer.tsx'], platform:'browser', format:'iife',
		jsx:'automatic', minify:true, loader:{'.css':'text'}, target:'es2022', outfile:join(stage,'renderer.js') })
	const licenses = ['react','react-dom','scheduler','@ui-sdk/react','@ui-sdk/core','@deepseek-ai/schemastery','@deepseek-ai/cosmokit']
	const files = ['LICENSE','vendor/liquid-glass/LICENSE', ...licenses.map(dep=>'node_modules/'+dep+'/LICENSE')]
	writeFileSync(join(stage,'NOTICES.txt'),files.map(file=>file+'\n'+readFileSync(join(root,file),'utf8')).join('\n\n'))
}

try {
	await bundle()
	const [dir] = await packager({
		dir:stage, out, arch, platform, name:appName, executableName:platform === 'linux' ? 'muse-code' : appName,
		electronVersion:'45.7.0', appBundleId:'io.github.felixjiashengfu.muse-code', appVersion:version,
		appCategoryType:'public.app-category.developer-tools', icon:icons(), asar:true,
		prune:false, overwrite:true, download:{cacheRoot:process.env.electron_config_cache},
		win32metadata:{CompanyName:'FelixJiashengFu', FileDescription:appName, ProductName:appName}
	})
	const binary = join(dir, mac ? 'Muse Code.app' : windows ? 'Muse Code.exe' : 'muse-code')
	await flipFuses(binary, {
		version:FuseVersion.V1, [fuse.RunAsNode]:false, [fuse.EnableNodeOptionsEnvironmentVariable]:false,
		[fuse.EnableNodeCliInspectArguments]:false, [fuse.OnlyLoadAppFromAsar]:true,
		[fuse.GrantFileProtocolExtraPrivileges]:false,
		...(mac ? {[fuse.EnableEmbeddedAsarIntegrityValidation]:true} : {})
	})
	if (mac) {
		execFileSync('codesign', ['--force','--deep','--sign','-', binary], {stdio:'inherit'})
		execFileSync('codesign', ['--verify','--strict','--deep',binary], {stdio:'inherit'})
	}
	console.log(binary)
} finally {
	rmSync(temp, {recursive:true,force:true})
}
