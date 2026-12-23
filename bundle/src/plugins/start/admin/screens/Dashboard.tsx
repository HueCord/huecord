import Page from '@huecord/components/Page'
import TableRowAssetIcon from '@huecord/components/TableRowAssetIcon'
import { Design } from '@huecord/discord/design'
import { useNavigation } from '@react-navigation/native'
import { useEffect } from 'react'
import { RefreshControl, ScrollView } from 'react-native'
import Chip from '../components/Chip'
import ProfileCard from '../components/ProfileCard'
import { ActionTile, Grid, Meter, Section, StatTile } from '../components/Tiles'
import { RouteNames, Setting } from '../constants'
import { formatMoney, roleIcon, roleLabel } from '../format'
import { expireOn401, useLoad, usePanel } from '../hooks'
import { instance } from '../instance'
import { currentAccount } from '../me'
import { confirm, ErrorText } from '../ui'
import type { NavigationProp } from '@react-navigation/core'
import type { PanelClient, Session, Stats } from '../api'

const { Stack, TableRow, TableRowGroup } = Design

const MaxVersions = 5

const loadStats = (panel: PanelClient) => panel.stats()

const plural = (count: number, one: string, many: string) =>
    `${count} ${count === 1 ? one : many}`

function Summary({ stats }: { stats: Stats }) {
    const { users, premium, payments, versions } = stats
    return (
        <>
            <Grid>
                <StatTile
                    icon="GroupIcon"
                    value={String(users.total)}
                    label="Contas"
                    detail="já abriram o HueCord"
                />
                <StatTile
                    icon="ActivitiesIcon"
                    value={String(users.active1d)}
                    label="Ativas hoje"
                    detail="nas últimas 24 horas"
                />
                <StatTile
                    icon="NitroWheelIcon"
                    value={String(premium.total)}
                    label="Com Premium"
                    detail={plural(premium.paid, 'comprado', 'comprados')}
                />
                {payments && (
                    <StatTile
                        icon="CreditCardIcon"
                        value={formatMoney(payments.revenue)}
                        label="Vendas"
                        detail={`${plural(payments.paid, 'Pix pago', 'Pix pagos')} pelo app`}
                    />
                )}
            </Grid>
            <Section icon="ClockIcon" title="Contas ativas">
                <Meter
                    label="Últimas 24 horas"
                    value={users.active1d}
                    total={users.total}
                />
                <Meter
                    label="Últimos 7 dias"
                    value={users.active7d}
                    total={users.total}
                />
                <Meter
                    label="Últimos 30 dias"
                    value={users.active30d}
                    total={users.total}
                />
            </Section>
            <Section icon="NitroWheelIcon" title="De onde vem o Premium">
                <Meter
                    label="Comprado"
                    value={premium.paid}
                    total={premium.total}
                />
                <Meter
                    label="Impulso no servidor"
                    value={premium.booster}
                    total={premium.total}
                />
                <Meter
                    label="Dado pela equipe"
                    value={premium.manual}
                    total={premium.total}
                />
            </Section>
            {versions.length > 0 && (
                <Section icon="MobilePhoneIcon" title="Versões mais usadas">
                    {versions.slice(0, MaxVersions).map(entry => (
                        <Meter
                            key={entry.version}
                            label={`HueCord ${entry.version}`}
                            value={entry.count}
                            total={users.total}
                        />
                    ))}
                </Section>
            )}
        </>
    )
}

export default function Dashboard({ session }: { session: Session }) {
    const navigation = useNavigation<NavigationProp<any>>()
    const { panel } = usePanel()
    const { data: stats, error, loading, reload } = useLoad(loadStats)
    const owner = session.role === 'owner'
    const account = currentAccount()

    useEffect(() => {
        if (!panel) return
        panel
            .me()
            .then(me => {
                if (
                    me.role !== session.role ||
                    me.username !== session.username
                )
                    instance.state?.saveSession({ ...session, ...me })
            })
            .catch(failure => expireOn401(failure, session.userId))
    }, [panel, session])

    async function logout() {
        if (
            !(await confirm(
                'Sair do painel?',
                'Você vai precisar entrar com o Discord de novo para usar o painel neste aparelho.',
                'Sair',
            ))
        )
            return
        await panel?.logout().catch(() => {})
        instance.state?.clearSession(session.userId)
    }

    const open = (setting: keyof typeof RouteNames) => () =>
        navigation.navigate(RouteNames[setting])

    return (
        <ScrollView
            refreshControl={
                <RefreshControl
                    refreshing={loading}
                    onRefresh={() => void reload()}
                />
            }
        >
            <Page>
                <Stack spacing={16}>
                    <ProfileCard
                        userId={session.userId}
                        profile={{ ...account, username: session.username }}
                        accessory={
                            <Chip
                                icon={roleIcon(session.role)}
                                label={`${roleLabel(session.role)} do HueCord`}
                                tone="brand"
                            />
                        }
                    />

                    <Grid>
                        <ActionTile
                            icon="GroupIcon"
                            label="Usuários e Premium"
                            detail="Procurar contas, dar e tirar Premium"
                            onPress={open(Setting.AdminUsers)}
                        />
                        <ActionTile
                            icon="BadgeIcon"
                            label="Badges"
                            detail={
                                owner
                                    ? 'Criar, editar e apagar'
                                    : 'Ver as badges do HueCord'
                            }
                            onPress={open(Setting.AdminBadges)}
                        />
                        {owner && (
                            <ActionTile
                                icon="AnnouncementsIcon"
                                label="Avisos"
                                detail="Mandar recados na conversa HueCord"
                                onPress={open(Setting.AdminNotices)}
                            />
                        )}
                        {owner && (
                            <ActionTile
                                icon="ShieldIcon"
                                label="Equipe"
                                detail="Adicionar e tirar admins"
                                onPress={open(Setting.AdminTeam)}
                            />
                        )}
                    </Grid>

                    {error && <ErrorText>{error}</ErrorText>}
                    {stats && <Summary stats={stats} />}

                    <TableRowGroup>
                        {owner && (
                            <TableRow
                                icon={
                                    <TableRowAssetIcon name="ListBulletsIcon" />
                                }
                                label="Registro de ações"
                                subLabel="Quem entrou no painel e o que mudou"
                                arrow
                                onPress={open(Setting.AdminAudit)}
                            />
                        )}
                        <TableRow
                            icon={<TableRowAssetIcon name="DoorExitIcon" />}
                            label="Sair do painel"
                            onPress={() => void logout()}
                        />
                    </TableRowGroup>
                </Stack>
            </Page>
        </ScrollView>
    )
}
