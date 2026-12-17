import { getAssetIdByName } from '@huecord/assets'
import { styles } from '@huecord/components/_'
import FormSwitch from '@huecord/components/FormSwitch'
import { Tokens } from '@huecord/discord/common/tokens'
import { Design } from '@huecord/discord/design'
import {
    getInternalPluginMeta,
    isPluginEnabled,
    isPluginErrored,
    isPluginEssential,
    isPluginFailed,
    isPluginPendingReload,
    isPluginPendingUpdate,
    isPluginStarted,
    isPluginStopped,
} from '@huecord/plugins/_'
import {
    usePluginEnabledInActiveSlot,
    usePluginFlags,
    usePluginSource,
    usePluginStatus,
} from '@huecord/plugins/_/react'
import { parsePluginContributor } from '@huecord/plugins/utils'
import { memo, useCallback, useMemo, useState } from 'react'
import { Image, Pressable, View } from 'react-native'
import { handleDisablePlugin, handleEnablePlugin } from '../utils/actions'
import { openPluginSettings, showErrorToast } from '../utils/alerts'
import { usePluginToggleBusy } from '../utils/busy'
import { hasSettings } from '../utils/knownSettings'
import {
    showBrowsePluginActionSheet,
    showPluginContributorsActionSheet,
    showPluginOptionsActionSheet,
} from '../utils/sheets'
import { messageOf, pluralize } from '../utils/strings'
import Pill from './Pill'
import { PluginIcon } from './PluginIcon'
import { PluginTooltip, usePluginTooltip } from './TooltipProvider'
import type { AnyPlugin, InternalPluginMeta } from '@huecord/plugins/_'
import type { ReactNode } from 'react'
import type { PluginRef } from '../utils/repos'
import type { BrowseEntry } from './PluginList'

const { Card, Text, Stack, IconButton, Button, createStyles } = Design

const SettingsIcon = getAssetIdByName('SettingsIcon', 'png')!
const DownloadIcon = getAssetIdByName('DownloadIcon', 'png')!

export const PLUGIN_CARD_ESTIMATED_SIZE = 116

export const PLUGIN_CARD_HALF_GUTTER = 6

export interface PluginInfoData {
    name: string
    description: string
    icon?: string | null
    version?: string
    size?: string
    repository?: string
    onPressVersion?: () => void
    onPressRepository?: () => void
}

export interface PluginInfoProps {
    info: PluginInfoData
    author?: ReactNode
    extraInfo?: ReactNode
    actions?: ReactNode
    footer?: ReactNode
    aligned?: boolean
}

export interface PluginCardProps
    extends Omit<PluginInfoProps, 'author' | 'aligned'> {
    onPress?: () => void
    accessibilityHint?: string
}

const CardRipple = { borderless: false }

export const PluginCard = memo(function PluginCard({
    onPress,
    accessibilityHint,
    ...props
}: PluginCardProps) {
    const styles_ = usePluginCardStyles()
    const info = <PluginInfo {...props} aligned />

    return (
        <Card style={[styles_.card, styles.grow]}>
            {onPress ? (
                <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={props.info.name}
                    accessibilityHint={accessibilityHint}
                    android_ripple={CardRipple}
                    style={[styles_.cardContent, styles.grow]}
                    onPress={onPress}
                >
                    {info}
                </Pressable>
            ) : (
                <View style={[styles_.cardContent, styles.grow]}>{info}</View>
            )}
        </Card>
    )
})

