package app.huecord.xposed.tweaks.bridge

import android.content.ComponentName
import android.content.Intent
import app.huecord.bridge.asDelegate
import app.huecord.core.atomicWriteUtf8
import app.huecord.reloadApp
import app.huecord.xposed.api.registerNativeMethod
import app.huecord.xposed.openFileGuarded
import app.huecord.xposed.tweak
import okio.FileSystem
import okio.Path.Companion.toPath
import java.io.File

private const val MANAGER_PACKAGE = "app.huecord.manager"
private const val MANAGER_ACTIVITY = "app.huecord.manager.ui.activity.MainActivity"

val additionalBridgeMethods by tweak {
    registerNativeMethod("huecord.app.reload") {
        reloadApp()
    }

    withAppContext { ctx ->
        registerNativeMethod("huecord.app.openManager") {
            val launch = runCatching { ctx.packageManager.getLaunchIntentForPackage(MANAGER_PACKAGE) }.getOrNull()
            val intents = listOfNotNull(
                launch,
                Intent(Intent.ACTION_MAIN).setComponent(ComponentName(MANAGER_PACKAGE, MANAGER_ACTIVITY)),
            )
            intents.any { intent ->
                runCatching { ctx.startActivity(intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) }.isSuccess
            }
        }

        registerNativeMethod("huecord.fs.getConstants") {
            mapOf(
                "data" to ctx.dataDir.absolutePath,
                "files" to ctx.filesDir.absolutePath,
                "cache" to ctx.cacheDir.absolutePath,
            )
        }

        registerNativeMethod("huecord.fs.delete") { args ->
            val argv = args.asDelegate()
            val path by argv.string()
            val f = File(path)
            if (f.isDirectory) f.deleteRecursively() else f.delete()
        }

        registerNativeMethod("huecord.fs.exists") { args ->
            val argv = args.asDelegate()
            val path by argv.string()
            File(path).exists()
        }

        registerNativeMethod("huecord.fs.read") { args ->
            val argv = args.asDelegate()
            val path by argv.string()
            val file = File(path).also { it.openFileGuarded() }
            file.bufferedReader().use { it.readText() }
        }

        registerNativeMethod("huecord.fs.write") { args ->
            val argv = args.asDelegate()
            val path by argv.string()
            val contents by argv.string()
            if (File(path).isDirectory) throw Error("Path is a directory: $path")
            FileSystem.SYSTEM.atomicWriteUtf8(path.toPath(), contents)

            null
        }
    }
}
