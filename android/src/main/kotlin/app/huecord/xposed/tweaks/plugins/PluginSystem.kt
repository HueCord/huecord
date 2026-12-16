package app.huecord.xposed.tweaks.plugins

import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob

internal val pluginRegistry = PluginRegistry()

internal val pluginJobScope = CoroutineScope(SupervisorJob() + Dispatchers.Default)
