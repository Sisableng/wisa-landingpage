import { useEffect, useState } from "react"

export type ReleaseAsset = {
  name: string
  browser_download_url: string
}

export function pickApkUrl(assets: ReleaseAsset[]) {
  return assets.find((asset) => asset.name.toLowerCase().endsWith(".apk"))
    ?.browser_download_url
}

export function useLatestApkUrl(repo: string, fallbackUrl: string) {
  const [url, setUrl] = useState(fallbackUrl)

  useEffect(() => {
    const controller = new AbortController()

    fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json" },
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`GitHub release request failed: ${response.status}`)
        }
        return response.json() as Promise<{ assets?: ReleaseAsset[] }>
      })
      .then((release) => {
        const apkUrl = pickApkUrl(release.assets ?? [])
        if (apkUrl) setUrl(apkUrl)
      })
      .catch(() => {
        // Keep the fallback link to the latest release page.
      })

    return () => controller.abort()
  }, [repo])

  return url
}
