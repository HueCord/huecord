import TableRowAssetIcon from '@huecord/components/TableRowAssetIcon'
import { isDefaultsOnlyBoot } from '@huecord/plugins/_'
import { useEnabledPluginCountInActiveSlot } from '@huecord/plugins/_/react'
import { RouteNames, Setting } from '../constants'
import defer * as HueCordPluginsSettingScreen from '../screens/HueCordPluginsSettingScreen'
import type { SettingsItem } from '@huecord/discord/modules/settings'

const HueCordPluginsSetting: SettingsItem = {
    parent: null,
    type: 'route',
    IconComponent: () => <TableRowAssetIcon name="PuzzlePieceIcon" />,
    useTitle: () => 'Plugins',
    useTrailing: () =>
        `${useEnabledPluginCountInActiveSlot()} enabled` +
        (isDefaultsOnlyBoot ? ' (recovery)' : ''),
    screen: {
        route: RouteNames[Setting.HueCordPlugins],
        getComponent: () => HueCordPluginsSettingScreen.default,
    },
}

export default HueCordPluginsSetting
