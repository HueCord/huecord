package app.huecord.xposed.tweaks.plugins

import app.huecord.bridge.asDelegate
import app.huecord.plugins.PluginFlags
import app.huecord.plugins.PluginStateSlot
import app.huecord.plugins.PluginStatesStore
import app.huecord.plugins.pluginFlagsFromJSPayload
import app.huecord.plugins.toJSPayload
import app.huecord.xposed.api.HostScope
import app.huecord.xposed.tweak

val pluginStates by tweak {
    val paths = pluginPaths(appInfo.dataDir)

    pluginSystemMethod("huecord.plugins.states.read") {
        PluginStatesStore.ensureLoaded(paths)
        PluginStatesStore.toJSPayload()
    }

    pluginSystemMethod("huecord.plugins.states.getSlots") {
        PluginStatesStore.ensureLoaded(paths)
        buildMap {
            put("active", PluginStatesStore.activeSlotId)
            PluginStatesStore.oneShotSlotId?.let { put("oneShot", it) }
            put("slots", PluginStatesStore.persistentSlotIds(paths))
        }
    }

    pluginSystemMethod("huecord.plugins.states.setActiveSlot") { args ->
        val argv = args.asDelegate()
        val slot by argv.string()
        val oneShot by argv.booleanOrNull()

        PluginStatesStore.setActiveSlot(paths, slot, oneShot == true)
        null
    }

    pluginSystemMethod("huecord.plugins.states.update") { args ->
        val argv = args.asDelegate()
        val slotId by argv.string()
        val pluginId by argv.string()
        val states by argv.hashMap()

        val newFlags = pluginFlagsFromJSPayload(states)
        PluginStatesStore.ensureLoaded(paths)
        PluginStatesStore.slot(slotId)?.write(pluginId, newFlags)
        newFlags.toJSPayload()
    }
}

context(host: HostScope)
internal suspend fun writeSlotFlags(slot: PluginStateSlot, pluginId: String, flags: Set<PluginFlags>) {
    slot.write(pluginId, flags)
    sendStateToJS(slot.id, pluginId, flags)
}
