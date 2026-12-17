import { Design } from '@huecord/discord/design'
import { reloadApp } from '@huecord/modules/native/app'
import type { AnyPlugin } from '@huecord/plugins/_'

const { AlertModal, AlertActionButton, Text } = Design

export default function PluginsRequireReloadAlert({
    plugins,
}: {
    plugins: AnyPlugin[]
}) {
    return (
        <AlertModal
            title="É preciso recarregar"
            content={
                <Text variant="text-md/medium" color="text-default">
                    Os seguintes plugins precisam recarregar para aplicar as
                    alterações:
                    {'\n'}
                    {plugins.map((plugin, index) => (
                        <>
                            {index ? ', ' : null}
                            <Text
                                key={plugin.manifest.id}
                                variant="text-md/bold"
                                color="text-default"
                            >
                                {plugin.manifest.name}
                            </Text>
                        </>
                    ))}
                </Text>
            }
            actions={
                <>
                    <AlertActionButton
                        variant="destructive"
                        text="Recarregar"
                        onPress={() => {
                            reloadApp()
                        }}
                    />
                    <AlertActionButton variant="secondary" text="Agora não" />
                </>
            }
        />
    )
}
