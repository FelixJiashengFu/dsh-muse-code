/**
 * Shared mini React runtime + bundle loader for the panel tests.
 *
 * The built `lib/client.js` (esbuild bundle with `react` / `react-dom` /
 * `react/jsx-runtime` external) is loaded into a vm sandbox whose module
 * table hands it a tiny synchronous React: hooks are slot-based, effects
 * run once (errors swallowed — glass paint effects need a real canvas and
 * are irrelevant to logic), and function components are invoked recursively
 * so host elements (`<button>`, `<input>`, …) can be found and pressed.
 *
 * @module dsh-muse-code/test/mini-harness
 */
import fs from 'node:fs'
import vm from 'node:vm'

/**
 * Create the fake React surface the bundle expects.
 * @returns {{react: object, jsxRuntime: object, reactDom: object, internals: object}}
 */
export function createMiniReact() {
	let activeInstance = null
	let idCounter = 0
	const swallowed = []
	/** Context value stacks, pushed/popped by the renderer around Providers. */
	const contextStack = new Map()

	/** Run one effect body, recording (not raising) failures from glass/DOM code. */
	function runEffect(fn) {
		try {
			const cleanup = fn()
			return typeof cleanup === 'function' ? cleanup : undefined
		} catch (error) {
			swallowed.push(error)
			return undefined
		}
	}

	function hookSlot(kind) {
		const instance = activeInstance
		const index = instance.cursor
		instance.cursor += 1
		const key = kind + ':' + index
		if (!(key in instance.slots)) instance.slots[key] = undefined
		return { instance, key }
	}

	const react = {
		createElement(type, props, ...children) {
			const merged = { ...(props ?? {}) }
			if (children.length === 1) merged.children = children[0]
			else if (children.length > 1) merged.children = children
			return { type, props: merged }
		},
		Fragment: 'mini.fragment',
		StrictMode: 'mini.strict-mode',
		Suspense: 'mini.suspense',
		useState(initial) {
			const { instance, key } = hookSlot('state')
			if (instance.slots[key] === undefined) {
				instance.slots[key] = { value: typeof initial === 'function' ? initial() : initial }
			}
			const slot = instance.slots[key]
			return [slot.value, (next) => {
				slot.value = typeof next === 'function' ? next(slot.value) : next
				instance.pending = true
				if (typeof instance.notify === 'function') instance.notify()
			}]
		},
		useReducer(reducer, initial) {
			const [value, setValue] = react.useState(initial)
			return [value, (action) => setValue((prev) => reducer(prev, action))]
		},
		useRef(initial) {
			const { instance, key } = hookSlot('ref')
			if (instance.slots[key] === undefined) instance.slots[key] = { current: initial ?? null }
			return instance.slots[key]
		},
		useEffect(fn, deps) {
			const { instance, key } = hookSlot('effect')
			const prev = instance.slots[key]
			// React semantics: re-run when deps change (running the previous
			// cleanup first). UI SDK components sync their latest callbacks
			// into their controllers from effects, so a run-once effect would
			// freeze the first render's handlers forever.
			const changed = prev === undefined
				|| deps === undefined
				|| prev.deps === undefined
				|| deps.length !== prev.deps.length
				|| deps.some((dep, index) => !Object.is(dep, prev.deps[index]))
			if (!changed) return
			if (prev !== undefined && typeof prev.cleanup === 'function') {
				try { prev.cleanup() } catch { /* already gone */ }
			}
			const cleanup = runEffect(fn)
			instance.slots[key] = { deps: deps === undefined ? undefined : [...deps], cleanup }
		},
		useLayoutEffect(fn) { react.useEffect(fn) },
		useInsertionEffect() {},
		useCallback(fn) {
			hookSlot('callback')
			return fn
		},
		useMemo(fn) {
			const { instance, key } = hookSlot('memo')
			if (instance.slots[key] === undefined) instance.slots[key] = { value: fn() }
			return instance.slots[key].value
		},
		useId() {
			const { instance, key } = hookSlot('id')
			if (instance.slots[key] === undefined) instance.slots[key] = ':r' + (idCounter += 1) + ':'
			return instance.slots[key]
		},
		useSyncExternalStore(subscribe, get) {
			hookSlot('sync')
			try { subscribe(() => {}) } catch { /* visual-only subscription */ }
			return get()
		},
		useTransition() {
			hookSlot('transition')
			return [false, (fn) => fn()]
		},
		useDeferredValue(value) {
			hookSlot('deferred')
			return value
		},
		useImperativeHandle() { hookSlot('imperative') },
		useDebugValue() {},
		useOptimistic(value) { return [value, (next) => next] },
		useActionState(fn, initial) { return [initial, () => {}, false] },
		useContext(ctx) {
			hookSlot('context')
			const stack = contextStack.get(ctx)
			if (stack !== undefined && stack.length > 0) return stack[stack.length - 1]
			return ctx !== null && typeof ctx === 'object' ? ctx._currentValue : {}
		},
		createContext(defaultValue) {
			const ctx = { $$typeof: 'mini.context', _currentValue: defaultValue }
			ctx.Provider = { $$typeof: 'mini.provider', context: ctx }
			ctx.Consumer = { $$typeof: 'mini.consumer', context: ctx }
			return ctx
		},
		memo(component) {
			return { $$typeof: 'mini.memo', type: component }
		},
		forwardRef(render) {
			return { $$typeof: 'mini.forward-ref', render }
		},
		lazy() { return 'mini.lazy' },
		startTransition(fn) { fn() },
		isValidElement(node) {
			return node !== null && typeof node === 'object' && 'type' in node && 'props' in node
		},
		Children: {
			map(children, fn) {
				const list = react.Children.toArray(children)
				return list.map((child, index) => fn(child, index))
			},
			forEach(children, fn) {
				react.Children.toArray(children).forEach((child, index) => fn(child, index))
			},
			count(children) { return react.Children.toArray(children).length },
			only(children) {
				const list = react.Children.toArray(children)
				if (list.length !== 1) throw new Error('Children.only expected a single child')
				return list[0]
			},
			toArray(children) {
				if (children === null || children === undefined) return []
				return (Array.isArray(children) ? children : [children]).filter((c) => c !== null && c !== undefined && typeof c !== 'boolean')
			}
		},
		cloneElement(element, props, ...children) {
			const merged = { ...element.props, ...(props ?? {}) }
			if (children.length === 1) merged.children = children[0]
			else if (children.length > 1) merged.children = children
			return { type: element.type, props: merged }
		}
	}

	function jsx(type, props) {
		return { type, props: props ?? {} }
	}
	const jsxRuntime = { jsx, jsxs: jsx, Fragment: react.Fragment }

	const reactDom = {
		flushSync(fn) { if (typeof fn === 'function') return fn(); return undefined },
		createPortal(children) { return children },
		createRoot() { return { render() {}, unmount() {} } }
	}

	return { react, jsxRuntime, reactDom, internals: { setActive: (instance) => { activeInstance = instance }, swallowed, contextStack } }
}

