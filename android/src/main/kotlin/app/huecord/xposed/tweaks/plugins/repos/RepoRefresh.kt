package app.huecord.xposed.tweaks.plugins.repos

import app.huecord.plugins.PluginErrorCodes
import app.huecord.plugins.PluginSystemError
import app.huecord.plugins.repos.RepoIndex
import app.huecord.plugins.repos.RepoStore
import app.huecord.plugins.repos.parseRepoIndex
import app.huecord.xposed.ETagFetchResult
import app.huecord.xposed.getWithETag
import app.huecord.xposed.httpClient

private const val REFRESH_TIMEOUT = 10_000L

internal suspend fun refreshRepo(url: String): RepoIndex {
    if (RepoStore.list().none { it.url == url }) {
        throw PluginSystemError(
            PluginErrorCodes.NOT_FOUND,
            "Unknown repository: '$url'",
        )
    }

    val result = httpClient.getWithETag(
        url = url.trimEnd('/'),
        etag = RepoStore.cachedETag(url),
        timeoutMillis = REFRESH_TIMEOUT,
    )

    return when (result) {
        ETagFetchResult.NotModified ->
            RepoStore.cachedIndex(url)
                ?: throw PluginSystemError(
                    PluginErrorCodes.STORAGE_FAILED,
                    "Repository '$url' responded 304 but the cache is unreadable",
                )

        is ETagFetchResult.Fetched -> {
            val text = result.bytes.decodeToString()
            val index = parseRepoIndex(text, url, RepoStore.log)

            RepoStore.writeCachedIndex(url, text, result.etag)

            index
        }
    }
}
