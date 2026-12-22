import { Dispatcher } from '@huecord/discord/common/flux'
import { Stores } from '@huecord/discord/flux'
import { onSettingsModulesLoaded } from '@huecord/discord/modules/settings'
import { ClientInfoModule } from '@huecord/discord/native'
import { registerInternalPlugin } from '@huecord/plugins/_'
import { client, instance } from './instance'
import manifest from './manifest.json'
import { createRetry } from './retry'
import { createAdminState } from './state'
import type { Session } from './api'

interface Storage {
    sessions: Record<string, Session>
    staff?: string[]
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
        const reported = new Set<string>()

        const report = createRetry(async () => {
            const user = (
                Stores.UserStore as unknown as UserStore | undefined
            )?.getCurrentUser()
            state.setUser(user?.id ?? null)
            if (!user || reported.has(user.id)) return
            const { staff } = await client.reportUsage({
                userId: user.id,
                username: user.username,
                version: __BUILD_VERSION__,
                discordVersion: discordVersion(),
            })
            reported.add(user.id)
            state.setStaff(user.id, staff)
        })
        const loggedOut = () => {
            report.stop()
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

        Dispatcher.subscribe('CONNECTION_OPEN', report.start)
        Dispatcher.subscribe('LOGOUT', loggedOut)
        cleanup(() => {
            report.stop()
            Dispatcher.unsubscribe('CONNECTION_OPEN', report.start)
            Dispatcher.unsubscribe('LOGOUT', loggedOut)
            instance.state = undefined
        })
        report.start()

        onSettingsModulesLoaded(() => {
            // @as-require
            import('./register')
        })
    },
})
