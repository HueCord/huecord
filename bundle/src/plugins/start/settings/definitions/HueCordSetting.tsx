import TableRowAssetIcon from '@huecord/components/TableRowAssetIcon'
import { FullVersion } from '~/constants'
import HueCordIcon from '~assets/HueCordIcon'
import { RouteNames, Setting } from '../constants'
import defer * as HueCordSettingScreen from '../screens/HueCordSettingScreen'
import type { SettingsItem } from '@huecord/discord/modules/settings'

const HueCordSetting: SettingsItem = {
    parent: null,
    type: 'route',
    IconComponent: () => <TableRowAssetIcon id={HueCordIcon} />,
    useTitle: () => 'HueCord',
    useTrailing: () => FullVersion,
    screen: {
        route: RouteNames[Setting.HueCord],
        getComponent: () => HueCordSettingScreen.default,
    },
}

export default HueCordSetting