export const PluginInfoStatusIcon = memo(function PluginInfoStatusIcon({
    plugin,
}: {
    plugin: AnyPlugin
}) {
    const styles_ = usePluginCardStyles()
    const meta = getInternalPluginMeta(plugin)

    usePluginFlags(plugin)
    usePluginStatus(plugin)
    usePluginSource(plugin)

    const icons = [
        {
            key: 'reload',
            text: 'Este plugin precisa recarregar para aplicar as alterações.',
            condition: isPluginPendingReload(plugin),
            source: getAssetIdByName('RetryIcon')!,
            extraStyles: [],
        },
        {
            key: 'update',
            text: 'Este plugin precisa recarregar para aplicar uma atualização.',
            condition: isPluginPendingUpdate(plugin),
            source: getAssetIdByName('RefreshIcon')!,
            extraStyles: [],
        },
        {
            key: 'updatePaused',
            text: 'As atualizações deste plugin estão pausadas.',
            condition: meta.source?.held === true,
            source: getAssetIdByName('PauseIcon')!,
            extraStyles: [styles_.iconWarning],
        },
        {
            key: 'error',
            text: 'Este plugin tem um erro.',
            condition: isPluginErrored(plugin) || isPluginFailed(plugin),
            source: getAssetIdByName('CircleErrorIcon')!,
            extraStyles: [styles_.iconError],
        },
        {
            key: 'stopped',
            text: 'Este plugin está parado.',
            condition: isPluginEnabled(plugin) && isPluginStopped(plugin),
            source: getAssetIdByName('HandRequestSpeakIcon')!,
            extraStyles: [styles_.iconWarning],
        },
    ].filter(it => it.condition)

    return icons.map(icon => (
        <Image
            key={icon.key}
            source={icon.source}
            style={[styles_.icon, ...icon.extraStyles]}
        />
    ))
})

const GlobeEarthIcon = getAssetIdByName('GlobeEarthIcon', 'png')!

const AuthorRipple = { borderless: false }

const PluginAuthorContributorNamesBreakLengthThreshold = 24
const PluginAuthorMaxContributorNamesLength = 36

export const PluginAuthor = memo(function PluginAuthor({
    pluginName,
    author,
    contributors: rawContributors = [],
}: {
    pluginName: string
    author: string
    contributors?: string[]
}) {
    const styles_ = usePluginCardStyles()
    const parsed = parsePluginContributor(author)

    if (
        !parsed ||
        !(parsed.ids.length || parsed.links.length || rawContributors.length)
    )
        return (
            <Text
                color="text-subtle"
                style={styles_.author}
                variant="heading-md/medium"
            >
                {parsed?.name ?? author}
            </Text>
        )

    const count = rawContributors.length
    const contributors = rawContributors
        .map(c => parsePluginContributor(c))
        .filter(x => !!x)

    let contributorNames = ''
    let namesShown = 0

    while (namesShown < contributors.length) {
        const newNames =
            namesShown === 0
                ? contributors[namesShown].name
                : `${contributorNames}, ${contributors[namesShown].name}`
        if (
            newNames.length <= PluginAuthorContributorNamesBreakLengthThreshold
        ) {
            contributorNames = newNames
            namesShown++
        } else {
            if (
                namesShown === contributors.length - 1 &&
                newNames.length <= PluginAuthorMaxContributorNamesLength
            ) {
                contributorNames = newNames
                namesShown++
            }

            break
        }
    }

    const contributorsLeft = contributors.length - namesShown

    return (
        <Pressable
            accessibilityRole="button"
            accessibilityHint="Mostra os contatos do autor e dos colaboradores"
            android_ripple={AuthorRipple}
            style={styles_.author}
            onPress={() =>
                showPluginContributorsActionSheet({
                    pluginName,
                    author,
                    contributors: rawContributors,
                })
            }
        >
            <Text
                variant="heading-md/medium"
                style={styles_.authorClickableText}
            >
                {parsed.name}
                {count
                    ? contributorNames
                        ? `, ${contributorNames}` +
                          (contributorsLeft
                              ? `, ${pluralize(contributorsLeft, 'colaborador', 'colaboradores')}`
                              : '')
                        : `, ${pluralize(count, 'colaborador', 'colaboradores')}`
                    : ''}
            </Text>
        </Pressable>
    )
})

