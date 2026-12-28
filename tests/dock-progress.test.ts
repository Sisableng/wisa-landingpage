import { expect, test } from "bun:test"
import { dockAmount } from "../src/lib/use-dock-progress"

test("dockAmount morphs over the first 350px of scroll", () => {
  expect(dockAmount(0, false)).toBe(0)
  expect(dockAmount(175, false)).toBe(0.5)
  expect(dockAmount(350, false)).toBe(1)
  expect(dockAmount(1000, false)).toBe(1)
  expect(dockAmount(-10, false)).toBe(0)
})

test("dockAmount snaps for reduced motion", () => {
  expect(dockAmount(175, true)).toBe(0)
  expect(dockAmount(350, true)).toBe(1)
})
