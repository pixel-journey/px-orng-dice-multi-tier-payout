import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  deliver,
  emptyBooks,
  hasAnyResolved,
  hasOpenBets,
  place,
} from "./dice.ts";

describe("hasAnyResolved", () => {
  it("is false until deliver", () => {
    let books = emptyBooks(1_000_000n);
    books = place(books, {
      id: "1",
      player: "alice",
      stake: "100",
      side: "under",
      threshold: 50,
    });
    assert.equal(hasOpenBets(books), true);
    assert.equal(hasAnyResolved(books), false);
    books = deliver(books, "1", "00" + "a".repeat(62));
    assert.equal(hasAnyResolved(books), true);
  });
});
