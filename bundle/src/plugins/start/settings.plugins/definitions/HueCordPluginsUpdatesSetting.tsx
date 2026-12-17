import TableRowAssetIcon from '@huecord/components/TableRowAssetIcon'
import { RouteNames, Setting } from '../constants'
import defer * as HueCordPluginsUpdatesSettingScreen from '../screens/HueCordPluginsUpdatesSettingScreen'
import type { SettingsItem } from '@huecord/discord/modules/settings'

const HueCordPluginsUpdatesSetting: SettingsItem = {
    parent: null,
    type: 'route',
    IconComponent: () => <TableRowAssetIcon name="DownloadIcon" />,
    useTitle: () => 'Atualizações de plugins',
    screen: {
        route: RouteNames[Setting.HueCordPluginsUpdates],
        getComponent: () => HueCordPluginsUpdatesSettingScreen.default,
    },
}

export default HueCordPluginsUpdatesSetting
