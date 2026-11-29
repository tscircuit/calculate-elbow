import { expect, test } from "bun:test"
import { calculateElbow } from "../lib/index"

test("avoids overshooting through p2 and folding back on y-aligned perpendicular pins", () => {
  const rightPath = calculateElbow(
    { x: 0, y: 0, facingDirection: "x+" },
    { x: 2, y: 0, facingDirection: "y-" },
    { overshoot: 2 },
  )
  expect(rightPath).toEqual([
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 1, y: -2 },
    { x: 2, y: -2 },
    { x: 2, y: 0 },
  ])

  const leftPath = calculateElbow(
    { x: 0, y: 0, facingDirection: "x-" },
    { x: -2, y: 0, facingDirection: "y-" },
    { overshoot: 2 },
  )
  expect(leftPath).toEqual([
    { x: 0, y: 0 },
    { x: -1, y: 0 },
    { x: -1, y: -2 },
    { x: -2, y: -2 },
    { x: -2, y: 0 },
  ])

  const nearVerticalPath = calculateElbow(
    { x: 0, y: 0, facingDirection: "y-" },
    { x: 0, y: 2, facingDirection: "x+" },
    { overshoot: 2 },
  )
  for (let index = 1; index < nearVerticalPath.length - 1; index++) {
    expect(nearVerticalPath[index]).not.toEqual({ x: 0, y: 2 })
  }
})
