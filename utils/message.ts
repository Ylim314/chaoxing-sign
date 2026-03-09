import { createDiscreteApi } from 'naive-ui'
import type { MessageApiInjection, MessageOptions } from 'naive-ui'

type MessageContent = string

function noopReactive() {
  return undefined as any
}

const fallbackMessage: MessageApiInjection = {
  create: noopReactive,
  destroyAll: () => undefined,
  info: noopReactive,
  success: noopReactive,
  warning: noopReactive,
  error: noopReactive,
  loading: noopReactive,
}

let cachedMessageApi: MessageApiInjection | null = null

export function getMessageApi() {
  if (cachedMessageApi)
    return cachedMessageApi

  try {
    const { message } = createDiscreteApi(['message'])
    cachedMessageApi = message
  }
  catch (error) {
    console.error('[message] failed to init discrete message api:', error)
    cachedMessageApi = fallbackMessage
  }

  return cachedMessageApi
}

export function messageError(content: MessageContent, options?: MessageOptions) {
  return getMessageApi().error(content, options)
}
