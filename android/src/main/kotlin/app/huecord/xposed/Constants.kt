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

    const val BUNDLE_ASSET = "assets://huecord.bundle"
}

val scriptAssets = emptyList<String>()
