package app.huecord.plugins.external

import app.huecord.plugins.PluginError
import app.huecord.plugins.PluginErrorCodes
import app.huecord.plugins.PluginManifest
import app.huecord.plugins.pluginLog

open class ParsedPlugin(val manifest: ExternalManifest)

class DiscoveryFailure(val manifest: PluginManifest?, val errors: List<PluginError>) {
    val isPluginFault: Boolean
        get() = errors.any {
            it.code == PluginErrorCodes.LOAD_FAILED || it.code == PluginErrorCodes.MANIFEST_INVALID
        }
}

fun MutableMap<String, DiscoveryFailure>.sessionSkip(
    id: String,
    manifest: PluginManifest?,
    errors: List<PluginError>,
) {
    this[id] = DiscoveryFailure(manifest, errors)
    pluginLog.e("Skipping external plugin '$id': ${errors.joinToString("; ") { it.message }}")
}
