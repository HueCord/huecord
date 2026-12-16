import { Design } from '@huecord/discord/design'
import { formatBytes } from '../utils/strings'
import type {
    RepoPluginListing,
    VersionCandidate,
} from '@huecord/plugins/_/repositories'

const { TableRadioGroup, TableRadioRow } = Design

export interface VersionConstraints {
    candidates: Record<string, VersionCandidate>
    reason: string
    nameOf: (id: string) => string
}

function describeVersion(
    version: string,
    fallback: string,
    constraints?: VersionConstraints,
) {
    if (!constraints) return fallback

    const broken = constraints.candidates[version]?.breaks
    if (!broken) return constraints.reason
    if (broken.length)
        return `Breaks ${broken.map(constraints.nameOf).join(', ')}`
    return fallback
}

const isUnavailable = (version: string, constraints?: VersionConstraints) =>
    Boolean(constraints && !(version in constraints.candidates))

export function RepositoryRadioGroup({
    title = 'Repository',
    repos,
    value,
    onChange,
    disabled,
}: {
    title?: string
    repos: {
        url: string
        name: string | null
        unavailable?: string
    }[]
    value: string | null
    onChange: (url: string) => void
    disabled?: boolean
}) {
    return (
        <TableRadioGroup
            title={title}
            value={value}
            onChange={(url: string | null) => {
                if (url && url !== value) onChange(url)
            }}
        >
            {repos.map(repo => (
                <TableRadioRow
                    key={repo.url}
                    label={repo.name ?? repo.url}
                    subLabel={
                        repo.unavailable ?? (repo.name ? repo.url : undefined)
                    }
                    value={repo.url}
                    disabled={disabled || Boolean(repo.unavailable)}
                />
            ))}
        </TableRadioGroup>
    )
}

export function ChannelRadioGroup({
    listing,
    value,
    onChange,
    disabled,
    constraints,
    compatible,
}: {
    listing: RepoPluginListing
    value: string | null
    onChange: (channel: string) => void
    disabled?: boolean
    constraints?: VersionConstraints
    compatible?: boolean
}) {
    return (
        <TableRadioGroup
            title={compatible ? 'Newest compatible' : 'Follow a channel'}
            description={
                compatible
                    ? 'Installs the newest version of the channel that works with your setup. Updates install automatically as the channel moves.'
                    : 'Installs exactly what the channel points to. Updates install automatically as the channel moves.'
            }
            value={value}
            onChange={(channel: string | null) => {
                if (channel && channel !== value) onChange(channel)
            }}
        >
            {Object.entries(listing.channels).map(([channel, version]) => (
                <TableRadioRow
                    key={channel}
                    label={channel}
                    subLabel={describeVersion(
                        version,
                        compatible ? `Up to v${version}` : `v${version}`,
                        constraints,
                    )}
                    value={channel}
                    disabled={disabled || isUnavailable(version, constraints)}
                />
            ))}
        </TableRadioGroup>
    )
}

export function VersionRadioGroup({
    listing,
    value,
    onChange,
    disabled,
    constraints,
}: {
    listing: RepoPluginListing
    value: string | null
    onChange: (version: string) => void
    disabled?: boolean
    constraints?: VersionConstraints
}) {
    return (
        <TableRadioGroup
            title="Stay on a version"
            description="Pauses updates for this plugin."
            value={value}
            onChange={(version: string | null) => {
                if (version && version !== value) onChange(version)
            }}
        >
            {listing.order.map(version => (
                <TableRadioRow
                    key={version}
                    label={`v${version}`}
                    subLabel={describeVersion(
                        version,
                        formatVersionDetails(listing, version),
                        constraints,
                    )}
                    value={version}
                    disabled={disabled || isUnavailable(version, constraints)}
                />
            ))}
        </TableRadioGroup>
    )
}

function formatVersionDetails(listing: RepoPluginListing, version: string) {
    const channels = Object.entries(listing.channels)
        .filter(([, target]) => target === version)
        .map(([channel]) => channel)

    return [...channels, formatBytes(listing.versions[version]!.size)].join(
        ' \u2022 ',
    )
}
