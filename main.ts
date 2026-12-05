// Rapid BTC Call Sprint — one-line Bitcoin price call.
// Deterministic: no network, no clock, no randomness. The call below was
// fixed at build time (5 Dec 2026, ~08:05 WIB) from public market data:
// BTC spot $43,892, -17.15% in 24h, 7-day range $43,863-$61,243 (-26.7%),
// after the drop below $46,000. Source: CoinGecko public API.
import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "BTC slides under $42,000 by Sunday 7 Dec: the 17% daily flush below $46k has no bid wall until $40k, and panic selling still outruns dip buyers.";

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

function main(): void {
  if (CALL.length < 1 || CALL.length > 160) {
    throw new Error(`call must be 1-160 characters, got ${CALL.length}`);
  }
  if (CALL.trim() !== CALL || CALL.includes("\n")) {
    throw new Error("call must be a single line with no surrounding whitespace");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_PATH, CALL, "utf8");
  console.log(`wrote ${CALL.length} characters to ${OUT_PATH}`);
}

main();
