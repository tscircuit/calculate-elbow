import { expect, test } from "bun:test"
import { calculateElbow } from "../lib"

test("routes a vertical directed endpoint to a lower undirected point without 180-degree backtracking", () => {
  const start = { x: 0, y: 10, facingDirection: "y+" } as const
  const end = { x: 4, y: 0 }
  const forward = calculateElbow(start, end, { overshoot: 1 })
  const reverse = calculateElbow(end, start, { overshoot: 1 })

  expect(forward).toEqual([
    { x: 0, y: 10 },
    { x: 0, y: 11 },
    { x: 4, y: 11 },
    { x: 4, y: 0 },
  ])
  expect(reverse).toEqual(forward.toReversed())
})

test("routes an undirected point to a close x- directed endpoint without self-overlap", () => {
  const start = { x: 0, y: 10 }
  const end = { x: 2, y: 0, facingDirection: "x-" } as const
  const forward = calculateElbow(start, end, { overshoot: 5 })
  const reverse = calculateElbow(end, start, { overshoot: 5 })

  expect(forward).toEqual([
    { x: 0, y: 10 },
    { x: -3, y: 10 },
    { x: -3, y: 0 },
    { x: 2, y: 0 },
  ])
  expect(reverse).toEqual(forward.toReversed())
})
