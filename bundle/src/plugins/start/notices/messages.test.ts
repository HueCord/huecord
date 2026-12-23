import { describe, expect, test } from 'vitest'
import { HueCordChannelId, HueCordUserId } from './constants'
import { timestampOf } from './ids'
import {
    ackMessageId,
    channelPayload,
    HueCordUser,
    noticeContent,
    noticeMessage,
    noticeMessageId,
    noticeMessages,
} from './messages'
import type { Notice } from './notices'

const at = Date.UTC(2026, 11, 20, 15)

const notice = (id: number, extra: Partial<Notice> = {}): Notice => ({
    id,
    title: null,
    body: `aviso ${id}`,
    link: null,
    kind: 'notice',
    createdAt: at + id * 60_000,
    ...extra,
})

describe('usuário HueCord', () => {
    test('é um usuário de sistema', () => {
        expect(HueCordUser.id).toBe(HueCordUserId)
        expect(HueCordUser.system).toBe(true)
        expect(HueCordUser.bot).toBe(true)
        expect(HueCordUser.global_name).toBe('HueCord')
    })
})

describe('conteúdo', () => {
    test('título em negrito e texto', () =>
        expect(
            noticeContent(
                notice(1, {
                    title: 'Novidade',
                    body: 'Saiu coisa nova',
                    link: 'https://huecord.app',
                }),
            ),
        ).toBe('**Novidade**\nSaiu coisa nova'))

    test('o link vira um botão', () => {
        const url = 'https://huecord.app'
        expect(noticeMessage(notice(1, { link: url })).components).toEqual([
            {
                type: 1,
                id: 1,
                components: [
                    { type: 2, id: 2, style: 5, label: 'Abrir link', url },
                ],
            },
        ])
        expect(noticeMessage(notice(1)).components).toEqual([])
    })

    test('sem título só o texto', () =>
        expect(noticeContent(notice(1))).toBe('aviso 1'))

    test('atualização sem título ganha um', () =>
        expect(noticeContent(notice(1, { kind: 'update' }))).toBe(
            '**Nova versão do HueCord**\naviso 1',
        ))
})

describe('mensagens', () => {
    test('id da mensagem guarda a data do aviso', () =>
        expect(timestampOf(noticeMessageId(notice(3)))).toBe(
            notice(3).createdAt,
        ))

    test('mensagem montada a partir do aviso', () => {
        const message = noticeMessage(notice(2, { title: 'Oi' }))
        expect(message).toMatchObject({
            id: noticeMessageId(notice(2)),
            channel_id: HueCordChannelId,
            type: 0,
            content: '**Oi**\naviso 2',
            timestamp: new Date(notice(2).createdAt).toISOString(),
            edited_timestamp: null,
            author: HueCordUser,
            attachments: [],
            embeds: [],
            mentions: [],
        })
    })

    test('lista vem do mais novo para o mais antigo', () =>
        expect(
            noticeMessages([notice(1), notice(3), notice(2)]).map(
                m => m.content,
            ),
        ).toEqual(['aviso 3', 'aviso 2', 'aviso 1']))
})

describe('canal', () => {
    test('DM com o usuário HueCord', () => {
        const channel = channelPayload([notice(1), notice(2)])
        expect(channel).toMatchObject({
            id: HueCordChannelId,
            type: 1,
            recipients: [HueCordUser],
            last_message_id: noticeMessageId(notice(2)),
            flags: 0,
        })
    })

    test('sem avisos não tem última mensagem', () =>
        expect(channelPayload([]).last_message_id).toBeNull())
})

describe('ackMessageId', () => {
    const list = [notice(1), notice(2), notice(4)]

    test('aponta para o último aviso lido', () =>
        expect(ackMessageId(list, 2)).toBe(noticeMessageId(notice(2))))

    test('aviso lido apagado usa o anterior', () =>
        expect(ackMessageId(list, 3)).toBe(noticeMessageId(notice(2))))

    test('nada lido usa o id do canal', () =>
        expect(ackMessageId(list, 0)).toBe(HueCordChannelId))
})
