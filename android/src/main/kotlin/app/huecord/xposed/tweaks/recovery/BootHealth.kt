package app.huecord.xposed.tweaks.recovery

import java.io.File

internal const val MAX_CRASHES = 3
internal const val MAX_HANGS = 2
internal const val HANG_TIMEOUT_MILLIS = 12_000L
internal const val ABANDON_THRESHOLD_MILLIS = 5_000L

internal enum class RecoveryReason(val message: String) {
    CRASH("O HueCord detectou falhas seguidas e foi iniciado no modo de recuperação."),
    HANG(
        "O Discord ficou travado ao abrir, então o HueCord foi iniciado sem os plugins.\n\n" +
            "Desative ou desinstale o plugin que você instalou por último e recarregue.",
    ),
}

internal class FailureCounter(private val file: File) {
    @get:Synchronized
    val count: Int
        get() = runCatching { file.readText().trim().toInt() }.getOrDefault(0).coerceAtLeast(0)

    @Synchronized
    fun set(value: Int) {
        if (file.isDirectory) file.deleteRecursively()
        file.parentFile?.mkdirs()
        file.writeText(value.toString())
    }

    fun increment() = set(count + 1)

    fun reset() = set(0)
}

internal fun recoveryReasonOf(crashes: Int, hangs: Int): RecoveryReason? = when {
    hangs >= MAX_HANGS -> RecoveryReason.HANG
    crashes >= MAX_CRASHES -> RecoveryReason.CRASH
    else -> null
}

internal class BootWatch(private val hangs: FailureCounter) {
    private enum class State { PENDING, HUNG, READY }

    private var state = State.PENDING

    @get:Synchronized
    val ready: Boolean get() = state == State.READY

    @Synchronized
    fun markReady(): Boolean {
        if (state == State.READY) return false
        state = State.READY
        hangs.reset()
        return true
    }

    @Synchronized
    fun markHung(): Boolean {
        if (state != State.PENDING) return false
        state = State.HUNG
        hangs.increment()
        return true
    }

    fun markLeft(visibleMillis: Long): Boolean = visibleMillis >= ABANDON_THRESHOLD_MILLIS && markHung()
}
