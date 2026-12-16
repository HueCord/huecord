export const nativeCalls: [name: string, args: unknown[]][] = []

export function callNativeMethodSync(name: string, args: unknown[]) {
    nativeCalls.push([name, args])
    if (name === 'huecord.caches.modules.read')
        return { blacklist: [], finds: {}, version: 3 }
    return null
}

export async function callNativeMethod(name: string, args: unknown[]) {
    nativeCalls.push([name, args])
    return null
}
