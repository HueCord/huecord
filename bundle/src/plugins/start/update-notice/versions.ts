export const SnoozeTime = 24 * 60 * 60 * 1000

export interface Latest {
    tag: string
    discord?: string
}

export interface Installed {
    huecord: string
    discord: string
}

export interface Update {
    name: string
    from: string
    to: string
}

export interface Snooze {
    version: string
    at: number
}

const VersionPattern = /^\d+(\.\d+)*$/

function numbersOf(version: string): number[] | null {
    const core = version.split(/\s|-/)[0] ?? ''
    return VersionPattern.test(core) ? core.split('.').map(Number) : null
}

const shortOf = (version: string) => version.split(/\s|-/)[0] ?? version

export function isNewerVersion(candidate: string, current: string) {
    const a = numbersOf(candidate)
    const b = numbersOf(current)
    if (!a || !b) return false
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
        const diff = (a[i] ?? 0) - (b[i] ?? 0)
        if (diff) return diff > 0
    }
    return false
}

export function parseLatest(text: string): Latest | null {
    try {
        const data = JSON.parse(text)
        if (typeof data?.tag !== 'string' || !numbersOf(data.tag)) return null
        return typeof data.discord === 'string' && numbersOf(data.discord)
            ? { tag: data.tag, discord: data.discord }
            : { tag: data.tag }
    } catch {
        return null
    }
}

export function updatesOf(latest: Latest, installed: Installed): Update[] {
    const updates: Update[] = []
    if (isNewerVersion(latest.tag, installed.huecord))
        updates.push({
            name: 'HueCord',
            from: shortOf(installed.huecord),
            to: shortOf(latest.tag),
        })
    if (latest.discord && isNewerVersion(latest.discord, installed.discord))
        updates.push({
            name: 'Discord',
            from: shortOf(installed.discord),
            to: shortOf(latest.discord),
        })
    return updates
}

export function noticeDue(
    snooze: Snooze | undefined,
    version: string,
    now: number,
) {
    return (
        !snooze || snooze.version !== version || now - snooze.at >= SnoozeTime
    )
}
