import TableRowAssetIcon from '@huecord/components/TableRowAssetIcon'
import { reloadApp } from '@huecord/modules/native/app'
import { Setting } from '../constants'
import type { SettingsItem } from '@huecord/discord/modules/settings'

const ReloadSetting: SettingsItem = {
    parent: Setting.HueCord,
    IconComponent: () => <TableRowAssetIcon name="RetryIcon" />,
    useTitle: () => 'Recarregar app',
    onPress: () => {
        reloadApp()
    },
    type: 'pressable',
}

export default ReloadSetting
