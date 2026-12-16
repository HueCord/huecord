package app.huecord.xposed.tweaks

import android.content.res.Resources
import app.huecord.xposed.HueCordConstants
import app.huecord.xposed.hook
import app.huecord.xposed.method
import app.huecord.xposed.tweak

/**
 * Hooks [Resources.getIdentifier] to rewrite the package name to `com.discord` when the host app was repackaged.
 */
val fixResources by tweak {
    val hostPkg = appInfo.packageName
    if (hostPkg == HueCordConstants.TARGET_PACKAGE) return@tweak

    Resources::class.java.method(
        "getIdentifier",
        String::class.java,
        String::class.java,
        String::class.java,
    ).hook {
        before {
            if (args[2] == hostPkg) args[2] = HueCordConstants.TARGET_PACKAGE
        }
    }
}
