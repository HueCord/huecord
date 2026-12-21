import { Dispatcher } from '@huecord/discord/common/flux'
import { Stores } from '@huecord/discord/flux'
import { onSettingsModulesLoaded } from '@huecord/discord/modules/settings'
import { ClientInfoModule } from '@huecord/discord/native'
import { registerInternalPlugin } from '@huecord/plugins/_'
import { client, instance } from './instance'
import manifest from './manifest.json'
import { createAdminState } from './state'
import type { Session } from './api'

interface Storage {
    sessions: Record<string, Session>
}

interface CurrentUser {
    id: string
    username?: string
}

type UserStore = { getCurrentUser(): CurrentUser | undefined | null }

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
        const { sessions } = await jsonStorage.get()
        const state = createAdminState({
            sessions: sessions ?? {},
            save: next => void jsonStorage.set({ sessions: next }, true),
        })
        instance.state = state
        const reported = new Set<string>()

        const follow = () => {
            const user = (
                Stores.UserStore as unknown as UserStore | undefined
            )?.getCurrentUser()
            state.setUser(user?.id ?? null)
            if (!user || reported.has(user.id)) return
            reported.add(user.id)
            client
                .reportUsage({
                    userId: user.id,
                    username: user.username,
                    version: __BUILD_VERSION__,
                    discordVersion: discordVersion(),
                })
                .then(({ staff }) => state.setStaff(user.id, staff))
                .catch(() => reported.delete(user.id))
        }
        const loggedOut = () => {
            const { userId, session } = state.get()
            if (userId && session) {
                void client
                    .panel(session.token)
                    .logout()
                    .catch(() => {})
                state.clearSession(userId)
            }
            state.setUser(null)
        }

        Dispatcher.subscribe('CONNECTION_OPEN', follow)
        Dispatcher.subscribe('LOGOUT', loggedOut)
        cleanup(() => {
            Dispatcher.unsubscribe('CONNECTION_OPEN', follow)
            Dispatcher.unsubscribe('LOGOUT', loggedOut)
            instance.state = undefined
        })
        follow()

        onSettingsModulesLoaded(() => {
            // @as-require
            import('./register')
        })
    },
})
