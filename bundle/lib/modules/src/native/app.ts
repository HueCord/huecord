import { callNativeMethodSync } from '@huecord/modules/native'

export function reloadApp() {
    callNativeMethodSync('huecord.app.reload', [])
}

export function openManager(): boolean {
    try {
        return callNativeMethodSync('huecord.app.openManager', []) === true
    } catch {
        return false
    }
}

declare module '@huecord/modules/native' {
    interface NativeMethods {
        'huecord.app.reload': [[], null]
        'huecord.app.openManager': [[], boolean]
    }
}
