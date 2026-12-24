import { describe, expect, test } from 'vitest'
import {
    avatarUrl,
    bannerUrl,
    coverColor,
    discordSince,
    displayName,
    fillProfile,
    handleText,
} from './profile'

const id = '1433132601270468768'
const hash = 'a'.repeat(32)

describe('perfil no painel', () => {
    test('usa o avatar da conta ou o padrão do Discord', () => {
        expect(avatarUrl(id, hash)).toBe(
            `https://cdn.discordapp.com/avatars/${id}/${hash}.webp?size=128`,
        )
        expect(avatarUrl(id)).toMatch(/\/embed\/avatars\/[0-5]\.png$/)
        expect(avatarUrl('')).toMatch(/\/embed\/avatars\/0\.png$/)
    })

    test('banner só quando existe', () => {
        expect(bannerUrl(id, null)).toBeNull()
        expect(bannerUrl(id, hash)).toContain(`/banners/${id}/${hash}.webp`)
    })

    test('cor da capa vem da conta ou do ID', () => {
        expect(coverColor(id, 255)).toBe('#0000ff')
        expect(coverColor(id, 0)).toBe('#000000')
        expect(coverColor(id)).toBe(coverColor(id, null))
        expect(coverColor(id)).toMatch(/^#[0-9A-F]{6}$/)
    })

    test('nome de exibição antes do nome de usuário', () => {
        expect(displayName({ globalName: 'Ana', username: 'ana1' })).toBe('Ana')
        expect(displayName({ globalName: null, username: 'ana1' })).toBe('ana1')
        expect(displayName(null)).toBe('Sem nome')
    })

    test('o @ só aparece quando é diferente do nome', () => {
        expect(handleText(id, { globalName: 'Ana', username: 'ana1' })).toBe(
            '@ana1',
        )
        expect(handleText(id, { globalName: null, username: 'ana1' })).toBe(
            `ID ${id}`,
        )
        expect(handleText(id, { globalName: 'ana1', username: 'ana1' })).toBe(
            `ID ${id}`,
        )
        expect(handleText(id, null)).toBe(`ID ${id}`)
    })

    test('completa só o que o servidor não sabe', () => {
        const server = { username: 'ana1', globalName: null, avatar: hash }
        expect(fillProfile(server, null)).toBe(server)
        expect(
            fillProfile(server, {
                username: 'outra',
                globalName: 'Ana',
                avatar: 'b'.repeat(32),
                banner: hash,
            }),
        ).toEqual({
            username: 'ana1',
            globalName: 'Ana',
            avatar: hash,
            banner: hash,
            accentColor: null,
        })
    })

    test('data da conta sai do ID', () => {
        expect(discordSince(id)).toBe('10/2025')
        expect(discordSince('abc')).toBeNull()
    })
})
