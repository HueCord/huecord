import * as PluginsApiConstants from '@huecord/plugins/constants'
import * as PluginsApiUtils from '@huecord/plugins/utils'

export interface PluginApiPlugins {
    utils: typeof import('@huecord/plugins/utils')
    constants: typeof import('@huecord/plugins/constants')
}

export const plugins: PluginApiPlugins = {
    constants: PluginsApiConstants,
    utils: PluginsApiUtils,
}
