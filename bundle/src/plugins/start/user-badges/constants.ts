import HueCordIcon from '~assets/HueCordIcon'
import Data from './data.json'
import { createBadgeRegistry } from './registry'
import type { Badge } from './registry'

export const BadgesUrl = 'https://huecord.squareweb.app/badges'
export const RefreshInterval = 10 * 60 * 1000

export const Badges: Record<string, Badge> = {
    huecord_team: {
        label: 'Equipe do HueCord',
        description: 'Este usuário faz parte da equipe do HueCord.',
        icon: HueCordIcon,
        bnw: true,
        showDialog: true,
    },
}

export const UsersWithBadges = Data as Record<string, string[]>

export const registry = createBadgeRegistry({
    badges: Badges,
    users: UsersWithBadges,
    fallbackIcon: HueCordIcon,
})
