import { Tokens } from '@huecord/discord/common/tokens'
import { Design } from '@huecord/discord/design'
import { StyleSheet } from 'react-native'

export const useBadgeStyles = Design.createStyles({
    tinted: {
        tintColor: Tokens.default.colors.MOBILE_TEXT_HEADING_PRIMARY,
    },
})

export const styles = StyleSheet.create({
    display: {
        alignSelf: 'center',
        width: 96,
        height: 96,
        objectFit: 'contain',
    },
})
