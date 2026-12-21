import { getAssetIdByName } from '@huecord/assets'
import { Design } from '@huecord/discord/design'
import { SettingListRenderer } from '@huecord/discord/modules/settings/renderer'
import { ReactNativeSafeAreaContext } from '@huecord/externals/react-native-safe-area-context'
import { Linking, ScrollView, View } from 'react-native'
import { Setting } from '../constants'

const { Button, Card, Stack, Text } = Design

export default function HueCordSettingScreen() {
    const { bottom } = ReactNativeSafeAreaContext.useSafeAreaInsets()

    return (
        <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ paddingBottom: 16 + bottom }}
        >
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
                                    label: 'Ações',
                                    settings: [
                                        Setting.Reload,
                                        Setting.HueCordEnterRecoveryMode,
                                    ],
                                },
                            ],
                        }}
                    />
                </View>
            </Stack>
        </ScrollView>
    )
}

function DonateCard() {
    return (
        <Card>
            <Stack spacing={16}>
                <Stack spacing={6}>
                    <Text variant="heading-lg/semibold">Apoie o HueCord</Text>
                    <Text variant="text-md/medium">
                        Você pode apoiar o desenvolvimento do HueCord fazendo
                        uma doação ou contribuindo!
                    </Text>
                </Stack>
                <Stack spacing={12} direction="horizontal">
                    {__BUILD_DONATE_URL__ && (
                        <Button
                            size="sm"
                            icon={getAssetIdByName('HeartIcon')}
                            text="Doar"
                            variant="primary"
                            onPress={() =>
                                Linking.openURL(__BUILD_DONATE_URL__)
                            }
                        />
                    )}
                    <Button
                        size="sm"
                        icon={getAssetIdByName('HandRequestSpeakIcon')}
                        text="Contribuir"
                        variant="secondary"
                        onPress={() =>
                            Linking.openURL(__BUILD_SOURCE_REPOSITORY_URL__)
                        }
                    />
                </Stack>
            </Stack>
        </Card>
    )
}
