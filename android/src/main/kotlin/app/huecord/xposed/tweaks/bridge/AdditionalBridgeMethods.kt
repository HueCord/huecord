package app.huecord.xposed.tweaks.bridge

import app.huecord.bridge.asDelegate
import app.huecord.reloadApp
import app.huecord.xposed.api.registerNativeMethod
import app.huecord.xposed.openFileGuarded
import app.huecord.xposed.tweak
import java.io.File

/**
 * `huecord.fs.*` + `huecord.app.*` bridge methods.
 */
val additionalBridgeMethods by tweak {
    registerNativeMethod("huecord.app.reload") {
        reloadApp()
    }

    withAppContext { ctx ->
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
            File(path).apply {
                if (isDirectory) throw Error("Path is a directory: $path")
                parentFile?.mkdirs()
                writeText(contents)
            }

            null
        }
    }
}
