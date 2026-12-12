const {contextBridge, ipcRenderer} = require('electron')

// Do not pass Electron events or unrestricted IPC primitives across the bridge.
contextBridge.exposeInMainWorld('museDesktop', {
	info: () => ipcRenderer.invoke('muse:info'),
	openMuseSite: () => ipcRenderer.invoke('muse:website'),
	pickFolder: () => ipcRenderer.invoke('muse:folder'),
	request: (path, body) => ipcRenderer.invoke('muse:request', path, body),
	subscribe: listener => {
		const receive = (_event, payload) => listener(payload)
		ipcRenderer.on('muse:event', receive)
		ipcRenderer.send('muse:subscribe')
		return () => {
			ipcRenderer.removeListener('muse:event', receive)
			ipcRenderer.send('muse:unsubscribe')
		}
	}
})
