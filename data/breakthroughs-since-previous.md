# Breakthrough catalogue | Dec 25–30, 2026

Friday 00:00 CT through Dec 30 17:55 CT. 199 curated entries (49 merged, 150 open); 719 cumulatively observed PRs across six orgs.

Latest 24h: Dec 29 17:55 CT to Dec 30 17:55 CT. New = first posted as PR, not first discovered. Since previous snapshot: 2 newly posted research entries, 0 older entries newly curated, 1 older entry updated. Known-result certificates, prototype/negative results and provisional record comparisons are separate from new solves. Record register contains 113 named comparison rows, not independently confirmed world records. GF(4) portfolio includes overlaps; detailed cell ledger is separate.

## Since the previous catalogue (2026-12-30 23:19:31 UTC → 23:55:33 UTC)

### Newly posted research (2)

### Candidate

- [Foundation-0/math0#517](https://github.com/Foundation-0/math0/pull/517) **Fang–Huang Question 7.1: negative answer and extensions** (open; candidate) — Question 7.1 of arXiv:2611.27793 asks whether a connected graph H attains maximum H-intersecting density 2^(−e(H)) exactly when it is vertex-transitive. Vertex transitivity is not sufficient: the complement of the 7-prism (14 vertices, 70 edges, connected, vertex-transitive) is beaten for every n≥14, since the 2,390,480 complements of matchings on 14 points exceed 2^21. The report proves the same for every larger prism and adds a 38-regular family whose ratio (149405/131072)^a is unbounded.  
  Evidence: Read the pinned proof; the base case needs no computer. Recomputed the count and embedded all 243 types of union of two matchings with separate code for this catalogue. Replayed both supplied exact checkers. Limits: The prism counterexample was already in the body of public issue solved-conjectures #3644, opened 27 Dec 2026, which describes it as awaiting independent review; no priority is claimed for it. The converse, whether equality forces vertex transitivity, stays open. Extensions are N1 provisional and were not separately refereed here. [Source](https://github.com/Foundation-0/math0/blob/0e58178b57b67c2af227f897bd38c241d199846c/studies/fang-huang-3644/REPORT.md)

### Negative

- [Moissanite-Labs/kernels#108](https://github.com/Moissanite-Labs/kernels/pull/108) **Residual adapter gate: repairs denials, still short of the probe’s gate** (open; negative) — A residual adapter answers 146 and 115 of 216 questions on two test sets, against 59 and 54 for the earlier bottleneck transformer and 157 and 121 for the linear probe. It rejects all 72 possessive denials on both sets, where the bottleneck stored all 72. On the fresh set it still stored 32 false facts.  
  Evidence: Read the pinned report. Replayed the supplied verifier on the stored score tables (42,336 decisions). The GPU run itself was not repeated. Limits: Verdict SHORT_GATE_INFEASIBLE at 16K tokens: no learned arm passed on any seed of either set. The adapter abstains on true statements in unseen phrasing. Synthetic text, one laptop GPU. [Source](https://github.com/Moissanite-Labs/kernels/blob/774848d5ec7adc5f51e040b37f2cc2b91d493213/studies/kernels103-residual-adapter-dual-holdout/README.md)


### Older work newly curated or updated

- [Foundation-0/continuum#102](https://github.com/Foundation-0/continuum/pull/102) **Rotating entropic-wall obstruction** (open; negative) — Ricci wall leaves Kerr unchanged; spherical repair not stable under general rotation. Clock-wall third bounce in the low-spin wall-30 case passes T1–T7 by the direct route and by the Orda bridge. The wall-100 case stays inside all seven limits but does not count under the registered rule. Three milder fourth-bounce controls agree with #106 to 0.2% or better. Before phase 3 the strongly charged interior changes in steps: in four preregistered cases 67 of 67 velocity pairs obey the rule v→2−v or v→1−v.  
  Evidence: Read the pinned check. Independent implementations agree in the qualified case; energy-normalized constraint gate; own-term normalization fails. Author test CASCADE.md read, not rerun. Limits: Working draft, no novelty claimed. Wall-100 fails the agreement rule on the largest light, and its coarser run loses 20% of the charge. Two higher-spin wall-100 crossings unresolved; with a weak wall and high spin T4 and T7 fail. Endless no-radiation solution geodesically incomplete; no generic regularity proof. The step rule is known from the study of singularities and is confirmed for at most five steps at one place; the bridge does not cross phase 3 in the (0.9, 0.1, 30) case. [Source](https://github.com/Foundation-0/continuum/blob/5b62fa40a181e448eae734d3f859a4b93d74e378/studies/entropic-madelung-equilibrium/THIRD_BOUNCE_CHECK.md)


## New named comparator rows

None in the observed catalogue.

## GF(4) portfolio detail

[All 127 comparison cells](gf4-hermitian-comparison-cells.csv). 118 unconditional + 7 table-dependent candidates after excluding 1 cross-check and 1 known prior. Only 15 further cells versus earlier #50; do not add this entire portfolio to the preceding totals.
