import {
    onSettingsModulesLoaded,
    registerSettingsItem,
} from '@huecord/discord/modules/settings'
import { Setting } from '~plugins/start/settings/constants'
import HueCordEnterRecoveryModeSetting from './definitions/HueCordEnterRecoveryModeSetting'

onSettingsModulesLoaded(() => {
    registerSettingsItem(
        Setting.HueCordEnterRecoveryMode,
        HueCordEnterRecoveryModeSetting,
    )
})
