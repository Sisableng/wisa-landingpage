import { expect, test } from "bun:test"
import { formatDate } from "../src/lib/format"
import { interpolate } from "../src/lib/interpolate"

test("interpolate replaces known tokens and keeps unknown ones", () => {
  const result = interpolate("Hi {{name}} at {{email}}, {{unknown}}", {
    name: "Wisa",
    email: "hello@wisa.example.com",
  })

  expect(result).toBe("Hi Wisa at hello@wisa.example.com, {{unknown}}")
})

test("formatDate formats the legal date per locale", () => {
  expect(formatDate("2026-12-28", "id-ID")).toBe("28 Desember 2026")
  expect(formatDate("2026-12-28", "en-US")).toBe("December 28, 2026")
})
