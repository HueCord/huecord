export const Setting = {
    HueCord: 'HueCord',

    HueCordDiscord: 'HueCordDiscord',
    HueCordSourceRepository: 'HueCordSourceRepository',
    HueCordLicense: 'HueCordLicense',
    Reload: 'Reload',
    HueCordEnterRecoveryMode: 'HueCordEnterRecoveryMode',

    HueCordVersion: 'HueCordVersion',
    LoaderVersion: 'LoaderVersion',
} as const

export const RouteNames = {
    [Setting.HueCord]: 'HueCord',
} as const
