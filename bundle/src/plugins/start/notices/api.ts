import { FetchTimeout, MaxPages, NoticesUrl, PageSize } from './constants'
import { collectNotices, parseNotices } from './notices'
import type { Notice } from './notices'

async function getJson(url: string): Promise<unknown> {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), FetchTimeout)
    try {
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return await response.json()
    } finally {
        clearTimeout(timer)
    }
}

const fetchPage = async (after?: number) =>
    parseNotices(
        await getJson(after ? `${NoticesUrl}?after=${after}` : NoticesUrl),
    )

export const fetchAllNotices = (): Promise<Notice[]> =>
    collectNotices(fetchPage, PageSize, MaxPages)

export async function fetchRevision(): Promise<string> {
    const data = await getJson(`${NoticesUrl}/revision`)
    const revision = (data as { revision?: unknown } | null)?.revision
    if (typeof revision !== 'string')
        throw new Error('Revisão dos avisos inválida')
    return revision
}
