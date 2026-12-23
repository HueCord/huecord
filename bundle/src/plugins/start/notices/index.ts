import { ToastActionCreators } from '@huecord/discord/actions'
import { Dispatcher } from '@huecord/discord/common/flux'
import { onSettingsModulesLoaded } from '@huecord/discord/modules/settings'
import { registerInternalPlugin } from '@huecord/plugins/_'
import { AppState } from 'react-native'
import HueCordAvatarUri from '../../../assets/HueCordAvatar.webp'
import { fetchAllNotices, fetchRevision } from './api'
import { FallbackInterval, RefreshInterval, ToastKey } from './constants'
import { installFakeDm } from './dm'
import { instance } from './instance'
import manifest from './manifest.json'
import { noticeTitle } from './messages'
import { createNoticesState } from './state'
import { createNoticesSync } from './sync'
import type { Notice } from './notices'
import type { StoredNotices } from './state'

const DefaultStorage: StoredNotices = {
    notices: [],
    lastReadId: 0,
    hiddenUpTo: 0,
    seeded: false,
}

function announce(fresh: Notice[]) {
    const [notice] = fresh
    if (!notice) return
    ToastActionCreators.open(ToastKey, {
        text:
            fresh.length === 1
                ? `HueCord: ${noticeTitle(notice) ?? 'novo aviso'}`
                : `HueCord: ${fresh.length} avisos novos`,
        icon: { type: 'avatar', src: HueCordAvatarUri, alt: 'HueCord' },
    })
}

function restore(stored: Partial<StoredNotices> | undefined): StoredNotices {
    return {
        notices: Array.isArray(stored?.notices) ? stored.notices : [],
        lastReadId: stored?.lastReadId ?? 0,
        hiddenUpTo: stored?.hiddenUpTo ?? 0,
        seeded: stored?.seeded ?? false,
    }
}

registerInternalPlugin<{ jsonStorage: StoredNotices }>(manifest, {
    jsonStorage: { load: true, default: DefaultStorage },
    async start({ jsonStorage, cleanup, logger }) {
        const state = createNoticesState(
            restore(await jsonStorage.get()),
            next => void jsonStorage.set(next, true),
        )
        instance.state = state
        cleanup(() => {
            instance.state = undefined
            instance.refresh = undefined
        })

        const sync = createNoticesSync({
            fetchRevision,
            fetchNotices: fetchAllNotices,
            onNotices: notices => announce(state.replace(notices)),
            onError: error =>
                logger.warn('Falha ao buscar os avisos do HueCord', error),
            fallbackInterval: FallbackInterval,
        })
        instance.refresh = () => sync(true)

        const check = () => {
            if (AppState.currentState === 'active') void sync()
        }
        const timer = setInterval(check, RefreshInterval)
        const appState = AppState.addEventListener('change', check)
        Dispatcher.subscribe('CONNECTION_OPEN', check)
        Dispatcher.subscribe('CONNECTION_RESUMED', check)
        cleanup(() => {
            clearInterval(timer)
            appState.remove()
            Dispatcher.unsubscribe('CONNECTION_OPEN', check)
            Dispatcher.unsubscribe('CONNECTION_RESUMED', check)
        })

        cleanup(installFakeDm(state))
        void sync()

        cleanup(
            onSettingsModulesLoaded(() => {
                // @as-require
                import('./register')
            }),
        )
    },
})
