import TableRowAssetIcon from '@huecord/components/TableRowAssetIcon'
import { RouteNames, Setting } from '../constants'
import defer * as HueCordPluginsAdvancedSettingScreen from '../screens/HueCordPluginsAdvancedSettingScreen'
import type { SettingsItem } from '@huecord/discord/modules/settings'

const HueCordPluginsAdvancedSetting: SettingsItem = {
    parent: null,
    type: 'route',
    IconComponent: () => <TableRowAssetIcon name="SettingsIcon" />,
    useTitle: () => 'Avançado',
    screen: {
        route: RouteNames[Setting.HueCordPluginsAdvanced],
        getComponent: () => HueCordPluginsAdvancedSettingScreen.default,
    },
}

export default HueCordPluginsAdvancedSetting
