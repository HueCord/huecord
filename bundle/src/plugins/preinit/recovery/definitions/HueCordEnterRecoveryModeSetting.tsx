import TableRowAssetIcon from '@huecord/components/TableRowAssetIcon'
import { reloadApp } from '@huecord/modules/native/app'
import {
    isDefaultsOnlyBoot,
    requestNextBootDefaultsOnly,
} from '@huecord/plugins/_'
import { Setting } from '~plugins/start/settings/constants'
import type { SettingsItem } from '@huecord/discord/modules/settings'

const HueCordEnterRecoveryModeSetting: SettingsItem = {
    parent: Setting.HueCord,
    type: 'pressable',
    useIsDisabled: () => isDefaultsOnlyBoot,
    useTitle: () => 'Enter Recovery Mode',
    useDescription: () =>
        isDefaultsOnlyBoot
            ? 'Currently in Recovery Mode. Reload to exit.'
            : 'Run HueCord with default plugins only for one boot. Use if plugins are causing issues.',
    IconComponent: () => <TableRowAssetIcon name="ShieldIcon" />,
    onPress: () => {
        requestNextBootDefaultsOnly()
        reloadApp()
    },
}

export default HueCordEnterRecoveryModeSetting
