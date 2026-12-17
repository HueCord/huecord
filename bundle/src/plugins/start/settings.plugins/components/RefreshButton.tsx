import { getAssetIdByName } from '@huecord/assets'
import { Design } from '@huecord/discord/design'

const { Button } = Design

const RetryIcon = getAssetIdByName('RetryIcon', 'png')!

export default function RefreshButton({
    loading,
    onPress,
}: {
    loading: boolean
    onPress: () => void
}) {
    return (
        <Button
            size="sm"
            variant="secondary"
            icon={RetryIcon}
            text="Atualizar"
            loading={loading}
            disabled={loading}
            onPress={onPress}
        />
    )
}
