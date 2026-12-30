import assert from "node:assert/strict";
import test from "node:test";
import { winChance, winPayout } from "./dice.ts";

test("a stake of 1 on the widest over pays 1, and chance 99 pays 0", () => {
  assert.equal(winChance("under", 2), 1);
  assert.equal(winPayout(1n, 1), 98n);
  assert.equal(winChance("over", 2), 98);
  assert.equal(winPayout(1n, 98), 1n);
  assert.equal(winPayout(1n, 99), 0n);
  assert.throws(() => winChance("under", 1), /bad threshold/);
  assert.throws(() => winChance("over", 99), /bad threshold/);
});
