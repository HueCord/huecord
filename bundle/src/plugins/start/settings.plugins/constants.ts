export const Setting = {
    HueCordPlugins: 'HueCordPlugins',
    HueCordPluginsAdvanced: 'HueCordPluginsAdvanced',
    HueCordPluginsBrowse: 'HueCordPluginsBrowse',
    HueCordPluginsUpdates: 'HueCordPluginsUpdates',
} as const

export const RouteNames = {
    [Setting.HueCordPlugins]: 'Plugins do HueCord',
    [Setting.HueCordPluginsAdvanced]: 'Plugins do HueCord: avançado',
    [Setting.HueCordPluginsBrowse]: 'Explorar plugins',
    [Setting.HueCordPluginsUpdates]: 'Atualizações de plugins',
} as const
