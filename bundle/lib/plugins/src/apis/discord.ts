import defer * as DiscordActions from '@huecord/discord/actions'
import defer * as DiscordCommonConstants from '@huecord/discord/common/constants'
import defer * as DiscordCommonFlux from '@huecord/discord/common/flux'
import defer * as DiscordCommonLogger from '@huecord/discord/common/logger'
import defer * as DiscordCommonTokens from '@huecord/discord/common/tokens'
import defer * as DiscordDesign from '@huecord/discord/design'
import defer * as DiscordFlux from '@huecord/discord/flux'
import defer * as DiscordModulesMainTabsV2 from '@huecord/discord/modules/main_tabs_v2'
import defer * as DiscordNative from '@huecord/discord/native'
import defer * as DiscordUtilsFinders from '@huecord/discord/utils/modules/finders'
import defer * as DiscordUtilsMetroSubscriptions from '@huecord/discord/utils/modules/metro/subscriptions'
import { defineLazyProperties } from '@huecord/utils/object'
import { withResolvedReads } from '@huecord/utils/proxy'
import { guardIndexInitialized } from '.'

export interface PreInitPluginApiDiscord {
    actions: PluginApiDiscord.Actions
    common: PreInitPluginApiDiscordCommon
    design: PluginApiDiscord.Design
    flux: PluginApiDiscord.Flux
    modules: PluginApiDiscord.Modules
    native: PluginApiDiscord.Native
    utils: PluginApiDiscord.Utils
}

export interface InitPluginApiDiscord extends PreInitPluginApiDiscord {
    common: InitPluginApiDiscordCommon
}

interface PreInitPluginApiDiscordCommon {
    appStartPerformance: typeof import('@huecord/discord/common/app-start-performance')
    importTracker: typeof import('@huecord/discord/common/import-tracker')
    utils: typeof import('@huecord/discord/common/utils')
    /** This API is available in and after the `init` phase. */
    constants: unknown
    /** This API is available in and after the `init` phase. */
    flux: unknown
    /** This API is available in and after the `init` phase. */
    logger: unknown
    /** This API is available in and after the `init` phase. */
    tokens: unknown
}

interface InitPluginApiDiscordCommon extends PreInitPluginApiDiscordCommon {
    constants: typeof import('@huecord/discord/common/constants')
    flux: typeof import('@huecord/discord/common/flux')
    logger: typeof import('@huecord/discord/common/logger')
    tokens: typeof import('@huecord/discord/common/tokens')
}

export type PluginApiDiscord = PreInitPluginApiDiscord | InitPluginApiDiscord

export namespace PluginApiDiscord {
    export type Actions = typeof import('@huecord/discord/actions')
    export type Common =
        | PreInitPluginApiDiscordCommon
        | InitPluginApiDiscordCommon
    export type Design = typeof import('@huecord/discord/design')
    export type Flux = typeof import('@huecord/discord/flux')
    export type Native = typeof import('@huecord/discord/native')

    export interface Utils {
        modules: {
            finders: typeof import('@huecord/discord/utils/modules/finders')
            metro: {
                subscriptions: typeof import('@huecord/discord/utils/modules/metro/subscriptions')
            }
        }
    }

    export interface Modules {
        mainTabsV2: typeof import('@huecord/discord/modules/main_tabs_v2')
        settings: typeof import('@huecord/discord/modules/settings') & {
            renderer: typeof import('@huecord/discord/modules/settings/renderer')
        }
    }
}

export const discord = defineLazyProperties(
    {
        common: defineLazyProperties(
            {
                appStartPerformance: require('@huecord/discord/common/app-start-performance'),
                importTracker: require('@huecord/discord/common/import-tracker'),
                utils: require('@huecord/discord/common/utils'),
            } as InitPluginApiDiscordCommon,
            {
                constants: () => {
                    guardIndexInitialized('Discord.common.constants')
                    return DiscordCommonConstants
                },
                flux: () => {
                    guardIndexInitialized('Discord.common.flux')
                    return DiscordCommonFlux
                },
                logger: () => {
                    guardIndexInitialized('Discord.common.logger')
                    return DiscordCommonLogger
                },
                tokens: () => {
                    guardIndexInitialized('Discord.common.tokens')
                    return DiscordCommonTokens
                },
            },
        ),
        modules: defineLazyProperties({} as PluginApiDiscord.Modules, {
            mainTabsV2: () => {
                return DiscordModulesMainTabsV2
            },
            settings: () => ({
                ...require('@huecord/discord/modules/settings'),
                renderer: require('@huecord/discord/modules/settings/renderer'),
            }),
        }),
        utils: {
            modules: {
                finders: DiscordUtilsFinders,
                metro: {
                    subscriptions: DiscordUtilsMetroSubscriptions,
                },
            },
        },
    } as PluginApiDiscord,
    {
        actions: () => {
            guardIndexInitialized('Discord.actions')
            return withResolvedReads(DiscordActions, {
                ActionSheetActionCreatorsModuleId: 'ActionSheetActionCreators',
                AlertActionCreatorsModuleId: 'AlertActionCreators',
                ToastActionCreatorsModuleId: 'ToastActionCreators',
            })
        },
        flux: () => {
            return DiscordFlux
        },
        design: () => {
            guardIndexInitialized('Discord.design')
            return DiscordDesign
        },
        native: () => {
            return DiscordNative
        },
    },
)
