import { lookupModule, lookupModules } from '@huecord/modules/finders'
import {
    anyOf,
    withDependencies,
    withProps,
} from '@huecord/modules/finders/filters'
import { getModuleDependencies } from '@huecord/modules/metro/utils'
import {
    ReactJSXRuntimeModuleId,
    ReactModuleId,
    ReactNativeModuleId,
} from '@huecord/react'
import { proxify } from '@huecord/utils/proxy'
import { DispatcherModuleId } from './common/flux'
import { ImportTrackerModuleId } from './common/import-tracker'
import type { Metro } from '@huecord/modules/types'
import type { DiscordModules } from './types'

const { atMost, relative, ordered } = withDependencies

export let ActionSheetActionCreatorsModuleId: Metro.ModuleID
export const ActionSheetActionCreators = proxify(
    () => {
        const [module, id] = lookupModule(
            withProps<DiscordModules.Actions.ActionSheetActionCreators>(
                'hideActionSheet',
                'openLazy',
            )
                .and(
                    anyOf(
                        withDependencies(
                            ordered([
                                ReactModuleId,
                                relative.withDependencies(
                                    ordered([
                                        DispatcherModuleId,
                                        ImportTrackerModuleId,
                                    ]),
                                    1,
                                ),
                                ReactJSXRuntimeModuleId,
                                relative(2),
                                relative(3),
                                DispatcherModuleId,
                                ImportTrackerModuleId,
                            ]),
                        ),
                        withDependencies(
                            ordered([
                                ReactModuleId,
                                ReactJSXRuntimeModuleId,
                                relative.withDependencies(
                                    ordered([
                                        relative(2, true),
                                        relative(3, true),
                                        ImportTrackerModuleId,
                                    ]),
                                    1,
                                ),
                                relative(2),
                            ]),
                        ).and(
                            withDependencies(
                                ordered([
                                    DispatcherModuleId,
                                    ImportTrackerModuleId,
                                ]),
                            ),
                        ),
                    ),
                )
                .keyAs('huecord.discord.actions.ActionSheetActionCreators'),
        )

        if (module) {
            ActionSheetActionCreatorsModuleId = id!
            return module
        }
    },
    {
        hint: {},
    },
) as DiscordModules.Actions.ActionSheetActionCreators

export let AlertActionCreatorsModuleId: Metro.ModuleID
export const AlertActionCreators = proxify(
    () => {
        const [module, id] = lookupModule(
            withProps<DiscordModules.Actions.AlertActionCreators>('openAlert')
                .and(
                    withDependencies([
                        null,
                        null,
                        [ReactNativeModuleId, ImportTrackerModuleId],
                        relative(1),
                        relative(3),
                        ImportTrackerModuleId,
                    ]),
                )
                .keyAs('huecord.discord.actions.AlertActionCreators'),
        )

        if (module) {
            AlertActionCreatorsModuleId = id!
            return module
        }
    },
    {
        hint: {},
    },
) as DiscordModules.Actions.AlertActionCreators

export let ToastActionCreatorsModuleId: Metro.ModuleID
export const ToastActionCreators = proxify(
    () => {
        const generator = lookupModules(
            withProps<DiscordModules.Actions.ToastActionCreators>(
                'open',
                'close',
            )
                .and(
                    anyOf(
                        withDependencies(
                            atMost(
                                3,
                                ordered([
                                    relative.withDependencies(
                                        [ImportTrackerModuleId, relative(1)],
                                        1,
                                    ),
                                    ImportTrackerModuleId,
                                ]),
                            ),
                        ),
                        withDependencies(
                            ordered([
                                relative.withDependencies(
                                    [ImportTrackerModuleId, relative(1)],
                                    1,
                                ),
                                [relative(1), ImportTrackerModuleId],
                                DispatcherModuleId,
                                ImportTrackerModuleId,
                            ]),
                        ),
                    ),
                )
                .keyAs('huecord.discord.actions.ToastActionCreators'),
        )

        for (const [module, id] of generator)
            if (
                getModuleDependencies(id)![0] === ImportTrackerModuleId
                    ? module.open.length === 1
                    : true
            ) {
                ToastActionCreatorsModuleId = id
                return module
            }
    },
    {
        hint: {},
    },
) as DiscordModules.Actions.ToastActionCreators
