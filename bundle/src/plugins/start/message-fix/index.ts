import { withProps } from '@huecord/modules/finders/filters'
import { registerInternalPlugin } from '@huecord/plugins/_'
import { lazyModule } from '@huecord/utils/modules/lazy'
import manifest from './manifest.json'
import { withNonce } from './nonce'

type SendMessage = (
    channelId: string,
    message: unknown,
    replyRef?: unknown,
    options?: { nonce?: string },
) => unknown

registerInternalPlugin(manifest, {
    start({ cleanup }) {
        cleanup(
            lazyModule(
                withProps<{ sendMessage: SendMessage }>('sendMessage'),
            ).instead('sendMessage', function (this: unknown, args, original) {
                const [channelId, message, replyRef, options] =
                    args as Parameters<SendMessage>
                return original.call(
                    this,
                    channelId,
                    message,
                    replyRef,
                    withNonce(options, Date.now()),
                )
            }),
        )
    },
})
