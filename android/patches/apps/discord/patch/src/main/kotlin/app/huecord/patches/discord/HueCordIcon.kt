// SPDX-FileCopyrightText: 2026 Cossale <hello@auna.li>
// SPDX-License-Identifier: AGPL-3.0-or-later

package app.huecord.patches.discord

import app.reseam.patch.patch

private val LAUNCHER_ICONS = listOf(
    "ic_logo_square",
    "ic_logo_round",
    "ic_logo_square_beta",
    "ic_logo_round_beta",
    "ic_logo_square_canary",
    "ic_logo_round_canary",
)

private const val BACKGROUND = "huecord_icon_background"
private const val FOREGROUND = "huecord_icon_foreground"

val huecordIcon = patch(HueCordPatchStrings.huecordIcon) {
    description(HueCordPatchStrings.huecordIconDescription)
    compatibleWith(DISCORD)

    execute {
        resources.addColor(BACKGROUND, "#FF8B5CF6")
        resources.addColor(FOREGROUND, "#FF000000")
        for (icon in LAUNCHER_ICONS) {
            if (!resources.exists("mipmap", icon)) continue

            val adaptive = resources.paths("mipmap", icon).filter { it.endsWith(".xml") }
            check(adaptive.isNotEmpty()) { "mipmap/$icon has no adaptive icon" }
            adaptive.forEach { path ->
                files.editXml(path) {
                    val background = findByTag("background").singleOrNull() ?: error("$path has no background layer")
                    background["android:drawable"] = "@color/$BACKGROUND"

                    val foreground = findByTag("foreground").singleOrNull() ?: error("$path has no foreground layer")
                    val drawable = foreground["android:drawable"] ?: error("$path has no foreground drawable")
                    foreground.removeAttribute("android:drawable")
                    foreground.appendChild(
                        createElement("bitmap").apply {
                            this["android:src"] = drawable
                            this["android:tint"] = "@color/$FOREGROUND"
                        },
                    )
                }
            }
        }
    }
}
