package app.huecord.xposed.tweaks.plugins.internal

import android.app.Activity
import android.app.AlertDialog
import android.app.Application
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import android.view.MotionEvent
import android.widget.Toast
import app.huecord.plugins.API_VERSION
import app.huecord.plugins.PluginManifest
import app.huecord.plugins.PluginScope
import app.huecord.plugins.PluginStatesStore
import app.huecord.reloadApp
import app.huecord.xposed.*
import app.huecord.xposed.api.registerNativeMethod
import app.huecord.xposed.tweaks.DevLoader
import app.huecord.xposed.tweaks.base.withAppActivity
import app.huecord.xposed.tweaks.crashCounter
import app.huecord.xposed.tweaks.hangCounter
import app.huecord.xposed.tweaks.plugins.pluginJobScope
import app.huecord.xposed.tweaks.plugins.pluginPaths
import app.huecord.xposed.tweaks.plugins.pluginRegistry
import app.huecord.xposed.tweaks.recovery.BootWatch
import app.huecord.xposed.tweaks.recovery.HANG_TIMEOUT_MILLIS
import app.huecord.xposed.tweaks.recoveryReason
import de.robv.android.xposed.XC_MethodHook
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import java.io.File

private const val HOLD_HINT_MILLIS = 1_500L
private const val HOLD_MILLIS = 3_000L
private const val GESTURE_AFTER_READY_MILLIS = 30_000L
private const val CRASH_RESET_AFTER_READY_MILLIS = 5_000L
private const val UNOBSERVED_READY_MILLIS = 8_000L
private const val SURFACE_MANAGER = "com.facebook.react.fabric.mounting.SurfaceMountingManager"
private const val HANG_REPORT_FILE = "last_hang.txt"

private val mainHandler = Handler(Looper.getMainLooper())

@Volatile
private var errorAlertShown = false

private val manifest = PluginManifest(
    id = "huecord.recovery",
    name = "Recuperação",
    description = "Trata erros e oferece opções de solução de problemas para o HueCord.",
    author = "HueCord",
    icon = "ShieldIcon",
    version = API_VERSION,
)

internal val recoveryPlugin =
    internalPlugin(manifest, setOf(InternalPluginFlags.INTERNAL, InternalPluginFlags.ESSENTIAL)) {
        start {
            if (PluginStatesStore.activeSlotId == PluginStatesStore.DEFAULTS_SLOT) {
                PluginStatesStore.setActiveSlot(pluginPaths(appInfo.dataDir), PluginStatesStore.PRIMARY_SLOT, false)
            }

            addBridgeMethods()
            watchBoot()
        }
    }

fun showRecoveryAlert(context: Context) {
    val options = listOf<Pair<String, () -> Unit>>(
        "Recarregar" to ::reloadApp,
        "Entrar no modo de recuperação" to { restartInRecovery(context) },
    ) + DevLoader.recoveryOptions

    AlertDialog.Builder(context)
        .setTitle("Opções de recuperação do HueCord")
        .setItems(options.map { it.first }.toTypedArray()) { _, which -> options[which].second() }
        .show()
}

private fun restartInRecovery(context: Context) {
    PluginStatesStore.setActiveSlot(
        pluginPaths(context.dataDir.absolutePath),
        PluginStatesStore.DEFAULTS_SLOT,
        oneShot = true,
    )
    reloadApp()
}

private fun withVisibleActivity(block: (Activity) -> Unit) = withAppActivity { activity ->
    activity.runOnUiThread {
        if (!activity.isFinishing && !activity.isDestroyed) block(activity)
    }
}

private fun copyText(context: Context, label: String, text: String) {
    val clipboard = context.getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
    clipboard.setPrimaryClip(ClipData.newPlainText(label, text))
    Toast.makeText(context, "$label copiado", Toast.LENGTH_SHORT).show()
}

fun PluginScope.addBridgeMethods() {
    registerNativeMethod("huecord.showRecoveryAlert") {
        withVisibleActivity(::showRecoveryAlert)
        null
    }

    registerNativeMethod("huecord.alertError") { (error, version) ->
        errorAlertShown = true
        withVisibleActivity { showErrorAlert(it, "$error", "$version") }
        null
    }
}

private fun showErrorAlert(activity: Activity, error: String, version: String) {
    AlertDialog.Builder(activity)
        .setTitle("Erro do HueCord")
        .setMessage(
            """
                HueCord: $version
                Discord: ${activity.versionName()} (${activity.versionCode()})
                Dispositivo: ${Build.MANUFACTURER} ${Build.MODEL}


            """.trimIndent() + error,
        )
        .setPositiveButton(android.R.string.ok, null)
        .setNeutralButton(android.R.string.copy) { _, _ -> copyText(activity, "Rastreamento de pilha", error) }
        .setNegativeButton("Recuperação") { _, _ -> showRecoveryAlert(activity) }
        .show()
}

