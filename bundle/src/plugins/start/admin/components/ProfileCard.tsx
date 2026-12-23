import { Tokens } from '@huecord/discord/common/tokens'
import { Design } from '@huecord/discord/design'
import { memo, useEffect, useState } from 'react'
import { Image, Pressable, View } from 'react-native'
import { bannerUrl, coverColor, displayName } from '../profile'
import Avatar from './Avatar'
import type { ReactNode } from 'react'
import type { Profile } from '../api'

const { Card, Text } = Design
const { colors } = Tokens.default

const AvatarSize = 68
const Ring = 4
const Ripple = { borderless: false }

const useStyles = Design.createStyles({
    card: { padding: 0, overflow: 'hidden' },
    cover: { height: 92, width: '100%' },
    body: { paddingHorizontal: 14, paddingBottom: 14, gap: 10 },
    top: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        marginTop: -(AvatarSize / 2),
    },
    ring: {
        padding: Ring,
        borderRadius: AvatarSize / 2 + Ring,
        marginLeft: -Ring,
        backgroundColor: colors.CARD_BACKGROUND_DEFAULT,
    },
    names: { gap: 2 },
})

interface Props {
    userId: string
    profile: Partial<Profile> | null | undefined
    accessory?: ReactNode
    children?: ReactNode
    onPress?: () => void
}

function Cover({ userId, profile }: Pick<Props, 'userId' | 'profile'>) {
    const styles = useStyles()
    const [failed, setFailed] = useState(false)
    const uri = bannerUrl(userId, profile?.banner)
    // biome-ignore lint/correctness/useExhaustiveDependencies: a new banner deserves a new attempt
    useEffect(() => setFailed(false), [uri])
    const background = {
        backgroundColor: coverColor(userId, profile?.accentColor),
    }
    if (!uri || failed) return <View style={[styles.cover, background]} />
    return (
        <Image
            source={{ uri }}
            style={[styles.cover, background]}
            resizeMode="cover"
            onError={() => setFailed(true)}
        />
    )
}

function ProfileCard({ userId, profile, accessory, children, onPress }: Props) {
    const styles = useStyles()
    const name = displayName(profile)
    const content = (
        <>
            <Cover userId={userId} profile={profile} />
            <View style={styles.body}>
                <View style={styles.top}>
                    <View style={styles.ring}>
                        <Avatar
                            userId={userId}
                            avatar={profile?.avatar}
                            size={AvatarSize}
                        />
                    </View>
                    {accessory}
                </View>
                <View style={styles.names}>
                    <Text
                        variant="heading-lg/bold"
                        color="text-strong"
                        lineClamp={1}
                    >
                        {name}
                    </Text>
                    <Text
                        variant="text-sm/medium"
                        color="text-muted"
                        lineClamp={1}
                    >
                        {profile?.username ? `@${profile.username}` : userId}
                    </Text>
                </View>
                {children}
            </View>
        </>
    )

    return (
        <Card style={styles.card}>
            {onPress ? (
                <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={name}
                    accessibilityHint="Abre os detalhes da conta"
                    android_ripple={Ripple}
                    onPress={onPress}
                >
                    {content}
                </Pressable>
            ) : (
                content
            )}
        </Card>
    )
}

export default memo(ProfileCard)
