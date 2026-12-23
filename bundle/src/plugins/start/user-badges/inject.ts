import { cloneElement, isValidElement } from 'react'
import { mapElementTree } from './utils'
import type { FC, ReactElement, ReactNode } from 'react'
import type { ImageSourcePropType } from 'react-native'
import type { BadgeEntry } from './registry'

export interface CatalogBadge {
    badge_id: number
}

export interface ProfileBadgeProps {
    id: string
    userId: string
    label: string
    source?: ImageSourcePropType
    catalogBadge?: CatalogBadge
    themeType: string
    badgeSize: number
    showToastOnPress?: boolean
}

export interface ProfileBadgeRowsProps {
    userId: string
    badges: Array<{
        description: string
        icon: string
        id: string
        link?: string
    }>
    catalogBadges?: CatalogBadge[] | null
    themeType: string
    showToastOnPress?: boolean
}

type ProfileBadgeElement = ReactElement<
    ProfileBadgeProps,
    FC<ProfileBadgeProps>
>

type AnyElement = ReactElement<{ children?: ReactNode }>

const DummyBadgeId = 'huecord_dummy_badge'
const DummyCatalogBadge: CatalogBadge = { badge_id: 21 }
const DummyCatalogBadges = [DummyCatalogBadge]
const DummyBadges = [
    { id: DummyBadgeId },
] as unknown as ProfileBadgeRowsProps['badges']

export const withDummyBadges = (
    props: ProfileBadgeRowsProps,
): ProfileBadgeRowsProps => ({
    ...props,
    ...(props.badges.length === 0 && { badges: DummyBadges }),
    ...(props.catalogBadges?.length === 0 && {
        catalogBadges: DummyCatalogBadges,
    }),
})

function isProfileBadgeElement(node: ReactNode): node is ProfileBadgeElement {
    if (!isValidElement(node) || typeof node.type !== 'function') return false

    const props = node.props as Partial<ProfileBadgeProps> | null
    return props != null && 'badgeSize' in props && 'userId' in props
}

const isDummy = ({ props }: ProfileBadgeElement) =>
    props.id === DummyBadgeId || props.catalogBadge === DummyCatalogBadge

function lastBadgeList(node: ReactNode): ReactNode[] | undefined {
    if (Array.isArray(node))
        return node.some(isProfileBadgeElement)
            ? node
            : node.reduceRight<ReactNode[] | undefined>(
                  (found, child) => found ?? lastBadgeList(child),
                  undefined,
              )
    return isValidElement(node)
        ? lastBadgeList((node as AnyElement).props.children)
        : undefined
}

function replaceList(
    node: ReactNode,
    list: ReactNode[],
    next: ReactNode[],
): ReactNode {
    if (node === list) return next
    if (Array.isArray(node)) {
        const mapped = node.map(child => replaceList(child, list, next))
        return mapped.some((child, index) => child !== node[index])
            ? mapped
            : node
    }
    if (!isValidElement(node)) return node

    const element = node as AnyElement
    const { children } = element.props
    const mapped = replaceList(children, list, next)
    return mapped === children
        ? node
        : cloneElement(element, { children: mapped })
}

export function injectBadges(
    rendered: ReactNode,
    badges: BadgeEntry[],
    create: (
        props: ProfileBadgeProps,
        entry: BadgeEntry,
        type: FC<ProfileBadgeProps>,
    ) => ReactElement,
): ReactNode {
    const list = lastBadgeList(rendered)
    const template = list?.find(isProfileBadgeElement)
    if (!list || !template) return rendered

    return replaceList(rendered, list, [
        ...list.filter(
            child => !isProfileBadgeElement(child) || !isDummy(child),
        ),
        ...badges.map(entry => create(template.props, entry, template.type)),
    ])
}

export function decorateBadge(
    rendered: ReactNode,
    { tint, onPress }: { tint?: object; onPress?: () => void },
): ReactNode {
    let tinted = false
    let pressable = false

    return mapElementTree(rendered, ({ props }) => {
        if (tint && !tinted && 'source' in props) {
            tinted = true
            return { style: [props.style, tint] }
        }
        if (
            onPress &&
            !pressable &&
            ('onPress' in props || props.accessibilityRole === 'button')
        ) {
            pressable = true
            return { onPress }
        }
        return undefined
    })
}
