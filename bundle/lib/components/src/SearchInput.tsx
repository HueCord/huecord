import { Design } from '@huecord/discord/design'
import { lookupGeneratedIconComponent } from '@huecord/utils/discord'
import type { DiscordModules } from '@huecord/discord/types'

const MagnifyingGlassIcon = lookupGeneratedIconComponent('MagnifyingGlassIcon')

export default function SearchInput(
    props: DiscordModules.Components.TextInputProps,
) {
    return (
        <Design.TextInput
            leadingIcon={MagnifyingGlassIcon}
            placeholder="Pesquisar"
            returnKeyType="search"
            size="md"
            {...props}
        />
    )
}
