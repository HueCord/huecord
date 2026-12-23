import { HueCordChannelId, HueCordUserId } from './constants'
import { snowflakeAt } from './ids'
import type { Notice } from './notices'

export interface RawUser {
    id: string
    username: string
    global_name: string
    discriminator: string
    avatar: string
    bot: boolean
    system: boolean
    public_flags: number
}

interface RawLinkButton {
    type: number
    id: number
    style: number
    label: string
    url: string
}

export interface RawActionRow {
    type: number
    id: number
    components: RawLinkButton[]
}

export interface RawMessage {
    id: string
    channel_id: string
    type: number
    content: string
    author: RawUser
    timestamp: string
    edited_timestamp: null
    flags: number
    tts: boolean
    pinned: boolean
    mention_everyone: boolean
    mentions: never[]
    mention_roles: never[]
    attachments: never[]
    embeds: never[]
    components: RawActionRow[]
}

export interface RawChannel {
    id: string
    type: number
    name: string
    flags: number
    recipients: RawUser[]
    last_message_id: string | null
}

const DirectMessageChannel = 1
const DefaultMessage = 0
const ActionRow = 1
const Button = 2
const LinkStyle = 5
const LinkLabel = 'Abrir link'
const UpdateTitle = 'Nova versão do HueCord'

export const HueCordUser: RawUser = {
    id: HueCordUserId,
    username: 'huecord',
    global_name: 'HueCord',
    discriminator: '0000',
    avatar: 'huecord',
    bot: true,
    system: true,
    public_flags: 0,
}

export const noticeMessageId = (notice: Notice) =>
    snowflakeAt(notice.createdAt, notice.id)

export const noticeTitle = (notice: Notice) =>
    notice.title ?? (notice.kind === 'update' ? UpdateTitle : null)

export function noticeContent(notice: Notice): string {
    const title = noticeTitle(notice)
    return [title && `**${title}**`, notice.body].filter(Boolean).join('\n')
}

const linkButton = (url: string): RawActionRow => ({
    type: ActionRow,
    id: 1,
    components: [
        { type: Button, id: 2, style: LinkStyle, label: LinkLabel, url },
    ],
})

export function noticeMessage(notice: Notice): RawMessage {
    return {
        id: noticeMessageId(notice),
        channel_id: HueCordChannelId,
        type: DefaultMessage,
        content: noticeContent(notice),
        author: HueCordUser,
        timestamp: new Date(notice.createdAt).toISOString(),
        edited_timestamp: null,
        flags: 0,
        tts: false,
        pinned: false,
        mention_everyone: false,
        mentions: [],
        mention_roles: [],
        attachments: [],
        embeds: [],
        components: notice.link ? [linkButton(notice.link)] : [],
    }
}

const newestFirst = (a: RawMessage, b: RawMessage) => {
    const left = BigInt(a.id)
    const right = BigInt(b.id)
    return left === right ? 0 : left > right ? -1 : 1
}

export function noticeMessages(notices: Notice[]): RawMessage[] {
    return notices.map(noticeMessage).sort(newestFirst)
}

export function channelPayload(notices: Notice[]): RawChannel {
    const [latest] = noticeMessages(notices)
    return {
        id: HueCordChannelId,
        type: DirectMessageChannel,
        name: '',
        flags: 0,
        recipients: [HueCordUser],
        last_message_id: latest?.id ?? null,
    }
}

export function ackMessageId(notices: Notice[], lastReadId: number): string {
    const read = noticeMessages(notices.filter(n => n.id <= lastReadId))
    return read[0]?.id ?? HueCordChannelId
}
