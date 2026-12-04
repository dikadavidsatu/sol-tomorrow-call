// SOL Tomorrow: The Sharpest Call Wins (make.fun)
// Writes one Solana price call for tomorrow, 5 Dec 2026, to /output/entry.txt.
//
// Anchor — live market data checked 4 Dec 2026 (~17:50 WIB):
//   SOL ~$67 (CoinGlass $66.29-$67.47, Bybit $67.11, Darvas composite $67.07),
//   roughly flat over 24h, down ~6-7% over 7 days, ~28% over 30 days.
//   On 3 Dec SOL flushed to $62.35, liquidating $50.8M of longs (CoinGlass /
//   CoinCentral), then reclaimed $66-$67 support. US spot SOL ETF flows were
//   $0 on 2-3 Dec after a +$1.53M inflow on 1 Dec; November saw ~$63M net
//   outflows. No fresh catalyst before tomorrow — the next Fed meeting is
//   8-9 Dec — so the call is a modest relief bounce, not a breakout.
// Forecast: SOL closes tomorrow near $69, inside $68-$70. Invalidation:
// a daily close below $66 reopens the $62.35 low.
import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "SOL closes tomorrow near $69 ($68–$70): the Dec 3 flush to $62.35 liquidated $50.8M of longs, clearing forced sellers, and SOL has reclaimed $66–$67 support while spot ETF flows have gone flat, not negative. Wrong if SOL closes below $66, which reopens the $62.35 low.";

const OUT_PATH = "/output/entry.txt";

function buildCall(): string {
  // One call, two sentences: the forecast + thesis, then the invalidation.
  const text = CALL;
  // Exactly two sentences: two terminal periods, both sentence-ending.
  const sentences = text.split(/(?<=[.!?])\s+/);
  if (sentences.length !== 2) {
    throw new Error(`entry must be two sentences, got ${sentences.length}`);
  }
  return text;
}

function main(): void {
  const text = buildCall();
  const chars = [...text].length;
  if (chars < 1 || chars > 300) {
    throw new Error(`entry must be 1-300 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, text, "utf8");
  console.log(`Wrote ${chars} characters to ${OUT_PATH}`);
}

main();
