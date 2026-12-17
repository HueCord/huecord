import {
    registerSettingsItems,
    registerSettingsSection,
} from '@huecord/discord/modules/settings'
import { Setting } from './constants'
import HermesVersionSetting from './definitions/HermesVersionSetting'
import HueCordDeveloperModeSetting from './definitions/HueCordDeveloperModeSetting'
import HueCordDiscordSetting from './definitions/HueCordDiscordSetting'
import HueCordLicenseSetting from './definitions/HueCordLicenseSetting'
import HueCordSetting from './definitions/HueCordSetting'
import HueCordSourceRepositorySetting from './definitions/HueCordSourceRepositorySetting'
import HueCordVersionSetting from './definitions/HueCordVersionSetting'
import LoaderVersionSetting from './definitions/LoaderVersionSetting'
import ReactNativeVersionSetting from './definitions/ReactNativeVersionSetting'
import ReactVersionSetting from './definitions/ReactVersionSetting'
import ReloadSetting from './definitions/ReloadSetting'

registerSettingsItems({
    [Setting.HueCord]: HueCordSetting,
    [Setting.HueCordSourceRepository]: HueCordSourceRepositorySetting,
    [Setting.HueCordLicense]: HueCordLicenseSetting,
    [Setting.HueCordDiscord]: HueCordDiscordSetting,
    [Setting.Reload]: ReloadSetting,
    [Setting.HueCordDeveloperMode]: HueCordDeveloperModeSetting,
    [Setting.HueCordVersion]: HueCordVersionSetting,
    [Setting.ReactVersion]: ReactVersionSetting,
    [Setting.ReactNativeVersion]: ReactNativeVersionSetting,
    [Setting.HermesVersion]: HermesVersionSetting,
    [Setting.LoaderVersion]: LoaderVersionSetting,
})

registerSettingsSection('HUECORD', {
    label: 'HueCord',
    settings: [Setting.HueCord],
})
