import { AlertActionCreators } from '@huecord/discord/actions'
import { Design } from '@huecord/discord/design'
import { createElement, Fragment } from 'react'
import { Image, Linking } from 'react-native'
import { styles } from './styles'
import type { ImageStyle, StyleProp } from 'react-native'
import type { Badge } from './registry'

function createActions(link: string | undefined) {
    const { AlertActionButton } = Design
    if (!link) return createElement(AlertActionButton, { text: 'OK' })

    return createElement(
        Fragment,
        null,
        createElement(AlertActionButton, {
            variant: 'primary',
            text: 'Abrir link',
            onPress: () => void Linking.openURL(link),
        }),
        createElement(AlertActionButton, {
            variant: 'secondary',
            text: 'Fechar',
        }),
    )
}

export function openBadgeDialog(
    id: string,
    { label, description, icon, link }: Badge,
    tint: StyleProp<ImageStyle>,
): void {
    AlertActionCreators.openAlert(
        `huecord-profile-badge-${id}`,
        createElement(Design.AlertModal, {
            header: createElement(Image, {
                source: icon,
                style: [styles.display, tint],
            }),
            title: label,
            content: description,
            actions: createActions(link),
        }),
    )
}
