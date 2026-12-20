import { describe, expect, test } from 'vitest'
import { autoUpdateDue, UpdateInterval, updatedText } from './auto-update'

const now = Date.parse('2026-12-20T12:00:00Z')

describe('autoUpdateDue', () => {
    test('procura ao abrir quando nunca procurou', () =>
        expect(autoUpdateDue({ autoUpdate: true }, now)).toBe(true))

    test('espera uma hora entre as buscas', () => {
        const recent = { autoUpdate: true, lastUpdateCheck: now - 59 * 60_000 }
        expect(autoUpdateDue(recent, now)).toBe(false)
        expect(autoUpdateDue(recent, now + 2 * 60_000)).toBe(true)
        expect(UpdateInterval).toBe(60 * 60_000)
    })

    test('não procura com a atualização automática desligada', () =>
        expect(autoUpdateDue({ autoUpdate: false }, now)).toBe(false))
})

describe('updatedText', () => {
    const nameOf = (id: string) => ({ a: 'AutoQuest', b: 'Temas' })[id] ?? id

    test('não avisa quando nada mudou', () =>
        expect(updatedText([], nameOf)).toBeNull())

    test('cita o plugin atualizado', () =>
        expect(updatedText(['a'], nameOf)).toBe('AutoQuest foi atualizado'))

    test('conta vários plugins', () =>
        expect(updatedText(['a', 'b', 'a'], nameOf)).toBe(
            '2 plugins foram atualizados',
        ))
})
