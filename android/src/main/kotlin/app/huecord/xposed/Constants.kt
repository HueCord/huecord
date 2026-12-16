package app.huecord.xposed

object HueCordConstants {
    const val TARGET_PACKAGE = "com.discord"

    const val FILES_DIR = "files/huecord"
    const val CACHE_DIR = "cache/huecord"
    const val MAIN_SCRIPT_FILE = "bundle.js"
    const val BUNDLE_MANIFEST_FILE = "manifest.json"
    const val PRELOADS_DIR = "preloads"

    const val LOADER_NAME = "HueCordAndroid"
    val LOADER_VERSION
        get() = BuildConfig.VERSION_NAME
    val USER_AGENT
        get() = "HueCordAndroid/$LOADER_VERSION"

    /**
     * Hermes bundle shipped inside this APK's `assets/` directory, built by the `:bundle` project.
     * Loaded by [app.huecord.xposed.tweaks.huecordScriptLoader].
     */
    const val BUNDLE_ASSET = "assets://huecord.bundle"
}

/**
 * Hermes bytecode assets shipped inside the Xposed module APK.
 */
val scriptAssets = emptyList<String>()
