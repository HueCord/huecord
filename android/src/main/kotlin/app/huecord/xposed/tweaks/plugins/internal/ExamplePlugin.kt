package app.huecord.xposed.tweaks.plugins.internal

import app.huecord.plugins.API_VERSION
import app.huecord.plugins.PluginManifest
import app.huecord.xposed.api.registerNativeMethod

private val manifest = PluginManifest(
    id = "huecord.example",
    name = "Plugin de exemplo",
    description = "Plugin de exemplo.",
    author = "HueCord",
    version = API_VERSION,
)

internal val examplePlugin =
    internalPlugin(manifest, setOf(InternalPluginFlags.INTERNAL, InternalPluginFlags.ESSENTIAL)) {
        start {
            log.i("started in ${appInfo.packageName}")
            registerNativeMethod("huecord.example.test") { args ->
                log.i("huecord.example.test($args)")
                null
            }

            registerNativeMethod("huecord.example.test.error") {
                errors.tryEmit(Exception("Exceção de teste!"))
            }
        }
    }
