import * as PluginApiReact_ from '@huecord/react'
import * as PluginApiReactJsxRuntime from '@huecord/react/jsx-runtime'
import * as PluginApiReactNative from '@huecord/react/native'
import { spreadDescriptors } from '.'

export type PluginApiReact = typeof PluginApiReact_ & {
    jsxRuntime: typeof PluginApiReactJsxRuntime
    native: typeof PluginApiReactNative
}

export const react: PluginApiReact = spreadDescriptors(PluginApiReact_, {
    jsxRuntime: PluginApiReactJsxRuntime,
    native: PluginApiReactNative,
})
