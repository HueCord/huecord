import Page from '@huecord/components/Page'
import TableRowAssetIcon from '@huecord/components/TableRowAssetIcon'
import { Design } from '@huecord/discord/design'
import { ScrollView } from 'react-native'
import { actionIcon, actionLabel, formatDate, sourceLabel } from '../format'
import { useLoad, usePanel } from '../hooks'
import { ErrorText, Muted } from '../ui'
import type { AuditEntry, PanelClient, PremiumSource } from '../api'

const { TableRow, TableRowGroup, Stack } = Design

const loadAudit = (panel: PanelClient) => panel.audit()

function describe(entry: AuditEntry) {
    const actor = entry.actorName ? `@${entry.actorName}` : entry.actorId
    const target =
        entry.targetId && entry.targetId !== entry.actorId
            ? ` → ${entry.targetName ? `@${entry.targetName}` : entry.targetId}`
            : ''
    const detail = entry.detail ?? {}
    const extra = [
        typeof detail.source === 'string' &&
            sourceLabel(detail.source as PremiumSource),
        typeof detail.expiresAt === 'number' &&
            `até ${formatDate(detail.expiresAt)}`,
        typeof detail.note === 'string' && detail.note,
    ].filter(Boolean)
    return [`${actor}${target}`, formatDate(entry.at), ...extra].join(' · ')
}

export default function AuditScreen() {
    const { session } = usePanel()
    const owner = session?.role === 'owner'
    const { data, error } = useLoad(owner ? loadAudit : null)

    return (
        <ScrollView>
            <Page>
                <Stack spacing={16}>
                    {!owner && <Muted>Só o dono vê o registro de ações.</Muted>}
                    {error && <ErrorText>{error}</ErrorText>}
                    {data && (
                        <TableRowGroup title="Últimas 100 ações">
                            {data.entries.length === 0 && (
                                <TableRow label="Nada registrado ainda" />
                            )}
                            {data.entries.map(entry => (
                                <TableRow
                                    key={entry.id}
                                    icon={
                                        <TableRowAssetIcon
                                            name={actionIcon(entry.action)}
                                        />
                                    }
                                    label={actionLabel(entry.action)}
                                    subLabel={describe(entry)}
                                    subLabelLineClamp={3}
                                />
                            ))}
                        </TableRowGroup>
                    )}
                </Stack>
            </Page>
        </ScrollView>
    )
}
