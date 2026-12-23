import { Tokens } from '@huecord/discord/common/tokens'
import { Design } from '@huecord/discord/design'
import { View } from 'react-native'
import AssetIcon from './AssetIcon'
import type { ReactNode } from 'react'
import type { Tone } from './AssetIcon'

const { Text } = Design

const useStyles = Design.createStyles({
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        backgroundColor: Tokens.default.colors.BACKGROUND_MOD_SUBTLE,
    },
    row: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
})

export default function Chip({
    icon,
    label,
    tone,
}: {
    icon: string
    label: string
    tone?: Tone
}) {
    const styles = useStyles()
    return (
        <View style={styles.chip}>
            <AssetIcon name={icon} size={14} tone={tone} />
            <Text variant="text-xs/semibold" color="text-default">
                {label}
            </Text>
        </View>
    )
}

export function ChipRow({ children }: { children: ReactNode }) {
    const styles = useStyles()
    return <View style={styles.row}>{children}</View>
}
