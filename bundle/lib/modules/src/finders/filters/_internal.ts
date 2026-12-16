export const NamespaceOnlyMark = Symbol('huecord.namespaceOnly')

export interface MaybeNamespaceOnly {
    [NamespaceOnlyMark]?: true
}
