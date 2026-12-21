export const DiscordEpoch = 1420070400000

const TimestampShift = BigInt(22)
const Marker = (BigInt(31) << BigInt(17)) | (BigInt(31) << BigInt(12))
const SequenceMask = 0xfff

export function snowflakeAt(ms: number, sequence: number): string {
    const elapsed = BigInt(Math.max(0, Math.floor(ms) - DiscordEpoch))
    return (
        (elapsed << TimestampShift) |
        Marker |
        BigInt(sequence & SequenceMask)
    ).toString()
}

export function timestampOf(id: string): number {
    return Number(BigInt(id) >> TimestampShift) + DiscordEpoch
}