export const PluginInfo = memo(function PluginInfo({
    info: {
        name,
        description,
        icon,
        version,
        size,
        repository,
        onPressVersion,
        onPressRepository,
    },
    author,
    extraInfo,
    actions,
    footer,
    aligned,
}: PluginInfoProps) {
    const styles_ = usePluginCardStyles()

    return (
        <Stack spacing={6}>
            <Stack
                direction="horizontal"
                style={[styles.grow, styles_.topContainer]}
            >
                <Stack
                    direction="horizontal"
                    spacing={8}
                    style={[styles_.topContainer, styles.flex]}
                >
                    <PluginIcon icon={icon ?? undefined} />
                    <Text
                        variant="heading-lg/semibold"
                        color="text-strong"
                        textBreakStrategy="balanced"
                        style={styles.flex}
                    >
                        {name}
                    </Text>
                </Stack>
                {extraInfo}
                {size &&
                    (onPressVersion ? (
                        <Pill
                            label={version ? `${version} \u2022 ${size}` : size}
                            accessibilityLabel={`Mudar a versão de ${name}`}
                            onPress={onPressVersion}
                        />
                    ) : (
                        <Text color="text-subtle" variant="text-sm/medium">
                            {version ? `${version} \u2022 ${size}` : size}
                        </Text>
                    ))}
                {actions}
            </Stack>
            <Stack
                spacing={4}
                style={[aligned && styles_.alignedContainer, styles.grow]}
            >
                {author ? (
                    <Stack
                        direction="horizontal"
                        spacing={0}
                        align="baseline"
                        style={[styles_.byline, styles.grow]}
                    >
                        <Text color="text-subtle" variant="heading-md/medium">
                            por{' '}
                        </Text>
                        {author}
                        {version && !size ? (
                            <Text
                                color="text-subtle"
                                variant="heading-md/medium"
                            >
                                {` \u2022 ${version}`}
                            </Text>
                        ) : null}
                    </Stack>
                ) : (
                    version &&
                    !size && (
                        <Text color="text-subtle" variant="heading-md/medium">
                            {version}
                        </Text>
                    )
                )}
                {repository &&
                    (onPressRepository ? (
                        <View style={styles_.pillRow}>
                            <Pill
                                label={repository}
                                icon={GlobeEarthIcon}
                                accessibilityLabel={`Mudar o repositório de ${name}`}
                                onPress={onPressRepository}
                            />
                        </View>
                    ) : (
                        <Stack
                            direction="horizontal"
                            spacing={4}
                            align="center"
                        >
                            <Image
                                source={GlobeEarthIcon}
                                style={styles_.repositoryIcon}
                            />
                            <Text
                                color="text-subtle"
                                variant="text-sm/medium"
                                lineClamp={1}
                            >
                                {repository}
                            </Text>
                        </Stack>
                    ))}
                {Boolean(description) && (
                    <Text style={styles.grow} variant="text-md/medium">
                        {description}
                    </Text>
                )}
                {footer}
            </Stack>
        </Stack>
    )
})

export const InstalledPluginCard = memo(function InstalledPluginCard({
    plugin,
    meta,
}: {
    plugin: AnyPlugin
    meta: InternalPluginMeta
}) {
    const savedEnabled = usePluginEnabledInActiveSlot(plugin)

    const {
        manifest: { name, description, icon },
    } = plugin

    const info = useMemo(
        () => ({ name, description, icon }),
        [name, description, icon],
    )

    usePluginFlags(plugin)
    usePluginStatus(plugin)

    const essential = isPluginEssential(meta)
    const started = isPluginStarted(plugin)
    const pendingUpdate = isPluginPendingUpdate(plugin)

    const toggleDisabled = essential || pendingUpdate

    const [settingsRef, showStartTooltip] = usePluginTooltip(
        PluginTooltip.Start,
    )

    const [switchRef, showToggleTooltip] = usePluginTooltip(
        essential ? PluginTooltip.Essential : PluginTooltip.PendingUpdate,
    )

    return (
        <PluginCard
            info={info}
            extraInfo={<PluginInfoStatusIcon plugin={plugin} />}
            accessibilityHint="Abre as opções do plugin"
            onPress={() => {
                showPluginOptionsActionSheet(plugin)
            }}
            actions={
                <>
                    {hasSettings(plugin) && (
                        <Pressable
                            onPress={() => {
                                if (!started) showStartTooltip()
                            }}
                        >
                            <IconButton
                                key={started ? 'started' : 'stopped'}
                                ref={settingsRef}
                                size="sm"
                                variant="secondary"
                                icon={SettingsIcon}
                                disabled={!started}
                                onPress={() => {
                                    openPluginSettings(plugin)
                                }}
                            />
                        </Pressable>
                    )}
                    <Pressable
                        onPress={() => {
                            if (toggleDisabled) showToggleTooltip()
                        }}
                        ref={switchRef}
                    >
                        <InstalledPluginSwitch
                            plugin={plugin}
                            enabled={savedEnabled}
                            toggleDisabled={toggleDisabled}
                        />
                    </Pressable>
                </>
            }
        />
    )
})

