import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  emptyBooks,
  isEmptyBooks,
  isReservedPositive,
  place,
} from "./dice.ts";

describe("isReservedPositive", () => {
  it("is false on empty books and true after place", () => {
    let books = emptyBooks(10_000_000n);
    assert.equal(isEmptyBooks(books), true);
    assert.equal(isReservedPositive(books), false);
    books = place(books, {
      id: "1",
      player: " intens",
      stake: "100",
      side: "under",
      threshold: 50,
    });
    assert.equal(isReservedPositive(books), true);
  });
});
