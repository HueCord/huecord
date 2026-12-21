import { describe, expect, test } from 'vitest'
import { formatNoticeDate, unreadLabel } from './format'

describe('format', () => {
    test('data do aviso', () =>
        expect(formatNoticeDate(new Date(2026, 11, 21, 9, 5).getTime())).toBe(
            '21/12/2026 às 09:05',
        ))

    test('título com não lidos', () => {
        expect(unreadLabel('Avisos do HueCord', 0)).toBe('Avisos do HueCord')
        expect(unreadLabel('Avisos do HueCord', 3)).toBe(
            'Avisos do HueCord (3)',
        )
        expect(unreadLabel('Avisos do HueCord', 120)).toBe(
            'Avisos do HueCord (99+)',
        )
    })
})
