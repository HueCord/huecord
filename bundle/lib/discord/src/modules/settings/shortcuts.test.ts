import { expect, test, vi } from 'vitest'
import {
    addSettingsShortcut,
    getSettingsShortcuts,
    subscribeSettingsShortcuts,
} from './shortcuts'

const shortcut = { id: 'a', icon: 'AIcon', label: 'A', route: 'Tela A' }

test('adiciona, avisa e remove só o próprio atalho', () => {
    const listener = vi.fn()
    const unsubscribe = subscribeSettingsShortcuts(listener)
    const removeOld = addSettingsShortcut(shortcut)
    const newer = { ...shortcut, label: 'B' }
    const removeNew = addSettingsShortcut(newer)
    expect(getSettingsShortcuts()).toEqual([newer])
    removeOld()
    expect(getSettingsShortcuts()).toEqual([newer])
    removeNew()
    expect(getSettingsShortcuts()).toEqual([])
    expect(listener).toHaveBeenCalledTimes(3)
    unsubscribe()
})
