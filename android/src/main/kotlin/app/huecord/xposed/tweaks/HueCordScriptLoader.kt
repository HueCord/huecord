package app.huecord.xposed.tweaks

import app.huecord.xposed.HueCordConstants
import app.huecord.xposed.tweak
import app.huecord.xposed.tweaks.base.InjectorScope
import app.huecord.xposed.tweaks.base.registerScriptInjector

/**
 * Loads the HueCord bundle shipped in this module's APK. Depends on [app.huecord.xposed.tweaks.base.scriptLoader].
 *
 * Debug builds can run preloads and a development bundle from [DevLoader] instead.
 */
val huecordScriptLoader by tweak {
    registerScriptInjector { scope: InjectorScope ->
        runHueCordScripts(scope)
    }
}

private fun runHueCordScripts(scope: InjectorScope) {
    val log = scope.tweakLog
    log.i("Running HueCord scripts...")

    try {
        val devBundle = DevLoader.awaitBundle()

        for (f in DevLoader.preloads()) {
            log.d("Running preload: ${f.absolutePath}")
            scope.runFile(f.absolutePath)
        }

        if (devBundle != null) {
            log.i("Loading development bundle: ${devBundle.absolutePath}")
            scope.runFile(devBundle.absolutePath)
        } else {
            scope.runAsset(HueCordConstants.BUNDLE_ASSET)
        }
    } catch (e: Throwable) {
        log.e("Unable to run HueCord scripts", e)
    }
}
