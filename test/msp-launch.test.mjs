/**
 * Platform tests for `resolveMuseLaunch` (`lib/msp.js`).
 *
 * The Windows layout (versioned binary / `muse.cmd` wrapper / cmd.exe) must
 * stay byte-identical to the original behaviour; off Windows the launcher
 * probes `MUSE_BIN`, `$MUSE_INSTALL_DIR/muse`, `~/.local/bin/muse` and the
 * Homebrew prefixes, then falls back to a bare `muse` on PATH. The old code
 * returned a `C:\Windows\...\cmd.exe` argv on macOS/Linux, which could never
 * start — these tests pin the fix without touching the real filesystem
 * layout of the machine running them (only env-provided candidates and
 * guaranteed-missing paths are asserted).
 */
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'

import { resolveMuseLaunch } from '../lib/msp.js'

test('win32 无安装痕迹时仍走 cmd.exe 裸 muse（原有回退不变）', () => {
	const launch = resolveMuseLaunch({ LOCALAPPDATA: 'C:\\nope' }, 'win32')
	assert.equal(launch.kind, 'path')
	assert.deepEqual(launch.argv, ['C:\\Windows\\System32\\cmd.exe', '/d', '/s', '/c', 'muse serve'])
})

test('win32 找到版本化二进制时直启（原有快速路径不变）', (t) => {
	const dir = mkdtempSync(join(tmpdir(), 'muse-launch-'))
	t.after(() => rmSync(dir, { recursive: true, force: true }))
	writeFileSync(join(dir, '.muse-version'), '9.9.9\n', 'utf8')
	writeFileSync(join(dir, 'muse-bin-9.9.9.exe'), '', 'utf8')
	const launch = resolveMuseLaunch({ MUSE_INSTALL_DIR: dir }, 'win32')
	assert.equal(launch.kind, 'binary')
	assert.equal(launch.version, '9.9.9')
	assert.ok(launch.argv[0].endsWith('muse-bin-9.9.9.exe'))
	assert.equal(launch.argv[1], 'serve')
})

test('darwin：MUSE_BIN 指向真实文件时优先使用', (t) => {
	const dir = mkdtempSync(join(tmpdir(), 'muse-launch-'))
	t.after(() => rmSync(dir, { recursive: true, force: true }))
	const bin = join(dir, 'muse')
	writeFileSync(bin, '#!/bin/sh\n', 'utf8')
	const launch = resolveMuseLaunch({ MUSE_BIN: bin }, 'darwin')
	assert.equal(launch.kind, 'binary')
	assert.deepEqual(launch.argv, [bin, 'serve'])
})

test('darwin/linux 无候选文件时回退到 PATH 裸 muse，绝不出现 Windows 路径', (t) => {
	// `os.homedir()` 下的 `~/.local/bin/muse` 是真实机器上最可能命中的候选：
	// 把 HOME 指到不存在的目录，让探测与本机安装状态无关（/opt/homebrew 与
	// /usr/local 前缀同样不存在 muse——Homebrew 装的 muse 不走这两个路径）。
	const previousHome = process.env.HOME
	process.env.HOME = '/nonexistent/muse-home-x'
	t.after(() => {
		if (previousHome === undefined) delete process.env.HOME
		else process.env.HOME = previousHome
	})
	for (const platform of ['darwin', 'linux']) {
		const launch = resolveMuseLaunch({ MUSE_BIN: '/nonexistent/muse-bin-x', MUSE_INSTALL_DIR: '/nonexistent/muse-dir-x' }, platform)
		assert.equal(launch.kind, 'path-unix', platform)
		assert.deepEqual(launch.argv, ['muse', 'serve'], platform)
		assert.ok(!launch.argv.some((part) => part.includes('\\')), platform + ' 不应含反斜杠路径')
	}
})
