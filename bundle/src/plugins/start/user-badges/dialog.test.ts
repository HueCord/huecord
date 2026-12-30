import { beforeEach, describe, expect, test, vi } from 'vitest'
import { openBadgeDialog } from './dialog'
import type { ReactElement, ReactNode } from 'react'
import type { Badge } from './registry'

const mocks = vi.hoisted(() => ({
    openAlert: vi.fn(),
    AlertModal: () => null,
    AlertActionButton: () => null,
    Image: () => null,
}))

vi.mock('@huecord/discord/actions', () => ({
    AlertActionCreators: { openAlert: mocks.openAlert },
}))
vi.mock('@huecord/discord/design', () => ({
    Design: {
        AlertModal: mocks.AlertModal,
        AlertActionButton: mocks.AlertActionButton,
    },
}))
vi.mock('react-native', () => ({
    Image: mocks.Image,
    Linking: { openURL: vi.fn() },
}))
vi.mock('./styles', () => ({ styles: { display: { width: 96 } } }))

const badge = {
    label: 'Equipe do HueCord',
    description: 'Este usuário faz parte da equipe do HueCord.',
    icon: { uri: 'https://example.com/badge.webp' },
    showDialog: true,
} as Badge

interface ModalProps {
    header: ReactElement<{ source: unknown; style: unknown }>
    title: ReactNode
    content: ReactNode
}

describe('openBadgeDialog', () => {
    beforeEach(() => mocks.openAlert.mockClear())

    test('keeps the image out of the title so the texts do not overlap', () => {
        openBadgeDialog('huecord_team', badge, undefined)

        const [key, element] = mocks.openAlert.mock.calls[0]! as [
            string,
            ReactElement<ModalProps>,
        ]
        expect(key).toBe('huecord-profile-badge-huecord_team')
        expect(element.type).toBe(mocks.AlertModal)
        expect(element.props.title).toBe(badge.label)
        expect(element.props.content).toBe(badge.description)
        expect(element.props.header.type).toBe(mocks.Image)
        expect(element.props.header.props.source).toBe(badge.icon)
    })

    test('tints the image only when asked to', () => {
        const tint = { tintColor: 'white' }
        openBadgeDialog('huecord_team', badge, tint)

        const element = mocks.openAlert.mock
            .calls[0]![1] as ReactElement<ModalProps>
        expect(element.props.header.props.style).toContain(tint)
    })
})
