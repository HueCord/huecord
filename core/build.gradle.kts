plugins {
    alias(libs.plugins.kotlin.multiplatform)
    alias(libs.plugins.android.kmp.library)
    alias(libs.plugins.kotlin.serialization)
    `maven-publish`
}

kotlin {
    jvmToolchain(libs.versions.javaVersion.get().toInt())

    android {
        namespace = "app.huecord.core"
        compileSdk = libs.versions.compileSdk.get().toInt()
        minSdk = libs.versions.minSdkLibrary.get().toInt()

        withHostTest {
            isReturnDefaultValues = true
        }
    }

    sourceSets {
        commonMain.dependencies {
            api(libs.kotlinx.coroutines.core)
            api(libs.okio)
            api(libs.kotlinx.serialization.json)
        }

        commonTest.dependencies {
            implementation(kotlin("test"))
            implementation(libs.okio.fakefilesystem)
        }
    }
}

val generateCoreConstants = tasks.register("generateCoreConstants") {
    val apiVersion = libs.versions.apiVersion.get()
    val outputDir = layout.buildDirectory.dir("generated/huecord/commonMain/kotlin")

    inputs.property("apiVersion", apiVersion)
    outputs.dir(outputDir)

    doLast {
        val file = outputDir.get().file("app/huecord/core/CoreConstants.kt").asFile
        file.parentFile.mkdirs()
        file.writeText(
            """
            package app.huecord.core

            internal const val API_VERSION_STRING: String = "$apiVersion"
            """.trimIndent() + "\n",
        )
    }
}

kotlin.sourceSets.commonMain {
    kotlin.srcDir(generateCoreConstants)
}

val githubRepository = providers.environmentVariable("GITHUB_REPOSITORY").getOrElse("HueCord/huecord")

publishing {
    publications.withType<MavenPublication>().configureEach {
        groupId = "app.huecord"
        version = libs.versions.apiVersion.get()
    }

    repositories {
        maven {
            name = "GitHubPackages"
            url = uri("https://maven.pkg.github.com/$githubRepository")
            credentials(PasswordCredentials::class)
        }
    }
}
