import defer * as Browserify from '@huecord/externals/browserify'
import defer * as Gorhom from '@huecord/externals/gorhom'
import defer * as ReactNativeClipboard from '@huecord/externals/react-native-clipboard'
import defer * as ReactNativeCommunity from '@huecord/externals/react-native-community'
import defer * as ReactNativeSafeAreaContext from '@huecord/externals/react-native-safe-area-context'
import defer * as ReactNavigation from '@huecord/externals/react-navigation'
import defer * as Shopify from '@huecord/externals/shopify'
import defer * as Zustand from '@huecord/externals/zustand'
import { defineLazyProperties } from '@huecord/utils/object'

export interface PluginApiExternals {
    Browserify: typeof import('@huecord/externals/browserify')
    Gorhom: typeof import('@huecord/externals/gorhom')
    ReactNativeClipboard: typeof import('@huecord/externals/react-native-clipboard')
    ReactNativeCommunity: typeof import('@huecord/externals/react-native-community')
    ReactNativeSafeAreaContext: typeof import('@huecord/externals/react-native-safe-area-context')
    ReactNavigation: typeof import('@huecord/externals/react-navigation')
    Shopify: typeof import('@huecord/externals/shopify')
    Zustand: typeof import('@huecord/externals/zustand')
}

export const externals: PluginApiExternals = defineLazyProperties(
    {} as PluginApiExternals,
    {
        Browserify: () => {
            return Browserify
        },
        Gorhom: () => {
            return Gorhom
        },
        ReactNativeClipboard: () => {
            return ReactNativeClipboard
        },
        ReactNativeCommunity: () => {
            return ReactNativeCommunity
        },
        ReactNativeSafeAreaContext: () => {
            return ReactNativeSafeAreaContext
        },
        ReactNavigation: () => {
            return ReactNavigation
        },
        Shopify: () => {
            return Shopify
        },
        Zustand: () => {
            return Zustand
        },
    },
)
