# A stake of 1 on the widest over pays 1

`winPayout` is `floor(stake * 98 / chance)`. The `98` is the `200` bps edge taken out of `100`.

| Chance | Payout of stake `1` |
| --- | --- |
| `1`, the narrowest under | `98` |
| `98`, the widest over | `1` |
| `99` | `0` |

`winChance` never returns `99`. Threshold `2` is the edge of the table: under it the chance is `1`, over it the chance is `98`. Threshold `1` and threshold `99` are refused. A 1-unit win on the widest over returns the stake and nothing more.

This file does not call `orng.wax`.
