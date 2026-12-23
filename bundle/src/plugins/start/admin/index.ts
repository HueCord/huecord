import { Dispatcher } from '@huecord/discord/common/flux'
import {
    addSettingsShortcut,
    isSettingsModulesLoaded,
    onSettingsModulesLoaded,
    refreshSettings,
} from '@huecord/discord/modules/settings'
import { ClientInfoModule } from '@huecord/discord/native'
import { registerInternalPlugin } from '@huecord/plugins/_'
import { createAccountWatcher } from './account'
import { RouteNames, Setting } from './constants'
import { client, instance } from './instance'
import manifest from './manifest.json'
import { currentAccount, currentUser } from './me'
import { createAdminState } from './state'
import type { Session } from './api'

interface Storage {
    sessions: Record<string, Session>
    staff?: string[]
}

const Shortcut = {
    id: Setting.Admin,
    icon: 'ShieldUserIcon',
    label: RouteNames[Setting.Admin],
    route: RouteNames[Setting.Admin],
    order: 90,
}

function discordVersion() {
    try {
        return ClientInfoModule.getConstants().Version
    } catch {
        return undefined
    }
}

registerInternalPlugin<{ jsonStorage: Storage }>(manifest, {
    jsonStorage: { load: true, default: { sessions: {} } },
    async start({ jsonStorage, cleanup }) {
        const saved = await jsonStorage.get()
        let stored: Storage = {
            sessions: saved.sessions ?? {},
            staff: Array.isArray(saved.staff) ? saved.staff : [],
        }
        const store = (change: Partial<Storage>) => {
            stored = { ...stored, ...change }
            void jsonStorage.set(stored, true)
        }
        const state = createAdminState({
            ...stored,
            save: sessions => store({ sessions }),
            saveStaff: staff => store({ staff }),
        })
        instance.state = state
        const watcher = createAccountWatcher({
            state,
            currentUser,
            report: ({ id, username }) =>
                client.reportUsage({
                    ...currentAccount(),
                    userId: id,
                    username,
                    version: __BUILD_VERSION__,
                    discordVersion: discordVersion(),
                }),
            endSession: ({ token }) =>
                void client
                    .panel(token)
                    .logout()
                    .catch(() => {}),
        })
        instance.watcher = watcher

        let removeShortcut: (() => void) | undefined
        const updateShortcut = () => {
            if (state.get().visible)
                removeShortcut ??= addSettingsShortcut(Shortcut)
            else {
                removeShortcut?.()
                removeShortcut = undefined
            }
        }
        cleanup(state.subscribe(updateShortcut), () => removeShortcut?.())
        updateShortcut()

        Dispatcher.subscribe('CONNECTION_OPEN', watcher.connected)
        Dispatcher.subscribe('LOGOUT', watcher.left)
        cleanup(() => {
            watcher.stop()
            Dispatcher.unsubscribe('CONNECTION_OPEN', watcher.connected)
            Dispatcher.unsubscribe('LOGOUT', watcher.left)
            instance.state = undefined
            instance.watcher = undefined
        })
        watcher.connected()

        const late = isSettingsModulesLoaded()
        onSettingsModulesLoaded(() => {
            // @as-require
            import('./register')
            if (late) refreshSettings()
        })
    },
})
