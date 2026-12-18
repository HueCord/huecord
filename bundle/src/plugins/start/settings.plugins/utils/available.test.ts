import { describe, expect, it } from 'vitest'
import { availablePlugins } from './available'
import type { RepoPluginListing } from '@huecord/plugins/_/repositories'

function listing(id: string, size = 1000): RepoPluginListing {
    return {
        id,
        name: `Nome ${id}`,
        description: `Descrição ${id}`,
        author: 'HueCord',
        icon: null,
        channels: { latest: '1.0.0' },
        order: ['1.0.0'],
        versions: {
            '1.0.0': {
                url: null,
                sha256: null,
                size,
                dependencies: {
                    'huecord.api.themes': { version: '*', optional: false },
                },
            },
        },
    }
}

describe('availablePlugins', () => {
    it('lista só o que combina e ainda não está instalado, sem repetir', () => {
        const result = availablePlugins(
            [
                [
                    listing('huecord.emojis.twemoji', 5000),
                    listing('huecord.emojis.noto'),
                ],
                [
                    listing('huecord.emojis.twemoji'),
                    listing('huecord.icons.lucide'),
                ],
            ],
            id => id === 'huecord.emojis.noto',
            plugin => plugin.id.startsWith('huecord.emojis.'),
        )
        expect(result).toEqual([
            {
                id: 'huecord.emojis.twemoji',
                name: 'Nome huecord.emojis.twemoji',
                description: 'Descrição huecord.emojis.twemoji',
                size: 5000,
            },
        ])
    })

    it('passa as dependências da versão mais nova para o filtro', () => {
        const seen: string[][] = []
        availablePlugins(
            [[listing('a')]],
            () => false,
            plugin => {
                seen.push(Object.keys(plugin.dependencies))
                return true
            },
        )
        expect(seen).toEqual([['huecord.api.themes']])
    })
})
