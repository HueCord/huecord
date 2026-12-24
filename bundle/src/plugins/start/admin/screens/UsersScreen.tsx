import { PageSpacing } from '@huecord/components/_'
import TableRowAssetIcon from '@huecord/components/TableRowAssetIcon'
import { Tokens } from '@huecord/discord/common/tokens'
import { Design } from '@huecord/discord/design'
import { ReactNativeSafeAreaContext } from '@huecord/externals/react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FlatList, Pressable, RefreshControl, View } from 'react-native'
import AssetIcon from '../components/AssetIcon'
import Chip, { ChipRow } from '../components/Chip'
import ProfileCard from '../components/ProfileCard'
import { RouteNames, Setting } from '../constants'
import {
    roleIcon,
    roleLabel,
    seenText,
    sourceIcon,
    sourceLabel,
} from '../format'
import { errorText, expireOn401, useDebounced, usePanel } from '../hooks'
import { withKnown } from '../me'
import { discordSince } from '../profile'
import { ErrorText, Muted } from '../ui'
import type { NavigationProp } from '@react-navigation/core'
import type { AppUser } from '../api'

const { Stack, TableRow, TableRowGroup, Text, TextInput } = Design
const { colors } = Tokens.default

const Snowflake = /^\d{17,20}$/

const useStyles = Design.createStyles({
    filters: { flexDirection: 'row', gap: 8 },
    filter: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 999,
        overflow: 'hidden',
        backgroundColor: colors.BACKGROUND_MOD_SUBTLE,
    },
    active: { backgroundColor: colors.BACKGROUND_MOD_STRONG },
})

const Ripple = { borderless: false }

function Filter({
    icon,
    label,
    active,
    onPress,
}: {
    icon: string
    label: string
    active: boolean
    onPress: () => void
}) {
    const styles = useStyles()
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            android_ripple={Ripple}
            style={[styles.filter, active && styles.active]}
            onPress={onPress}
        >
            <AssetIcon
                name={icon}
                size={16}
                tone={active ? 'brand' : 'default'}
            />
            <Text
                variant="text-sm/semibold"
                color={active ? 'text-strong' : 'text-muted'}
            >
                {label}
            </Text>
        </Pressable>
    )
}

function UserCard({
    user,
    onOpen,
}: {
    user: AppUser
    onOpen: (id: string) => void
}) {
    const since = discordSince(user.userId)
    const profile = useMemo(() => withKnown(user.userId, user), [user])
    return (
        <ProfileCard
            userId={user.userId}
            profile={profile}
            accessory={
                user.role ? (
                    <Chip
                        icon={roleIcon(user.role)}
                        label={roleLabel(user.role)}
                        tone="brand"
                    />
                ) : undefined
            }
            onPress={() => onOpen(user.userId)}
        >
            {user.premium.length > 0 && (
                <ChipRow>
                    {user.premium.map(source => (
                        <Chip
                            key={source}
                            icon={sourceIcon(source)}
                            label={`Premium: ${sourceLabel(source).toLowerCase()}`}
                            tone="brand"
                        />
                    ))}
                </ChipRow>
            )}
            <ChipRow>
                <Chip
                    icon="ClockIcon"
                    label={seenText(user.lastSeen, Date.now())}
                />
                {user.version && (
                    <Chip
                        icon="MobilePhoneIcon"
                        label={`HueCord ${user.version}`}
                    />
                )}
                {since && (
                    <Chip
                        icon="CalendarIcon"
                        label={`No Discord desde ${since}`}
                    />
                )}
            </ChipRow>
        </ProfileCard>
    )
}

export default function UsersScreen() {
    const styles = useStyles()
    const navigation = useNavigation<NavigationProp<any>>()
    const { bottom } = ReactNativeSafeAreaContext.useSafeAreaInsets()
    const { panel, session } = usePanel()
    const [search, setSearch] = useState('')
    const [premium, setPremium] = useState(false)
    const [users, setUsers] = useState<AppUser[]>([])
    const [total, setTotal] = useState<number | null>(null)
    const [loading, setLoading] = useState<null | 'list' | 'more'>(null)
    const [error, setError] = useState<string | null>(null)
    const query = useDebounced(search.trim(), 400)
    const run = useRef(0)

    const userId = session?.userId
    const load = useCallback(
        async (offset: number) => {
            if (!panel) return
            const id = ++run.current
            setLoading(offset ? 'more' : 'list')
            setError(null)
            try {
                const page = await panel.users({
                    search: query,
                    premium,
                    offset,
                })
                if (id !== run.current) return
                setUsers(current => {
                    if (!offset) return page.users
                    const known = new Set(current.map(user => user.userId))
                    return [
                        ...current,
                        ...page.users.filter(user => !known.has(user.userId)),
                    ]
                })
                setTotal(
                    page.users.length || !offset
                        ? page.total
                        : Math.min(page.total, offset),
                )
            } catch (failure) {
                if (id !== run.current) return
                setError(errorText(failure))
                expireOn401(failure, userId)
            } finally {
                if (id === run.current) setLoading(null)
            }
        },
        [panel, query, premium, userId],
    )

    useEffect(() => {
        void load(0)
    }, [load])

    const open = useCallback(
        (id: string) =>
            navigation.navigate(RouteNames[Setting.AdminUser], { userId: id }),
        [navigation],
    )

    const loadMore = () => {
        if (!loading && !error && total !== null && users.length < total)
            void load(users.length)
    }

    return (
        <FlatList
            data={users}
            keyExtractor={user => user.userId}
            renderItem={({ item }) => <UserCard user={item} onOpen={open} />}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
                padding: PageSpacing,
                paddingBottom: PageSpacing + bottom,
                gap: 12,
            }}
            onEndReached={loadMore}
            onEndReachedThreshold={1}
            refreshControl={
                <RefreshControl
                    refreshing={loading === 'list'}
                    onRefresh={() => void load(0)}
                />
            }
            ListHeaderComponent={
                <Stack spacing={12}>
                    <TextInput
                        placeholder="Nome ou ID do Discord"
                        value={search}
                        onChange={setSearch}
                        isClearable
                        onClear={() => setSearch('')}
                    />
                    <View style={styles.filters}>
                        <Filter
                            icon="GroupIcon"
                            label="Todos"
                            active={!premium}
                            onPress={() => setPremium(false)}
                        />
                        <Filter
                            icon="NitroWheelIcon"
                            label="Com Premium"
                            active={premium}
                            onPress={() => setPremium(true)}
                        />
                    </View>
                    {Snowflake.test(query) && (
                        <TableRowGroup>
                            <TableRow
                                icon={<TableRowAssetIcon name="IdIcon" />}
                                label={`Abrir a conta ${query}`}
                                subLabel="Mesmo que ela nunca tenha aberto o HueCord"
                                arrow
                                onPress={() => open(query)}
                            />
                        </TableRowGroup>
                    )}
                    {error && <ErrorText>{error}</ErrorText>}
                    {total !== null && (
                        <Muted>
                            {total === 0
                                ? 'Nenhuma conta encontrada.'
                                : `${total} ${total === 1 ? 'conta' : 'contas'}`}
                        </Muted>
                    )}
                </Stack>
            }
        />
    )
}
