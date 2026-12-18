import {
    enablePluginInActiveSlot,
    isPluginEnabledInActiveSlot,
    pList,
    resyncPluginSources,
    runPluginLate,
} from '@huecord/plugins/_'
import { installFromRepo, planInstall } from '@huecord/plugins/_/repositories'
import { sleep } from '@huecord/utils/promise'

const WaitStep = 100
const WaitLimit = 10_000

async function waitForPlugin(id: string) {
    for (let waited = 0; waited < WaitLimit; waited += WaitStep) {
        const plugin = pList.get(id)
        if (plugin) return plugin
        await sleep(WaitStep)
    }
    throw new Error(`O plugin ${id} não apareceu depois de instalado`)
}

export async function installAndStartPlugins(ids: string[]) {
    for (const id of ids) {
        if (pList.has(id)) continue
        const plan = await planInstall(id, { skipMissingOptionals: true })
        await installFromRepo(plan)
    }

    await resyncPluginSources()

    for (const id of ids) {
        const plugin = await waitForPlugin(id)
        if (isPluginEnabledInActiveSlot(plugin)) continue
        await enablePluginInActiveSlot(plugin, true)
        await runPluginLate(plugin)
    }
}
