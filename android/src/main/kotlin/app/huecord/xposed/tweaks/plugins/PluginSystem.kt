package app.huecord.xposed.tweaks.plugins

import app.huecord.logger
import kotlinx.coroutines.CoroutineExceptionHandler
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.sync.Mutex

internal val pluginRegistry = PluginRegistry()

private val jobLog = logger("pluginJobs")

internal val pluginJobScope = CoroutineScope(
    SupervisorJob() + Dispatchers.Default + CoroutineExceptionHandler { _, e ->
        jobLog.e("Plugin job failed", e)
    },
)

internal val pluginOperations = Mutex()
