import { AlertActionCreators } from '@huecord/discord/actions'
import { Dispatcher } from '@huecord/discord/common/flux'
import { Design } from '@huecord/discord/design'
import { getModules } from '@huecord/modules/finders'
import { withProps } from '@huecord/modules/finders/filters'
import { registerInternalPlugin } from '@huecord/plugins/_'
import { insteadJSX } from '@huecord/react/jsx-runtime'
import { createElement } from 'react'
import { Image, Linking } from 'react-native'
import { BadgesUrl, RefreshInterval, registry } from './constants'
import { decorateBadge, injectBadges, withDummyBadges } from './inject'
import { instance } from './instance'
import manifest from './manifest.json'
import { styles, useBadgeStyles } from './styles'
import { patchRender } from './utils'
import type { FC } from 'react'
import type { ProfileBadgeProps, ProfileBadgeRowsProps } from './inject'
import type { Badge, BadgeEntry, BadgeList } from './registry'
import type { RenderPatch } from './utils'

type BadgeStyles = ReturnType<typeof useBadgeStyles>

interface Storage {
    remote: BadgeList | null
}

async function fetchBadges(): Promise<unknown> {
    const response = await fetch(BadgesUrl)
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    return response.json()
}

registerInternalPlugin<{ jsonStorage: Storage }>(manifest, {
    jsonStorage: { load: true, default: { remote: null } },
    async start({ cleanup, jsonStorage, logger }) {
        const { remote } = await jsonStorage.get()
        registry.update(remote)

        let latest = 0
        const refresh = async () => {
            const current = ++latest
            try {
                const list = await fetchBadges()
                if (current !== latest) return
                registry.update(list)
                await jsonStorage.set({ remote: list as BadgeList }, true)
            } catch (error) {
                logger.warn('Falha ao buscar as badges do HueCord', error)
            }
        }
        const connected = () => void refresh()
        const timer = setInterval(connected, RefreshInterval)
        Dispatcher.subscribe('CONNECTION_OPEN', connected)
        instance.refresh = connected
        connected()
        cleanup(() => {
            clearInterval(timer)
            Dispatcher.unsubscribe('CONNECTION_OPEN', connected)
            instance.refresh = undefined
        })

        const unsub = getModules(
            withProps<{ ProfileBadgeRows: FC<ProfileBadgeRowsProps> }>(
                'ProfileBadgeRows',
            ),
            ({ ProfileBadgeRows }) => {
                cleanup(
                    insteadJSX(ProfileBadgeRows, ([type, props, key], jsx) => {
                        if (
                            !registry.has(props.userId) ||
                            typeof type !== 'function'
                        )
                            return jsx(type, props, key)

                        return jsx(
                            patchRender(type, injectCustomBadges),
                            withDummyBadges(props),
                            key,
                        )
                    }),
                )
            },
            { max: 1 },
        )

        cleanup(unsub)
    },
    stop({ plugin }) {
        plugin.requireReload()
    },
})

const injectCustomBadges: RenderPatch<ProfileBadgeRowsProps> = (
    rendered,
    { userId },
) => injectBadges(rendered, registry.of(userId), createCustomBadge)

const createCustomBadge = (
    props: ProfileBadgeProps,
    { id, badge }: BadgeEntry,
    ProfileBadge: FC<ProfileBadgeProps>,
) =>
    createElement(patchRender(ProfileBadge, patchCustomBadge, useBadgeStyles), {
        ...props,
        key: `huecord-badge-${id}`,
        id,
        label: badge.label,
        source: badge.icon,
        catalogBadge: undefined,
        showToastOnPress: true,
    })

const patchCustomBadge: RenderPatch<ProfileBadgeProps, BadgeStyles> = (
    rendered,
    { id },
    badgeStyles,
) => {
    const badge = registry.get(id)
    if (!badge) return rendered

    return decorateBadge(rendered, {
        tint: badge.bnw ? badgeStyles.tinted : undefined,
        onPress: badge.showDialog
            ? () => openBadgeDialog(id, badge, badgeStyles)
            : undefined,
    })
}

const { AlertActionButton, AlertModal, Stack, Text } = Design

function openBadgeDialog(
    id: string,
    { label, description, bnw, icon, link }: Badge,
    badgeStyles: BadgeStyles,
): void {
    AlertActionCreators.openAlert(
        `huecord-profile-badge-${id}`,
        <AlertModal
            title={
                <Stack style={styles.stack}>
                    <Image
                        source={icon}
                        style={[styles.display, bnw && badgeStyles.tinted]}
                    />
                    <Text
                        variant="heading-lg/bold"
                        color="mobile-text-heading-primary"
                    >
                        {label}
                    </Text>
                </Stack>
            }
            content={description}
            actions={
                link ? (
                    <>
                        <AlertActionButton
                            variant="primary"
                            text="Abrir link"
                            onPress={() => void Linking.openURL(link)}
                        />
                        <AlertActionButton variant="secondary" text="Fechar" />
                    </>
                ) : (
                    <AlertActionButton text="OK" />
                )
            }
        />,
    )
}
