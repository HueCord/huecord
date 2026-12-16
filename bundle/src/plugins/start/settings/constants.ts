export const Setting = {
    HueCord: 'HueCord',

    HueCordDiscord: 'HueCordDiscord',
    HueCordSourceRepository: 'HueCordSourceRepository',
    HueCordLicense: 'HueCordLicense',
    Reload: 'Reload',
    HueCordDeveloperMode: 'HueCordDeveloperMode',
    HueCordEnterRecoveryMode: 'HueCordEnterRecoveryMode',

    HueCordVersion: 'HueCordVersion',
    ReactVersion: 'ReactVersion',
    ReactNativeVersion: 'ReactNativeVersion',
    HermesVersion: 'HermesVersion',
    LoaderVersion: 'LoaderVersion',
} as const

export const RouteNames = {
    [Setting.HueCord]: 'HueCord',
} as const
