import { expect, test } from "bun:test"
import { calculateElbow } from "../lib"

test("closely pitched same-facing pins form a clean U-turn without a 180-degree spike", () => {
  expect(
    calculateElbow(
      { x: 0, y: 0, facingDirection: "x+" },
      { x: 0, y: 0.05, facingDirection: "x+" },
      { overshoot: 2 },
    ),
  ).toEqual([
    { x: 0, y: 0 },
    { x: 2, y: 0 },
    { x: 2, y: 0.05 },
    { x: 0, y: 0.05 },
  ])

  expect(
    calculateElbow(
      { x: 0, y: 0, facingDirection: "x-" },
      { x: 0, y: 0.05, facingDirection: "x-" },
      { overshoot: 2 },
    ),
  ).toEqual([
    { x: 0, y: 0 },
    { x: -2, y: 0 },
    { x: -2, y: 0.05 },
    { x: 0, y: 0.05 },
  ])

  expect(
    calculateElbow(
      { x: 0, y: 0, facingDirection: "y+" },
      { x: 0.05, y: 0, facingDirection: "y+" },
      { overshoot: 2 },
    ),
  ).toEqual([
    { x: 0, y: 0 },
    { x: 0, y: 2 },
    { x: 0.05, y: 2 },
    { x: 0.05, y: 0 },
  ])

  expect(
    calculateElbow(
      { x: 0, y: 0, facingDirection: "y-" },
      { x: 0.05, y: 0, facingDirection: "y-" },
      { overshoot: 2 },
    ),
  ).toEqual([
    { x: 0, y: 0 },
    { x: 0, y: -2 },
    { x: 0.05, y: -2 },
    { x: 0.05, y: 0 },
  ])
})
