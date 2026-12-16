import HueCordIcon from '~assets/HueCordIcon'
import Data from './data.json'
import type { ImageSourcePropType } from 'react-native'

export const Badges = {
    huecord_team: {
        label: 'HueCord Team',
        description: 'This user is a HueCord team member.',
        icon: HueCordIcon,
        bnw: true,
        showDialog: true,
    },
} satisfies Record<string, Badge>

export const UsersWithBadges = Data as Record<string, BadgeId[]>

export type Badge = {
    label: string
    icon: ImageSourcePropType
    description: string
    bnw?: boolean
    showDialog?: boolean
}

export type BadgeId = keyof typeof Badges
