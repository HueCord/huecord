import Page from '@huecord/components/Page'
import TableRowAssetIcon from '@huecord/components/TableRowAssetIcon'
import { Design } from '@huecord/discord/design'
import { Clipboard } from '@huecord/externals/react-native-clipboard'
import { useRoute } from '@react-navigation/native'
import { useCallback, useState } from 'react'
import { Image, ScrollView, StyleSheet } from 'react-native'
import { instance as userBadges } from '../../user-badges/instance'
import Chip, { ChipRow } from '../components/Chip'
import ProfileCard from '../components/ProfileCard'
import {
    expiryFromDays,
    formatDate,
    formatMoney,
    roleIcon,
    roleLabel,
    seenText,
    sourceIcon,
    sourceLabel,
} from '../format'
import { useLoad, usePanel } from '../hooks'
import { withKnown } from '../me'
import { discordSince, displayName } from '../profile'
import { act, confirm, ErrorText, Muted, toast } from '../ui'
import type { RouteProp } from '@react-navigation/core'
import type { PanelBadge, PanelClient, PremiumEntry } from '../api'

const {
    Button,
    Stack,
    TableRadioGroup,
    TableRadioRow,
    TableRow,
    TableRowGroup,
    Text,
    TextInput,
} = Design

const styles = StyleSheet.create({
    badge: { width: 24, height: 24 },
})

const Durations: Array<[days: number, label: string]> = [
    [7, '7 dias'],
    [30, '30 dias'],
    [90, '90 dias'],
    [365, '1 ano'],
    [0, 'Para sempre'],
]

const loadBadges = (panel: PanelClient) => panel.badges()

const PaymentStatus: Record<string, string> = {
    paid: 'Pago',
    review: 'Em análise',
    pending: 'Esperando o Pix',
    creating: 'Criando',
    expired: 'Venceu',
    failed: 'Falhou',
}

function premiumText(entry: PremiumEntry) {
    const until = entry.expiresAt
        ? `${entry.active ? 'Vence' : 'Venceu'} em ${formatDate(entry.expiresAt)}`
        : 'Para sempre'
    return [until, `Desde ${formatDate(entry.grantedAt)}`, entry.note]
        .filter(Boolean)
        .join('\n')
}

