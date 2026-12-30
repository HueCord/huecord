package app.huecord.xposed.tweaks.recovery

import java.io.File
import kotlin.io.path.createTempDirectory
import kotlin.test.AfterTest
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNull
import kotlin.test.assertTrue

class BootHealthTest {
    private val dir = createTempDirectory("boot-health").toFile()
    private val file = File(dir, "files/huecord/recovery_hang_count")
    private val hangs = FailureCounter(file)

    @AfterTest
    fun cleanup() {
        dir.deleteRecursively()
    }

    @Test
    fun `a missing or damaged counter reads as zero`() {
        assertEquals(0, hangs.count)
        file.parentFile!!.mkdirs()
        file.writeText("")
        assertEquals(0, hangs.count)
        file.writeText("abc")
        assertEquals(0, hangs.count)
        file.writeText("-4")
        assertEquals(0, hangs.count)
    }

    @Test
    fun `a directory in place of the counter is replaced`() {
        file.mkdirs()
        assertEquals(0, hangs.count)
        hangs.increment()
        assertEquals(1, hangs.count)
    }

    @Test
    fun `two hung boots in a row start the next one in recovery`() {
        assertNull(recoveryReasonOf(crashes = 0, hangs = hangs.count))
        assertTrue(BootWatch(hangs).markHung())
        assertNull(recoveryReasonOf(crashes = 0, hangs = hangs.count))
        assertTrue(BootWatch(hangs).markHung())
        assertEquals(RecoveryReason.HANG, recoveryReasonOf(crashes = 0, hangs = hangs.count))
    }

    @Test
    fun `three crashes start the next boot in recovery`() {
        assertNull(recoveryReasonOf(crashes = 2, hangs = 0))
        assertEquals(RecoveryReason.CRASH, recoveryReasonOf(crashes = 3, hangs = 0))
    }

    @Test
    fun `one boot counts as hung only once`() {
        val watch = BootWatch(hangs)
        assertTrue(watch.markHung())
        assertFalse(watch.markHung())
        assertFalse(watch.markLeft(60_000))
        assertEquals(1, hangs.count)
    }

    @Test
    fun `a slow boot that finishes clears the counter`() {
        BootWatch(hangs).markHung()
        val watch = BootWatch(hangs)
        watch.markHung()
        assertTrue(watch.markReady())
        assertTrue(watch.ready)
        assertEquals(0, hangs.count)
    }

    @Test
    fun `a ready boot never counts as hung`() {
        val watch = BootWatch(hangs)
        assertTrue(watch.markReady())
        assertFalse(watch.markReady())
        assertFalse(watch.markHung())
        assertFalse(watch.markLeft(60_000))
        assertEquals(0, hangs.count)
    }

    @Test
    fun `closing the app early does not count, closing it stuck does`() {
        assertFalse(BootWatch(hangs).markLeft(ABANDON_THRESHOLD_MILLIS - 1))
        assertEquals(0, hangs.count)
        assertTrue(BootWatch(hangs).markLeft(ABANDON_THRESHOLD_MILLIS))
        assertEquals(1, hangs.count)
    }
}
