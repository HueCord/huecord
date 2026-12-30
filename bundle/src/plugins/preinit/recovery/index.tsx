import defer * as Actions from '@huecord/discord/actions'
import { onFluxEventDispatched } from '@huecord/discord/flux'
import { withName } from '@huecord/modules/finders/filters'
import { callNativeMethod } from '@huecord/modules/native'
import { isDefaultsOnlyBoot, registerInternalPlugin } from '@huecord/plugins/_'
import { onRunApplicationFinished } from '@huecord/react/native'
import { asap } from '@huecord/utils/callback'
import { getErrorStack } from '@huecord/utils/error'
import { lazyModule } from '@huecord/utils/modules/lazy'
import { AppState } from 'react-native'
import { FullVersion } from '~constants'
import { cache as assetsCache } from '../../../../lib/assets/src/caches'
import { cache as modulesCache } from '../../../../lib/modules/src/caches'
import { mErrorChain } from '../../../../lib/modules/src/metro/runtime'
import defer * as Alerts from './components/alerts'
import defer * as ErrorBoundaryScreen from './components/ErrorBoundaryScreen'
import manifest from './manifest.json'
import type { Component, ReactNode } from 'react'

registerInternalPlugin(manifest, {
    preInit({ cleanup }) {
        cleanup(freezeDetectionService())
    },
    start({ cleanup }) {
        // @as-require
        import('./settings')

        cleanup(errorBoundaryService())

        asap(() => {
            if (isDefaultsOnlyBoot) {
                Actions.AlertActionCreators.openAlert(
                    'huecord-recovery',
                    <Alerts.RecoveryModal />,
                )
            }

            if (assetsCache.outdated || modulesCache.outdated) {
                Actions.AlertActionCreators.openAlert(
                    'huecord-loader-outdated',
                    <Alerts.LoaderOutdatedModal />,
                )
            }
        })
    },
})

const FreezeDetectionTimeout = 5000

function freezeDetectionService() {
    let currentId: number | undefined
    let cleared = false

    let sub: { remove(): void } | undefined
    const unsubFlux: Array<() => void> = []

    const setTimer = () => {
        onRunApplicationFinished(() => {
            if (cleared) return
            if (currentId !== undefined) clearTimeout(currentId)

            currentId = setTimeout(() => {
                currentId = undefined

                if (AppState.currentState !== 'active') return

                try {
                    let text =
                        'O app não conseguiu iniciar. Provavelmente a causa é um plugin.\n\n' +
                        'Você pode abrir o modo de recuperação no menu de recuperação.'

                    if (mErrorChain.length > 0) {
                        text += `\n\nCadeia de módulos com erro: ${mErrorChain.map(([id]) => id).join(', ')}`
                        text += `\n\nPilhas:\n\n${mErrorChain.map(([id, stack]) => `[${id}] ${getErrorStack(stack)}`).join('\n\n')}`
                    } else {
                        text += '\n\nNenhum módulo com erro foi detectado.'
                    }

                    callNativeMethod('huecord.alertError', [text, FullVersion])
                } catch (e) {
                    console.error(
                        'Failed to call native method "huecord.alertError":',
                        e,
                    )
                }
            }, FreezeDetectionTimeout)
        })
    }

    const clear = <T,>(e?: T) => {
        cleared = true

        if (currentId !== undefined) {
            clearTimeout(currentId)
            currentId = undefined
        }

        sub?.remove()
        for (const unsub of unsubFlux.splice(0)) unsub()

        return e
    }

    unsubFlux.push(
        onFluxEventDispatched('APP_STATE_UPDATE', clear),
        onFluxEventDispatched('SET_NATIVE_PERMISSION', clear),
    )
    if (cleared) {
        clear()
        return clear
    }

    sub = AppState.addEventListener('change', state => {
        if (state === 'active') setTimer()
        else if (currentId !== undefined) {
            clearTimeout(currentId)
            currentId = undefined
        }
    })

    if (AppState.currentState === 'active') setTimer()

    return clear
}

function errorBoundaryService() {
    return lazyModule(withName<typeof DiscordErrorBoundary>('ErrorBoundary'))
        .prop('prototype')
        .instead('render', function (this: DiscordErrorBoundary) {
            if (this.state.error)
                return (
                    <ErrorBoundaryScreen.default
                        error={this.state.error}
                        reload={this.handleReload.bind(this)}
                        rerender={() => {
                            this.setState({
                                error: null,
                                info: null,
                            })
                        }}
                    />
                )

            return this.props.children
        })
}

declare class DiscordErrorBoundary extends Component<
    { children: ReactNode },
    {
        error: (Error & { componentStack?: string }) | unknown | null
        info: { componentStack?: string } | null
    }
> {
    render(this: DiscordErrorBoundary): ReactNode
    discordErrorsSet: boolean
    handleReload(): void
}
