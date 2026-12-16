export const Setting = {
    HueCordPlugins: 'HueCordPlugins',
    HueCordPluginsAdvanced: 'HueCordPluginsAdvanced',
    HueCordPluginsBrowse: 'HueCordPluginsBrowse',
    HueCordPluginsUpdates: 'HueCordPluginsUpdates',
} as const

export const RouteNames = {
    [Setting.HueCordPlugins]: 'HueCord Plugins',
    [Setting.HueCordPluginsAdvanced]: 'HueCord Plugins Advanced',
    [Setting.HueCordPluginsBrowse]: 'Browse Plugins',
    [Setting.HueCordPluginsUpdates]: 'Plugin Updates',
} as const
