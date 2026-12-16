import { describe, expect, test, vi } from 'vitest'
import { Badges, UsersWithBadges } from './constants'

vi.mock('~assets/HueCordIcon', () => ({ default: 1 }))

describe('user-badges', () => {
    test('dono do HueCord tem o selo da equipe', () =>
        expect(UsersWithBadges['1433132601270468768']).toContain('huecord_team'))
    test('todo selo atribuído existe', () => {
        for (const ids of Object.values(UsersWithBadges))
            for (const id of ids) expect(Badges).toHaveProperty(id)
    })
})
