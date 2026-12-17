import TableRowAssetIcon from '@huecord/components/TableRowAssetIcon'
import { RouteNames, Setting } from '../constants'
import defer * as HueCordPluginsBrowseSettingScreen from '../screens/HueCordPluginsBrowseSettingScreen'
import type { SettingsItem } from '@huecord/discord/modules/settings'

const HueCordPluginsBrowseSetting: SettingsItem = {
    parent: null,
    type: 'route',
    IconComponent: () => <TableRowAssetIcon name="PlusLargeIcon" />,
    useTitle: () => 'Explorar plugins',
    screen: {
        route: RouteNames[Setting.HueCordPluginsBrowse],
        getComponent: () => HueCordPluginsBrowseSettingScreen.default,
    },
}

export default HueCordPluginsBrowseSetting
