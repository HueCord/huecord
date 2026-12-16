import { describe, expect, test } from 'vitest'
import { createNonce, withNonce } from './nonce'

describe('nonce', () => {
    test('snowflake do epoch do Discord', () =>
        expect(createNonce(1420070400000 + 1)).toBe((1n << 22n).toString()))
    test('cria options quando undefined', () =>
        expect(withNonce(undefined, 1420070400001)).toEqual({
            nonce: '4194304',
        }))
    test('mantém nonce existente', () =>
        expect(withNonce({ nonce: 'abc' }, 1420070400001).nonce).toBe('abc'))
    test('não muta o original', () => {
        const o: { nonce?: string } = {}
        withNonce(o, 1420070400001)
        expect(o).toEqual({})
    })
})
