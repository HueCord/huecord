import TableRowAssetIcon from '@huecord/components/TableRowAssetIcon'
import { Linking } from 'react-native'
import { Setting } from '../constants'
import type { SettingsItem } from '@huecord/discord/modules/settings'

const HueCordSourceRepositorySetting: SettingsItem = {
    parent: Setting.HueCord,
    IconComponent: () => <TableRowAssetIcon name="PaperIcon" />,
    useTitle: () => 'Código-fonte',
    useDescription: () => __BUILD_SOURCE_REPOSITORY_URL__,
    onPress: () => {
        Linking.openURL(__BUILD_SOURCE_REPOSITORY_URL__)
    },
    type: 'pressable',
}

export default HueCordSourceRepositorySetting