/**
 * Load the built client bundle in a vm sandbox wired to the mini React.
 * @param {string} clientPath - absolute path to `lib/client.js`.
 * @returns {{exports: object, fetchCalls: Array, eventSources: Array}}
 */
export function loadClientBundle(clientPath) {
	const raw = fs.readFileSync(clientPath, 'utf8')
	const mini = createMiniReact()
	const { react, jsxRuntime, reactDom } = mini
	const fetchCalls = []
	const eventSources = []
	let spec

	const canvasNode = () => ({
		width: 0,
		height: 0,
		style: {},
		classList: { add() {}, remove() {}, contains: () => false },
		setAttribute() {},
		getAttribute: () => null,
		appendChild() {},
		remove() {},
		addEventListener() {},
		removeEventListener() {},
		getContext: () => null,
		getBoundingClientRect: () => ({ x: 0, y: 0, width: 0, height: 0, top: 0, left: 0, right: 0, bottom: 0 }),
		querySelector: () => null,
		querySelectorAll: () => []
	})

	const sandbox = {
		console,
		setTimeout,
		clearTimeout,
		setInterval,
		clearInterval,
		queueMicrotask,
		performance: { now: () => Date.now(), getEntriesByType: () => [], mark() {}, measure() {}, clearMarks() {}, clearMeasures() {} },
		CSS: { supports: () => false, escape: (value) => String(value) },
		location: { href: 'http://127.0.0.1/test', origin: 'http://127.0.0.1' },
		visualViewport: null,
		devicePixelRatio: 1,
		innerWidth: 1024,
		innerHeight: 768,
		scrollX: 0,
		scrollY: 0,
		addEventListener() {},
		removeEventListener() {},
		dispatchEvent: () => true,
		getSelection: () => null,
		CustomEvent: class { constructor(type, init) { this.type = type; Object.assign(this, init) } },
		Event: class { constructor(type, init) { this.type = type; Object.assign(this, init) } },
		requestAnimationFrame: () => 1,
		cancelAnimationFrame: () => {},
		navigator: { userAgent: 'mini-harness', platform: 'test' },
		matchMedia: (query) => ({ matches: false, media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }),
		getComputedStyle: () => ({ getPropertyValue: () => '', color: 'rgb(0, 0, 0)', backgroundColor: 'rgb(255, 255, 255)', fontSize: '14px' }),
		ResizeObserver: class { observe() {} unobserve() {} disconnect() {} },
		IntersectionObserver: class { observe() {} unobserve() {} disconnect() {} },
		HTMLElement: class {},
		Element: class {},
		Node: class {},
		SVGElement: class {},
		MutationObserver: class { observe() {} disconnect() {} },
		EventSource: class {
			constructor(url) { this.url = url; eventSources.push(this) }
			addEventListener() {}
			removeEventListener() {}
			close() {}
		},
		fetch: async (url, init) => {
			fetchCalls.push({ url, init, body: init && init.body ? JSON.parse(init.body) : undefined })
			return { ok: true, status: 200, json: async () => ({ ok: true }) }
		},
		document: {
			getElementById: () => null,
			createElement: (tag) => ({ tag, id: '', textContent: '', ...canvasNode(), remove() {} }),
			createElementNS: () => canvasNode(),
			head: { appendChild() {} },
			body: canvasNode(),
			documentElement: { ...canvasNode(), dataset: {}, classList: { contains: () => false, add() {}, remove() {} } },
			addEventListener() {},
			removeEventListener() {}
		}
	}
	sandbox.window = sandbox
	sandbox.window.__ModuleLoader__ = { load: (value) => { spec = value } }
	sandbox.globalThis = sandbox

	vm.runInNewContext(raw, sandbox, { filename: 'client.js' })
	if (spec === undefined || typeof spec.factory !== 'function') {
		throw new Error('client.js did not call window.__ModuleLoader__.load with a factory')
	}
	const exports = spec.factory((name) => {
		if (name === 'react') return react
		if (name === 'react-dom') return reactDom
		if (name === 'react/jsx-runtime') return jsxRuntime
		throw new Error(`unexpected require(${JSON.stringify(name)})`)
	})
	return { exports, fetchCalls, eventSources, spec, internals: mini.internals }
}

