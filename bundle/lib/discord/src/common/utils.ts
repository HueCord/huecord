import { lookupModule } from '@huecord/modules/finders'
import { withDependencies, withName } from '@huecord/modules/finders/filters'
import { proxify } from '@huecord/utils/proxy'
import { ImportTrackerModuleId } from '../patches/import-tracker'
import type { DiscordModules } from '../types'

export let TypedEventEmitter: typeof DiscordModules.Utils.TypedEventEmitter =
    proxify(() => {
        const [module] = lookupModule(
            withName<typeof DiscordModules.Utils.TypedEventEmitter>(
                'TypedEventEmitter',
            )
                .and(withDependencies([[], ImportTrackerModuleId]))
                .keyAs('huecord.discord.common.utils.TypedEventEmitter'),
        )

        if (module) return (TypedEventEmitter = module)
    })!
