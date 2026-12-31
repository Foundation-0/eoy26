# eoy26

Last week of 2026 breakthrough tracker.

## Website

https://foundation-0.github.io/eoy26/ explains all 215 entries for readers without a technical background, with an interactive picture for each one.

The site is a showcase of the science and of how fast it is moving. It does not describe how the work is reviewed, merged or tracked. That information, with the evidence, full limits and attribution of every entry, stays in [data](data). On the site a claim carries at most one short scope line, such as “Proposed proof” or “Assumes the Riemann hypothesis”.

The site is in [docs](docs). It is plain HTML, CSS and JavaScript with no build step, and it shows the snapshot below. To see it locally, run `python3 -m http.server` inside `docs`.

## Updating

1. Edit the facts in [data/breakthrough-catalogue-updated.json](data/breakthrough-catalogue-updated.json): entries, record comparisons, the cutoff `scope.through`, and `editorial_shortlist`, which is the list of breakthroughs below the opening (`figure` is the measured change, set large; `scope` is the short qualifier and `link` the link’s label on the site; `tier` and `status` stay here). An entry’s `public_result` is the exact result as the site words it, where `result` mentions process.
2. A new entry also needs its plain-language copy in [docs/data/entries.json](docs/data/entries.json), one record per line. Only `t s d m c topic viz p kind` are written by hand there; `c` is the one-line scope. Full limits and the evidence grade are `limits`, `plain_limits` and `evidence_grade` in the catalogue.
3. Run `python3 tools/sync.py`. It recomputes the 24-hour window and every count, and rewrites the Markdown and CSV exports, the facts in `entries.json`, the list of breakthroughs, the counts on the page and the snapshot below. It refuses to write if an entry has no copy, if a count is ambiguous, if a proposal is presented as a theorem or as proved, or if process language (reviews, pull requests, merges and the like) reaches the site.
4. Run `python3 tools/sync.py --check` before committing. It changes nothing and fails if a file is out of step.
5. If the number of results changed, run `node tools/preview.js` to redraw `docs/preview.jpg`, the picture shown in link previews.

## Research data snapshot

<!-- snapshot:start (written by tools/sync.py) -->
December 25, 00:00 CT through December 31, 03:08 CT (2026-12-31T09:08:33Z). 215 curated entries (72 merged, 143 open); 54 first posted in the latest 24 hours. Since the previous snapshot: 11 new research PRs, 2 older entries newly curated and 23 existing entries updated. 117 named record-comparison rows, not 117 independently confirmed world records.
<!-- snapshot:end -->

- [Changes since previous snapshot](data/breakthroughs-since-previous.md)
- [Full catalogue](data/breakthrough-catalogue-updated.md)
- [Last 24 hours](data/breakthroughs-last-24h.md)
- [Canonical structured data](data/breakthrough-catalogue-updated.json)
- [Catalogue CSV](data/breakthrough-catalogue-updated.csv)
- [Record comparison CSV](data/breakthrough-record-register.csv)
- [GF(4) portfolio detail](data/gf4-hermitian-comparison-cells.csv) (127 comparisons, including 2 excluded from the 125 provisional claim; overlaps with earlier packages)
- [Previous snapshot](https://github.com/Foundation-0/eoy26/tree/2657d72f328837752a432e350bba63db16e655aa/data)

Preserve qualifiers, exact source links, attribution, and distinction between historical records, record candidates, and known-result certificates.
