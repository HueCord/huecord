import { callNativeMethodSync } from '@huecord/modules/native'

export function reloadApp() {
    callNativeMethodSync('huecord.app.reload', [])
}

declare module '@huecord/modules/native' {
    interface NativeMethods {
        'huecord.app.reload': [[], null]
    }
}
