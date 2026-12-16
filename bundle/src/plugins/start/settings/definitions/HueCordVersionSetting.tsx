import TableRowAssetIcon from '@huecord/components/TableRowAssetIcon'
import { BuildEnvironment, FullVersion } from '~/constants'
import HueCordIcon from '~assets/HueCordIcon'
import { Setting } from '../constants'
import { CopyableSetting } from './shared'
import type { SettingsItem } from '@huecord/discord/modules/settings'

const HueCordVersionSetting: SettingsItem = CopyableSetting(
    {
        parent: Setting.HueCord,
        IconComponent: () => <TableRowAssetIcon id={HueCordIcon} />,
        useTitle: () => 'HueCord',
    },
    () => `${FullVersion} (${BuildEnvironment})`,
)

export default HueCordVersionSetting
