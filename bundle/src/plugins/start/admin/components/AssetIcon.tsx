import { getAssetIdByName } from '@huecord/assets'
import { Tokens } from '@huecord/discord/common/tokens'
import { Design } from '@huecord/discord/design'
import { Image, View } from 'react-native'

export type Tone = 'default' | 'brand' | 'positive' | 'warning' | 'critical'

const { colors } = Tokens.default

export const useTones = Design.createStyles({
    default: { tintColor: colors.ICON_SUBTLE },
    brand: { tintColor: colors.TEXT_BRAND },
    positive: { tintColor: colors.TEXT_FEEDBACK_POSITIVE },
    warning: { tintColor: colors.TEXT_FEEDBACK_WARNING },
    critical: { tintColor: colors.TEXT_FEEDBACK_CRITICAL },
})

const useStyles = Design.createStyles({
    tile: {
        width: 40,
        height: 40,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.BACKGROUND_MOD_SUBTLE,
    },
})

interface Props {
    name: string
    size?: number
    tone?: Tone
}

export default function AssetIcon({
    name,
    size = 20,
    tone = 'default',
}: Props) {
    const tones = useTones()
    const source = getAssetIdByName(name)
    if (!source) return null
    return (
        <Image
            source={source}
            style={[{ width: size, height: size }, tones[tone]]}
        />
    )
}

export function IconTile({ name, tone = 'brand' }: Omit<Props, 'size'>) {
    const styles = useStyles()
    return (
        <View style={styles.tile}>
            <AssetIcon name={name} tone={tone} size={22} />
        </View>
    )
}
