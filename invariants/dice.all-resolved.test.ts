import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  deliver,
  emptyBooks,
  isAllResolved,
  isEmptyBooks,
  place,
} from "./dice.ts";

const HEX =
  "0000000000000000000000000000000000000000000000000000000000000000";

describe("isAllResolved", () => {
  it("is false on empty and open books; true after deliver", () => {
    const books = emptyBooks(10_000_000n);
    assert.equal(isEmptyBooks(books), true);
    assert.equal(isAllResolved(books), false);
    const open = place(books, {
      id: "1",
      player: "alice",
      stake: "100",
      side: "under",
      threshold: 50,
    });
    assert.equal(isAllResolved(open), false);
    const done = deliver(open, "1", HEX);
    assert.equal(isAllResolved(done), true);
  });
});
