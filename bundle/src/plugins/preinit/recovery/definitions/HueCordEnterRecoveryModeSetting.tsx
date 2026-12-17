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
    useTitle: () => 'Entrar no modo de recuperação',
    useDescription: () =>
        isDefaultsOnlyBoot
            ? 'Você está no modo de recuperação. Recarregue para sair.'
            : 'Inicia o HueCord só com os plugins padrão uma vez. Use se algum plugin estiver causando problemas.',
    IconComponent: () => <TableRowAssetIcon name="ShieldIcon" />,
    onPress: () => {
        requestNextBootDefaultsOnly()
        reloadApp()
    },
}

export default HueCordEnterRecoveryModeSetting
