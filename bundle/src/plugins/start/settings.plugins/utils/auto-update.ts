export const UpdateInterval = 60 * 60 * 1000

export interface AutoUpdateSettings {
    autoUpdate: boolean
    lastUpdateCheck?: number
}

export function autoUpdateDue(settings: AutoUpdateSettings, now: number) {
    if (!settings.autoUpdate) return false
    return (
        settings.lastUpdateCheck === undefined ||
        now - settings.lastUpdateCheck >= UpdateInterval
    )
}

export function updatedText(
    installed: readonly string[],
    nameOf: (id: string) => string,
): string | null {
    const ids = [...new Set(installed)]
    if (!ids.length) return null
    if (ids.length === 1) return `${nameOf(ids[0]!)} foi atualizado`
    return `${ids.length} plugins foram atualizados`
}
