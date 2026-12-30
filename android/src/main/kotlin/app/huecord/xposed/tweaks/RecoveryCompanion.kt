package app.huecord.xposed.tweaks

import android.app.ActivityManager
import android.app.ApplicationExitInfo
import android.os.Build
import androidx.annotation.RequiresApi
import app.huecord.plugins.PluginStatesStore
import app.huecord.xposed.HueCordConstants
import app.huecord.xposed.tweak
import app.huecord.xposed.tweaks.plugins.pluginPaths
import app.huecord.xposed.tweaks.recovery.FailureCounter
import app.huecord.xposed.tweaks.recovery.RecoveryReason
import app.huecord.xposed.tweaks.recovery.recoveryReasonOf
import java.io.File

internal lateinit var crashCounter: FailureCounter
    private set

internal lateinit var hangCounter: FailureCounter
    private set

internal var recoveryReason: RecoveryReason? = null
    private set

val recoveryCompanion by tweak {
    val filesDir = File(appInfo.dataDir, HueCordConstants.FILES_DIR)
    crashCounter = FailureCounter(File(filesDir, "recovery_crash_count"))
    hangCounter = FailureCounter(File(filesDir, "recovery_hang_count"))

    log.i("Failed starts: ${crashCounter.count} crashed, ${hangCounter.count} hung")

    recoveryReason = recoveryReasonOf(crashCounter.count, hangCounter.count)
    if (recoveryReason != null) {
        PluginStatesStore.setActiveSlot(pluginPaths(appInfo.dataDir), PluginStatesStore.DEFAULTS_SLOT, true)
        crashCounter.reset()
        hangCounter.reset()
        if (recoveryReason == RecoveryReason.HANG) discardLookupCaches(File(appInfo.dataDir, HueCordConstants.CACHE_DIR))
        return@tweak
    }

    crashCounter.increment()

    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
        withAppContext { ctx ->
            val lastExit = runCatching {
                ctx.getSystemService(ActivityManager::class.java)
                    .getHistoricalProcessExitReasons(appInfo.packageName, 0, 0)
                    .firstOrNull { it.processName == appInfo.packageName }
            }.onFailure { log.e(it) { "Failed to get last exit reason" } }.getOrNull() ?: return@withAppContext

            if (lastExit.reason !in CRASH_EXIT_REASONS) {
                log.i("Last exit was not a crash (reason ${lastExit.reason}), resetting")
                crashCounter.set(1)
            }
        }
    }
}

private fun discardLookupCaches(dir: File) {
    dir.listFiles { file -> file.name.startsWith("modules.") || file.name.startsWith("assets.") }
        ?.forEach { it.delete() }
}

@RequiresApi(Build.VERSION_CODES.R)
private val CRASH_EXIT_REASONS = setOf(
    ApplicationExitInfo.REASON_CRASH,
    ApplicationExitInfo.REASON_CRASH_NATIVE,
    ApplicationExitInfo.REASON_ANR,
)
