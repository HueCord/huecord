import TableRowAssetIcon from '@huecord/components/TableRowAssetIcon'
import { ToastActionCreators } from '@huecord/discord/actions'
import {
    disablePluginInActiveSlot,
    enablePluginInActiveSlot,
    isDefaultsOnlyBoot,
    pList,
    runPluginLate,
} from '@huecord/plugins/_'
import { usePluginEnabledById } from '@huecord/plugins/_/react'
import pluginHiddenApi from '~plugins/preinit/api.hidden'
import { Setting } from '../constants'
import type { SettingsItem } from '@huecord/discord/modules/settings'

const HueCordDeveloperModeSetting: SettingsItem = {
    parent: Setting.HueCord,
    type: 'toggle',
    IconComponent: () => <TableRowAssetIcon name="WrenchIcon" />,
    useTitle: () => 'Modo de desenvolvedor',
    useDescription: () =>
        isDefaultsOnlyBoot
            ? 'Indisponível no modo de recuperação. Recarregue para sair.'
            : 'Expõe APIs internas do HueCord para desenvolvimento. Facilita a detecção do mod. Use com cuidado.',
    useIsDisabled: () => isDefaultsOnlyBoot,
    useValue: () => usePluginEnabledById(pluginHiddenApi),
    onValueChange: enabled => {
        const plugin = pList.get(pluginHiddenApi)
        if (!plugin) return

        if (enabled)
            enablePluginInActiveSlot(plugin, true)
                .then(() => runPluginLate(plugin))
                .catch(showFailureToast)
        else disablePluginInActiveSlot(plugin).catch(showFailureToast)
    },
}

function showFailureToast(e: unknown) {
    ToastActionCreators.open('HUECORD_DEVELOPER_MODE_FAILED', {
        text: `Não foi possível alternar o modo de desenvolvedor: ${e instanceof Error ? e.message : String(e)}`,
        variant: 'critical',
    })
}

export default HueCordDeveloperModeSetting
