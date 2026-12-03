import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { bankExtra, emptyBooks, openBetCount, place } from "./dice.ts";

describe("openBetCount", () => {
  it("is 1 after a place", () => {
    const books = emptyBooks(1_000_000n);
    const next = place(books, {
      id: "1",
      player: "alice",
      stake: "100",
      side: "under",
      threshold: 50,
    });
    assert.equal(openBetCount(books), 0);
    assert.equal(openBetCount(next), 1);
    assert.equal(bankExtra(100n, "under", 50) > 0n, true);
  });
});
