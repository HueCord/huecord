package app.huecord.plugins

data class Version(val nums: List<Int>, val label: String? = null) : Comparable<Version> {
    init {
        require(nums.isNotEmpty()) { "Version must have at least one numeric segment" }
        require(nums.all { it >= 0 }) { "Version segments must be non-negative" }
        label?.let { require(LABEL_REGEX.matches(it)) { "Invalid version label: $it" } }
    }

    override fun compareTo(other: Version): Int {
        val length = maxOf(nums.size, other.nums.size)
        for (i in 0 until length) {
            val a = nums.getOrElse(i) { 0 }
            val b = other.nums.getOrElse(i) { 0 }
            if (a != b) return a.compareTo(b)
        }

        if (label == null && other.label == null) return 0
        if (label == null) return 1
        if (other.label == null) return -1

        return compareLabels(label, other.label)
    }

    override fun toString(): String = nums.joinToString(".") + (label?.let { "-$it" } ?: "")

    companion object {
        private val LABEL_REGEX = Regex("[a-z0-9]+")

        fun parse(value: String): Version {
            require(value.isNotEmpty()) { "Version string must not be empty" }
            val dash = value.indexOf('-')
            val numsPart = if (dash >= 0) value.substring(0, dash) else value
            val label = if (dash >= 0) value.substring(dash + 1) else null

            val nums = numsPart.split('.').map {
                it.toIntOrNull()?.takeIf { n -> n >= 0 }
                    ?: throw IllegalArgumentException("Invalid version numeric segment: '$it' in '$value'")
            }
            if (label != null) require(LABEL_REGEX.matches(label)) { "Invalid version label: '$label' in '$value'" }

            return Version(nums, label)
        }

        private fun compareLabels(a: String, b: String): Int {
            val runsA = splitRuns(a)
            val runsB = splitRuns(b)
            val length = minOf(runsA.size, runsB.size)
            for (i in 0 until length) {
                val ra = runsA[i]
                val rb = runsB[i]
                val bothDigits = ra[0].isDigit() && rb[0].isDigit()
                val cmp = if (bothDigits) {
                    ra.trimStart('0').padStart(1, '0').let { na ->
                        rb.trimStart('0').padStart(1, '0').let { nb ->
                            if (na.length != nb.length) na.length.compareTo(nb.length) else na.compareTo(nb)
                        }
                    }
                } else {
                    ra.compareTo(rb)
                }
                if (cmp != 0) return cmp
            }
            return runsA.size.compareTo(runsB.size)
        }

        private fun splitRuns(label: String): List<String> {
            val runs = mutableListOf<String>()
            var start = 0
            for (i in 1..label.length) {
                if (i == label.length || label[i].isDigit() != label[start].isDigit()) {
                    runs += label.substring(start, i)
                    start = i
                }
            }
            return runs
        }
    }
}

class VersionRange private constructor(val bounds: List<Bound>) {
    class Bound(val op: Op, val version: Version)

    enum class Op(val symbol: String) {
        LTE("<="),
        GTE(">="),
        LT("<"),
        GT(">"),
        EQ("="),
    }

    fun satisfies(version: Version): Boolean {
        val bare = if (version.label == null) version else Version(version.nums)
        return bounds.all { bound ->
            val cmp = bare.compareTo(bound.version)
            when (bound.op) {
                Op.LT -> cmp < 0
                Op.LTE -> cmp <= 0
                Op.EQ -> cmp == 0
                Op.GTE -> cmp >= 0
                Op.GT -> cmp > 0
            }
        }
    }

    override fun toString(): String =
        if (bounds.isEmpty()) "*" else bounds.joinToString(" ") { "${it.op.symbol}${it.version}" }

    companion object {
        val ANY = VersionRange(emptyList())

        fun parse(value: String): VersionRange {
            if (value.trim() == "*") return ANY

            val tokens = value.trim().split(Regex("\\s+"))
            require(tokens.isNotEmpty() && tokens.first().isNotEmpty()) { "Version range must not be empty" }

            val bounds = tokens.map { token ->
                val op = Op.entries.firstOrNull { token.startsWith(it.symbol) }
                    ?: throw IllegalArgumentException("Invalid version range bound: '$token' in '$value'")
                val version = Version.parse(token.removePrefix(op.symbol))
                require(version.label == null) { "Version range bounds must not be labeled: '$token' in '$value'" }
                Bound(op, version)
            }
            return VersionRange(bounds)
        }
    }
}
