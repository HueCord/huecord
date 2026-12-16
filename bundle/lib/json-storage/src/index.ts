import {
    exists as fsExists,
    getConstants,
    readFile,
    rm,
    writeFile,
} from '@huecord/modules/native/fs'
import { pluginStorageDirFor } from '@huecord/plugins/constants'
import { getErrorStack } from '@huecord/utils/error'
import { cloneDeep, mergeDeep } from '@huecord/utils/object'
import type { AnyObject, DeepPartial, If } from '@huecord/utils/types'

export const pluginStoragePathFor = (id: string, file = 'storage.json') =>
    `${pluginStorageDirFor(id)}/${file}`

export type JsonStorageSubscription<T extends AnyObject = AnyObject> = (
    update: DeepPartial<T>,
    mode: (typeof JsonStorageUpdateMode)[keyof typeof JsonStorageUpdateMode],
) => void

export const JsonStorageUpdateMode = {
    Merge: 0,
    Replace: 1,
    Load: 2,
} as const

export function JsonStorage<T extends AnyObject>(
    this: JsonStorage<T>,
    path: string,
    options?: JsonStorageOptions<T>,
) {
    const fullPath = path.startsWith('/')
        ? path
        : `${getConstants().data}/${path}`

    const subscriptions = new Set<JsonStorageSubscription<T>>()

    this.loaded = false

    this.exists = () => fsExists(fullPath)
    this.delete = async function () {
        await rm(fullPath)
        const success = !(await this.exists())
        if (this.loaded && success) await this.get()
        return success
    }

    this.subscribe = callback => {
        subscriptions.add(callback)
        return () => subscriptions.delete(callback)
    }

    async function write(storage: JsonStorage<T>) {
        try {
            const contents = JSON.stringify(storage.cache)
            await writeFile(fullPath, contents)
        } catch (e) {
            nativeLoggingHook(
                `Failed to write storage (${fullPath}): ${getErrorStack(e)}`,
                2,
            )
        }
    }

    this.get = async function () {
        if (!(await this.exists())) {
            this.cache = cloneDeep(options?.default ?? {})
            await write(this)
            this.loaded = true
            return this.cache
        }

        const contents = await readFile(fullPath)
        if (contents) {
            this.loaded = true
            try {
                const cache = (this.cache = JSON.parse(contents))
                for (const sub of subscriptions)
                    sub(cache, JsonStorageUpdateMode.Load)
                return cache
            } catch (e) {
                nativeLoggingHook(
                    `Failed to parse storage (${fullPath}): ${getErrorStack(e)}`,
                    2,
                )
            }
        }
    }

    this.set = async function (value: any, replace?: boolean) {
        if (!this.cache) await this.get()
        if (replace) this.cache = value as T
        else mergeDeep(this.cache as T, value as DeepPartial<T>)

        await write(this)

        for (const sub of subscriptions)
            sub(
                value,
                replace
                    ? JsonStorageUpdateMode.Replace
                    : JsonStorageUpdateMode.Merge,
            )
    }

    if (options?.load) this.get()
}

JsonStorage.prototype.use = () => {
    throw new Error('JsonStorage#use can only be called after the init stage!')
}

export function getJsonStorage<T extends AnyObject = AnyObject>(
    path: string,
    options?: JsonStorageOptions<T>,
): JsonStorage<T> {
    const storage: JsonStorage<T> = Object.create(JsonStorage.prototype)
    JsonStorage.call(storage, path, options)

    return storage
}

export interface JsonStorageOptions<T extends AnyObject = AnyObject> {
    default?: T
    load?: boolean
}

export type UseJsonStorageFilter<T extends AnyObject = AnyObject> = (
    ...params: Parameters<JsonStorageSubscription<T>>
) => any

export interface JsonStorage<T extends AnyObject> {
    loaded: boolean
    cache?: T | AnyObject
    use(filter?: UseJsonStorageFilter<T>): T | undefined
    subscribe(callback: JsonStorageSubscription<T>): () => void
    get(): Promise<T>
    set(value: DeepPartial<T>): Promise<void>
    set<Replace extends boolean>(
        value: If<Replace, T, DeepPartial<T>>,
        replace: Replace,
    ): Promise<void>
    exists(): Promise<boolean>
    delete(): Promise<boolean>
}
