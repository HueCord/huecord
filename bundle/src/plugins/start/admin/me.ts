import { Stores } from '@huecord/discord/flux'
import type { Usage } from './api'

interface DiscordUser {
    id: string
    username?: string
    globalName?: string | null
    avatar?: string | null
}

interface DiscordProfile {
    banner?: string | null
    accentColor?: number | null
}

type UserStore = { getCurrentUser(): DiscordUser | null | undefined }
type UserProfileStore = {
    getUserProfile(id: string): DiscordProfile | null | undefined
}

function store<T>(name: string): T | undefined {
    try {
        return Stores[name] as unknown as T | undefined
    } catch {
        return undefined
    }
}

export const currentUser = () => store<UserStore>('UserStore')?.getCurrentUser()

export function currentAccount(): Usage | null {
    const user = currentUser()
    if (!user) return null
    const profile = store<UserProfileStore>('UserProfileStore')?.getUserProfile(
        user.id,
    )
    return {
        userId: user.id,
        username: user.username,
        globalName: user.globalName ?? null,
        avatar: user.avatar ?? null,
        ...(profile && {
            banner: profile.banner ?? null,
            accentColor: profile.accentColor ?? null,
        }),
    }
}
