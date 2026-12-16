import { defineLazyProperty } from '@huecord/utils/object'
import type { InitPluginApi } from '@huecord/plugins/types'

export function init({
    decorate,
    unscoped: {
        discord: {
            common: {
                logger: { Logger },
            },
        },
    },
}: InitPluginApi) {
    decorate(plugin => {
        defineLazyProperty(
            plugin.api,
            'logger',
            () => new Logger(`HueCord > Plugins (${plugin.manifest.id})`),
        )
    })
}
