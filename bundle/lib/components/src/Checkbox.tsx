import { styles } from '@huecord/components/_'
import { Design } from '@huecord/discord/design'
import { View } from 'react-native'
import type { DiscordModules } from '@huecord/discord/types'
import type { ViewProps } from 'react-native'

type __TypeConflictCheck =
    Extract<
        keyof DiscordModules.Components.CheckboxProps,
        keyof ViewProps
    > extends never
        ? true
        : false

true satisfies __TypeConflictCheck

const { Checkbox: DiscordCheckbox } = Design

export default function Checkbox({
    disabled,
    ...rest
}: DiscordModules.Components.CheckboxProps & {
    disabled?: boolean
} & ViewProps) {
    return (
        <View
            style={disabled && styles.disabled}
            accessibilityRole="checkbox"
            aria-checked={rest.checked}
            {...rest}
        >
            <View style={styles.passthrough} aria-hidden>
                <DiscordCheckbox {...rest} />
            </View>
        </View>
    )
}
