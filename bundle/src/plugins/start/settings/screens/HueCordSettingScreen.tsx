import { getAssetIdByName } from '@huecord/assets'
import { styles } from '@huecord/components/_'
import { Design } from '@huecord/discord/design'
import { SettingListRenderer } from '@huecord/discord/modules/settings/renderer'
import { Image, Linking, ScrollView, StyleSheet, View } from 'react-native'
import HueCordDonate from '~assets/HueCordDonate'
import { Setting } from '../constants'

const { Button, Card, Stack, Text } = Design

export default function HueCordSettingScreen() {
    return (
        <ScrollView style={{ flex: 1 }}>
            <Stack spacing={0}>
                <View style={{ padding: 16, paddingBottom: 0 }}>
                    <DonateCard />
                </View>
                <View>
                    <SettingListRenderer.SettingsList
                        node={{
                            type: 'list',
                            sections: [
                                {
                                    label: 'HueCord',
                                    settings: [
                                        Setting.HueCordVersion,
                                        Setting.LoaderVersion,
                                        ...(__BUILD_DISCORD_SERVER_URL__
                                            ? [Setting.HueCordDiscord]
                                            : []),
                                        Setting.HueCordSourceRepository,
                                        Setting.HueCordLicense,
                                    ],
                                },
                                {
                                    label: 'Versions',
                                    settings: [
                                        Setting.ReactVersion,
                                        Setting.ReactNativeVersion,
                                        Setting.HermesVersion,
                                    ],
                                },
                                {
                                    label: 'Actions',
                                    settings: [
                                        Setting.Reload,
                                        Setting.HueCordEnterRecoveryMode,
                                    ],
                                },
                                {
                                    label: 'Developer',
                                    settings: [Setting.HueCordDeveloperMode],
                                },
                            ],
                        }}
                    />
                </View>
            </Stack>
        </ScrollView>
    )
}

const cardStyles = StyleSheet.create({
    background: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
    },
    illustration: {
        width: 96,
        height: 96,
    },
})

function DonateCard() {
    return (
        <Card
            style={{
                position: 'relative',
                padding: 0,
                overflow: 'hidden',
            }}
        >
            <View
                style={[
                    cardStyles.background,
                    {
                        opacity: 0.5,
                        experimental_backgroundImage:
                            'linear-gradient(166deg, rgba(29, 146, 255, 0.33), rgba(62, 47, 145, 0)), ' +
                            'linear-gradient(45deg, rgba(47, 125, 145, 0),rgba(65, 22, 255, 0.5)))',
                    },
                ]}
            />
            <View style={{ padding: 16 }}>
                <Stack style={styles.grow} direction="horizontal" spacing={16}>
                    <Stack spacing={16} style={styles.flex}>
                        <Stack spacing={6} style={styles.flex}>
                            <Text
                                variant="heading-lg/semibold"
                                color="text-strong"
                            >
                                Support HueCord
                            </Text>
                            <Text variant="text-md/medium">
                                You can support the development of HueCord by
                                donating or contributing!
                            </Text>
                        </Stack>
                        <Stack spacing={12} direction="horizontal">
                            {__BUILD_DONATE_URL__ && (
                                <Button
                                    size="sm"
                                    icon={getAssetIdByName('HeartIcon')}
                                    text="Donate"
                                    variant="expressive"
                                    onPress={() => {
                                        Linking.openURL(__BUILD_DONATE_URL__)
                                    }}
                                />
                            )}
                            <Button
                                size="sm"
                                icon={getAssetIdByName('HandRequestSpeakIcon')}
                                text="Contribute"
                                variant="primary-overlay"
                                onPress={() => {
                                    Linking.openURL(
                                        __BUILD_SOURCE_REPOSITORY_URL__,
                                    )
                                }}
                            />
                        </Stack>
                    </Stack>
                    <Image
                        source={HueCordDonate}
                        style={cardStyles.illustration}
                    />
                </Stack>
            </View>
        </Card>
    )
}
