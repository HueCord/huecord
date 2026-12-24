import { timestampOf } from '../notices/ids'
import type { Profile } from './api'

const Cdn = 'https://cdn.discordapp.com'
const DefaultAvatars = BigInt(6)
const Covers = [
    '#6D28D9',
    '#4F46E5',
    '#A21CAF',
    '#1D4ED8',
    '#0F766E',
    '#BE185D',
] as const

const bucketOf = (userId: string, size: bigint) =>
    /^\d+$/.test(userId) ? Number((BigInt(userId) >> BigInt(22)) % size) : 0

export const avatarUrl = (userId: string, avatar?: string | null) =>
    avatar
        ? `${Cdn}/avatars/${userId}/${avatar}.webp?size=128`
        : `${Cdn}/embed/avatars/${bucketOf(userId, DefaultAvatars)}.png`

export const bannerUrl = (userId: string, banner?: string | null) =>
    banner ? `${Cdn}/banners/${userId}/${banner}.webp?size=512` : null

export const coverColor = (userId: string, accentColor?: number | null) =>
    typeof accentColor === 'number'
        ? `#${accentColor.toString(16).padStart(6, '0')}`
        : Covers[bucketOf(userId, BigInt(Covers.length))]!

export const displayName = (profile: Partial<Profile> | null | undefined) =>
    profile?.globalName || profile?.username || 'Sem nome'

export const handleText = (
    userId: string,
    profile: Partial<Profile> | null | undefined,
) =>
    profile?.username && profile.username !== displayName(profile)
        ? `@${profile.username}`
        : `ID ${userId}`

export const fillProfile = <T extends Partial<Profile>>(
    profile: T,
    known: Partial<Profile> | null,
): T =>
    known
        ? {
              ...profile,
              username: profile.username ?? known.username ?? null,
              globalName: profile.globalName ?? known.globalName ?? null,
              avatar: profile.avatar ?? known.avatar ?? null,
              banner: profile.banner ?? known.banner ?? null,
              accentColor: profile.accentColor ?? known.accentColor ?? null,
          }
        : profile

export function discordSince(userId: string) {
    if (!/^\d{17,20}$/.test(userId)) return null
    const date = new Date(timestampOf(userId))
    return `${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`
}
