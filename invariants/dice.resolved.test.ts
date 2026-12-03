import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { emptyBooks, openBetCount, place, resolvedBetCount } from "./dice.ts";

describe("resolvedBetCount", () => {
  it("is 0 after place and open is 1", () => {
    const books = emptyBooks(10_000_000n);
    const next = place(books, {
      id: "1",
      player: "alice",
      stake: "100",
      side: "under",
      threshold: 50,
    });
    assert.equal(openBetCount(next), 1);
    assert.equal(resolvedBetCount(next), 0);
  });
});
