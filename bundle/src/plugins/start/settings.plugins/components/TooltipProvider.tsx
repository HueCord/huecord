import { Design } from '@huecord/discord/design'
import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useRef,
    useState,
} from 'react'
import {
    ClickOutsideProvider,
    useClickOutside,
} from 'react-native-click-outside'
import type { View } from 'react-native'

const { useTooltip } = Design

export const PluginTooltip = {
    Start: 'start',
    Essential: 'essential',
    PendingUpdate: 'pendingUpdate',
    ControlBlocked: 'controlBlocked',
} as const

export type PluginTooltip = (typeof PluginTooltip)[keyof typeof PluginTooltip]

const Labels: Record<PluginTooltip, string> = {
    [PluginTooltip.Start]: 'Plugin must be started first',
    [PluginTooltip.Essential]: 'Plugin needed for HueCord to function properly',
    [PluginTooltip.PendingUpdate]:
        'Plugin has a pending update, reload to apply it',
    [PluginTooltip.ControlBlocked]:
        'Plugin is pending a reload, or is currently being started/stopped',
}

interface PluginTooltipsContextValue {
    show: (tooltip: PluginTooltip, target: View | null) => void
    hide: () => void
}

const PluginTooltipsContext = createContext<PluginTooltipsContextValue | null>(
    null,
)

export default function PluginTooltipsProvider({
    children,
}: {
    children: React.ReactNode
}) {
    const [visible, setVisible] = useState<PluginTooltip | null>(null)

    const enableTarget = useRef<View | null>(null)
    const essentialTarget = useRef<View | null>(null)
    const pendingUpdateTarget = useRef<View | null>(null)
    const controlBlocked = useRef<View | null>(null)

    useTooltip(enableTarget, {
        label: Labels[PluginTooltip.Start],
        position: 'top',
        visible: visible === PluginTooltip.Start,
    })

    useTooltip(essentialTarget, {
        label: Labels[PluginTooltip.Essential],
        position: 'top',
        visible: visible === PluginTooltip.Essential,
    })

    useTooltip(pendingUpdateTarget, {
        label: Labels[PluginTooltip.PendingUpdate],
        position: 'top',
        visible: visible === PluginTooltip.PendingUpdate,
    })

    useTooltip(controlBlocked, {
        label: Labels[PluginTooltip.ControlBlocked],
        position: 'top',
        visible: visible === PluginTooltip.ControlBlocked,
    })

    const value = useMemo<PluginTooltipsContextValue>(() => {
        const targets = {
            [PluginTooltip.Start]: enableTarget,
            [PluginTooltip.Essential]: essentialTarget,
            [PluginTooltip.PendingUpdate]: pendingUpdateTarget,
            [PluginTooltip.ControlBlocked]: controlBlocked,
        }

        return {
            show: (tooltip, target) => {
                targets[tooltip].current = target
                setVisible(tooltip)
            },
            hide: () => setVisible(null),
        }
    }, [])

    return (
        <ClickOutsideProvider>
            <PluginTooltipsContext.Provider value={value}>
                {children}
            </PluginTooltipsContext.Provider>
        </ClickOutsideProvider>
    )
}

export function usePluginTooltip(tooltip: PluginTooltip) {
    const context = useContext(PluginTooltipsContext)
    if (!context)
        throw new Error(
            'usePluginTooltip must be used within PluginTooltipsProvider',
        )

    const { show, hide } = context

    const ref = useClickOutside<View>(hide)

    const showTooltip = useCallback(() => {
        requestAnimationFrame(() => {
            show(tooltip, ref.current)
        })
    }, [show, tooltip, ref])

    return [ref, showTooltip] as const
}

export function useHidePluginTooltips() {
    const context = useContext(PluginTooltipsContext)

    return useCallback(() => context?.hide(), [context])
}
