import { Tokens } from '@huecord/discord/common/tokens'
import { Design } from '@huecord/discord/design'
import { Pressable, View } from 'react-native'
import AssetIcon, { IconTile } from './AssetIcon'
import type { ReactNode } from 'react'

const { Card, Text } = Design
const { colors } = Tokens.default

const Ripple = { borderless: false }

const useStyles = Design.createStyles({
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
    cell: { flexGrow: 1, flexBasis: '45%', padding: 0, overflow: 'hidden' },
    content: { padding: 14, gap: 10, flexGrow: 1 },
    texts: { gap: 2 },
    title: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    section: { gap: 14 },
    meter: { gap: 6 },
    line: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
    label: { flexShrink: 1 },
    track: {
        height: 6,
        borderRadius: 3,
        overflow: 'hidden',
        backgroundColor: colors.BACKGROUND_MOD_NORMAL,
    },
    fill: {
        height: '100%',
        borderRadius: 3,
        backgroundColor: colors.BACKGROUND_BRAND,
    },
})

export function Grid({ children }: { children: ReactNode }) {
    const styles = useStyles()
    return <View style={styles.grid}>{children}</View>
}

export function StatTile({
    icon,
    value,
    label,
    detail,
}: {
    icon: string
    value: string
    label: string
    detail?: string
}) {
    const styles = useStyles()
    return (
        <Card style={styles.cell}>
            <View style={styles.content}>
                <IconTile name={icon} />
                <View style={styles.texts}>
                    <Text
                        variant="heading-xl/bold"
                        color="text-strong"
                        lineClamp={1}
                    >
                        {value}
                    </Text>
                    <Text variant="text-sm/semibold" color="text-default">
                        {label}
                    </Text>
                    {detail && (
                        <Text variant="text-xs/medium" color="text-muted">
                            {detail}
                        </Text>
                    )}
                </View>
            </View>
        </Card>
    )
}

export function ActionTile({
    icon,
    label,
    detail,
    onPress,
}: {
    icon: string
    label: string
    detail: string
    onPress: () => void
}) {
    const styles = useStyles()
    return (
        <Card style={styles.cell}>
            <Pressable
                accessibilityRole="button"
                accessibilityLabel={label}
                accessibilityHint={detail}
                android_ripple={Ripple}
                style={styles.content}
                onPress={onPress}
            >
                <IconTile name={icon} />
                <View style={styles.texts}>
                    <Text variant="text-md/bold" color="text-strong">
                        {label}
                    </Text>
                    <Text variant="text-xs/medium" color="text-muted">
                        {detail}
                    </Text>
                </View>
            </Pressable>
        </Card>
    )
}

export function Section({
    icon,
    title,
    children,
}: {
    icon: string
    title: string
    children: ReactNode
}) {
    const styles = useStyles()
    return (
        <Card>
            <View style={styles.section}>
                <View style={styles.title}>
                    <AssetIcon name={icon} tone="brand" />
                    <Text variant="text-md/bold" color="text-strong">
                        {title}
                    </Text>
                </View>
                {children}
            </View>
        </Card>
    )
}

export function Meter({
    label,
    value,
    total,
}: {
    label: string
    value: number
    total: number
}) {
    const styles = useStyles()
    const share = total > 0 ? Math.min(1, value / total) : 0
    const percent = Math.round(share * 100)
    return (
        <View
            style={styles.meter}
            accessible
            accessibilityLabel={`${label}: ${value} (${percent}%)`}
        >
            <View style={styles.line}>
                <Text
                    variant="text-sm/medium"
                    color="text-default"
                    lineClamp={1}
                    style={styles.label}
                >
                    {label}
                </Text>
                <Text variant="text-sm/semibold" color="text-strong">
                    {`${value} (${percent}%)`}
                </Text>
            </View>
            <View style={styles.track}>
                <View style={[styles.fill, { width: `${share * 100}%` }]} />
            </View>
        </View>
    )
}
