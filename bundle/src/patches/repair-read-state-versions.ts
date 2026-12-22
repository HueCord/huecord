import { getModuleWithImportedPath } from '@huecord/discord/utils/modules/finders'
import { instead } from '@huecord/patcher'
import { repairVersions } from '../plugins/start/notices/versions'
import type { CachedVersions } from '../plugins/start/notices/versions'

interface VersionsModule {
    default: {
        getCommittedVersions(): Promise<CachedVersions | undefined>
    }
}

getModuleWithImportedPath<VersionsModule>(
    'modules/app_database/modules/NonGuildVersions.tsx',
    ({ default: versions }) => {
        if (!versions?.getCommittedVersions) return
        instead(versions, 'getCommittedVersions', async (args, original) => {
            const committed = await Reflect.apply(original, versions, args)
            try {
                return repairVersions(committed)
            } catch {
                return committed
            }
        })
    },
)
