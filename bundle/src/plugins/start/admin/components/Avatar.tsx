import { useEffect, useState } from 'react'
import { Image } from 'react-native'
import { avatarUrl } from '../profile'

export default function Avatar({
    userId,
    avatar,
    size = 32,
}: {
    userId: string
    avatar?: string | null
    size?: number
}) {
    const [failed, setFailed] = useState(false)
    // biome-ignore lint/correctness/useExhaustiveDependencies: a new avatar deserves a new attempt
    useEffect(() => setFailed(false), [userId, avatar])
    return (
        <Image
            source={{ uri: avatarUrl(userId, failed ? null : avatar) }}
            style={{ width: size, height: size, borderRadius: size / 2 }}
            onError={() => setFailed(true)}
        />
    )
}
