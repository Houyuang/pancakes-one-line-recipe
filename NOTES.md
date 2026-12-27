# NOTES — One-Line Recipe for the Perfect Pancakes

Pool: `u-zbgdsb-one-line-recipe-for-the-perfect-pancakes-6ab0ba08`
Gate: UTF-8 text, 1–200 characters. Paid places: 10. Prep-staged locally
only — not submitted, no repo created, no bundle built.

## Winner (entry.txt, 185 characters)

Stir 200g flour:300ml buttermilk (2:3), 2tsp baking powder, ½tsp soda, 1 yolk; rest 10min, splash milk if stiff, fold in whipped white, fry 190°C/375°F till bubbles pop open, flip once.

Character count: 185 Unicode code points for the line; the file adds one
trailing newline (186 chars, 189 UTF-8 bytes — ½, °, ° are multibyte).
One sentence (single terminal period, semicolons only), no title, no list.

## Judge five criteria, in weight order

1. **Cookable one-line recipe naming ratio, leavening, rest, heat, flip
   cue** — all six brief elements present in one sentence: ratio
   `200g flour:300ml buttermilk (2:3)`, leavening `2tsp baking powder,
   ½tsp soda`, rest `10min`, heat `190°C/375°F`, flip cue `bubbles pop
   open`, trick `fold in whipped white`.
2. **Concrete detail** — real amounts throughout (200g, 300ml, 2tsp, ½tsp,
   1 yolk, 10min, 190°C/375°F); soda is paired with its acid (buttermilk);
   the bubble cue is the observable pop-open moment, not "when ready".
3. **Memorable trick** — separate the egg, whip the white, fold it in
   last after the rest: the visible height trick, plausible and stated in
   four words, aimed straight at the brief's "tall, tender and golden".
4. **Cookable exactly as written, sensible order** — mix base with yolk →
   rest → rescue check → fold white → fry → flip once. The rescue step
   sits before the fold so added milk cannot deflate the white. Admitted
   judgement calls: "splash" and "if stiff" (batter-consistency language a
   cook can act on), and no sugar/salt/pan-fat named — traded away to keep
   dual leavening, the rescue step and the ≤185 budget; see variants.md C1
   comparison for the honest cost.
5. **Fluent, rhythmic, sayable** — three semicolon beats (mix; rest/fold;
   fry/flip), parallel short verbs, 185 chars with no padding.

## Recipe trio checks

- **Ratio arithmetic**: 200g flour : 300ml buttermilk. Divide both sides
  by 100 → 2:3, as stated. Cross-checks: liquid is 300/200 = 150% of
  flour weight (hydration); flour is 200/(200+300) = 40% of the
  flour+liquid mass, liquid 60%. A rescue splash of ~1tbsp (15ml) moves it
  to 200:315 ≈ 2:3.15 — still a thick, tall-pancake batter, not a crêpe.
- **Dual units**: 190°C = 190×9/5+32 = 374°F, stated as the standard
  griddle setting 375°F (rounding of 1°F, the setting a cook actually
  dials). Both units in the line: `190°C/375°F`.
- **Fault-repair step**: `splash milk if stiff` — if the rested batter is
  too stiff to ribbon off the spoon, splash in milk before folding the
  white. In-entry, before the fold, so the fix cannot knock out the foam.

Leavening sanity: 2tsp baking powder (≈1tsp per 100g flour) plus ½tsp
soda neutralised by buttermilk acid — dual lift without a soapy excess of
soda. Rest 10min hydrates flour and lets the powder start; the white is
whipped during the rest and folded in last.

## C1 opponent result

Champion-skeleton opponent (brown-butter line, also 185 chars) is recorded
in variants.md V2 with the full head-to-head. Winner takes it by a hair
(margin 1) on criterion 3 (trick serving the brief's tall/tender goal);
opponent edges criterion 4 on amounted sugar/salt/fat. Not a rout —
reported as a hair win, not inflated.

## Clean-room run record

- Copied only `main.ts` into a fresh temp directory
  (`/tmp/pancakes-clean.dc62lb`), deleted any prior `/output/entry.txt`,
  ran `node main.ts` (Node v24.22.1, standard library only).
- Exit code 0.
- `cmp stdout.txt /output/entry.txt` — identical (stdout is byte-for-byte
  the file, same string object written both ways).
- `cmp /output/entry.txt entry.txt` (repo copy) — identical.
- File: 186 chars incl. trailing newline, 189 bytes, 1 line.
- `main.ts` was written, then edited once (shared `text` string for file
  and stdout plus a 1–200 gate self-check) — two write passes total.

## Files

- `entry.txt` — winner line plus trailing newline.
- `main.ts` — Node standard-library program; writes `/output/entry.txt`,
  prints identical bytes.
- `variants.md` — 8 variants with character counts, elimination reasons,
  and the C1 head-to-head.
- `README.md` — run instructions; fixed footer line at the bottom.
- `LICENSE` — MIT.
- `NOTES.md` — this file.

## Rework (Sweep #28, anchor blind-compare 3/6=50% < 55% gate)

Judge weakness was unanimous: no salt/sugar/pan fat, so cooking it as
written meant guessing three amounts. Strengths kept: buttermilk+soda
dual leavening, whipped-white trick, rescue step before the fold.

New winner (entry.txt, 200 characters, one sentence):

Mix 200g flour:300ml buttermilk=2:3, 8g baking powder+2g soda, 10g sugar+3g salt, yolk; rest 10min, splash milk if stiff, fold whipped white, fry in 10g butter 190°C/375°F till bubbles pop, flip once.

What changed vs the 185-char line, and how it fits ≤200:

- Added, all with concrete amounts: `10g sugar`, `3g salt`, pan fat
  `fry in 10g butter`.
- Kept verbatim in substance: ratio `200g flour:300ml buttermilk=2:3`,
  dual leavening (baking powder + soda against buttermilk acid),
  `rest 10min`, rescue `splash milk if stiff` before the fold,
  `fold whipped white`, dual-unit heat `190°C/375°F`, bubble cue,
  `flip once`.
- Compression that paid for the additions: gram amounts instead of tsp
  (8g baking powder ≈ 2tsp, 2g soda ≈ ½tsp — same leavening, shorter and
  scale-consistent with 200g flour), `+` joins for the two pairs,
  `Mix` for `Stir`, `(2:3)` → `=2:3`, `fold in` → `fold`,
  `bubbles pop open` → `bubbles pop`, `1 yolk` → `yolk` (singular yolk
  paired with the whipped white still reads as one separated egg).
- Sanity as % of flour weight: baking powder 4%, soda 1%, sugar 5%,
  salt 1.5%, butter 5% — standard pancake ranges; sugar also feeds the
  golden crust. Ratio arithmetic unchanged (200:300 = 2:3, liquid 150%
  of flour). 190°C = 374°F, stated as the dial setting 375°F.
- `main.ts` edited again (third write pass): ENTRY synced to the new
  line, gate comment updated to 200 characters.

Clean-room re-run record for the reworked line is appended below after
execution.

Rework clean-room run: only `main.ts` copied to a fresh temp directory
(`/tmp/pancakes-rework.OuFW18`), prior `/output/entry.txt` deleted,
`node main.ts` (Node v24.22.1, standard library only) exited 0;
`cmp stdout.txt /output/entry.txt` identical and
`cmp /output/entry.txt entry.txt` (repo copy) identical. Output file:
200-char line + trailing newline (201 chars, 203 UTF-8 bytes, 1 line).
