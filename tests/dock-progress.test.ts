import { expect, test } from "bun:test"
import { dockAmount } from "../src/lib/use-dock-progress"

test("dockAmount morphs over the first 5% of scroll progress", () => {
  expect(dockAmount(0, false)).toBe(0)
  expect(dockAmount(0.025, false)).toBe(0.5)
  expect(dockAmount(0.05, false)).toBe(1)
  expect(dockAmount(0.5, false)).toBe(1)
})

test("dockAmount snaps for reduced motion", () => {
  expect(dockAmount(0.025, true)).toBe(0)
  expect(dockAmount(0.05, true)).toBe(1)
})
