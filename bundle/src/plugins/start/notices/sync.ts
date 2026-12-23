import type { Notice } from './notices'

interface Options {
    fetchRevision(): Promise<string>
    fetchNotices(): Promise<Notice[]>
    onNotices(notices: Notice[]): void
    onError(error: unknown): void
    fallbackInterval: number
    now?(): number
}

export function createNoticesSync({
    fetchRevision,
    fetchNotices,
    onNotices,
    onError,
    fallbackInterval,
    now = Date.now,
}: Options) {
    let running: Promise<void> | undefined
    let again = false
    let revision: string | null = null
    let syncedAt = Number.NEGATIVE_INFINITY
    let failing = false

    async function round(force: boolean) {
        const latest = await fetchRevision().catch(() => null)
        const unchanged =
            latest === null
                ? now() - syncedAt < fallbackInterval
                : latest === revision
        if (unchanged && !force) return
        onNotices(await fetchNotices())
        revision = latest
        syncedAt = now()
    }

    async function run(force: boolean) {
        try {
            await round(force)
            failing = false
        } catch (error) {
            if (!failing) onError(error)
            failing = true
        }
    }

    async function loop(force: boolean) {
        await run(force)
        while (again) {
            again = false
            await run(true)
        }
    }

    return (force = false): Promise<void> => {
        if (running) {
            again ||= force
            return running
        }
        running = loop(force).finally(() => {
            running = undefined
        })
        return running
    }
}
