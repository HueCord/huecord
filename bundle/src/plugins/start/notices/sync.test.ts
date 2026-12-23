import { describe, expect, test, vi } from 'vitest'
import { createNoticesSync } from './sync'
import type { Notice } from './notices'

const notice: Notice = {
    id: 1,
    title: null,
    body: 'oi',
    link: null,
    kind: 'notice',
    createdAt: 1,
}

function setup() {
    const clock = { now: 0 }
    const fetchRevision = vi.fn(async () => '1.0')
    const fetchNotices = vi.fn(async () => [notice])
    const onNotices = vi.fn()
    const onError = vi.fn()
    const sync = createNoticesSync({
        fetchRevision,
        fetchNotices,
        onNotices,
        onError,
        fallbackInterval: 1000,
        now: () => clock.now,
    })
    return { clock, fetchRevision, fetchNotices, onNotices, onError, sync }
}

describe('createNoticesSync', () => {
    test('só baixa os avisos quando a revisão muda', async () => {
        const { sync, fetchRevision, fetchNotices, onNotices } = setup()
        await sync()
        await sync()
        expect(fetchNotices).toHaveBeenCalledTimes(1)
        expect(onNotices).toHaveBeenCalledWith([notice])
        fetchRevision.mockResolvedValue('2.0')
        await sync()
        expect(fetchNotices).toHaveBeenCalledTimes(2)
    })

    test('forçar baixa mesmo sem mudança', async () => {
        const { sync, fetchNotices } = setup()
        await sync()
        await sync(true)
        expect(fetchNotices).toHaveBeenCalledTimes(2)
    })

    test('servidor sem revisão usa o intervalo maior', async () => {
        const { sync, clock, fetchRevision, fetchNotices } = setup()
        fetchRevision.mockRejectedValue(new Error('404'))
        await sync()
        await sync()
        expect(fetchNotices).toHaveBeenCalledTimes(1)
        clock.now = 1000
        await sync()
        expect(fetchNotices).toHaveBeenCalledTimes(2)
    })

    test('depois de uma falha tenta de novo e avisa uma vez só', async () => {
        const { sync, fetchNotices, onNotices, onError } = setup()
        fetchNotices.mockRejectedValueOnce(new Error('rede'))
        fetchNotices.mockRejectedValueOnce(new Error('rede'))
        await sync()
        await sync()
        expect(onError).toHaveBeenCalledTimes(1)
        await sync()
        expect(onNotices).toHaveBeenCalledTimes(1)
    })

    test('um pedido forçado durante outro roda logo depois', async () => {
        const { sync, fetchNotices } = setup()
        const first = sync()
        void sync(true)
        await first
        expect(fetchNotices).toHaveBeenCalledTimes(2)
    })
})