private fun PluginScope.watchBoot() {
    val watch = BootWatch(hangCounter)
    val report = File(appInfo.dataDir, "${HueCordConstants.FILES_DIR}/$HANG_REPORT_FILE")
    var hangAlert: AlertDialog? = null

    val gesture = hookRecoveryGesture()

    fun onReady() {
        if (!watch.markReady()) return
        log.i("Discord finished opening")
        mainHandler.post {
            hangAlert?.takeIf { it.isShowing }?.let { runCatching { it.dismiss() } }
            hangAlert = null
        }
        mainHandler.postDelayed({ gesture.unhook() }, GESTURE_AFTER_READY_MILLIS)
        mainHandler.postDelayed({ crashCounter.reset() }, CRASH_RESET_AFTER_READY_MILLIS)
    }

    fun onHung() {
        log.e("Discord did not finish opening")
        runCatching { report.writeText(hangReport()) }.onFailure { log.e("Unable to save the hang report", it) }
        if (errorAlertShown) return
        withVisibleActivity { activity ->
            if (!watch.ready && !errorAlertShown) hangAlert = showHangAlert(activity)
        }
    }

    val observed = observeFirstMount(::onReady)

    withAppActivity { activity ->
        recoveryReason?.let { reason ->
            AlertDialog.Builder(activity)
                .setTitle("Iniciado no modo de recuperação")
                .setMessage(reason.message)
                .setPositiveButton(android.R.string.ok, null)
                .setNeutralButton("Sair do modo de recuperação") { _, _ -> reloadApp() }
                .apply {
                    val details = runCatching { report.readText() }.getOrNull()
                    if (details != null) {
                        setNegativeButton("Copiar detalhes") { _, _ -> copyText(activity, "Relatório", details) }
                    }
                }
                .show()
        }

        if (!observed) mainHandler.postDelayed(::onReady, UNOBSERVED_READY_MILLIS)

        activity.application.registerActivityLifecycleCallbacks(
            BootLifecycle(activity.javaClass, watch, observed, ::onHung),
        )
    }
}

private class BootLifecycle(
    private val launcher: Class<*>,
    private val watch: BootWatch,
    private val observed: Boolean,
    private val onHung: () -> Unit,
) : Application.ActivityLifecycleCallbacks {
    private var visibleSince = 0L
    private var timer: Job? = null

    override fun onActivityResumed(activity: Activity) {
        if (!observed || watch.ready || activity.javaClass != launcher) return
        visibleSince = SystemClock.elapsedRealtime()
        timer?.cancel()
        timer = pluginJobScope.launch {
            delay(HANG_TIMEOUT_MILLIS)
            if (watch.markHung()) onHung()
        }
    }

    override fun onActivityPaused(activity: Activity) {
        if (!observed || activity.javaClass != launcher) return
        timer?.cancel()
        if (visibleSince != 0L) watch.markLeft(SystemClock.elapsedRealtime() - visibleSince)
        visibleSince = 0L
    }

    override fun onActivityDestroyed(activity: Activity) {
        if (activity.isFinishing) crashCounter.reset()
    }

    override fun onActivityCreated(activity: Activity, savedInstanceState: Bundle?) = Unit

    override fun onActivityStarted(activity: Activity) = Unit

    override fun onActivityStopped(activity: Activity) = Unit

    override fun onActivitySaveInstanceState(activity: Activity, outState: Bundle) = Unit
}

private fun PluginScope.observeFirstMount(onMounted: () -> Unit): Boolean = runCatching {
    val manager = classLoader.loadClass(SURFACE_MANAGER)
    val getSurfaceId = manager.method("getSurfaceId")
    val int = Int::class.javaPrimitiveType
    var hook: XC_MethodHook.Unhook? = null

    hook = manager.method("addViewAt", int, int, int).hook {
        after {
            if (args[0] != getSurfaceId.invoke(thisObject)) return@after
            onMounted()
            hook?.unhook()
        }
    }
}.onFailure { log.w("Unable to observe the first screen: ${it.message}") }.isSuccess

private fun showHangAlert(activity: Activity): AlertDialog = AlertDialog.Builder(activity)
    .setTitle("O Discord está demorando para abrir")
    .setMessage(
        "A causa pode ser um plugin instalado há pouco tempo. " +
            "O modo de recuperação abre o Discord sem os plugins, para você desativar ou desinstalar o que travou.",
    )
    .setPositiveButton("Modo de recuperação") { _, _ -> restartInRecovery(activity) }
    .setNeutralButton("Recarregar") { _, _ -> reloadApp() }
    .setNegativeButton("Esperar", null)
    .setCancelable(false)
    .show()

private fun hangReport(): String = buildString {
    appendLine("HueCord ${HueCordConstants.LOADER_VERSION}")
    appendLine("Android ${Build.VERSION.RELEASE}, ${Build.MANUFACTURER} ${Build.MODEL}")
    appendLine()
    appendLine("Plugins:")
    for (entry in pluginRegistry.loaded.values.toList()) {
        appendLine("${entry.plugin.manifest.id} ${entry.plugin.manifest.version}")
    }
    for ((thread, stack) in Thread.getAllStackTraces()) {
        if (thread.name != "main" && !thread.name.startsWith("mqt_")) continue
        appendLine()
        appendLine("${thread.name} (${thread.state})")
        for (frame in stack) appendLine("  $frame")
    }
}

private fun hookRecoveryGesture(): XC_MethodHook.Unhook {
    var hint: Runnable? = null
    var hold: Runnable? = null

    fun cancel() {
        hint?.let(mainHandler::removeCallbacks)
        hold?.let(mainHandler::removeCallbacks)
        hint = null
        hold = null
    }

    return Activity::class.java.method("dispatchTouchEvent", MotionEvent::class.java).hook {
        before {
            val event = args[0] as MotionEvent
            val activity = thisObject as Activity

            when (event.actionMasked) {
                MotionEvent.ACTION_POINTER_DOWN -> {
                    cancel()
                    if (event.pointerCount != 2) return@before

                    hint = Runnable {
                        Toast.makeText(
                            activity,
                            "Continue segurando para abrir as opções de recuperação...",
                            Toast.LENGTH_SHORT,
                        ).show()
                    }.also { mainHandler.postDelayed(it, HOLD_HINT_MILLIS) }

                    hold = Runnable {
                        if (!activity.isFinishing && !activity.isDestroyed) showRecoveryAlert(activity)
                    }.also { mainHandler.postDelayed(it, HOLD_MILLIS) }
                }

                MotionEvent.ACTION_POINTER_UP, MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> cancel()
            }
        }
    }
}
