export interface SettingsShortcut {
    id: string
    icon: string
    label: string
    route: string
    order?: number
}

const listeners = new Set<() => void>()
let shortcuts: readonly SettingsShortcut[] = []

function update(next: readonly SettingsShortcut[]) {
    shortcuts = next
    for (const listener of listeners) listener()
}

export function addSettingsShortcut(shortcut: SettingsShortcut) {
    update([...shortcuts.filter(({ id }) => id !== shortcut.id), shortcut])
    return () => {
        if (shortcuts.includes(shortcut))
            update(shortcuts.filter(other => other !== shortcut))
    }
}

export const getSettingsShortcuts = () => shortcuts

export function subscribeSettingsShortcuts(listener: () => void) {
    listeners.add(listener)
    return () => {
        listeners.delete(listener)
    }
}
