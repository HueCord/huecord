import { Design } from '@huecord/discord/design'
import { ReactNativeSafeAreaContext } from '@huecord/externals/react-native-safe-area-context'
import { PageSpacing, styles } from './_internal'
import type { DiscordModules } from '@huecord/discord/types'

export interface PageProps extends DiscordModules.Components.StackProps {
    inset?: boolean
}

export default function Page({ inset = true, style, ...props }: PageProps) {
    const { bottom } = ReactNativeSafeAreaContext.useSafeAreaInsets()

    return (
        <Design.Stack
            spacing={PageSpacing}
            {...props}
            style={[
                styles.grow,
                styles.pagePadding,
                inset && { paddingBottom: PageSpacing + bottom },
                style,
            ]}
        >
            {props.children}
        </Design.Stack>
    )
}
