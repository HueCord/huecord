package app.huecord.xposed.tweaks.plugins.internal

import app.huecord.core.hostVersion
import app.huecord.plugins.*

internal var DISCORD_VERSION: Version
    get() = hostVersion
    set(value) {
        hostVersion = value
    }

internal val apiProviderPlugin = internalPlugin(
    PluginManifest(
        id = API_DEPENDENCY_ID,
        name = "HueCord Plugin API",
        description = "Provides the HueCord plugin API.",
        author = "HueCord",
        version = API_VERSION,
    ),
    setOf(InternalPluginFlags.INTERNAL, InternalPluginFlags.ESSENTIAL, InternalPluginFlags.API),
) {}

internal val discordProviderPlugin by lazy {
    internalPlugin(
        PluginManifest(
            id = DISCORD_DEPENDENCY_ID,
            name = "Discord",
            description = "Provides the host Discord app version.",
            author = "Discord",
            version = DISCORD_VERSION,
        ),
        setOf(InternalPluginFlags.INTERNAL, InternalPluginFlags.ESSENTIAL, InternalPluginFlags.API),
    ) {}
}
