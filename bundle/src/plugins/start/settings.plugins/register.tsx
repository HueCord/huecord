import {
    addSettingsItemToSection,
    registerSettingsItems,
} from '@huecord/discord/modules/settings'
import { Setting } from './constants'
import HueCordPluginsAdvancedSetting from './definitions/HueCordPluginsAdvancedSetting'
import HueCordPluginsBrowseSetting from './definitions/HueCordPluginsBrowseSetting'
import HueCordPluginsSetting from './definitions/HueCordPluginsSetting'
import HueCordPluginsUpdatesSetting from './definitions/HueCordPluginsUpdatesSetting'

registerSettingsItems({
    [Setting.HueCordPlugins]: HueCordPluginsSetting,
    [Setting.HueCordPluginsAdvanced]: HueCordPluginsAdvancedSetting,
    [Setting.HueCordPluginsBrowse]: HueCordPluginsBrowseSetting,
    [Setting.HueCordPluginsUpdates]: HueCordPluginsUpdatesSetting,
})

addSettingsItemToSection('HUECORD', Setting.HueCordPlugins, 1)
