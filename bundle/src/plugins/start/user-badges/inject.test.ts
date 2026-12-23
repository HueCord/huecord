import { createElement, isValidElement } from 'react'
import { describe, expect, test } from 'vitest'
import { decorateBadge, injectBadges, withDummyBadges } from './inject'
import type { ReactElement, ReactNode } from 'react'
import type { ProfileBadgeProps, ProfileBadgeRowsProps } from './inject'
import type { BadgeEntry } from './registry'

const Badge = (_: ProfileBadgeProps) => null
const user = '333333333333333333'

const discordBadge = (
    id: string,
    extra: Partial<ProfileBadgeProps> = {},
): ReactElement =>
    createElement(Badge, {
        key: id,
        id,
        userId: user,
        label: id,
        source: { uri: id },
        themeType: 'YOU_SCREEN',
        badgeSize: 20,
        ...extra,
    })

const row = (children: ReactNode) => createElement('row', null, children)

const oldLayout = ({ badges }: ProfileBadgeRowsProps, perRow = 10) =>
    createElement(
        'rows',
        null,
        Array.from({ length: Math.ceil(badges.length / perRow) }, (_, index) =>
            row(
                badges
                    .slice(index * perRow, (index + 1) * perRow)
                    .map(({ id }) => discordBadge(id)),
            ),
        ),
    )

const newLayout = ({ badges, catalogBadges }: ProfileBadgeRowsProps) => {
    const shown =
        catalogBadges?.map(catalogBadge =>
            discordBadge(String(catalogBadge.badge_id), { catalogBadge }),
        ) ?? badges.map(({ id }) => discordBadge(id))
    if (!shown.length) return null
    return createElement(
        'container',
        null,
        createElement('pressable', null, row([shown, false])),
    )
}

const custom: BadgeEntry[] = [
    { id: 'teste', badge: { label: 'Teste', description: 'x', icon: 7 } },
    { id: 'apoiador', badge: { label: 'Apoiador', description: 'x', icon: 8 } },
]

const create = (props: ProfileBadgeProps, { id, badge }: BadgeEntry) =>
    createElement(Badge, {
        ...props,
        key: id,
        id,
        label: badge.label,
        source: badge.icon,
        catalogBadge: undefined,
    })

function shownIds(node: ReactNode): string[] {
    if (Array.isArray(node)) return node.flatMap(shownIds)
    if (!isValidElement(node)) return []
    const props = node.props as ProfileBadgeProps & { children?: ReactNode }
    return node.type === Badge ? [props.id] : shownIds(props.children)
}

const props = (
    badges: string[],
    catalogBadges?: number[] | null,
): ProfileBadgeRowsProps => ({
    userId: user,
    themeType: 'YOU_SCREEN',
    badges: badges.map(id => ({ id, description: id, icon: id })),
    catalogBadges: catalogBadges?.map(badge_id => ({ badge_id })),
})

const render = (
    layout: (props: ProfileBadgeRowsProps) => ReactNode,
    input: ProfileBadgeRowsProps,
) => shownIds(injectBadges(layout(withDummyBadges(input)), custom, create))

describe('badges do HueCord no perfil', () => {
    test('layout antigo com badges do Discord', () =>
        expect(render(oldLayout, props(['nitro']))).toEqual([
            'nitro',
            'teste',
            'apoiador',
        ]))

    test('layout antigo sem badges do Discord', () =>
        expect(render(oldLayout, props([]))).toEqual(['teste', 'apoiador']))

    test('layout antigo com várias linhas não repete as badges', () =>
        expect(
            render(input => oldLayout(input, 2), props(['a', 'b', 'c'])),
        ).toEqual(['a', 'b', 'c', 'teste', 'apoiador']))

    test('layout novo com badges do catálogo', () =>
        expect(render(newLayout, props(['nitro'], [1, 21]))).toEqual([
            '1',
            '21',
            'teste',
            'apoiador',
        ]))

    test('layout novo sem catálogo usa as badges antigas', () =>
        expect(render(newLayout, props(['nitro'], null))).toEqual([
            'nitro',
            'teste',
            'apoiador',
        ]))

    test('layout novo sem nenhuma badge do Discord', () =>
        expect(render(newLayout, props([], []))).toEqual(['teste', 'apoiador']))

    test('layout novo não mostra as badges que a pessoa escondeu', () =>
        expect(render(newLayout, props(['nitro'], []))).toEqual([
            'teste',
            'apoiador',
        ]))
})

describe('desenho da badge', () => {
    const FastImage = (_: { source: number; style: unknown }) => null
    const onPress = () => {}
    const tint = { tintColor: 'white' }
    const rendered = createElement(
        'fragment',
        null,
        createElement(
            'pressable',
            { onPress: () => 'discord' } as object,
            createElement(FastImage, { source: 7, style: 'base' }),
        ),
        null,
    )

    const parts = (node: ReactNode) => {
        const root = node as ReactElement<{ children: ReactElement[] }>
        const button = root.props.children[0] as ReactElement<{
            onPress: unknown
            children: ReactElement<{ style: unknown }>
        }>
        return {
            onPress: button.props.onPress,
            style: button.props.children.props.style,
        }
    }

    test('pinta o ícone em qualquer componente de imagem e troca o toque', () =>
        expect(parts(decorateBadge(rendered, { tint, onPress }))).toEqual({
            onPress,
            style: ['base', tint],
        }))

    test('sem cor, deixa a imagem como está', () =>
        expect(parts(decorateBadge(rendered, { onPress })).style).toBe('base'))
})
