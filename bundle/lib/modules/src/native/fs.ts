import {
    callNativeMethod,
    callNativeMethodSync,
} from '@huecord/modules/native'

export function readFile(path: string) {
    return callNativeMethod('huecord.fs.read', [path])
}

export function writeFile(path: string, data: string) {
    return callNativeMethod('huecord.fs.write', [path, data])
}

export function exists(path: string) {
    return callNativeMethod('huecord.fs.exists', [path])
}

export function rm(path: string) {
    return callNativeMethod('huecord.fs.delete', [path])
}

export function existsSync(path: string) {
    return callNativeMethodSync('huecord.fs.exists', [path])
}

export function readFileSync(path: string) {
    return callNativeMethodSync('huecord.fs.read', [path])
}

export function writeFileSync(path: string, data: string) {
    return callNativeMethodSync('huecord.fs.write', [path, data])
}

export function rmSync(path: string) {
    return callNativeMethodSync('huecord.fs.delete', [path])
}

export function deleteFileSync(path: string) {
    return callNativeMethodSync('huecord.fs.delete', [path])
}

export function getConstants() {
    return callNativeMethodSync('huecord.fs.getConstants', [])
}

declare module '@huecord/modules/native' {
    export interface NativeMethods {
        'huecord.fs.getConstants': [
            [],
            {
                data: string
                files: string
                cache: string
            },
        ]
        'huecord.fs.read': [[path: string], string]
        'huecord.fs.write': [[path: string, data: string], void]
        'huecord.fs.exists': [[path: string], boolean]
        'huecord.fs.delete': [[path: string], boolean]
    }
}
