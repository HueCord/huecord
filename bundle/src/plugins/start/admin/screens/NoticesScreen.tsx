import Page from '@huecord/components/Page'
import TableRowAssetIcon from '@huecord/components/TableRowAssetIcon'
import { Design } from '@huecord/discord/design'
import { useState } from 'react'
import { ScrollView } from 'react-native'
import { instance as conversation } from '../../notices/instance'
import { formatDate, noticeKindIcon, noticeKindLabel } from '../format'
import { useLoad, usePanel } from '../hooks'
import { client } from '../instance'
import { act, confirm, ErrorText, Muted } from '../ui'
import type { Notice, NoticeKind } from '../api'

const {
    Button,
    Stack,
    TableRadioGroup,
    TableRadioRow,
    TableRow,
    TableRowGroup,
    TextArea,
    TextInput,
} = Design

const loadNotices = () => client.notices()

const isHttps = (value: string) => !value || /^https:\/\/\S+$/i.test(value)

export default function NoticesScreen() {
    const { panel, session } = usePanel()
    const owner = session?.role === 'owner'
    const { data, error, reload } = useLoad(owner ? loadNotices : null)
    const [kind, setKind] = useState<NoticeKind>('notice')
    const [title, setTitle] = useState('')
    const [body, setBody] = useState('')
    const [link, setLink] = useState('')
    const [saving, setSaving] = useState(false)
    const linkOk = isHttps(link.trim())

    if (!owner)
        return (
            <ScrollView>
                <Page>
                    <Muted>Só o dono publica avisos.</Muted>
                </Page>
            </ScrollView>
        )

    async function publish() {
        if (!panel) return
        if (
            !(await confirm(
                'Publicar aviso?',
                'Todo mundo que usa o HueCord vai receber esta mensagem na conversa HueCord.',
                'Publicar',
            ))
        )
            return
        setSaving(true)
        const ok = await act(
            () =>
                panel.publishNotice({
                    kind,
                    body: body.trim(),
                    title: title.trim() || undefined,
                    link: link.trim() || undefined,
                }),
            'Aviso publicado',
            session?.userId,
        )
        setSaving(false)
        if (ok) {
            setTitle('')
            setBody('')
            setLink('')
            void reload()
            void conversation.refresh?.()
        }
    }

    async function remove(notice: Notice) {
        if (!panel) return
        if (
            !(await confirm(
                'Apagar aviso?',
                'O aviso some da conversa HueCord de todo mundo em até 30 segundos com o app aberto.',
                'Apagar',
                true,
            ))
        )
            return
        if (
            await act(
                () => panel.deleteNotice(notice.id),
                'Aviso apagado',
                session?.userId,
            )
        ) {
            void reload()
            void conversation.refresh?.()
        }
    }

    const notices = data ? [...data.notices].reverse() : []

    return (
        <ScrollView keyboardShouldPersistTaps="handled">
            <Page>
                <Stack spacing={24}>
                    <Stack spacing={12}>
                        <TableRadioGroup
                            title="Novo aviso"
                            value={kind}
                            onChange={(value: NoticeKind) => setKind(value)}
                        >
                            <TableRadioRow
                                icon={
                                    <TableRowAssetIcon
                                        name={noticeKindIcon('notice')}
                                    />
                                }
                                label={noticeKindLabel('notice')}
                                subLabel="Novidades, mudanças nos termos e recados"
                                value="notice"
                            />
                            <TableRadioRow
                                icon={
                                    <TableRowAssetIcon
                                        name={noticeKindIcon('update')}
                                    />
                                }
                                label={noticeKindLabel('update')}
                                subLabel="Saiu uma versão nova do HueCord"
                                value="update"
                            />
                        </TableRadioGroup>
                        <TextInput
                            placeholder="Título (opcional)"
                            value={title}
                            onChange={setTitle}
                            maxLength={80}
                        />
                        <TextArea
                            placeholder="Mensagem"
                            value={body}
                            onChange={setBody}
                            maxLength={2000}
                        />
                        <TextInput
                            placeholder="Link https (opcional)"
                            value={link}
                            onChange={setLink}
                            maxLength={500}
                            status={linkOk ? 'default' : 'error'}
                            errorMessage={
                                linkOk
                                    ? undefined
                                    : 'Use um link que comece com https://'
                            }
                        />
                        <Button
                            text="Publicar aviso"
                            loading={saving}
                            disabled={saving || !body.trim() || !linkOk}
                            onPress={() => void publish()}
                        />
                    </Stack>

                    {error && <ErrorText>{error}</ErrorText>}

                    {data && (
                        <TableRowGroup title={`Publicados (${notices.length})`}>
                            {notices.length === 0 && (
                                <TableRow label="Nenhum aviso ainda" />
                            )}
                            {notices.map(notice => (
                                <TableRow
                                    key={notice.id}
                                    icon={
                                        <TableRowAssetIcon
                                            name={noticeKindIcon(notice.kind)}
                                        />
                                    }
                                    subLabelLineClamp={3}
                                    label={
                                        notice.title ??
                                        noticeKindLabel(notice.kind)
                                    }
                                    subLabel={`${formatDate(notice.createdAt)}\n${notice.body}`}
                                    trailing={
                                        <Button
                                            size="sm"
                                            variant="destructive"
                                            text="Apagar"
                                            onPress={() => void remove(notice)}
                                        />
                                    }
                                />
                            ))}
                        </TableRowGroup>
                    )}
                </Stack>
            </Page>
        </ScrollView>
    )
}
