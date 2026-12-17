import type { SettingsSection } from '@huecord/discord/modules/settings'

const HiddenSectionLabels = new Set(['Staff Settings'])
const HiddenSectionSettings = new Set([
    'SUPPORT',
    'UPLOAD_DEBUG_LOGS',
    'ACKNOWLEDGEMENTS',
    'SHOW_DEV_TOOLS',
    'DESIGN_SYSTEM',
])
const DeveloperSettings = new Set([
    'DEVICE_INFO',
    'CACHE_ACTIONS',
    'REACT_COMPILER',
])
const AppVersionSetting = 'APP_VERSION'

const isHidden = ({ label, settings }: SettingsSection) =>
    HiddenSectionLabels.has(label) ||
    settings.some(setting => HiddenSectionSettings.has(setting))

const isDeveloper = ({ settings }: SettingsSection) =>
    settings.includes(AppVersionSetting) &&
    settings.some(setting => DeveloperSettings.has(setting))

export function cleanSections(sections: SettingsSection[]): SettingsSection[] {
    return sections
        .filter(section => !isHidden(section))
        .map(section =>
            isDeveloper(section)
                ? { ...section, settings: [AppVersionSetting] }
                : section,
        )
}
