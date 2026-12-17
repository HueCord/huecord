import {
    registerSettingsItems,
    registerSettingsSection,
} from '@huecord/discord/modules/settings'
import { Setting } from './constants'
import HueCordDiscordSetting from './definitions/HueCordDiscordSetting'
import HueCordLicenseSetting from './definitions/HueCordLicenseSetting'
import HueCordSetting from './definitions/HueCordSetting'
import HueCordSourceRepositorySetting from './definitions/HueCordSourceRepositorySetting'
import HueCordVersionSetting from './definitions/HueCordVersionSetting'
import LoaderVersionSetting from './definitions/LoaderVersionSetting'
import ReloadSetting from './definitions/ReloadSetting'

registerSettingsItems({
    [Setting.HueCord]: HueCordSetting,
    [Setting.HueCordSourceRepository]: HueCordSourceRepositorySetting,
    [Setting.HueCordLicense]: HueCordLicenseSetting,
    [Setting.HueCordDiscord]: HueCordDiscordSetting,
    [Setting.Reload]: ReloadSetting,
    [Setting.HueCordVersion]: HueCordVersionSetting,
    [Setting.LoaderVersion]: LoaderVersionSetting,
})

registerSettingsSection('HUECORD', {
    label: 'HueCord',
    settings: [Setting.HueCord],
})
