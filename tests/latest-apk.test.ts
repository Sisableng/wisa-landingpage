import { describe, expect, test } from "bun:test"
import { pickApkUrl } from "../src/lib/latest-apk"

const asset = (name: string) => ({
  name,
  browser_download_url: `https://example.com/${name}`,
})

describe("pickApkUrl", () => {
  test("picks the first apk asset and matches the extension case-insensitively", () => {
    expect(
      pickApkUrl([
        asset("app-1.0.25.aab"),
        asset("app-1.0.25.apk"),
        asset("extra.apk"),
      ])
    ).toBe("https://example.com/app-1.0.25.apk")

    expect(pickApkUrl([asset("README.txt"), asset("APP-1.0.26.APK")])).toBe(
      "https://example.com/APP-1.0.26.APK"
    )
  })

  test("returns undefined when the release has no apk asset", () => {
    expect(pickApkUrl([])).toBeUndefined()
    expect(pickApkUrl([asset("app-1.0.25.aab")])).toBeUndefined()
  })
})
