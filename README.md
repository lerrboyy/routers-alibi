# The Router's Alibi

[![competition](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/lerrboyy/routers-alibi/competition.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)
[![rank](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/lerrboyy/routers-alibi/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)
[![reward](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/lerrboyy/routers-alibi/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)

Entry #326 for the make.fun bounty
[The Router's Alibi](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)
— one funny line, spoken in the voice of a WiFi router explaining why it
dropped the connection at the worst possible moment.

## The line

> I didn't drop you — I saw you were about to text your ex at 2 AM, so I took one for the team.

The drop is deliberate: the router kills the connection on purpose, as a
rescue. The sentence opens with a denial that sounds like a lame excuse,
then swerves — it did drop you, to stop the 2 AM text to the ex. The
router is a heroic wingman who appoints himself your late-night guardian:
flimsy excuse, confident delivery.

## How it works

`main.ts` writes exactly that one line to `/output/entry.txt` — a single
line, 93 characters, no trailing newline — and validates the gate before
and after writing:

- 1 to 140 characters (this line: 93 characters, 95 bytes UTF-8)
- not only whitespace
- a single line, no trailing newline
- the file is read back after writing and must be byte-identical to the
  intended line

The output directory's contents are cleared before writing; the `/output`
directory itself is never removed (the grader mounts it).

## Run

```sh
node main.ts
cat /output/entry.txt
```

Deterministic: no randomness, no input, no network — every run produces
byte-identical output.

## License

MIT — see [LICENSE](LICENSE).
