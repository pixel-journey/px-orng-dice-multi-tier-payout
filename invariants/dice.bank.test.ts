import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { bankExtra, emptyBooks, place, winPayout } from "./dice.ts";

describe("bankExtra", () => {
  it("over 50 on 10000 needs 9600 reserved and place refuses a smaller bank", () => {
    assert.equal(winPayout(10_000n, 50), 19_600n);
    assert.equal(bankExtra(10_000n, "over", 50), 9_600n);
    const thin = emptyBooks(9_599n);
    assert.throws(() => place(thin, {
      id: "1",
      player: "alice",
      stake: "10000",
      side: "over",
      threshold: 50,
    }), /bank/);
    const ok = place(emptyBooks(9_600n), {
      id: "1",
      player: "alice",
      stake: "10000",
      side: "over",
      threshold: 50,
    });
    assert.equal(ok.reserved, "9600");
    assert.equal(ok.bank, "0");
  });
});