export default function UserScreen() {
    const { params } =
        useRoute<RouteProp<{ user: { userId: string } }, 'user'>>()
    const userId = params?.userId ?? ''
    const { panel, session } = usePanel()
    const loadUser = useCallback((p: PanelClient) => p.user(userId), [userId])
    const { data, error, reload } = useLoad(loadUser)
    const badges = useLoad(loadBadges)
    const [days, setDays] = useState(30)
    const [note, setNote] = useState('')
    const [saving, setSaving] = useState(false)
    const owner = session?.role === 'owner'
    const profile = withKnown(userId, {
        ...data?.profile,
        username: data?.profile?.username ?? data?.user?.username ?? null,
    })
    const name = profile.username ? displayName(profile) : userId
    const since = discordSince(userId)

    async function grant() {
        if (!panel) return
        const label = Durations.find(([d]) => d === days)?.[1] ?? ''
        if (
            !(await confirm(
                'Dar Premium?',
                `${name} vai ter o Premium ${days ? `por ${label}` : 'para sempre'}. Se já tiver um Premium dado pela equipe, o prazo é trocado por este.`,
                'Dar Premium',
            ))
        )
            return
        setSaving(true)
        const ok = await act(
            () =>
                panel.grantPremium(userId, {
                    source: 'manual',
                    expiresAt: expiryFromDays(days, Date.now()),
                    note: note.trim() || undefined,
                }),
            'Premium dado',
            session?.userId,
        )
        setSaving(false)
        if (ok) {
            setNote('')
            void reload()
            userBadges.refresh?.()
        }
    }

    async function revoke(entry: PremiumEntry) {
        if (!panel) return
        if (
            !(await confirm(
                'Tirar o Premium?',
                `${name} perde o Premium "${sourceLabel(entry.source)}".${entry.source === 'paid' ? ' Este foi comprado: tire só em caso de reembolso.' : ''}`,
                'Tirar',
                true,
            ))
        )
            return
        if (
            await act(
                () => panel.revokePremium(userId, entry.source),
                'Premium tirado',
                session?.userId,
            )
        ) {
            void reload()
            userBadges.refresh?.()
        }
    }

    async function toggleBadge(badge: PanelBadge, has: boolean) {
        if (!panel) return
        if (
            has &&
            !(await confirm(
                'Tirar a badge?',
                `${name} perde a badge ${badge.label}.`,
                'Tirar',
                true,
            ))
        )
            return
        if (
            await act(
                () =>
                    has
                        ? panel.revokeBadge(userId, badge.id)
                        : panel.grantBadge(userId, badge.id),
                has ? 'Badge tirada' : 'Badge dada',
                session?.userId,
            )
        ) {
            void reload()
            void badges.reload()
            userBadges.refresh?.()
        }
    }

    const manual = badges.data?.badges.filter(badge => !badge.premium) ?? []

    const copyId = () => {
        Clipboard.setString(userId)
        toast('ID copiado')
    }

    return (
        <ScrollView keyboardShouldPersistTaps="handled">
            <Page>
                <Stack spacing={24}>
                    {error && <ErrorText>{error}</ErrorText>}

                    <ProfileCard
                        userId={userId}
                        profile={profile}
                        accessory={
                            data?.role ? (
                                <Chip
                                    icon={roleIcon(data.role)}
                                    label={roleLabel(data.role)}
                                    tone="brand"
                                />
                            ) : undefined
                        }
                    >
                        {data && (
                            <ChipRow>
                                <Chip
                                    icon="ClockIcon"
                                    label={seenText(
                                        data.user?.lastSeen ?? null,
                                        Date.now(),
                                    )}
                                />
                                {since && (
                                    <Chip
                                        icon="CalendarIcon"
                                        label={`No Discord desde ${since}`}
                                    />
                                )}
                            </ChipRow>
                        )}
                    </ProfileCard>

                    <TableRowGroup title="Conta">
                        <TableRow
                            icon={<TableRowAssetIcon name="IdIcon" />}
                            label="ID do Discord"
                            subLabel={userId}
                            trailing={<TableRowAssetIcon name="CopyIcon" />}
                            onPress={copyId}
                        />
                        {data?.user && (
                            <TableRow
                                icon={
                                    <TableRowAssetIcon name="MobilePhoneIcon" />
                                }
                                label="Versões"
                                subLabel={`HueCord ${data.user.version ?? 'desconhecida'}\nDiscord ${data.user.discordVersion ?? 'desconhecida'}`}
                            />
                        )}
                        {data?.user && (
                            <TableRow
                                icon={<TableRowAssetIcon name="CalendarIcon" />}
                                label="Uso do HueCord"
                                subLabel={`Primeira vez: ${formatDate(data.user.firstSeen)}\nÚltima vez: ${formatDate(data.user.lastSeen)}`}
                            />
                        )}
                    </TableRowGroup>

                    {data && (
                        <TableRowGroup title="Premium">
                            {data.premium.length === 0 && (
                                <TableRow
                                    icon={
                                        <TableRowAssetIcon name="NitroWheelIcon" />
                                    }
                                    label="Sem Premium"
                                />
                            )}
                            {data.premium.map(entry => (
                                <TableRow
                                    key={entry.source}
                                    icon={
                                        <TableRowAssetIcon
                                            name={sourceIcon(entry.source)}
                                        />
                                    }
                                    subLabelLineClamp={4}
                                    label={`${sourceLabel(entry.source)}${entry.active ? '' : ' (vencido)'}`}
                                    subLabel={premiumText(entry)}
                                    trailing={
                                        (owner ||
                                            entry.source === 'manual') && (
                                            <Button
                                                size="sm"
                                                variant="destructive"
                                                text="Tirar"
                                                onPress={() =>
                                                    void revoke(entry)
                                                }
                                            />
                                        )
                                    }
                                />
                            ))}
                        </TableRowGroup>
                    )}

                    {data && (
                        <Stack spacing={12}>
                            <TableRadioGroup
                                title="Dar Premium"
                                value={days}
                                onChange={(value: number) => setDays(value)}
                            >
                                {Durations.map(([value, label]) => (
                                    <TableRadioRow
                                        key={value}
                                        label={label}
                                        value={value}
                                    />
                                ))}
                            </TableRadioGroup>
                            <TextInput
                                label="Motivo (opcional)"
                                placeholder="Ex.: sorteio de dezembro"
                                value={note}
                                onChange={setNote}
                                maxLength={200}
                            />
                            <Button
                                text="Dar Premium"
                                loading={saving}
                                disabled={saving}
                                onPress={() => void grant()}
                            />
                        </Stack>
                    )}

                    {data && manual.length > 0 && (
                        <TableRowGroup title="Badges">
                            {manual.map(badge => {
                                const has = data.badges.includes(badge.id)
                                return (
                                    <TableRow
                                        key={badge.id}
                                        icon={
                                            badge.icon ? (
                                                <Image
                                                    source={{ uri: badge.icon }}
                                                    style={styles.badge}
                                                />
                                            ) : (
                                                <TableRowAssetIcon name="BadgeIcon" />
                                            )
                                        }
                                        label={badge.label}
                                        subLabel={
                                            has
                                                ? 'Tem esta badge'
                                                : badge.description
                                        }
                                        trailing={
                                            <Button
                                                size="sm"
                                                variant={
                                                    has
                                                        ? 'destructive'
                                                        : 'secondary'
                                                }
                                                text={has ? 'Tirar' : 'Dar'}
                                                onPress={() =>
                                                    void toggleBadge(badge, has)
                                                }
                                            />
                                        }
                                    />
                                )
                            })}
                        </TableRowGroup>
                    )}

                    {data?.payments && (
                        <TableRowGroup title="Pagamentos">
                            {data.payments.length === 0 && (
                                <TableRow label="Nenhum pagamento" />
                            )}
                            {data.payments.map(payment => (
                                <TableRow
                                    key={payment.id}
                                    icon={
                                        <TableRowAssetIcon name="CreditCardIcon" />
                                    }
                                    label={`${formatMoney(payment.amount)} · ${PaymentStatus[payment.status] ?? payment.status}`}
                                    subLabel={`${formatDate(payment.paidAt ?? payment.createdAt)} · ${payment.id}`}
                                />
                            ))}
                        </TableRowGroup>
                    )}

                    {!owner && data && (
                        <Muted>
                            Admins dão e tiram só o Premium dado pela equipe. O
                            comprado e o de impulso só o dono mexe.
                        </Muted>
                    )}
                    {!data && !error && (
                        <Text variant="text-md/medium" color="text-muted">
                            Carregando...
                        </Text>
                    )}
                </Stack>
            </Page>
        </ScrollView>
    )
}
