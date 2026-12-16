import { lookupModule } from '@huecord/modules/finders'
import { withName } from '@huecord/modules/finders/filters'
import type { DiscordModules } from '@huecord/discord/types'
import type { Metro } from '@huecord/modules/types'

export const [Logger, LoggerModuleId] = lookupModule(
    withName<typeof DiscordModules.Logger>('Logger'),
) as [typeof DiscordModules.Logger, Metro.ModuleID]
