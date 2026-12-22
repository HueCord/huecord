import { lookupModule } from '@huecord/modules/finders'
import { withDependencies, withProps } from '@huecord/modules/finders/filters'
import { getErrorStack } from '@huecord/utils/error'
import { guardDispatcher } from '../flux/guard'
import { ImportTrackerModuleId } from '../patches/import-tracker'
import type { Metro } from '@huecord/modules/types'
import type { DiscordModules } from '../types'

const { relative, partial } = withDependencies

export const [DiscordDispatcher, DispatcherModuleId] = lookupModule(
    withProps<DiscordModules.Flux.Dispatcher>('_interceptors').and(
        withDependencies([
            relative(1),
            null,
            null,
            partial([relative(1), relative(2)]),
            null,
            ImportTrackerModuleId,
        ]),
    ),
) as [DiscordModules.Flux.Dispatcher, Metro.ModuleID]

export const Dispatcher = guardDispatcher(DiscordDispatcher, (type, error) =>
    nativeLoggingHook(
        `Flux handler failed (${type}): ${getErrorStack(error)}`,
        2,
    ),
)
