// Initialize init libraries
import '@huecord/react/init'
import '@huecord/json-storage/init'

import { onRunApplication } from '@huecord/react/native'
import { onError } from '~index'

const unsub = onRunApplication(() => {
    unsub()

    try {
        // @as-require
        import('./start')
    } catch (e) {
        onError(e)
    }
})

// Run all init plugins
// @as-require
import '~/plugins/init'
// @as-require
import '@huecord/plugins/init'
