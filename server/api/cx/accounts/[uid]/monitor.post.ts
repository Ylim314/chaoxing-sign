import { IMConnectionMap, createIMConnection } from '~~/server/protocol/easemob'
import { handleListen } from '~~/server/utils/monitor'

export default defineEventHandler(async (event) => {
  try {
    if (IMConnectionMap.has(event.context.cx.user.uid)) {
      return ResOp.success({
        data: {
          isOpened: true,
        },
      }, 'already monitoring')
    }

    const account = await event.context.prisma.cxAccount.findUnique({
      where: {
        uid: event.context.cx.user.uid,
      },
    })

    const { uid, token } = await event.context.cx.getWebIM()
    const client = await createIMConnection()

    await client.open({
      user: uid,
      accessToken: token,
    })

    await handleListen(client, event.context.cx, account!)

    return ResOp.success({
      data: {
        isOpened: client.isOpened(),
      },
    })
  }
  catch (error: any) {
    console.error('[monitor.post] failed to open monitor', error)
    return ResOp.error(500, error?.message || 'monitor start failed')
  }
})
