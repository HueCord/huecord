import { ToastActionCreators } from '@huecord/discord/actions'
import { getStore, Stores } from '@huecord/discord/flux'
import { withProps } from '@huecord/modules/finders/filters'
import { instead } from '@huecord/patcher'
import { registerInternalPlugin } from '@huecord/plugins/_'
import { lookupGeneratedIconComponent } from '@huecord/utils/discord'
import { lazyModule } from '@huecord/utils/modules/lazy'
import manifest from './manifest.json'
import type { DiscordModules } from '@huecord/discord/types'

registerInternalPlugin(manifest, {
    start({ cleanup, logger, plugin }) {
        const CircleInformationIcon = lookupGeneratedIconComponent(
            'CircleInformationIcon',
            'CircleInformationIcon-secondary',
            'CircleInformationIcon-primary',
        )

        const showToast = () =>
            ToastActionCreators.open('HUECORD_STAFF_SETTINGS_ACTION', {
                text: 'Saia das configurações para aplicar as alterações',
                icon: CircleInformationIcon,
            })

        function reset() {
            getStore<{
                initialize(): void
            }>('DeveloperExperimentStore', store => {
                logger.log(
                    'Reinitializing DeveloperExperimentStore to apply changes...',
                )

                const unpatch = instead(
                    Object,
                    'defineProperties',
                    args => args[0],
                )

                store.initialize()
                unpatch()
            })
        }

        cleanup(
            lazyModule(withProps('isStaffEnv')).use(UserStoreUtils => {
                logger.log('Patching UserStoreUtils...')

                const unpatch = instead(
                    UserStoreUtils,
                    'isStaffEnv',
                    ([user]) =>
                        user ===
                        (
                            Stores.UserStore as DiscordModules.Flux.Store<{
                                getCurrentUser(): unknown
                            }>
                        ).getCurrentUser(),
                )

                reset()
                if (plugin.startedLate) showToast()

                return () => {
                    unpatch()
                    reset()
                    showToast()
                }
            }),
        )
    },
})
