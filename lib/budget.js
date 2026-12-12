/**
 * Node adapter for core/src/budget.rs. The Rust instance owns the entire
 * spend guard, including pricing, lock policy, replay checks and v1 schema.
 * Keep synchronous writes so a preflight can observe a failed save.
 */
import { randomUUID } from 'node:crypto'
import { mkdirSync, readFileSync, readdirSync, renameSync, statSync, unlinkSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { createCore } from './core.js'

const call = createCore('budget')
export const { DEFAULT_CAP_USD, NEAR_RATIO, SPEND_STATE_VERSION } = call('constants')

export function roundUsd(value) {
	return call('roundUsd', value) ?? Number.NaN
}

export function formatUsd(value) {
	return call('formatUsd', value)
}

export function worstCaseCallUsd(row, prices) {
	return call('worstCaseCallUsd', { row, prices }) ?? Number.NaN
}

export function costFromCounters(counters, price) {
	return call('costFromCounters', { counters, price })
}

export function buildCatalog(rows, catalogPath) {
	const catalog = call('buildCatalog', { rows, catalogPath })
	catalog.models = new Map(catalog.models.map(row => [row.modelId, row]))
	catalog.defaultModelId ??= undefined
	return catalog
}

function catalogDirectory(path) {
	return typeof path === 'string' && path !== ''
		? path
		: join(homedir(), '.local', 'share', 'muse', 'model-catalog')
}

// The newest parseable catalog wins. A missing directory or an invalid
// catalog becomes an empty list, so Rust refuses to authorize a new call.
function readCatalog(directory) {
	const files = []
	try {
		for (const entry of readdirSync(directory, { withFileTypes: true })) {
			if (!entry.isFile() || !entry.name.toLowerCase().endsWith('.json')) continue
			const path = join(directory, entry.name)
			try {
				files.push({ path, mtime: statSync(path).mtimeMs })
			} catch {
				// A catalog refresh can remove an entry while we enumerate it.
			}
		}
	} catch {
		return { rows: [], catalogPath: null }
	}
	for (const { path } of files.sort((a, b) => b.mtime - a.mtime)) {
		try {
			const rows = JSON.parse(readFileSync(path, 'utf8'))?.rows
			if (Array.isArray(rows)) return { rows, catalogPath: path }
		} catch {
			// Skip incomplete or unreadable files.
		}
	}
	return { rows: [], catalogPath: null }
}

export function loadModelCatalog({ catalogDir } = {}) {
	const { rows, catalogPath } = readCatalog(catalogDirectory(catalogDir))
	return buildCatalog(rows, catalogPath)
}

export class SpendGuard {
	#call = createCore('budget')
	#stateFile
	#catalogDir
	#logger
	#preserveOriginal = false
	#writeFailed = false

	constructor({ capUsd, forceCapUsd, nearRatio, stateFile, catalogDir, logger } = {}) {
		this.#stateFile = typeof stateFile === 'string' && stateFile !== ''
			? stateFile
			: join(homedir(), '.dsh', 'muse-code-spend.json')
		this.#catalogDir = catalogDirectory(catalogDir)
		this.#logger = logger
		this.reloadCatalog()

		let raw
		try {
			raw = readFileSync(this.#stateFile, 'utf8')
		} catch (error) {
			if (error.code !== 'ENOENT') {
				this.#preserveOriginal = true
				logger?.warn?.('muse-code: cannot read spend ledger: ' + error.message)
			}
		}
		const corrupt = this.#call('init', {
			raw, unreadable: this.#preserveOriginal, capUsd, forceCapUsd, nearRatio, now: Date.now()
		})
		if (corrupt) {
			const backup = this.#stateFile + '.corrupt-' + Date.now()
			try {
				renameSync(this.#stateFile, backup)
				logger?.warn?.('muse-code: corrupt spend ledger saved as ' + backup)
			} catch (error) {
				this.#preserveOriginal = true
				logger?.warn?.('muse-code: cannot quarantine spend ledger: ' + error.message)
			}
		}
		this.flush()
	}

	get capUsd() { return this.#call('capUsd') }
	get spentUsd() { return this.#call('spentUsd') }
	get locked() { return this.#call('locked') }
	get catalogOk() { return this.#call('catalogOk') }
	get stateFile() { return this.#stateFile }

	snapshot() { return this.#call('snapshot') }
	reserveFor(modelId) { return this.#call('reserveFor', modelId) }
	setReserve(usd) { return this.#call('setReserve', usd) }
	evaluate(reserveUsd) { return this.#call('evaluate', reserveUsd) }

	reloadCatalog() {
		this.#call('reloadCatalog', readCatalog(this.#catalogDir))
		return this
	}

	recordUsage(report) { return this.#record('recordUsage', report) }
	recordTurnUsage(report) { return this.#record('recordTurnUsage', report) }

	#record(operation, report) {
		const changed = this.#call(operation, { report, now: Date.now() })
		if (changed) this.flush()
		return { changed, snapshot: this.snapshot() }
	}

	lock(code) {
		if (this.#call('lock', { code, now: Date.now() })) {
			this.flush()
			this.#logger?.warn?.('muse-code: spend guard locked: ' + this.snapshot().lockedReason)
		}
		return this.snapshot()
	}

	setCap(capUsd) {
		this.#call('setCap', { capUsd, now: Date.now() })
		return this.flush().snapshot()
	}

	reset() {
		this.#call('reset', { now: Date.now() })
		this.#preserveOriginal = false
		return this.flush().snapshot()
	}

	flush() {
		// Never overwrite a ledger we could neither read nor quarantine.
		if (this.#preserveOriginal) return this
		const temporary = this.#stateFile + '.tmp-' + randomUUID()
		try {
			mkdirSync(dirname(this.#stateFile), { recursive: true })
			const payload = this.#call('payload')
			writeFileSync(temporary, JSON.stringify(payload, null, 2) + '\n', { mode: 0o600, flag: 'wx' })
			renameSync(temporary, this.#stateFile)
			this.#writeFailed = false
		} catch (error) {
			this.#call('persistFailure', { now: Date.now() })
			try { unlinkSync(temporary) } catch { /* creation may have failed */ }
			if (!this.#writeFailed) this.#logger?.warn?.('muse-code: cannot write spend ledger: ' + error.message)
			this.#writeFailed = true
		}
		return this
	}
}
