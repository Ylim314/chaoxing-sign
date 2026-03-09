export default defineNitroPlugin((_nitroApp) => {
  const runtimeConfig = useRuntimeConfig()

  function setGlobalValue<T = any>(key: string, value: T) {
    try {
      ;(globalThis as any)[key] = value
    }
    catch {
      Object.defineProperty(globalThis, key, {
        value,
        configurable: true,
        writable: true,
        enumerable: true,
      })
    }
  }

  if (runtimeConfig?.im?.initConnect) {
    const previousGlobalThis: any = { ...globalThis }
    initIMConnection().then((result) => {
      if (result?.length > 0) {
        setGlobalValue('window', previousGlobalThis.window)
        setGlobalValue('navigator', previousGlobalThis.navigator)
        setGlobalValue('document', previousGlobalThis.document)
        // global.WebSocket = previousGlobalThis.WebSocket
        // global.Image = previousGlobalThis.Image
        // global.history = previousGlobalThis.history
        // global.SVGElement = previousGlobalThis.SVGElement
        // global.XMLHttpRequest = previousGlobalThis.XMLHttpRequest
      }
    })
  }
})
