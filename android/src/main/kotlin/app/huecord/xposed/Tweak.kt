package app.huecord.xposed

import app.huecord.Logger
import app.huecord.logger
import app.huecord.xposed.api.HostScope
import kotlin.properties.PropertyDelegateProvider
import kotlin.properties.ReadOnlyProperty

class Tweak internal constructor(val name: String, context: HostScope) : HostScope by context {
    val log: Logger = logger(name)
}

class TweakSpec internal constructor(val name: String, private val body: Tweak.() -> Unit) {
    fun applyTo(context: HostScope) {
        val tweak = Tweak(name, context)
        try {
            tweak.body()
        } catch (e: Throwable) {
            tweak.log.e("Tweak '$name' failed to apply", e)
        }
    }
}

fun tweak(body: Tweak.() -> Unit): PropertyDelegateProvider<Any?, ReadOnlyProperty<Any?, TweakSpec>> =
    PropertyDelegateProvider { _, property ->
        val spec = TweakSpec(property.name, body)
        ReadOnlyProperty { _, _ -> spec }
    }
