import * as UtilsBitset from '@huecord/utils/bitset'
import * as UtilsCallback from '@huecord/utils/callback'
import defer * as UtilsDiscord from '@huecord/utils/discord'
import * as UtilsError from '@huecord/utils/error'
import * as UtilsModulesLazy from '@huecord/utils/modules/lazy'
import * as UtilsObject from '@huecord/utils/object'
import * as UtilsPromise from '@huecord/utils/promise'
import * as UtilsProxy from '@huecord/utils/proxy'
import * as UtilsReact from '@huecord/utils/react'
import * as UtilsTree from '@huecord/utils/tree'
import { guardIndexInitialized } from '.'
import type { PluginApiUtils } from '@huecord/utils/types'

export const utils = UtilsObject.defineLazyProperties(
    {
        bitset: UtilsBitset,
        callback: UtilsCallback,
        error: UtilsError,
        modules: { lazy: UtilsModulesLazy },
        object: UtilsObject,
        promise: UtilsPromise,
        proxy: UtilsProxy,
        tree: UtilsTree,
        react: UtilsReact,
    } as PluginApiUtils,
    {
        discord: () => {
            guardIndexInitialized('utils.discord')
            return UtilsDiscord
        },
    },
)
