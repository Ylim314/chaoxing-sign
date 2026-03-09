import type { EasemobChat, EasemobChatStatic } from 'easemob-websdk'
import WebSocket from 'ws'
import { JSDOM } from 'jsdom'

export interface OpenOptions {
  /** The User ID. */
  user: string
  /** The password. */
  pwd?: string
  /** Token required to connect to the message service. */
  accessToken?: string
  /** The Agora token. */
  agoraToken?: string
  success?: (res: any) => void
  error?: (res: any) => void
}

const previousGlobalThis = { ...globalThis }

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

export async function createIMConnection() {
  const { window } = new JSDOM('', { url: 'https://im.chaoxing.com/webim/me' })

  setGlobalValue('window', window as unknown as typeof global.window)
  setGlobalValue('navigator', window.navigator)
  setGlobalValue('document', window.document)
  setGlobalValue('WebSocket', WebSocket as unknown as typeof global.WebSocket)
  setGlobalValue('Image', window.Image)
  setGlobalValue('history', window.history)
  setGlobalValue('SVGElement', window.SVGElement)
  setGlobalValue('XMLHttpRequest', window.XMLHttpRequest)

  const Easemob = await import('easemob-websdk').then(lib => lib.default || lib) as any

  const { connection } = Easemob.default as EasemobChatStatic

  const conn: EasemobChat.Connection = new connection({
    url: 'https://im-api-vip6-v2.easecdn.com/ws',
    apiUrl: 'https://a1-vip6.easecdn.com',
    appKey: 'cx-dev#cxstudy',
    https: true,
    delivery: false,
    autoReconnectNumMax: 2,
  })

  setGlobalValue('document', previousGlobalThis.document)

  return conn
}

export const IMConnectionMap = new Map<string, EasemobChat.Connection>()
