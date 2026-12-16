import {
    disablePluginInActiveSlot,
    enablePluginInActiveSlot,
    getLinkedOptionalDependents,
    getMissingPluginDependencies,
    getPluginDependencies,
    getPluginDependents,
    getRelinkableDependents,
    getUnusedPluginDependencies,
    isPluginEnabledInActiveSlot,
    runPluginLate,
    stopPlugin,
} from '@huecord/plugins/_'
import { noop } from '@huecord/utils/callback'
import {
    showErrorToast,
    showPluginHasDependenciesAlert,
    showPluginHasDependentsAlert,
    showPluginMissingDependenciesAlert,
    showPluginRelinkAlert,
    showPluginUnusedDependenciesAlert,
} from './alerts'
import { installPlugins } from './repos'
import { messageOf } from './strings'
import type { AnyPlugin } from '@huecord/plugins/_'

export async function handleEnablePlugin(plugin: AnyPlugin) {
    const missing = getMissingPluginDependencies(plugin)
    if (missing.length) {
        const deps = missing.map(id => ({
            id,
            range: plugin.manifest.dependencies?.[id]?.version ?? '*',
        }))

        showPluginMissingDependenciesAlert(plugin, deps, () => {
            installPlugins(missing).then(async installed => {
                if (installed) await handleEnablePlugin(plugin)
            })
        })
        return
    }

    const dependencies = getPluginDependencies(plugin)
    const disabledDeps = dependencies.filter(
        dep => !isPluginEnabledInActiveSlot(dep),
    )

    async function action() {
        try {
            await enablePluginInActiveSlot(plugin, true)
        } catch (e) {
            showErrorToast(messageOf(e), 'ENABLE_ERROR')
            return
        }

        await runPluginLate(plugin).catch(noop)

        const relinkable = getRelinkableDependents(plugin)
        if (relinkable.length)
            showPluginRelinkAlert(plugin, relinkable, async restart => {
                await Promise.all(
                    relinkable
                        .filter(dep => restart.has(dep.manifest.id))
                        .map(dep =>
                            stopPlugin(dep).then(
                                () => runPluginLate(dep),
                                noop,
                            ),
                        ),
                )
            })
    }

    if (disabledDeps.length)
        showPluginHasDependenciesAlert(plugin, disabledDeps, action)
    else await action()
}

export async function handleDisablePlugin(plugin: AnyPlugin) {
    const optionals = getLinkedOptionalDependents(plugin)
    const required = getPluginDependents(plugin)

    const action = async (keepRunning: Set<string>) => {
        await disablePluginInActiveSlot(plugin)

        await Promise.all(
            optionals.map(dep => {
                if (!keepRunning.has(dep.manifest.id))
                    return disablePluginInActiveSlot(dep).catch(noop)

                return runPluginLate(dep).catch(noop)
            }),
        )

        const unused = getUnusedPluginDependencies(plugin)
        if (unused.length)
            showPluginUnusedDependenciesAlert(plugin, unused, async disable => {
                for (const dep of unused)
                    if (
                        disable.has(dep.manifest.id) &&
                        isPluginEnabledInActiveSlot(dep) &&
                        !getPluginDependents(dep, true).some(
                            isPluginEnabledInActiveSlot,
                        )
                    )
                        await disablePluginInActiveSlot(dep).catch(noop)
            })
    }

    const enabledRequired = required.filter(isPluginEnabledInActiveSlot)

    if (enabledRequired.length || optionals.length)
        showPluginHasDependentsAlert(plugin, enabledRequired, optionals, action)
    else await action(new Set())
}