/**
 * Mount a component with the mini hook runtime and render its host tree.
 * Function components (and memo/forwardRef wrappers) are invoked recursively;
 * the returned tree keeps component nodes as `{type:'component', props, children}`
 * so tests can also assert on component props (e.g. RangeSlider's value).
 * @param {object} harness - `{ react, internals }` from createMiniReact (internal use via loadClientBundle companions).
 * @param {Function} component - component to mount.
 * @param {object} [props] - props.
 * @returns {{tree: object, rerender: Function}} handle.
 */
export function createRenderer(internals) {
	const instances = new Map()
	let pending = false

	function getInstance(path) {
		let instance = instances.get(path)
		if (instance === undefined) {
			instance = { cursor: 0, slots: {}, cleanups: [], pending: false }
			instance.notify = () => { pending = true }
			instances.set(path, instance)
		}
		return instance
	}

	function componentFnOf(type) {
		if (typeof type === 'function') return type
		if (type !== null && typeof type === 'object') {
			if (type.$$typeof === 'mini.memo') return componentFnOf(type.type)
			if (type.$$typeof === 'mini.forward-ref') return type.render
		}
		return null
	}

	function renderNode(node, path) {
		if (node === null || node === undefined || typeof node !== 'object') return node
		if (Array.isArray(node)) return node.map((child, i) => renderNode(child, `${path}/${i}`))
		const { type, props } = node
		const children = props?.children
		// Context providers/consumers: rendering is a synchronous DFS, so a
		// push/pop stack around the children is a faithful context scope.
		if (type !== null && typeof type === 'object' && type.$$typeof === 'mini.provider') {
			const ctx = type.context
			let stack = internals.contextStack.get(ctx)
			if (stack === undefined) { stack = []; internals.contextStack.set(ctx, stack) }
			stack.push(props?.value)
			let rendered
			try {
				rendered = renderNode(children, `${path}#provider`)
			} finally {
				stack.pop()
			}
			return { type: 'fragment', props: props ?? {}, children: Array.isArray(rendered) ? rendered : [rendered] }
		}
		if (type !== null && typeof type === 'object' && type.$$typeof === 'mini.consumer') {
			const ctx = type.context
			const stack = internals.contextStack.get(ctx)
			const value = stack !== undefined && stack.length > 0 ? stack[stack.length - 1] : ctx._currentValue
			const output = typeof children === 'function' ? children(value) : children
			const rendered = renderNode(output, `${path}#consumer`)
			return { type: 'fragment', props: props ?? {}, children: Array.isArray(rendered) ? rendered : [rendered] }
		}
		const fn = componentFnOf(type)
		if (fn !== null) {
			const name = fn.name || 'anon'
			const instance = getInstance(`${path}#${name}`)
			instance.cursor = 0
			internals.setActive(instance)
			let output
			try {
				output = fn(props ?? {})
			} finally {
				internals.setActive(null)
			}
			const rendered = renderNode(output, `${path}#${name}`)
			return { type: 'component', props: props ?? {}, children: Array.isArray(rendered) ? rendered : [rendered] }
		}
		if (type === 'mini.fragment' || type === 'mini.strict-mode' || type === 'mini.suspense' || type === 'mini.context-provider' || type === 'mini.context-consumer') {
			const rendered = renderNode(children, `${path}#frag`)
			return { type: 'fragment', props: props ?? {}, children: Array.isArray(rendered) ? rendered : [rendered] }
		}
		if (typeof type === 'string') {
			const rendered = renderNode(children, `${path}#${type}`)
			return { type, props: props ?? {}, children: Array.isArray(rendered) ? rendered : rendered === undefined ? [] : [rendered] }
		}
		// Unknown element kind (lazy, context objects, …): keep props visible.
		return { type: 'unknown', props: props ?? {}, children: renderNode(children, `${path}#unknown`) }
	}

	return {
		mount(component, props = {}) {
			let tree
			const settle = () => {
				let guard = 0
				do {
					pending = false
					tree = renderNode({ type: component, props: { ...props } }, 'root')
					guard += 1
				} while (pending && guard < 25)
				return tree
			}
			settle()
			return {
				get tree() { return tree },
				rerender() { pending = true; return settle() }
			}
		}
	}
}

/** Walk a rendered tree depth-first. */
export function walk(node, visit) {
	if (node === null || node === undefined || typeof node !== 'object') return
	if (Array.isArray(node)) {
		for (const child of node) walk(child, visit)
		return
	}
	visit(node)
	for (const child of node.children ?? []) walk(child, visit)
}

/** Collect rendered nodes matching a predicate. */
export function findAll(tree, predicate) {
	const found = []
	walk(tree, (node) => { if (predicate(node)) found.push(node) })
	return found
}

/** Concatenate all text under a node. */
export function textOf(node) {
	if (typeof node === 'string') return node
	if (typeof node === 'number') return String(node)
	if (node === null || node === undefined || typeof node !== 'object') return ''
	if (Array.isArray(node)) return node.map(textOf).join('')
	return (node.children ?? []).map(textOf).join('')
}
