package app.huecord.xposed.tweaks

import android.content.res.XModuleResources
import app.huecord.plugins.API_VERSION
import app.huecord.plugins.BUNDLE_MANIFEST_FORMAT
import app.huecord.plugins.BundleManifest
import app.huecord.plugins.parseBundleManifest
import app.huecord.xposed.HueCordConstants
import app.huecord.xposed.tweak

lateinit var bundleManifest: BundleManifest

val huecordBundleManifest by tweak {
    runCatching { DevLoader.readBundleManifest() }
        .onFailure { log.e("Unable to read development bundle manifest", it) }
        .getOrNull()?.let {
            if (setBundleManifest(it)) {
                log.i("Development bundle manifest: $bundleManifest")
                return@tweak
            }
        }

    log.i("Using module bundle manifest...")
    runCatching {
        XModuleResources.createInstance(modulePath, null)
            .assets.open(HueCordConstants.BUNDLE_MANIFEST_FILE)
            .use { it.readBytes().decodeToString() }
    }
        .onFailure { log.w("No bundle manifest in module assets", it) }
        .getOrNull()?.let {
            if (setBundleManifest(it)) return@tweak
        }

    log.w("Using fallback manifest...")
    bundleManifest = BundleManifest(BUNDLE_MANIFEST_FORMAT, API_VERSION.toString(), emptyList())
}

private fun setBundleManifest(json: String): Boolean {
    bundleManifest = parseBundleManifest(json) ?: return false

    return true
}
