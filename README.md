# The World in One Day — Saturday, 28 November 2026

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/Ranger-putih/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/Ranger-putih/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

Entry for the [make.fun bounty "Sum up 28 November's world news in one image"](https://make.fun/bounty/news-image-20261128) — 50 stories, 10 regions, 13 drawn scenes, a UTC timeline, a map and a date check.

## The paper

A one-page newspaper front page, drawn with Python PIL — every word is
rendered by PIL, sharp and exact, and every picture is a small flat-colour
drawing, also PIL. No image model was allowed to draw text, and no photo was
used. It sums up Saturday 28 November 2026 in **50 stories across 10 regions
and 19 fields**, each of the 13 panel stories with its own display picture
and a verification badge (OFFICIAL, CONFIRMED, REPORTED or CLAIM) naming its
source.

Coverage by region, as printed in the region bar: North America 7, Latin
America 3, Europe 12, Middle East 9, North Africa 2, Sub-Saharan Africa 3,
South Asia 4, East Asia 5, Oceania 2, Global 3 — 50 stories in all.

- **Macy's 100th parade marches at last** — New York's centenary parade,
  postponed from Thursday by the nor'easter, marches on Saturday, the first
  delay in 100 years.
- **Taiwan votes: KMT holds Taipei** — Chiang Wan-an keeps Taipei in a narrow
  race with the DPP's Puma Shen, as voters pick 11,000 local posts.
- **Saudi defences stop Riyadh missiles** — a cruise missile aimed at the
  capital is intercepted; the Houthis claim hits on the airport and the
  Aramco Jazan refinery, killing one worker.
- **Myanmar airstrike on school kills 30** — at least 30 dead, among them an
  infant and pupils, in a rebel village in Magway Region.
- **M6.7 quake shakes Kamchatka** — a deep quake 62 km from Yelizovo at
  13:15 UTC; no damage reported.
- **Blast by Afghan school kills 10** — an explosives depot beside a school
  in Asadabad blows up; 10 pupils killed, about 110 hurt.
- **Strike kills two MSF staff in Gaza** — two aid workers die outside an
  MSF clinic in Gaza City.
- **Drone war: 1,246 claimed downed** — 10 killed and 55 hurt across Ukraine
  in the past day.
- **Albania protest turns violent** — police use tear gas and water cannon in
  Tirana on Independence Day; crowds want PM Rama out.
- **Biggest US bank failure in two years** — United Fidelity shut with $5.9bn
  in assets; deposits safe.
- **Chess: Gukesh takes White in Game 4** — the title match is level 1.5–1.5
  after Game 3's 60-move draw.
- **Black Friday online sales hit $13bn** — a record; $9.7bn by 6:30pm, up
  12.8% on last year.
- **US disables ship breaking Iran blockade** — the Pacific Archer is stopped
  for breaching the blockade of Iranian ports.

Plus a "WHERE IT HAPPENED" map with numbered pins for the panel stories, an
"ALSO ON" list of the other 37 stories of the day, and a "DATE CHECK" strip
naming eight stories left out because they belong to earlier days.

## How it was built

`compose.py` (kept outside the repo, in the entry workspace) draws the
whole page with PIL: masthead, stat strip, region bar, fields strip, UTC
timeline, three large illustrated panels, ten small illustrated panels,
dotted world map, also-on list and date-check strip. `main.ts` copies the
finished `entry.png` to `/output/entry.png` — no network, no clock, no
randomness, so both runs write identical bytes.

## Local check (29 November 2026, before bundling)

Fresh kit (bundle `f7ce548c…`), `makefun check --kit … --repo repo --worktree`:
4 passed — competition_open, snapshot (4 files, 189,690 bytes), license_osi
(MIT), entrypoint (main.ts, node22); 1 failed — transcripts_present, only
because no transcript bundle was supplied yet (bundling happens at submit
time); 14 skipped; 5 checked at submission (repo must be public, owned by
the account, created after the 28 Nov 00:00 UTC opening, commit pushed).
`main.ts` run twice writes byte-identical output
(sha256 `8af7b6e5caf06c5f931cab3dbac2c902c06064db548337d33f2309e9775b1073`,
same as `repo/entry.png`).
`entry.png` is 1024×1024, 182,885 bytes, under the 1 MiB limit. Visual
read-back at 1024px and at 300px: masthead, stat strip, region bar, timeline,
13 panels with badges, map with 13 pins, 37 ALSO ON lines, DATE CHECK and
footer all render with no overlap, no clipped or garbled text.

## Sources

Reuters, AP, AFP, FDIC, EMSC, MSF, FIDE, Adobe, CENTCOM, Central Election
Commission. Every drawing original.
