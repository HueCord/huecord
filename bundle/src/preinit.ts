import '@huecord/modules/metro/patches'

import {
    onModuleFirstRequired,
    onModuleInitialized,
} from '@huecord/modules/metro/subscriptions'
import { onError } from '~index'

const IndexModuleId = 0

onModuleFirstRequired(IndexModuleId, function onIndexRequired() {
    try {
        if (__BUILD_FLAG_LOG_PROMISE_REJECTIONS__)
            // @as-require
            import('./patches/log-promise-rejections')

        if (__DEV__)
            nativeLoggingHook(`\u001b[31m--- PREINIT STAGE ---\u001b[0m`, 1)

        // @as-require
        import('@huecord/react/preinit')
        // @as-require
        import('@huecord/assets/preinit')
        // @as-require
        import('@huecord/discord/preinit')
        // @as-require
        import('./patches/repair-read-state-versions')

        onModuleInitialized(IndexModuleId, function onIndexInitialized() {
            if (__DEV__)
                nativeLoggingHook(`\u001b[31m--- INIT STAGE ---\u001b[0m`, 1)

            try {
                // @as-require
                import('./init')
            } catch (e) {
                onError(e)
            }
        })

        // @as-require
        import('~/plugins/manifests')

        // @as-require
        import('~/plugins/preinit')
        // @as-require
        import('@huecord/plugins/preinit')
    } catch (e) {
        onError(e)
    }
})