export const InstalledPluginSwitch = memo(function InstalledPluginSwitch({
    plugin,
    enabled,
    toggleDisabled,
}: {
    plugin: AnyPlugin
    enabled: boolean
    toggleDisabled: boolean
}) {
    const busy = usePluginToggleBusy(plugin.manifest.id)
    return (
        <FormSwitch
            key={plugin.manifest.id}
            disabled={toggleDisabled || busy}
            onValueChange={enabled => {
                ;(enabled
                    ? handleEnablePlugin(plugin)
                    : handleDisablePlugin(plugin)
                ).catch(e => showErrorToast(messageOf(e), 'TOGGLE_ERROR'))
            }}
            value={enabled}
        />
    )
})

export const BrowsePluginCard = memo(function BrowsePluginCard({
    entry,
    onInstall,
}: {
    entry: BrowseEntry
    onInstall: (id: string, repo: string, ref: PluginRef) => Promise<unknown>
}) {
    const [installing, setInstalling] = useState(false)
    const { listing } = entry

    const install = useCallback(
        (repo: string, ref: PluginRef) => {
            setInstalling(true)
            onInstall(listing.id, repo, ref).finally(() => setInstalling(false))
        },
        [onInstall, listing.id],
    )

    const showSheet = () => {
        showBrowsePluginActionSheet({ entry, onInstall: install })
    }

    return (
        <PluginCard
            info={listing}
            accessibilityHint="Abre as opções de instalação"
            onPress={showSheet}
            actions={
                <Button
                    size="sm"
                    text="Instalar"
                    icon={DownloadIcon}
                    loading={installing}
                    disabled={installing}
                    accessibilityHint="Pressione e segure para ver as opções de instalação"
                    onPress={() =>
                        install(entry.repoUrl, {
                            type: 'channel',
                            channel: entry.channel,
                            compatible: true,
                        })
                    }
                    onLongPress={showSheet}
                />
            }
        />
    )
})

const usePluginCardStyles = createStyles({
    card: {
        padding: 0,
        margin: PLUGIN_CARD_HALF_GUTTER,
        overflow: 'hidden',
    },
    cardContent: {
        paddingVertical: 12,
        paddingHorizontal: 12,
        gap: 4,
    },
    topContainer: {
        alignItems: 'center',
    },
    alignedContainer: {
        paddingLeft: 28,
    },
    byline: {
        flexWrap: 'wrap',
    },
    author: {
        flexShrink: 1,
    },
    authorClickableText: {
        color: Tokens.default.colors.TEXT_BRAND,
        fontWeight: 'bold',
    },
    icon: {
        tintColor: Tokens.default.colors.TEXT_BRAND,
        width: 20,
        height: 20,
    },
    iconWarning: {
        tintColor: Tokens.default.colors.TEXT_FEEDBACK_WARNING,
    },
    iconError: {
        tintColor: Tokens.default.colors.TEXT_FEEDBACK_CRITICAL,
    },
    repositoryIcon: {
        tintColor: Tokens.default.colors.TEXT_MUTED,
        width: 14,
        height: 14,
    },
    pillRow: {
        flexDirection: 'row',
    },
})
