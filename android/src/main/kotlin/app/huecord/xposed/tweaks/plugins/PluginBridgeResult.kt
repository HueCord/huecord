package app.huecord.xposed.tweaks.plugins

import app.huecord.core.toNativeMap
import app.huecord.plugins.PluginError
import app.huecord.plugins.PluginErrorCodes
import app.huecord.plugins.toJSPayload
import app.huecord.plugins.toPluginError
import app.huecord.xposed.api.HostScope
import app.huecord.xposed.api.registerNativeAsyncMethod
import app.huecord.xposed.api.registerNativeMethod
import app.huecord.xposed.tweaks.bridge.HueCordBridgeRegistry.toNativeObject

/** The error DTO in the `Map` shape the React bridge takes. */
internal fun PluginError.toJSPayload(): Map<String, Any?> = toNativeMap()

// We ensure JS always receives a "successful bridge call" with `{ result | error }`, so enough details can be given.

internal fun Any?.toJSPayload(): Map<String, Any?> = mapOf("result" to this?.toNativeObject())

internal fun Throwable.toJSPayload(): Map<String, Any?> {
    // Arg delegates and require() throw IllegalArgumentException, this is likely JS' fault.
    val fallback = if (this is IllegalArgumentException) PluginErrorCodes.INVALID_ARGUMENT else PluginErrorCodes.UNKNOWN
    return mapOf("error" to toPluginError(fallback).toJSPayload())
}

internal fun HostScope.pluginSystemMethod(name: String, handler: (args: List<Any?>) -> Any?) =
    registerNativeMethod(name) { args ->
        try {
            handler(args).toJSPayload()
        } catch (e: Throwable) {
            e.toJSPayload()
        }
    }

internal fun HostScope.pluginSystemAsyncMethod(name: String, handler: suspend (args: List<Any?>) -> Any?) =
    registerNativeAsyncMethod(name) { args ->
        try {
            handler(args).toJSPayload()
        } catch (e: Throwable) {
            e.toJSPayload()
        }
    }
