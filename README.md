# eoy26

Last week of 2026 breakthrough tracker.

## Website

https://foundation-0.github.io/eoy26/ explains all 199 entries for readers without a technical background, with an interactive picture for each one.

The site is in [docs](docs). It is plain HTML, CSS and JavaScript with no build step, and it shows the snapshot below. To see it locally, run `python3 -m http.server` inside `docs`.

## Updating

1. Edit the facts in [data/breakthrough-catalogue-updated.json](data/breakthrough-catalogue-updated.json): entries, record comparisons, the cutoff `scope.through`, and `editorial_shortlist`, which is the list of breakthroughs below the opening (a story’s optional `figure` is the measured change, set large).
2. A new entry also needs its plain-language copy in [docs/data/entries.json](docs/data/entries.json), one record per line. Only `t s d m l topic viz p kind chk` are written by hand there.
3. Run `python3 tools/sync.py`. It recomputes the 24-hour window and every count, and rewrites the Markdown and CSV exports, the facts in `entries.json`, the list of breakthroughs, the counts on the page and the snapshot below. It refuses to write if an entry has no copy, if a count is ambiguous, or if the index calls an open study proved or merged.
4. Run `python3 tools/sync.py --check` before committing. It changes nothing and fails if a file is out of step.
5. If the number of results changed, run `node tools/preview.js` to redraw `docs/preview.jpg`, the picture shown in link previews.

## Research data snapshot

<!-- snapshot:start (written by tools/sync.py) -->
December 25, 00:00 CT through December 30, 17:55 CT (2026-12-30T23:55:33Z). 199 curated entries (49 merged, 150 open); 69 first posted in the latest 24 hours. Since the previous snapshot: 2 new research PRs, 0 older entries newly curated and 1 existing entries updated. 113 named record-comparison rows, not 113 independently confirmed world records.
<!-- snapshot:end -->

- [Changes since previous snapshot](data/breakthroughs-since-previous.md)
- [Full catalogue](data/breakthrough-catalogue-updated.md)
- [Last 24 hours](data/breakthroughs-last-24h.md)
- [Canonical structured data](data/breakthrough-catalogue-updated.json)
- [Catalogue CSV](data/breakthrough-catalogue-updated.csv)
- [Record comparison CSV](data/breakthrough-record-register.csv)
- [GF(4) portfolio detail](data/gf4-hermitian-comparison-cells.csv) (127 comparisons, including 2 excluded from the 125 provisional claim; overlaps with earlier packages)
- [Previous snapshot](https://github.com/Foundation-0/eoy26/tree/d5bf2dcc66eda646baad2223f10de06862c42a29/data)

Preserve qualifiers, exact source links, attribution, and distinction between historical records, record candidates, and known-result certificates.
