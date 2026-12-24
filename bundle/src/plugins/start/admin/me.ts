import { Stores } from '@huecord/discord/flux'
import { fillProfile } from './profile'
import type { Profile, Usage } from './api'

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

type UserStore = {
    getCurrentUser(): DiscordUser | null | undefined
    getUser(id: string): DiscordUser | null | undefined
}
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

function readAccount(user: DiscordUser | null | undefined): Usage | null {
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

export const currentAccount = () => readAccount(currentUser())

export const knownAccount = (userId: string) =>
    readAccount(store<UserStore>('UserStore')?.getUser(userId))

export const withKnown = <T extends Partial<Profile>>(
    userId: string,
    profile: T,
) => fillProfile(profile, knownAccount(userId))
