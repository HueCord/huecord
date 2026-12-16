// SPDX-FileCopyrightText: 2026 Cossale <hello@auna.li>
// SPDX-License-Identifier: AGPL-3.0-or-later

package app.huecord.patches.discord

import app.reseam.patch.patch

val changeAppName = patch(HueCordPatchStrings.changeAppName) {
    description(HueCordPatchStrings.changeAppNameDescription)
    compatibleWith(DISCORD)

    val appNameOption = stringOption(
        "appName",
        title = HueCordPatchStrings.appNameTitle,
        description = HueCordPatchStrings.appNameDescription,
        default = "Discord",
    )

    execute {
        val name = options[appNameOption]
        manifest.edit {
            findByTag("application").single()["android:label"] = name
            findByTag("activity").filter { it["android:label"] != null }.forEach { it["android:label"] = name }
        }
    }
}
