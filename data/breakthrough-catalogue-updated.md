# Breakthrough catalogue | Dec 25–30, 2026

Friday 00:00 CT through Dec 30 00:29 CT. 135 curated entries (34 merged, 101 open); 655 observed PRs across six orgs.

The latest 24 hours mean **Dec 29 00:29 CT to Dec 30 00:29 CT**. New = first posted as a PR, not necessarily first discovered. Older merges/updates are separate. Records beat specified comparators; worldwide priority and table adoption are separate from independently checked witnesses. Portfolio rows can overlap and must not be summed as world records.

## Last 24 hours: new research

67 new entries.

### Theorem

- [Foundation-0/math0#499](https://github.com/Foundation-0/math0/pull/499) **Five fixed-width Clifford+T Lean equivalence proofs** (open; theorem) — Exact complex amplitudes including global phase for five bundled gate lists; 10-bit QCLA 79 T, depth 20, 208 CNOTs.  
  Evidence: Author kernel replay, 24 negative controls; pinned README read. Limits: No global optimum or other widths; references not compared to upstream originals, no hardware. [Source](https://github.com/Foundation-0/math0/blob/e15f901b4b0854b6278a8710b258288081872fee/studies/clifford-t-fixed-width-arithmetic-lean/README.md)
- [Foundation-0/math0#496](https://github.com/Foundation-0/math0/pull/496) **Nonmonomial quantum error basis, dimension 30** (open; theorem) — 900 unitaries in dimension 30 give a nonmonomial nice error basis, smaller than the published dimension-165 example.  
  Evidence: Independent group obstruction check; author Lean abstract proof and supplementary Mathlib bridge. Limits: Already solved by Klappenecker–Rötteler (2003/2005); no first formalization or minimal dimension claim; complex bridge pending replay. [Source](https://github.com/Foundation-0/math0/blob/432feb98de737ce7744cfa7e1dce9b2c63489000/studies/open-quantum-problem-6-nonmonomial-neb/README.md)
- [Foundation-0/quotient-lp-bounds#40](https://github.com/Foundation-0/quotient-lp-bounds/pull/40) **Exact rational sphere-packing certificates** (open; theorem) — Cohn–Elkies algebraic certificates for selected dimensions 2–36.  
  Evidence: Author exact verifier and Lean algebraic kernel. Limits: No new packing record; analytic inputs cited, not all fully Lean. [Source](https://github.com/Foundation-0/quotient-lp-bounds/blob/ce4a1bbd89ed907df0245af6c2975ca4b85baf9e/studies/cohn-elkies-exact-sos-d2-36/README.md)
- [Foundation-0/physics0#25](https://github.com/Foundation-0/physics0/pull/25) **Finite-resolution entropy and memory** (open; theorem) — Exact entropy gap D(μ||Πμ), sharp coarse-commutation bound and exact discrete memory identity.  
  Evidence: Related #103 Lean kernel; written checks. Limits: No derivation of physical arrow, quantization, or new GR theory. [Source](https://github.com/Foundation-0/physics0/blob/469be4d2faf00b41e7c8d490f462f43be98d1ce4/studies/finite-resolution-equilibrium/README.md)

### Candidate

- [Foundation-0/physics0#33](https://github.com/Foundation-0/physics0/pull/33) **Hubbard exact Lean certificate** (open; candidate) — e≥−0.864008912617 at t=1,U=8,n=7/8, improving Han −0.867.  
  Evidence: Author Lean and exact Python; independent comparator check. Limits: Wang's accepted same-model −0.85250429 is stronger; H13 also lists −0.813065 (not replayed). No frontier record. [Source](https://github.com/Foundation-0/physics0/blob/6b708ac5173b508921665cb25b9deaa5c5dec4d0/studies/doped-2d-hubbard-u8-n78-exact-bound/README.md)
- [Foundation-0/math0#497](https://github.com/Foundation-0/math0/pull/497) **Exact binary deletion covering periods** (open; candidate) — M(2..7)=2,2,6,10,16,24; 35≤M(8)≤44.  
  Evidence: Independent enumeration through n=6; author C forward-checking n=7/8; Lean minimality only n≤4. Limits: Asymptotic constant still between 1 and 4; n=7/8 lower proof and priority pending. [Source](https://github.com/Foundation-0/math0/blob/ac249e6b4b8200fe61f9ff34dc0d11e69016c637/studies/binary-deletion-covering/README.md)
- [Foundation-0/math0#495](https://github.com/Foundation-0/math0/pull/495) **Binary matroidal K₃,₅ matching-order construction** (open; candidate) — Cubic graph gives 2^(2m) points in dimension 3m, gcd(m,6)=1, avoiding K₃,₅ pair-sum configurations; matches Ge's 2/3 exponent.  
  Evidence: Independent examination of 522,753 shift pairs at m=5, max fiber 4; m=4 negative control reaches 16. Written conic argument checked. Limits: General geometric bridge not fully Lean; remove zero and check binary representation equivalence/padding for matroidal interpretation; priority pending. Not a direct improvement over PTT in a different ambient setting. [Source](https://github.com/Foundation-0/math0/blob/89ecd3e11cb93f9c22c29e2444585a4f3e6374c3/studies/binary-matroidal-kst-k35/README.md)
- [Foundation-0/physics0#31](https://github.com/Foundation-0/physics0/pull/31) **Hubbard exact SOS lower bound (superseded)** (open; candidate) — e≥−0.88336, U=8, n=7/8; internal earlier −1.0724884625.  
  Evidence: Author exact Python; Lean small certificate −0.98352 only. Limits: Superseded by #33, stronger prior same-model exact bound −0.85250429. Not a world record. [Source](https://github.com/Foundation-0/physics0/blob/ef031202d1940a1c7d1c2be7f70d1180676a3fec/studies/hubbard-doped-u8-n7-8-sos/README.md)
- [Foundation-0/math0#494](https://github.com/Foundation-0/math0/pull/494) **Exact symmetric binary tensor rank 23** (open; candidate) — Explicit ten-variable symmetric 3-tensor over F2 has rank 23 and minimum independent-layer depth 3. Separately d≤60 for [98,16] over F4.  
  Evidence: Author kernel replay; independent subset-XOR replay of 8+8+7 layers verifies all 23 masks and independent layer sizes. Symmetric rank lower proof not independently replayed. Limits: Rank is symmetric, not unrestricted. Coding-branch general argument not Lean; independent review pending. [98,16] supersedes conditional bound in quotient #50. [Source](https://github.com/Foundation-0/math0/blob/8d26607fe4245c0d2b512b2de692e277300aa394/studies/witt-golay-rank23-duality-cert/WittGolay/Rank23.lean)
- [Foundation-0/math0#493](https://github.com/Foundation-0/math0/pull/493) **Exact Laver A3 multiplication tensor rank** (open; candidate) — Rank exactly 13 over every field for the 8-element Laver table.  
  Evidence: Author kernel replay; independent reconstruction of A3 table, all 512 self-distributivity instances, 512 integer tensor coefficients, and unit-coordinate separations for the 4+3+6 lower proof. General lower-proof assembly and fresh kernel build pending. Limits: Independent kernel replay and literature priority pending; not a general width formula or faster hardware. [Source](https://github.com/Foundation-0/math0/blob/0490b4e431cefb60508ecd8d169d5a3387891b74/studies/laver-a3-tensor-rank-bounds/LaverTensorRank.lean)
- [Foundation-0/physics0#30](https://github.com/Foundation-0/physics0/pull/30) **Reflection-cone many-body bounds** (open; candidate) — Exact J1–J2 lower bound −0.52255, Hubbard U=8 −0.64634125, square Heisenberg −0.68912 per site; multi-field charged-area and entropy bounds.  
  Evidence: Author exact rational factorization and partly formalized continuum inequalities. Limits: Finite-torus-to-bulk reflection-positivity step is written, not kernel-checked; N0 vs best published numerical results. [Source](https://github.com/Foundation-0/physics0/pull/30)
- [Foundation-0/quotient-lp-bounds#48](https://github.com/Foundation-0/quotient-lp-bounds/pull/48) **Constant-weight and quantum code certificates** (open; candidate) — 18 improved binary constant-weight ceilings; eight candidate quaternary stabilizer distance improvements 4→5, seven reaching cited table upper bound.  
  Evidence: Author exact checkers and Lean framework. Limits: Johnson harmonic derivation needs independent review; Lean framework does not instantiate concrete bounds; external acceptance pending. [Source](https://github.com/Foundation-0/quotient-lp-bounds/pull/48)
- [Foundation-0/math0#489](https://github.com/Foundation-0/math0/pull/489) **Zero circuit-distance loss in cyclic product codes** (open; candidate) — Five bilayer constructions preserve code distance in both CSS sectors, including [[840,12,14]] depth 6 and [[1638,16,13]] depth 5.  
  Evidence: Author exact Python/SAT witnesses and Lean hook-holonomy criterion. Limits: One clean-start extraction cycle with ideal closing syndrome. Scope limited to listed families; do not infer all non-product codes lose distance. [Source](https://github.com/Foundation-0/math0/blob/5c97cd1a9ee955efc07a80c41a55bf4f72342647/studies/quantum-holonomy-circuit-qldpc/README.md)
- [Foundation-0/math0#487](https://github.com/Foundation-0/math0/pull/487) **High-distance bilayer quantum memory** (open; candidate) — 13 finite codes; [[180,4,14]] achieves claimed circuit distance 14 in 5 CNOT layers at weight 5.  
  Evidence: Author Lean framework and exact saved-witness verifier; README inspected. Limits: Need independent replay of full distance-lower certificates, not just witness structure; model-specific, no hardware demonstration. [Source](https://github.com/Foundation-0/math0/blob/37c89257642a9eb4345cf382a8399363767988a4/studies/bilayer-qldpc-circuit-codesign/README.md)
- [Foundation-0/physics0#29](https://github.com/Foundation-0/physics0/pull/29) **Swift–Hohenberg symmetry-breaking and spectral gap** (open; candidate) — Certified steady branch not translation-equivalent under coordinate exchange; double-well gap ~2.72×10⁻¹⁴, eigenvalue enclosures width 10⁻²⁰⁰.  
  Evidence: Author exact rational contraction and spectral checks; Lean arithmetic kernel. Limits: Written analytic estimates, not independent full proof review or general PDE solution. [Source](https://github.com/Foundation-0/physics0/blob/71ed7089782eb29353da601c54a6cb84f025c1c6/certs/fluids-plasma/fluid-swift-hohenberg-spectral-gap/README.md)
- [Foundation-0/math0#483](https://github.com/Foundation-0/math0/pull/483) **Information quotient obstruction audit** (open; candidate) — Landau lower endpoint 34.48812211044; 672 qubits necessary/sufficient within specified cyclic-product family; other constrained graph/design obstructions.  
  Evidence: Author exact checks and conditional Lean arithmetic. Limits: Analytic reduction written; not global minima. Landau overlaps quotient #47 and earlier #473. [Source](https://github.com/Foundation-0/math0/pull/483)
- [Foundation-0/physics0#28](https://github.com/Foundation-0/physics0/pull/28) **Thermodynamic-limit ground-state energy brackets** (open; candidate) — 19 rational energy brackets across five quantum many-body models.  
  Evidence: Author exact certificates. Limits: Independent review of finite-to-bulk and analytic bridges pending; not established better than best prior numerical values. [Source](https://github.com/Foundation-0/physics0/pull/28)
- [Foundation-0/continuum#106](https://github.com/Foundation-0/continuum/pull/106) **Sharp equilibrium and entropy obstructions** (open; candidate) — Sharp axisymmetric charged-area inequality and strengthened quartic accumulated entropy bound; 16 rational Fourier-equilibrium certificates and nine counterexamples. Companion #102 reports independent check of area identity and nine-case polar follow-up.  
  Evidence: Author Lean scalar/algebraic theorems and exact checks. Limits: Conditional sharp inequalities; no universal dynamics/black-hole completeness theorem. [Source](https://github.com/Foundation-0/continuum/blob/63027078b6338340e24d1bcc63bca086d8a31d0c/studies/equilibrium-resolution-obstructions/README.md)
- [Foundation-0/quotient-lp-bounds#47](https://github.com/Foundation-0/quotient-lp-bounds/pull/47) **Universal positivity dual bounds** (open; candidate) — S⁴ strength-7 polynomial ceiling rounds to 73 nodes; rank/parity argument gives ≥74. Landau bracket 34.48812211044≤W*<34.488145977; orbit lower bound on S².  
  Evidence: Author Lean certificate soundness and exact Python. Limits: Geometric/analytic hypotheses outside Lean; no new table record. Landau overlaps #483. [Source](https://github.com/Foundation-0/quotient-lp-bounds/pull/47)
- [Foundation-0/math0#481](https://github.com/Foundation-0/math0/pull/481) **Autocorrelation design and restricted nonexistence** (open; candidate) — 1,728 length-54 phase words in 333 orbits, six Ramanujan Cayley graphs, exclusion of CW(732,169) under injective support projection mod 183.  
  Evidence: Author exact finite verifier and Lean shared algebra. Limits: Restricted family only, not unrestricted nonexistence; priority unverified. [Source](https://github.com/Foundation-0/math0/pull/481)
- [Foundation-0/math0#480](https://github.com/Foundation-0/math0/pull/480) **Butson BH(19,15) nonexistence and determinant bound** (open; candidate) — Candidate exclusion of 19×19 fifteenth-root Hadamard matrix; proposed order-65 determinant ceiling 0.956% below Barba.  
  Evidence: Pinned checker, terminal Lean contradictions; Aalto table lists BH(19,15) unknown. Limits: Missing proof that all arbitrary matrices reduce to the two tested block families; projected Gram, larger block exclusion and symmetry coverage needed. C++ cross-check is separate Legendre task. Lower determinant ties prior; priority pending. Credit arXiv:2611.24322. [Source](https://github.com/Foundation-0/math0/blob/aaeeda457b441ce84bcf8987805831a5a4241f37/studies/butson-bh19-15-nonexistence-maxdet/README.md)
- [Foundation-0/math0#477](https://github.com/Foundation-0/math0/pull/477) **Laver tensor lower bounds and filtered algebra** (open; candidate) — Written rank lower bound 2^(m+1)−m−1 and border bound 2^m+ceil(2^m/8), m≥2; rank 5 at width 2.  
  Evidence: Author Lean abstract filtration results and exact finite checks. Limits: General Laver rank arguments written, not formalized; not global shtuka/Langlands result; #493 is stronger exact width-3 result. [Source](https://github.com/Foundation-0/math0/pull/477)
- [Foundation-0/quotient-lp-bounds#43](https://github.com/Foundation-0/quotient-lp-bounds/pull/43) **Infinite-family subspace and covering bounds** (open; candidate) — 48 direct ceiling improvements, 156 recursive consequences, 3 covering bounds and two infinite-family polynomial bounds.  
  Evidence: Author exact rational checks and Lean module. Limits: Distinguish direct from induced rows; open, independent review and priority pending. [Source](https://github.com/Foundation-0/quotient-lp-bounds/blob/99e82439fce950ce3165ef088b00cfa3d83950a8/studies/subspace-covering-infinite-families/README.md)
- [Foundation-0/math0#473](https://github.com/Foundation-0/math0/pull/473) **Landau constant enclosure** (open; candidate) — 34.488120≤W*<34.488145977, all-degree lower bound; asymptotic fixed-kernel VK constant 48.158308.  
  Evidence: Author SOS certificates and Lean algebraic kernel. Limits: Analytic bridge written, narrower scope than frequency-dependent alternatives; no new all-height zeta theorem. [Source](https://github.com/Foundation-0/math0/blob/0a7fc07f34890fd6bfbaef131f068a3c95547eb7/studies/explicit-zeta-fejer-riesz-polynomials/REPORT.md)
- [Foundation-0/math0#472](https://github.com/Foundation-0/math0/pull/472) **Quantum memory circuit distance** (open; candidate) — 132 physical/2 logical, circuit distance 12 over five CNOT layers; 1 vs 106 failed blocks for Gross in 131072 shots at p=.005.  
  Evidence: Author exact certificates, 49 Lean theorems, benchmark receipts. Limits: Single noisy cycle ideal closure; lower logical capacity; no hardware or threshold claim. [Source](https://github.com/Foundation-0/math0/blob/6b6dd078789878c4fc38d2193105eef7f0a21397/studies/fault-tolerant-qldpc-circuit-distance/BENCHMARK_RESULTS.md)
- [Foundation-0/math0#470](https://github.com/Foundation-0/math0/pull/470) **Function-field divisor sharpness** (open; candidate) — Uniform factor over prime powers exactly 1 in stated model; q=16 conditional cap 4097 attained.  
  Evidence: Author written proof plus verified arithmetic kernel. Limits: Conditional principal-divisor hypothesis; unrelated scaled circuit result assumes P=NP. [Source](https://github.com/Foundation-0/math0/blob/9663374767b86b9d0feb6b8d28908c88392c49c9/studies/divisor-kannan-rational-absint/README.md)

### Record

- [Foundation-0/physics0#35](https://github.com/Foundation-0/physics0/pull/35) **Square-lattice J1–J2 Heisenberg lower bounds** (open; record) — g=0: −0.678873 vs −0.678874405 cited; g=.4: −0.529750; g=.5: −0.503815 vs numerical Wang −0.510813; g=.6: −0.528073173998.  
  Evidence: Author exact 106,930 roots and written transfer, certificate binaries external. Limits: Named-comparator candidate; g=.6 weaker than numerical −0.505984; no phase identification, independent replay or Lean main proof. [Source](https://github.com/Foundation-0/physics0/pull/35)
- [Foundation-0/physics0#34](https://github.com/Foundation-0/physics0/pull/34) **Kagome 16-site exact lower bound** (open; record) — −0.445942291 vs −0.447865601 internal, −0.446080 and −0.445996 archived numerical comparators.  
  Evidence: Author exact 19,305 pivots and written transfer; certificate binaries external. Limits: Record candidate against named proposals, not worldwide priority; no Lean main bound; credits jjoshua2 and collaborators. [Source](https://github.com/Foundation-0/physics0/pull/34)
- [Foundation-0/math0#498](https://github.com/Foundation-0/math0/pull/498) **Fixed-width Clifford+T gate schedules** (open; record) — 19 benchmarks, 73 QASM schedules; qcla_adder_10 79/79/232→79/20/208, qcla_com_7 67/49/125→67/16/120, GF(2^8) 115/114/805→99/5/712 (T/depth/CNOT).  
  Evidence: Author exact verifier and pinned README; five endpoints partly covered by #499. Limits: Tradeoffs, prior T-par lower depth under different model; only 639 run schedules searched. Field comparisons T count only; no hardware or global optimum. [Source](https://github.com/Foundation-0/math0/blob/62cd1a3ae10004af5fb1dab90e8a8c47a6707f7e/studies/clifford-t-fixed-width-arithmetic-frontier/README.md)
- [Foundation-0/physics0#32](https://github.com/Foundation-0/physics0/pull/32) **Kagome exact 14-site certificate (superseded)** (open; record) — Lower bound −0.449032265→−0.447865601 against prior unreviewed exact certificate.  
  Evidence: Author exact Python and written entropy transfer; Lean torus −0.4781 only. Limits: Superseded by #34; stronger numerical comparator −0.446080; no priority claim. [Source](https://github.com/Foundation-0/physics0/blob/faa5fe71df1b91c62088ac0fe3181f3e150cda08/studies/kagome-heisenberg-exact-lower-bound/README.md)
- [Foundation-0/quotient-lp-bounds#50](https://github.com/Foundation-0/quotient-lp-bounds/pull/50) **Hermitian quaternary distance ceilings** (open; record) — Five strict table improvements; unconditional [191,10] and [195,10] reductions; three extension-licensed in this package.  
  Evidence: Author exact Farkas replay and Lean Hermitian calculus. Limits: [98,16] unconditional follow-up in #494; don't double count. Other two conditional; [116,7] prior known. [Source](https://github.com/Foundation-0/quotient-lp-bounds/blob/c47870f229bb127260c4d5a4f62b9f14f81b6bb7/f4_hermitian_bounds/README.md)
- [Foundation-0/math0#490](https://github.com/Foundation-0/math0/pull/490) **Sparser matrix-multiplication formulas and shorter circuits** (open; record) — 2×6×8 307→300 additions; rank-48 4×4×4 681→616 nonzero coefficients; other fixed-rank sparsity gains.  
  Evidence: Author exact verifier; 4×4×4 Lean certificate of support and tensor identity; pinned README inspected. Limits: No rank reduction, asymptotic or wall-time improvement; comparator priority and independent replay pending. [Source](https://github.com/Foundation-0/math0/blob/6b6f3071f7e8df618c9df8d0e3a31b7b333766ca/studies/fmm-wave2-circuit-reductions/README.md)
- [Foundation-0/quotient-lp-bounds#49](https://github.com/Foundation-0/quotient-lp-bounds/pull/49) **Mixed-alphabet covering codes** (open; record) — 19 strict lower-bound improvements among 35 exact certificates, total length 14.  
  Evidence: Author exact integer/rational checks and Lean LP dual soundness. Limits: Compare named prior, no worldwide priority; open review. [Source](https://github.com/Foundation-0/quotient-lp-bounds/pull/49)
- [Foundation-0/math0#486](https://github.com/Foundation-0/math0/pull/486) **Sidon–Ramsey lower bound** (open; record) — 13 Sidon classes partition 1–179, giving SR(13)≥180 vs cited 175; 13 tighter C4-free graph ceilings.  
  Evidence: Independently extracted the 13 classes from the pinned Lean file and verified complete partition 1–179 and all 1,324 unordered pair sums within classes (including doubles); inspected Lean SR13_lower. Author reports fresh kernel replay. Limits: Upper endpoint 213 reported, not solved. Graph inequalities rely on written counting proof; priority pending. [Source](https://github.com/Foundation-0/math0/blob/288e5e36645749639853b538d574861d224b5fd9/studies/sidon-ramsey-sr13-extremal-witnesses/lean/SidonRamseySR13.lean)
- [Foundation-0/math0#484](https://github.com/Foundation-0/math0/pull/484) **Fixed-rank multiplication sparsity records** (open; record) — 20 fixed-multiplication-count improvements, including 2 shorter addition circuits; 35 complex-rank intervals with 9 closed endpoints.  
  Evidence: Author exact verifier and Lean finite certificate. Limits: No lower rank or better exponent; do not aggregate overlapping follow-up with #490. [Source](https://github.com/Foundation-0/math0/pull/484)
- [Foundation-0/math0#482](https://github.com/Foundation-0/math0/pull/482) **Exact arithmetic circuit schedules** (open; record) — Depth reductions for specified linear layers and 1.71× fewer total reductions for an inverse transform in the stated arithmetic model.  
  Evidence: Author exact integer verifier and Lean arithmetic certificates. Limits: Operation counts only, no runtime or constant-time hardware audit. [Source](https://github.com/Foundation-0/math0/pull/482)
- [Foundation-0/physics0#27](https://github.com/Foundation-0/physics0/pull/27) **Exact PDE enclosures and energy-gap certificates** (open; record) — Matched Kuramoto–Sivashinsky error 0.084→≤0.00328; matched Swift–Hohenberg enclosure within 1/5500 of prior interval half-widths.  
  Evidence: Author two exact verifiers, Lean scalar kernels. Limits: Only matched enclosures N1; other finite benchmarks/local obstructions N0. [Source](https://github.com/Foundation-0/physics0/pull/27)
- [Foundation-0/quotient-lp-bounds#45](https://github.com/Foundation-0/quotient-lp-bounds/pull/45) **Ternary code upper bounds** (open; record) — Seven strict distance upper-bound reductions by one vs pinned tables.  
  Evidence: Author exact Farkas checks and spectrum-infeasibility Lean module. Limits: Derivation from abstract codes not full Lean; none closes entire gap; priority pending. [Source](https://github.com/Foundation-0/quotient-lp-bounds/pull/45)
- [Foundation-0/quotient-lp-bounds#46](https://github.com/Foundation-0/quotient-lp-bounds/pull/46) **Exact spherical code constructions** (open; record) — 21 candidate improved dimension-cardinality entries in dimensions 22 and 23; 23/88 max inner product 0.090895083541→0.090862910761.  
  Evidence: Author exact rational unit vectors and pairwise checks. Limits: No optimum or table adoption; some inherited/suboptimal baselines. [Source](https://github.com/Foundation-0/quotient-lp-bounds/pull/46)
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) **Girth-seven cage and directed interconnects** (open; record) — 14,204 vertices for a connected 20-regular girth-7 graph, 28 fewer than Millions' dated 14,232 witness; directed degree-3 diameter-6 Cayley graph 432 vs dated public table 333 and internal 360.  
  Evidence: Independent raw adjacency replay, all-root girth exclusion and explicit 7-cycle; independent generator reconstruction and exhaustive directed BFS. Limits: Not optimality or table adoption; unequal distance profiles show only this witness is non-transitive. Other 25 comparison rows / 21 distinct witnesses remain author-reported. [Source](https://github.com/Foundation-0/math0/blob/2cdcd754510a5c5878a9212fe434c87440e8dbdf/studies/cayley-degree-diameter-and-cages-wave2/results/cages/regular_20_7.json)
- [Foundation-0/quotient-lp-bounds#44](https://github.com/Foundation-0/quotient-lp-bounds/pull/44) **Spherical designs and algebraic SICs** (open; record) — 51 fewer-node design certificates across S²/S³/S⁴; five algebraic SIC-POVMs in dimensions 39,52,67,103,199.  
  Evidence: Author exact enclosure verifiers and Lean framework. Limits: No global minimality; boxes certify existence/local uniqueness on slices, center need not be exact; compare with #42 for overlap. [Source](https://github.com/Foundation-0/quotient-lp-bounds/blob/06380c59c827da1294c3c5aee7d40668d15f4af8/studies/spherical-designs-high-strength/README.md)
- [Foundation-0/math0#475](https://github.com/Foundation-0/math0/pull/475) **Weighing matrices: exact certificate portfolio** (open; record) — 158 certificates; 66 table gaps filled, 11 candidate new values at orders 180 and 184; coverage at five orders combined with published results.  
  Evidence: Author exact verifier and Lean framework; prior lemma checked. Limits: #474 overlaps. NOT a correction of original Lemma 2, which already assumes aggregate amicability; only a counterexample to a weakened hypothesis. Priority pending. [Source](https://github.com/Foundation-0/math0/pull/475)
- [Foundation-0/math0#471](https://github.com/Foundation-0/math0/pull/471) **Directed degree-diameter records** (open; record) — Three audited table gains: (3,4) 60→72, (3,6) 336→360, (4,3) 60→72.  
  Evidence: Author exact graph/certificate checker. Limits: No optimality or priority established. [Source](https://github.com/Foundation-0/math0/blob/8500eeda689b454cac3c4c38ca422f2c8a21aeaf/studies/degree-diameter-cages-ramanujan/README.md)
- [Foundation-0/quotient-lp-bounds#42](https://github.com/Foundation-0/quotient-lp-bounds/pull/42) **Exact spherical designs and frames** (open; record) — Five two-sphere designs with two fewer points each; 22 Weyl-Heisenberg SIC fiducials verified.  
  Evidence: Author exact algebra and Lean module. Limits: Scoped comparator/priority; not general SIC existence. [Source](https://github.com/Foundation-0/quotient-lp-bounds/blob/ca919539b6b64be67f12a0cc6e10c4bbca5404c8/studies/equiangular-sic-mub-tdesigns/README.md)
- [Foundation-0/math0#466](https://github.com/Foundation-0/math0/pull/466) **High-distance CSS code portfolio** (open; record) — 15 exact-distance CSS candidates, max score 24.2 for [[150,30,11]] weight 8; [[160,32,10]] weight 7.  
  Evidence: Author C/Python exhaustive searches; official local verifier receipts. Limits: Challenge snapshot records, not server acceptance or circuit fault distance. [Source](https://github.com/Foundation-0/math0/blob/88eede6bee3f32e5d049af6789c08be5e07f69ab/studies/qldpc-high-distance-exact-certificates/README.md)
- [Foundation-0/quotient-lp-bounds#37](https://github.com/Foundation-0/quotient-lp-bounds/pull/37) **Classical coding-table exact results** (open; record) — Across #33/#35/#37: 14225 tightened table ceilings, 116 exact dimensions, 20 new-priority candidates; 3518 provisional N1.  
  Evidence: Author exact rational certificates and explicit constructions; #464 formalizes ten earlier candidates. Limits: Many reproduce prior results; do not call 14225 novel discoveries. #33 PR body mismatched; actual REPORT used. [Source](https://github.com/Foundation-0/quotient-lp-bounds/blob/e090aea59863a11f268cb9ca8196e973db43486c/studies/gf2-gf7-gf8-gf9-grand-slam/prior_art/FINDINGS.md)
- [Foundation-0/math0#462](https://github.com/Foundation-0/math0/pull/462) **Clifford+T circuit benchmarks** (open; record) — 15 count and 25 depth gains among 43 unambiguous benchmarks, original width.  
  Evidence: Author exact unitary certificates. Limits: 32-bit polynomial reducible; huge CNOT costs, no routed/hardware win. [Source](https://github.com/Foundation-0/math0/blob/c3c04c3647723dab5b0357d4008fdc6aebb9fcf9/studies/clifford-t-wave2/README.md)
- [Foundation-0/math0#461](https://github.com/Foundation-0/math0/pull/461) **Rectangular multiplication certificates** (open; record) — 202 exact formulas, 154 formats, 244 improvements against audited catalogue; 16×18×23 integer 3878→3780.  
  Evidence: Author exact coefficient checker. Limits: Not global optimum or measured compute speed. [Source](https://github.com/Foundation-0/math0/blob/0cce963f65b41d65faa7fc2a8423fb40bb5a428e/studies/exact-fmm-wave2/README.md)
- [Foundation-0/quotient-lp-bounds#36](https://github.com/Foundation-0/quotient-lp-bounds/pull/36) **Quantum stabilizer coding tables** (open; record) — 137 exact distance closures, of which 46 provisional N1; 1430 tightened ceilings, 67 provisional N1.  
  Evidence: Author exact checker. Limits: Not all new; table-maintainer acceptance and priority pending. [Source](https://github.com/Foundation-0/quotient-lp-bounds/blob/e35c347fc354d6216023281d400bb5c9095c1100/studies/binary-stabilizer-shadow-lp-bounds/prior_art/FINDINGS.md)

### Prototype

- [Moissanite-Labs/weft-loom#92](https://github.com/Moissanite-Labs/weft-loom/pull/92) **Signed preconditioning and spinor alignment** (open; prototype) — Setup-inclusive wall time −27.8% to −77.3% in six held-out paired linear-solve comparisons; smooth alignment eliminates trapping.  
  Evidence: Author GPU study and exact receipt checks. Limits: Every alignment arm fails depth-drift gate; board energy only; not general architecture or solver multiplier. [Source](https://github.com/Moissanite-Labs/weft-loom/blob/d4474b463a44afc3053a13ace0d36d8009212e76/studies/signed-precond-alignment-gpu/README.md)
- [Moissanite-Labs/holosphere#37](https://github.com/Moissanite-Labs/holosphere/pull/37) **Frozen LFM3 covariance and paired birth** (open; prototype) — Reused M2 checkpoint 15.39% pooled KL reduction over raw on three text sources; new U7 observer loses to M2; graph gate 8839/9216 fails.  
  Evidence: Independent lineage/receipt scope check, author benchmark. Limits: One effective lineage; blind pair better pooled PPL; supplied exact graph features. [Source](https://github.com/Moissanite-Labs/holosphere/blob/5ee60c836f2682046809aaf7a53d98ebb2970dc5/studies/lfm3-local-covariance-and-paired-birth/README.md)
- [Moissanite-Labs/weft-loom#89](https://github.com/Moissanite-Labs/weft-loom/pull/89) **Neural core and exact graph coprocessor** (open; prototype) — Perfect supplied-solver accuracy on five synthetic tasks at 2–8× training lengths; baseline near zero on three.  
  Evidence: Author 3 seeds; independent scope review. Limits: Known tasks, router fails, reachability labels saturated; no learned general graph inference. [Source](https://github.com/Moissanite-Labs/weft-loom/blob/7662d10905da6381c92e0059eee528dbb1bbabc9/studies/multilane-spinor-graph-coprocessor/README.md)
- [Foundation-0/math0#488](https://github.com/Foundation-0/math0/pull/488) **Formation-turn wave computation and graph coprocessor** (open; prototype) — 257-site ring 256 wave rounds vs 30,818 diffusion; 768/768 typed answers per task.  
  Evidence: Author synthetic benchmark; Lean conditional scalar laws. Limits: Learned wave readout did not outperform positional baseline; exact typed solver not general reasoning or hardware speed. [Source](https://github.com/Foundation-0/math0/pull/488)
- [Moissanite-Labs/kernels#88](https://github.com/Moissanite-Labs/kernels/pull/88) **Zorn/Kalman packed recurrent decode** (open; prototype) — 8.28× synthetic RoPE at d4096 with CUDA graphs; 5/6 gates passed.  
  Evidence: Author live RTX receipts, synthetic weights; separate small checkpoint quality. Limits: No trained wide equal-quality comparison; KILL verdict. [Source](https://github.com/Moissanite-Labs/kernels/blob/04926918e8ec60445d04edc7fb57d48435a8c283/studies/kalman-zorn-l2-crossover-symbolic-routing/README.md)
- [Foundation-0/physics0#26](https://github.com/Foundation-0/physics0/pull/26) **Processed symplectic integration** (open; prototype) — Matched-cost eccentric Kepler errors 54.8× lower vs Yoshida-4, NLS sampled H 334× lower vs Strang.  
  Evidence: Author comparative CPU receipts and algebraic verification. Limits: Stronger published integrators win some cases; general advantage rejected. [Source](https://github.com/Foundation-0/physics0/blob/013f271d3db10b0bbd20ae9d09b95c5ed8d3cfda/studies/processed-symplectic-reversible-coarse-graining/README.md)
- [Moissanite-Labs/kernels#85](https://github.com/Moissanite-Labs/kernels/pull/85) **Kalman observer recurrent core** (open; prototype) — 3.69× RoPE training throughput, 4.48× board tokens/J on scoped live B8 forward/backward.  
  Evidence: Live RTX 3080. Limits: Simpler diagonal SSM faster; synthetic group task supplied structure, no general inference advance. [Source](https://github.com/Moissanite-Labs/kernels/blob/54f700f0e4e519acac5bf20d6cedac1757e3d585/studies/kalman-csp1-so3-adjoint/README.md)
- [Foundation-0/m1#4](https://github.com/Foundation-0/m1/pull/4) **Neural Engine experimental characterization** (merged; prototype) — 2,224,704 fresh multiply-add outputs; 1.29ms back-to-back vs 6.29ms at 20ms cadence on same synthetic graph.  
  Evidence: Merged; device receipts. Limits: Synthetic graph/placement, not general inference speedup; no private security material. [Source](https://github.com/Foundation-0/m1/pull/4)

### Negative

- [Moissanite-Labs/weft-loom#91](https://github.com/Moissanite-Labs/weft-loom/pull/91) **Spinor LLG operator audit** (open; negative) — Stage B pair 1.81× expansion despite directional gain .709; positive-part residual flat on negative hemisphere.  
  Evidence: Author CPU replay; independent analytic flatness check. Limits: Scoped Euclidean counterexample, not universal other-metric obstruction. [Source](https://github.com/Moissanite-Labs/weft-loom/blob/96b8966e59e155ab5d33115c69f52b9e2c8bfbe5/studies/spinor-llg-operator-audit/README.md)
- [Moissanite-Labs/weft-loom#90](https://github.com/Moissanite-Labs/weft-loom/pull/90) **Typed routing and training expansion** (open; negative) — Perfect routing on original serialization, 0/18432 after answer-preserving reserialization; 11,103 vs 11,113 training tokens/GPU-board J against shared-LR expansion.  
  Evidence: Independent receipt recomputation; author benchmark. Limits: No full-system efficiency advantage or untyped intent recognition; denoising worsened NLL in all 20 settings. [Source](https://github.com/Moissanite-Labs/weft-loom/blob/665ae7f8f4b3d07d3c03a8d8b126a188081abbbd/studies/typed-order-router-difflr-deconv/README.md)
- [Foundation-0/math0#491](https://github.com/Foundation-0/math0/pull/491) **Bordered abelian-core Butson search** (open; negative) — No bordered abelian-group-developed cores at orders 13,15,17 in screened families; 12 positive controls at 7.  
  Evidence: Author exact finite search/verifier and Lean certificates. Limits: Does not exclude arbitrary BH(13,12), BH(15,12) or BH(17,12); feasible relaxation at 17. [Source](https://github.com/Foundation-0/math0/blob/7974cf1021024258dddafb6b658ac8775513cadd/studies/butson-bh12-abelian-cores/README.md)
- [Foundation-0/math0#476](https://github.com/Foundation-0/math0/pull/476) **Certified typed exits and compact recurrent inference** (open; negative) — 576/576 exact typed queries; modeled 38.35× service scenario.  
  Evidence: Author exact verifier and Lean finite framework. Limits: No measured throughput, matched-quality model or general architecture breakthrough; typed solver and assumed costs. [Source](https://github.com/Foundation-0/math0/pull/476)
- [Moissanite-Labs/kernels#90](https://github.com/Moissanite-Labs/kernels/pull/90) **Guided capacity expansion** (open; negative) — Zero-shock expansion passes 18/18; 3/5 gates fail including differential LR and width-scaled memory decay.  
  Evidence: Live RTX 3080, author frozen receipts. Limits: No architecture breakthrough; preserve falsification. [Source](https://github.com/Moissanite-Labs/kernels/blob/69f185453e6ec4d2dee0d14dce480e694ee8f7a2/studies/guided-expansion-trap5-wmem/README.md)
- [Foundation-0/continuum#104](https://github.com/Foundation-0/continuum/pull/104) **Entropic Madelung rotating-horizon investigation** (open; negative) — Healthy wave regime yields mass growth at least cubic in v under stated clock assumption; steady negative flux also obstructed.  
  Evidence: Written and algebraic checks, related #101–103. Limits: No regular rotating black hole or CTC solution; do not market as such. [Source](https://github.com/Foundation-0/continuum/pull/104)
- [Foundation-0/continuum#102](https://github.com/Foundation-0/continuum/pull/102) **Rotating entropic-wall obstruction** (open; negative) — Ricci wall leaves Kerr unchanged; curvature repair tames growth in spherical symmetry but non-spherical modes fail beyond first order. Clock-wall charged/spinning models show bounded curvature through two bounces in restricted numerical symmetry; angular waves invalidate generic safe white-hole ending.  
  Evidence: Written proofs, author symbolic/numerical checks, cross-check with #103/#106; full generally covariant solution not established. Limits: Endless no-radiation case geodesically incomplete; no continuation selection, third bounce/global stability open; restricted numerical results not proof of generic regular rotating black holes. [Source](https://github.com/Foundation-0/continuum/blob/003355ebbf86f73f1a454b3cbe607b6be8129761/studies/entropic-madelung-equilibrium/CLOCK_WALL.md)

### Infrastructure

- [Moissanite-Labs/kernels#91](https://github.com/Moissanite-Labs/kernels/pull/91) **LUT4 custom codebook correctness fix** (open; infrastructure) — Custom LUT routing fix; median cached throughput 100.217%, one pair 9.45% slower.  
  Evidence: Independent patch application to #82 runtime and default PTX table comparison. Limits: Separate lut4.py already uses buffer; live release unverified; no speed multiplier. [Source](https://github.com/Moissanite-Labs/kernels/blob/783db82d4d34bcba754fa719f0f15643a382df71/studies/lut4-custom-buffer-relabel-fix/README.md)
- [Foundation-0/math0#492](https://github.com/Foundation-0/math0/pull/492) **Expanded pure-Init certification kernel** (open; infrastructure) — 345 compiled declarations including 253 gap-row theorems; general positive family polynomial.  
  Evidence: Author Lean kernel replay and checked shards. Limits: Landau module excluded because it does not compile; declarations not distinct discoveries. [Source](https://github.com/Foundation-0/math0/blob/72bcb301aeeb29f1f4830e596685163ddd6f9e8c/studies/corecert-kernel-v2-tier1/README.md)
- [Foundation-0/math0#485](https://github.com/Foundation-0/math0/pull/485) **Reusable pure-Init certificate kernel** (open; infrastructure) — 64 theorems across eight reusable verification engines.  
  Evidence: Author exact replay and Lean build. Limits: Infrastructure, not 64 new discoveries; overlaps successor #492. [Source](https://github.com/Foundation-0/math0/pull/485)

## Older work merged during the last 24 hours (33)

- [Foundation-0/math0#349](https://github.com/Foundation-0/math0/pull/349) **Zeta: simple-or-double zeros** (merged; headline) — 97.678944493980% under the challenge RH foundation; broke the public record Dec 26. Now rank 3 (Dec 30 recheck); Sofia de la Cerda leads at 97.7864336152%.  
  Evidence: Independent Lean and nanoda challenge attestation; internal merge. Limits: Not a proof of RH; conditioned on challenge foundation. [Source](https://github.com/Foundation-0/math0/blob/c130aa5c5f786e76bbeb01c8a42ea712b40045f2/projects/zeta-simple-or-double/full-basis/README.md)
- [Foundation-0/math0#352](https://github.com/Foundation-0/math0/pull/352) **Taletskii’s domination inequality** (merged; headline) — Remaining k=3 case: for average degree ≤3, 3-dominating sets ≤ independent sets, equality precisely 3-regular; variable-demand extension.  
  Evidence: Independent pinned Lean compilation and exact oracles. Limits: Connected k=4 remains open. [Source](https://github.com/Foundation-0/math0/blob/cd541778193852ba341c5f17c1a2dfb0cae5b743/studies/taletskii-k3-domination-threshold/README.md)
- [Foundation-0/math0#367](https://github.com/Foundation-0/math0/pull/367) **Exact weighted Taletskii phase boundary** (merged; headline) — 6λ³ ≤ 5λ+2; critical λ≈1.069983, sharp eight-vertex witness; exact unit exchange interval.  
  Evidence: Independent build and oracle. Limits: Demands 0–3, specified minimum-rate conditions. [Source](https://github.com/Foundation-0/math0/blob/ef19229193ff6f572cd560548066a4e09aa1be75/studies/taletskii-fugacity-boundary/README.md)
- [Foundation-0/math0#381](https://github.com/Foundation-0/math0/pull/381) **Sadhu conjecture 9.1 counterexample** (merged; headline) — z(10,61+36j;3,6+3j)=301+180j, not 302+180j.  
  Evidence: Independent source check, Lean replay and exact witnesses. Limits: For j≥1 repeated-block interpretation; simple-design counterexample at j=0. [Source](https://github.com/Foundation-0/math0/blob/4543f70636ae44a5847d1bc80205afe641f3c599/studies/zarankiewicz-sadhu-conj91-disproof/FINDINGS.md)
- [Foundation-0/math0#390](https://github.com/Foundation-0/math0/pull/390) **Zarankiewicz quadratic defect** (merged; headline) — z(10,25;3,2)=100 vs predicted 102; z(10,64+36j;3,6+3j)=311+180j; 207 exact maxima, 215/216 prediction comparisons.  
  Evidence: Independent replay and independent witness/hypothesis check. Limits: Sharp asymptotic 2/105 via written Keevash argument; not 215 exact maxima. [Source](https://github.com/Foundation-0/math0/blob/6442602814a4a1a771480f9d2bdf17087dfa38ea/studies/zarankiewicz-quadratic-defect-classification/FINDINGS.md)
- [Foundation-0/math0#449](https://github.com/Foundation-0/math0/pull/449) **Sharp multicolour Lubell theorem** (merged; headline) — All n≥4 and k≥1; at most two colours above weight 1; n=6,k=4 exceptional 4.1.  
  Evidence: Independent build, oracle and direct 720-chain enumeration; Lean upper bound. Limits: Single-colour maximum was already proved by Si v2 and others; no first-priority claim. [Source](https://github.com/Foundation-0/math0/blob/e657ea9541f741f43e183f6d29cc8405efed4501/studies/lubell-multicolour/README.md)
- [Foundation-0/math0#450](https://github.com/Foundation-0/math0/pull/450) **Exact quantum check-circuit depth** (merged; headline) — m+n+(mn mod 2) rounds for regular square-free term-coloured lifted products, including general odd weights.  
  Evidence: Independent build, axiom audit and oracle; prior odd upper construction known. Limits: Repeated-product cases excluded; not general fault-tolerant hardware. [Source](https://github.com/Foundation-0/math0/blob/48835b2e79cdefa1212f03a21947769ec02052b6/studies/qldpc-hook-cohomology/README.md)
- [Foundation-0/math0#378](https://github.com/Foundation-0/math0/pull/378) **Zero-drift Walsh rounding classification** (merged; headline) — All dimensions: five construction rules for safe protected row sets, one infinite and five exceptional obstruction patterns.  
  Evidence: Independent build and replay; classification for Safe as defined; other matroid parts written. Limits: Preserves protected null edits, not arbitrary weight quantization. [Source](https://github.com/Foundation-0/math0/blob/9bc6ce92b195cc77b399bda043b248268e3a49ac/studies/abelian-walsh-unimodularity/README.md)
- [Foundation-0/math0#376](https://github.com/Foundation-0/math0/pull/376) **Fibonacci carry-free rectangle law** (merged; headline) — For F_(n+1)<N≤F_(n+2), peak area and number of inclusion-maximal rectangles both 2F_n (peak sides≥2).  
  Evidence: Independent fresh Lean replay and brute force twelve cutoffs. Limits: Some tie/count decoding arguments written; priority not established. [Source](https://github.com/Foundation-0/math0/blob/6942d18080416d342f23645e35f2bfd995b20390/studies/carry-free-zeckendorf-duality/FINDINGS.md)
- [Foundation-0/math0#379](https://github.com/Foundation-0/math0/pull/379) **Integral character-table gluing** (merged; headline) — Exactly 2^n−n−1 comparison bits necessary and sufficient in normalized integral model; rank 3 needs four.  
  Evidence: Independent build/review and enumeration; all-rank relative test. Limits: Not proof of BSD. [Source](https://github.com/Foundation-0/math0/blob/81194e458b834c13e73e23d949e2af3a0c299178/studies/quadratic-gluing-character-tables/FINDINGS.md)
- [Foundation-0/math0#386](https://github.com/Foundation-0/math0/pull/386) **Exact square packing with label separation** (merged; headline) — Minimum side ceil(sum_i ceil(2√n_i)/2); sharp uniform guarantee √3/2.  
  Evidence: Independent review; 84 Init theorems, exact oracles. Limits: Each row and column at most one label; not unrestricted packing. [Source](https://github.com/Foundation-0/math0/blob/024935356bcd997f8e9c4687cac084670c37f680/studies/block-square-arrangement/FINDINGS.md)
- [Foundation-0/math0#365](https://github.com/Foundation-0/math0/pull/365) **Spherical SDP phase diagram** (merged; headline) — Exact pair-LP Welch optimum, three-point phase transition/uniqueness and forced-clique cutoff floor(d/k)+2.  
  Evidence: Independent review/build; written measure-theoretic bridge. Limits: Obtuse unit codes N=d+k; not general spherical packing. [Source](https://github.com/Foundation-0/math0/blob/1cbd79a7c59ce96fc122b1463c0a214a2b6588c0/studies/spherical-sdp-obtuse-phase/README.md)
- [Foundation-0/math0#393](https://github.com/Foundation-0/math0/pull/393) **Exact division-free XOR convolution optimum** (merged; headline) — Four-point convolution: 8 products, 19 additions over Z and GF(2), vs 9 and 20.  
  Evidence: Independent C++ exclusion of rank 7, Lean identity/counts, exact coefficient check. Limits: Structured circuit; nested Gauss slightly faster on tested CPU. [Source](https://github.com/Foundation-0/math0/blob/32178d3235cae9fa2b63365c5f5db862d5e20d3a/studies/four-point-xor-convolution/FINDINGS.md)
- [Foundation-0/math0#440](https://github.com/Foundation-0/math0/pull/440) **Integer 4×4 multiplication obstruction** (merged; headline) — Fixed 32 integral products of known rank-48 rational scheme require exactly 17 remaining integer products: 49 total.  
  Evidence: Independent exhaustive C++/Python replay and Lean bounds/witness. Limits: Not unrestricted integer rank; exact 17 proof computational, not fully Lean. [Source](https://github.com/Foundation-0/math0/blob/deda5efc180ea680efd3a318e49721f5f31ef454/studies/fmm-444-remainder-rank17/README.md)
- [Foundation-0/math0#373](https://github.com/Foundation-0/math0/pull/373) **Christmas papers: two open seams** (merged; headline) — Paper 2 missing triangle Euler-characteristic spectral term and sharp range; Paper 8 integral sign gluing requires compatibility (2N of 2^N signs in model).  
  Evidence: Independent team review and algebraic Lean portions. Limits: Extensions of specified inputs; not full-paper formalization or BSD proof. [Source](https://github.com/Foundation-0/math0/blob/d3b8cbdd3a65cc019df197b6484de15d2d8685c7/studies/openai-dec25-p2-p8-seams/FINDINGS.md)
- [Foundation-0/math0#213](https://github.com/Foundation-0/math0/pull/213) **Towell's fourth conjecture: odd coefficients** (merged; merged_backlog) — With #222, exact odd k≥9 threshold (k²+4k+7)/4.  
  Evidence: Independent exact-head Lean replay; both merged. Limits: Older research, merged this week. Finite k=3,5,7 computational; #230 even extension still open. [Source](https://github.com/Foundation-0/math0/blob/dedf372594d713ae69035fd23857da0b18d2e376/studies/towell-distinct-rado-4t-minus-1/README.md)
- [Foundation-0/math0#306](https://github.com/Foundation-0/math0/pull/306) **Sharp non-split Brouwer gap** (merged; merged_backlog) — inf gap_2=2−√2, strict for every finite nonsplit graph, attained only as limit.  
  Evidence: Independent build and partial exact search replay through levels 31; full author trace. Limits: Older PR merged this week, independent full search not completed. [Source](https://github.com/Foundation-0/math0/blob/a6218d2a022f5d57f7b86bc587f6975ffab880f5/studies/nonsplit-brouwer-k2-sharp-gap/README.md)
- [Foundation-0/math0#387](https://github.com/Foundation-0/math0/pull/387) **Golden torus return grids** (merged; theorem) — Exact Smith factors and reading ambiguity 5^[4|n]·229^[114|n] for 23x+31y; at n=24, 103680 fixed points vs 20736 readings.  
  Evidence: Independent build/oracles and sampled exact enumeration. Limits: Real torus interpretation written. [Source](https://github.com/Foundation-0/math0/blob/4007bb64dd98cf0c182b8b968bf25f07961c9211/studies/golden-return-grids/FINDINGS.md)
- [Foundation-0/math0#406](https://github.com/Foundation-0/math0/pull/406) **EIM-1 pulse coding** (merged; theorem) — Same 27-bit frame and 1,305 slots: burst correction 115→335 slots, detection 435→755 before jitter penalty.  
  Evidence: Independent finite-rank checks; Lean bridges and written arguments. Limits: No physical link testing; precise model only. [Source](https://github.com/Foundation-0/math0/blob/50ecf13084344e9710399b7d423d1d6509db355e/studies/binary-pulse-timing-codes/FINDINGS.md)
- [Foundation-0/definition#49](https://github.com/Foundation-0/definition/pull/49) **Witt-level stability and pole spectrum** (merged; headline) — Normalized level profile stable iff superadditive; exact one-centre three-coordinate pole dimension over odd primes.  
  Evidence: Independent cold replay, 42 unshared parameter checks. Limits: Universal Witt support and generic reduction written; two-centre/tower collapse open. [Source](https://github.com/Foundation-0/definition/blob/138ede14fe3c05f0775787378680b1729c589e61/studies/witt-pole-spectrum/README.md)
- [Foundation-0/definition#38](https://github.com/Foundation-0/definition/pull/38) **Adelic depth-spectrum classification** (merged; theorem) — Rank≤1 normalized depth profiles exactly 1≥Δ0≥Δ1≥…≥0; rational height budget may lack rational supremum.  
  Evidence: Independent cold build, fresh replay, oracle. Limits: Abstract core model with stipulated height; not arithmetic-height theorem. [Source](https://github.com/Foundation-0/definition/blob/098bc7ec1790eceb4814c4f62213e3da1fe4c012/studies/definition-depth-spectrum/README.md)
- [Foundation-0/verge#40](https://github.com/Foundation-0/verge/pull/40) **Signed Choi–Lam sum-of-squares phase diagram** (merged; headline) — SOS iff A>−L²/4 and ε≥4/[L²(L²+4A)], L=√B+√C+√D; exact rational length 4–7.  
  Evidence: Team reported cross-family fresh Lean and exact-rational audits. Limits: Specific quartic family; no general SOS solution. [Source](https://github.com/Foundation-0/verge/blob/cc3abc2e5f5a61a18ef3dd7403216559a8d17f4a/studies/choi_lam_signed_a_phase_diagram/README.md)
- [Foundation-0/verge#41](https://github.com/Foundation-0/verge/pull/41) **Exact Bloch supercell aliasing threshold** (merged; headline) — Degree d≥2: cumulative or adjacent-pair periods detect all negative curves iff P≥d+2; single period needs P≥2d.  
  Evidence: Team reported dual cross-family Lean/nanoda and verifier. Limits: Mean-one cosine-polynomial model; not full physical stability certification. [Source](https://github.com/Foundation-0/verge/blob/fb895b62a78688b28bc3d6f3a59a9ea6a882818b/studies/bloch-supercell-threshold/README.md)
- [Foundation-0/math0#253](https://github.com/Foundation-0/math0/pull/253) **Three Erdős formalizations using upstream arithmetic library** (merged; hold) — Three statements #324, #212, #208 I match pinned Formal Conjectures; merged after team independent build.  
  Evidence: Reviewer built pinned library and checked binders, axioms and source; no full fresh closure replay. Limits: Major claim depends on correctness and semantic fidelity of unrefereed upstream arithmetic release; do not present as independently settled. [Source](https://github.com/Foundation-0/math0/blob/19892621c57bc94b89d9d68b26828bcf31d78a17/studies/erdos-324-212-208-sidon-ulam-squarefree/README.md)
- [Foundation-0/math0#301](https://github.com/Foundation-0/math0/pull/301) **Improved abc numerical constant** (merged; hold) — Exponent 2 with inner exponent 59 vs upstream 89, conditional on the verified library framework.  
  Evidence: Independent team built pinned package and checked new modules; final changes documentation only. Limits: Does not establish independent acceptance of upstream abc proof; classify as extension, not new abc solve. [Source](https://github.com/Foundation-0/math0/blob/f8c26888c796dac8ef0969a9975b2f4c26353320/studies/abc-improved/README.md)
- [Foundation-0/math0#384](https://github.com/Foundation-0/math0/pull/384) **Five Zarankiewicz exact infinite families** (merged; theorem) — Two Table 4 values 78 and 68, five general families.  
  Evidence: Team exact certificates and Lean. Limits: Forbidden width grows with parameter; compare cited prior upper bounds. [Source](https://github.com/Foundation-0/math0/blob/3d5a7497f16f2a25f66d94c5cb7b71f958c566be/studies/zarankiewicz-table4-improvements/FINDINGS.md)
- [Foundation-0/math0#439](https://github.com/Foundation-0/math0/pull/439) **Lubell heavy-family rigidity** (merged; theorem) — Every legal family above weight 1 classified by a middle set, with weight 1+1/C(n,|M|).  
  Evidence: Lean and independently checked n=6 enumeration. Limits: Prior single-family maximum/equality known; merge with #449 narrative. [Source](https://github.com/Foundation-0/math0/blob/f8dc5e401f850b96ea20ad095d327e1253dafb0a/studies/lubell-forbidden-triple-rigidity/README.md)
- [Foundation-0/silic0n#16](https://github.com/Foundation-0/silic0n/pull/16) **Delay-insensitive multiply-accumulate** (merged; negative) — 0 faults in 16,000 modeled transactions; mean carry depth Θ(log N), 9.97× at 64 bits vs ripple budget.  
  Evidence: Author SAT and skew simulations. Limits: 6.24–23.73× modeled switching penalty; no physical silicon. [Source](https://github.com/Foundation-0/silic0n/blob/27ae890f40ac67f5103885f10731d0c78b6eeeb5/studies/asynccore-di/FINDINGS.md)
- [Foundation-0/silic0n#22](https://github.com/Foundation-0/silic0n/pull/22) **Clockless prover with verifier** (merged; negative) — No silent errors in 3,109 modeled grouped-fork timing trials.  
  Evidence: Author SAT/Lean/simulation. Limits: Split forks false accepted; exact checking loses switching, combined target failed. [Source](https://github.com/Foundation-0/silic0n/blob/33cc87b90e9be7ba2518366b1fa581841251d82b/studies/clockless-prover-di-verifier/FINDINGS.md)
- [Moissanite-Labs/kernels#54](https://github.com/Moissanite-Labs/kernels/pull/54) **Certified sparse attention kernel** (merged; prototype) — 8.51× synthetic 128K with 98.3% pruning; real single Dory layer at 8K 1.63× vs Flash BF16.  
  Evidence: Merged; RTX3080 experiment and exact mask tests. Limits: Not full decoder, strongest equally quantized baseline absent. [Source](https://github.com/Moissanite-Labs/kernels/blob/5bf539d6801dc6f30e202909179582fac02b882f/studies/wd-csd-v5-1/README.md)
- [Foundation-0/aletheia#172](https://github.com/Foundation-0/aletheia/pull/172) **Dependency-sensitive claim locks** (merged; infrastructure) — Detect changes to claim meaning caused by changed dependencies.  
  Evidence: Merged research verification infrastructure. Limits: Not a scientific discovery. [Source](https://github.com/Foundation-0/aletheia/blob/0a3e27ca46a1845026ff0c16bc3ffb2c28596868/studies/claims_lock_transitive/README.md)
- [Foundation-0/aletheia#175](https://github.com/Foundation-0/aletheia/pull/175) **Resistance claim replay** (merged; infrastructure) — Reject valid mathematical witnesses that prove a different claim.  
  Evidence: Merged; source replay. Limits: Verification tooling, not a new theorem. [Source](https://github.com/Foundation-0/aletheia/blob/d973c8170867f1b0713fc4f9856bb0bebd838b6d/studies/math0_claim_replay/README.md)
- [Foundation-0/math0#222](https://github.com/Foundation-0/math0/pull/222) **Towell fourth conjecture: complementary odd residue class** (merged; merged_backlog) — k=4t+1, t≥2, exact distinct-variable two-colour Rado threshold 4t²+6t+3; complements #213 for all odd k≥9.  
  Evidence: Independent exact-head replay and merge; author Lean and Python artifacts. Limits: Finite odd k=3,5,7 computational; even/k=1 #230 open. Same result family as #213, do not count as another complete solve. [Source](https://github.com/Foundation-0/math0/tree/e8df08f365c90b16c2f72c5a460bdfe55040e7eb/studies/towell-distinct-rado-4t-plus-1)

## Older work updated but not newly merged (17)

- [Foundation-0/math0#230](https://github.com/Foundation-0/math0/pull/230) **All positive coefficients for distinct Rado equation** (open; candidate) — Even k=2m, m≥6: m²+ceil(5m/2)+2, plus exceptions and k=1; combines with #213/#222.  
  Evidence: Independent replay and approval, open. Limits: Not yet merged; older PR; finite odd exceptions computational. [Source](https://github.com/Foundation-0/math0/blob/a44c75722dbae0883407c7a986845fcf91707927/studies/towell-distinct-rado-even-k/README.md)
- [Foundation-0/math0#364](https://github.com/Foundation-0/math0/pull/364) **Continuant-period conjectures** (open; candidate) — Two MathOverflow conjectures generalized to all integer slopes and positive moduli; Franel valuation and finite screen optima.  
  Evidence: Author reported fresh Lean kernel; external priority/replay pending. Limits: Open, no full universality of screens. [Source](https://github.com/Foundation-0/math0/blob/431cd59821e179245046fdebe5c3b6b460971516/studies/formal-conjectures-lean4/FINDINGS.md)
- [Foundation-0/math0#357](https://github.com/Foundation-0/math0/pull/357) **Odd-girth fractional covering** (open; headline) — Sharp N²/g² for all odd g≥5; integral bound for stated graph classes.  
  Evidence: Upstream solved-conjectures #3030 merged after independent replay. Limits: Cinna Davis prior g=5,7,9,11; new range g≥13; full integral Erdős 23 open. [Source](https://github.com/Foundation-0/math0/blob/58b203b9344a482cc43cd6efbac2e16bc6ae5c30/studies/erdos23-odd-girth-structure/README.md)
- [Foundation-0/math0#438](https://github.com/Foundation-0/math0/pull/438) **Integrality rigidity of 4×4 rank-48 formula** (open; candidate) — At least 16 terms fractional under allowed cyclic rational basis changes; equality forces scalar-unimodular.  
  Evidence: Independent coefficient, trace-conflict and determinant checks, author Lean. Limits: Specific orbit; unrestricted rank open. [Source](https://github.com/Foundation-0/math0/blob/24b9b605a2740bb0c2dff4102c69b26176edb5b0/studies/fmm-integrality-rigidity/README.md)
- [Foundation-0/quotient-lp-bounds#27](https://github.com/Foundation-0/quotient-lp-bounds/pull/27) **Reversible-chain mixture polytope** (open; candidate) — Exact all-N characterization of closure of averages; directed-loop limiting forward probability 1−1/k, exactly k chains to approach.  
  Evidence: Independent reviewer built Lean, approval with wording caveats. Limits: Closure, not every finite average; scope of equality statements matters. [Source](https://github.com/Foundation-0/quotient-lp-bounds/blob/127a13964624d1bd1f0729232217a2a0c90a5a0c/certificates/reversible_mixture_polytope/README.md)
- [Foundation-0/quotient-lp-bounds#28](https://github.com/Foundation-0/quotient-lp-bounds/pull/28) **Rank-one completion and rank-two failure** (open; candidate) — Unique nuclear-norm completion iff connected weighted Hall condition at rank one; rank-two counterexample.  
  Evidence: Author Lean; review/priority to verify. Limits: Specific rational model; no universal rank-two recovery guarantee. [Source](https://github.com/Foundation-0/quotient-lp-bounds/blob/797976f89d08294fc6fa0e6f8437fee2fbebfffd/certificates/hall_operator_grassmannian_wall/README.md)
- [Foundation-0/quotient-lp-bounds#26](https://github.com/Foundation-0/quotient-lp-bounds/pull/26) **Coarse-graining error laws** (open; candidate) — E₂=backward leak × forward leak; trace difference of squared reversible and circulation leakage; sharp alternation example.  
  Evidence: Author Lean and exact examples. Limits: Standard operator projection identities; candidate novelty in scoped refinements. [Source](https://github.com/Foundation-0/quotient-lp-bounds/blob/76a5a12622eb688f7b3290b00c454b492cdc65de/certificates/hodge_lumpability_coarse_graining/README.md)
- [Foundation-0/silic0n#18](https://github.com/Foundation-0/silic0n/pull/18) **Coarse-grain asynchronous zero-skipping** (open; candidate) — Four/eight-lane modeled energy crossover at 48.92%/40.94% whole-tile zeros with 25% clock load.  
  Evidence: Author SAT and timed simulation. Limits: Bounded delay only; 100× skew breaks it; physical energy/area/frequency unmeasured. [Source](https://github.com/Foundation-0/silic0n/blob/98455cc3c109d22954c895ed764adca3fea77f30/studies/asynctile-nrz/FINDINGS.md)
- [Moissanite-Labs/kernels#69](https://github.com/Moissanite-Labs/kernels/pull/69) **Full 4-bit real decoder** (open; prototype) — 196 packed projections, 132.93 vs dense FP16 85.58 tok/s, weights 2944→1109 MiB.  
  Evidence: Live RTX 3080 full cached decode. Limits: NF4/uniform ≥133.27, no unique codec speed win. [Source](https://github.com/Moissanite-Labs/kernels/blob/bb632d68558014b473de08739d5ac84ce7bb77b8/experiments/sm86_lut4_v2_real_llm_and_gauge/BENCHMARK.md)
- [Moissanite-Labs/weft-loom#87](https://github.com/Moissanite-Labs/weft-loom/pull/87) **Typed graph memory / reasoning** (open; negative) — 32/32 long-hop vs 9/32 without graph, but graph given facts/query plan and supplies answers; .899× throughput.  
  Evidence: Live RTX test. Limits: Not learned topology or general neural advantage. [Source](https://github.com/Moissanite-Labs/weft-loom/blob/f3e3e3f7e5975231f538f453c5568de02bf28767/experiments/typed-graph-depth-2026-12/README.md)
- [Moissanite-Labs/kernels#79](https://github.com/Moissanite-Labs/kernels/pull/79) **Dory multi-band scale deconvolution** (open; prototype) — ~20–31% KL improvement vs frozen baseline at same bytes; no material speed gain.  
  Evidence: Author cold receipts; independent evidence review. Limits: Quality proxy only, GSM8K PPL slightly worse; no compute multiplier. [Source](https://github.com/Moissanite-Labs/kernels/blob/fb32bab67868582af02b00de56dae2c921a0fb97/studies/dory-v4-lut4-multiband-deconv/README.md)
- [Moissanite-Labs/kernels#80](https://github.com/Moissanite-Labs/kernels/pull/80) **Gemma multi-band scale deconvolution** (open; prototype) — 15–22% KL improvement at unchanged size, ~40.57 vs40.66 tok/s.  
  Evidence: Live receipts; evidence review. Limits: Not general reasoning gain; causal mechanism not isolated by norm-only control. [Source](https://github.com/Moissanite-Labs/kernels/blob/df457b2b1c9150e6631b952be3b619393dd37689/studies/gemma4-e4b-lut4-multiband-deconv/README.md)
- [Moissanite-Labs/kernels#81](https://github.com/Moissanite-Labs/kernels/pull/81) **LFM3 multi-band scale deconvolution** (open; prototype) — 15.7–23.03% KL improvement at same bytes.  
  Evidence: Live receipts, clean factorial; #82 v2 20–27% vs baseline. Limits: Reused windows; task accuracy slightly worse, throughput essentially unchanged. [Source](https://github.com/Moissanite-Labs/kernels/blob/84ef1792e699b75da3ee7a206321d4ee27e1699c/studies/lfm3-1.7b-lut4-multiband-deconv/README.md)
- [Foundation-0/math0#354](https://github.com/Foundation-0/math0/pull/354) **Weighted domination at arbitrary demand** (open; candidate) — Critical λ_c(k) asymptotic k²λ_c(k)→2; connected counterexamples k≥5, k=5 reduced to ten vertices in #363.  
  Evidence: Author Lean and exact witnesses. Limits: Connected k=4 actual inequality remains open; 61-vertex obstruction refutes auxiliary potential only. [Source](https://github.com/Foundation-0/math0/blob/9f578e68c4e0a492eeeb9e21f6b722c867882bd0/studies/taletskii-general-k-fugacity/README.md)
- [Foundation-0/math0#435](https://github.com/Foundation-0/math0/pull/435) **Witt carry versus first-order border** (open; candidate) — All matrices and all lengths; third-order tensors with two or three terms.  
  Evidence: Author Lean; 2,064,755 dual tensor tests. Limits: Carry coset, not raw carry; higher lengths/orders open. [Source](https://github.com/Foundation-0/math0/blob/58f8f2c5d42353ad6a135e837b80c8cbabe339d3/studies/witt-carry-dual-quadratic-sieve/FINDINGS.md)
- [Moissanite-Labs/weft-loom#65](https://github.com/Moissanite-Labs/weft-loom/pull/65) **Reconfigurable graph inference pilot** (open; negative) — 512/512 held-out expressions, identical fixed circuit also 512/512, left-to-right 241/512.  
  Evidence: Author exact synthetic control. Limits: Routing matters, physical reconfiguration advantage absent. [Source](https://github.com/Moissanite-Labs/weft-loom/blob/6e8c237bf555781c57938e1821978734dc132820/studies/graph-conditioned-reconfigurable-inference/FINDINGS.md)
- [Moissanite-Labs/weft-loom#83](https://github.com/Moissanite-Labs/weft-loom/pull/83) **Learned graph-bridge routing** (open; prototype) — 8000/8000 synthetic held-out tasks at long length vs weak pooling baseline.  
  Evidence: Author test; explicit operation library. Limits: Token-to-action table is a strong missing control; not novel general intelligence. [Source](https://github.com/Moissanite-Labs/weft-loom/blob/44c8e71083354a62243a25fbdf9e7c93c3f5cfa4/experiments/meridian-e2e-graph-bridge/README.md)

## Record register (all since Friday)

### Externally Verified Challenge Record

- [Foundation-0/math0#349](https://github.com/Foundation-0/math0/pull/349) **Simple-or-double zeta zeros**: 97.6787112601% → 97.678944493980%. RH-foundation challenge, historical public #1; now rank 3, leader 97.7864336152%. Independent Lean and nanoda attestation, live board rechecked Dec 30. [Comparator/source](https://www.riemannzeta.fun/challenges/simple-or-double).
### Independently Checked Witness

- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **Vertex_Symmetric_Digraphs (3,6)**: 333 → 432. Dated public table comparison; repeated witness across table categories is not a separate discovery. Independent witness replay. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_Vertex_Symmetric_Digraphs).
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **Cages (20,7)**: 14232 → 14204. Dated public table comparison; repeated witness across table categories is not a separate discovery. Independent witness replay. [Comparator/source](https://houseofgraphs.org/meta-directory/cages).
- [Foundation-0/math0#486](https://github.com/Foundation-0/math0/pull/486) [24h] **Sidon–Ramsey SR(13) lower bound**: 175 → 180. Vs Roldán-Pensado et al. arXiv:2611.41715 Table 1; not live global priority. Independent complete partition 1–179 and 1324 sums checked. [Comparator/source](https://arxiv.org/abs/2611.41715).
### Named Comparator Candidate

- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **Vertex_Symmetric_Digraphs (2,10)**: 504 → 660. Dated public table comparison; repeated witness across table categories is not a separate discovery. Author exact checker; independent replay pending. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_Vertex_Symmetric_Digraphs).
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **Vertex_Symmetric_Digraphs (3,10)**: 11568 → 12600. Dated public table comparison; repeated witness across table categories is not a separate discovery. Author exact checker; independent replay pending. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_Vertex_Symmetric_Digraphs).
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **Vertex_Symmetric_Digraphs (3,3)**: 27 → 30. Dated public table comparison; repeated witness across table categories is not a separate discovery. Author exact checker; independent replay pending. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_Vertex_Symmetric_Digraphs).
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **Vertex_Symmetric_Digraphs (3,5)**: 165 → 168. Dated public table comparison; repeated witness across table categories is not a separate discovery. Author exact checker; independent replay pending. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_Vertex_Symmetric_Digraphs).
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **Vertex_Symmetric_Digraphs (3,8)**: 2041 → 2184. Dated public table comparison; repeated witness across table categories is not a separate discovery. Author exact checker; independent replay pending. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_Vertex_Symmetric_Digraphs).
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **Vertex_Symmetric_Digraphs (3,9)**: 5115 → 6072. Dated public table comparison; repeated witness across table categories is not a separate discovery. Author exact checker; independent replay pending. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_Vertex_Symmetric_Digraphs).
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **Vertex_Symmetric_Digraphs (4,6)**: 1378 → 1440. Dated public table comparison; repeated witness across table categories is not a separate discovery. Author exact checker; independent replay pending. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_Vertex_Symmetric_Digraphs).
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **Vertex_Symmetric_Digraphs (4,9)**: 42309 → 44640. Dated public table comparison; repeated witness across table categories is not a separate discovery. Author exact checker; independent replay pending. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_Vertex_Symmetric_Digraphs).
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **Vertex_Symmetric_Digraphs (7,3)**: 336 → 350. Dated public table comparison; repeated witness across table categories is not a separate discovery. Author exact checker; independent replay pending. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_Vertex_Symmetric_Digraphs).
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **Cayley_Graphs (10,3)**: 406 → 420. Dated public table comparison; repeated witness across table categories is not a separate discovery. Author exact checker; independent replay pending. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_Cayley_Graphs).
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **General_Graphs (10,4)**: 2286 → 2485. Dated public table comparison; repeated witness across table categories is not a separate discovery. Author exact checker; independent replay pending. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_General_Graphs).
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **Cayley_Graphs (10,4)**: 2286 → 2485. Dated public table comparison; repeated witness across table categories is not a separate discovery. Author exact checker; independent replay pending. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_Cayley_Graphs).
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **Cayley_Graphs (11,3)**: 486 → 506. Dated public table comparison; repeated witness across table categories is not a separate discovery. Author exact checker; independent replay pending. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_Cayley_Graphs).
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **Cayley_Graphs (12,3)**: 605 → 657. Dated public table comparison; repeated witness across table categories is not a separate discovery. Author exact checker; independent replay pending. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_Cayley_Graphs).
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **Cayley_Graphs (13,3)**: 680 → 756. Dated public table comparison; repeated witness across table categories is not a separate discovery. Author exact checker; independent replay pending. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_Cayley_Graphs).
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **General_Graphs (14,3)**: 916 → 1053. Dated public table comparison; repeated witness across table categories is not a separate discovery. Author exact checker; independent replay pending. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_General_Graphs).
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **Cayley_Graphs (14,3)**: 873 → 1053. Dated public table comparison; repeated witness across table categories is not a separate discovery. Author exact checker; independent replay pending. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_Cayley_Graphs).
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **General_Graphs (5,5)**: 624 → 648. Dated public table comparison; repeated witness across table categories is not a separate discovery. Author exact checker; independent replay pending. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_General_Graphs).
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **Cayley_Graphs (5,5)**: 546 → 648. Dated public table comparison; repeated witness across table categories is not a separate discovery. Author exact checker; independent replay pending. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_Cayley_Graphs).
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **General_Graphs (6,5)**: 1404 → 1518. Dated public table comparison; repeated witness across table categories is not a separate discovery. Author exact checker; independent replay pending. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_General_Graphs).
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **Cayley_Graphs (9,3)**: 294 → 300. Dated public table comparison; repeated witness across table categories is not a separate discovery. Author exact checker; independent replay pending. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_Cayley_Graphs).
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **General_Graphs (9,4)**: 1550 → 1640. Dated public table comparison; repeated witness across table categories is not a separate discovery. Author exact checker; independent replay pending. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_General_Graphs).
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) [24h] **Cayley_Graphs (9,4)**: 1550 → 1640. Dated public table comparison; repeated witness across table categories is not a separate discovery. Author exact checker; independent replay pending. [Comparator/source](http://combinatoricswiki.org/wiki/The_Degree_Diameter_Problem_for_Cayley_Graphs).
- [Foundation-0/math0#471](https://github.com/Foundation-0/math0/pull/471) [24h] **Directed (3,4)**: 60 → 72. Audited table. Author checker; priority pending. [Comparator/source](https://github.com/Foundation-0/math0/blob/8500eeda689b454cac3c4c38ca422f2c8a21aeaf/studies/degree-diameter-cages-ramanujan/README.md).
- [Foundation-0/math0#471](https://github.com/Foundation-0/math0/pull/471) [24h] **Directed (4,3)**: 60 → 72. Audited table. Author checker; priority pending. [Comparator/source](https://github.com/Foundation-0/math0/blob/8500eeda689b454cac3c4c38ca422f2c8a21aeaf/studies/degree-diameter-cages-ramanujan/README.md).
- [Foundation-0/math0#461](https://github.com/Foundation-0/math0/pull/461) [24h] **Integer multiplication 16×18×23 products**: 3878 → 3780. Audited catalogue entry; no optimum. Author exact coefficients. [Comparator/source](https://github.com/Foundation-0/math0/blob/0cce963f65b41d65faa7fc2a8423fb40bb5a428e/studies/exact-fmm-wave2/README.md).
- [Foundation-0/math0#490](https://github.com/Foundation-0/math0/pull/490) [24h] **2×6×8 additions**: 307 → 300. Fixed multiplication count. Author verifier. [Comparator/source](https://github.com/Foundation-0/math0/blob/6b6f3071f7e8df618c9df8d0e3a31b7b333766ca/studies/fmm-wave2-circuit-reductions/README.md).
- [Foundation-0/math0#490](https://github.com/Foundation-0/math0/pull/490) [24h] **Rank-48 4×4 multiplication coefficient support**: 681 → 616. Fixed rank, not a rank record. Author Lean tensor identity and support. [Comparator/source](https://github.com/Foundation-0/math0/blob/6b6f3071f7e8df618c9df8d0e3a31b7b333766ca/studies/fmm-wave2-circuit-reductions/README.md).
- [Foundation-0/math0#466](https://github.com/Foundation-0/math0/pull/466) [24h] **CSS [[150,30,11]] check weight**: 10 → 8. Pinned QEC Challenge snapshot; 15 gains total across CSS cells. Official local verifier receipts; not server acceptance. [Comparator/source](https://github.com/unitaryfoundation/qldpc-challenge/tree/31ccd0826fc99ba045bf4f05dd33433653328d9a).
- [Foundation-0/math0#466](https://github.com/Foundation-0/math0/pull/466) [24h] **CSS [[160,32,10]] check weight**: 8 → 7. Pinned challenge comparison. Author exact distance and local verifier receipts. [Comparator/source](https://github.com/unitaryfoundation/qldpc-challenge/tree/31ccd0826fc99ba045bf4f05dd33433653328d9a).
- [Foundation-0/quotient-lp-bounds#46](https://github.com/Foundation-0/quotient-lp-bounds/pull/46) [24h] **Spherical code 23 dimensions, 88 points, max inner product**: 0.090895083541 → 0.090862910761. Specified table; 21 candidate entries total. Author exact unit vector and pair checks. [Comparator/source](https://github.com/Foundation-0/quotient-lp-bounds/pull/46).
- [Foundation-0/physics0#34](https://github.com/Foundation-0/physics0/pull/34) [24h] **Kagome 16-site lower bound**: −0.445996 (archived numerical proposal); −0.446080 (SDP boundary) → −0.445942291. Named proposals; not established global priority. Author integer certificate, external data; independent replay pending. [Comparator/source](https://github.com/Foundation-0/physics0/pull/34).
- [Foundation-0/physics0#35](https://github.com/Foundation-0/physics0/pull/35) [24h] **J1–J2 g=0 lower bound**: −0.678874405 → −0.678873. Cited Patel preprint; comparison not independently established. Author integer certificate + written proof. [Comparator/source](https://github.com/Foundation-0/physics0/pull/35).
- [Foundation-0/physics0#35](https://github.com/Foundation-0/physics0/pull/35) [24h] **J1–J2 g=.5 lower bound**: −0.510813 → −0.503815. Cited Wang numerical SDP. Author integer certificate + written proof. [Comparator/source](https://arxiv.org/abs/2604.01555).
- [Foundation-0/physics0#35](https://github.com/Foundation-0/physics0/pull/35) [24h] **J1–J2 g=.4 lower bound**: −0.534018 → −0.529750. Cited Wang numerical SDP. Author integer certificate + written proof. [Comparator/source](https://arxiv.org/abs/2604.01555).
- [Foundation-0/math0#498](https://github.com/Foundation-0/math0/pull/498) [24h] **10-bit QCLA T count**: 131 → 79. GTO Table I; 36 wires, no extra ancillas/measurement. Author exact verifier; #499 Lean against bundled reference. [Comparator/source](https://arxiv.org/abs/2612.06602).
- [Foundation-0/math0#498](https://github.com/Foundation-0/math0/pull/498) [24h] **8-bit adder T count**: 153 → 79. GTO Table I fixed width. Author exact verifier. [Comparator/source](https://arxiv.org/abs/2612.06602).
- [Foundation-0/math0#498](https://github.com/Foundation-0/math0/pull/498) [24h] **GF(2^8) T count**: 123 → 99. Fisher preprint T-count comparator only. Author exact verifier. [Comparator/source](https://arxiv.org/abs/2603.29894).
- [Foundation-0/math0#498](https://github.com/Foundation-0/math0/pull/498) [24h] **GF(2^10) T count**: 157 → 139. Fisher preprint T-count comparator only. Author exact verifier. [Comparator/source](https://arxiv.org/abs/2603.29894).
### Portfolio Pending Priority Audit

- [Foundation-0/quotient-lp-bounds#37](https://github.com/Foundation-0/quotient-lp-bounds/pull/37) [24h] **Classical coding-table exact results**: See pinned comparison tables → Across #33/#35/#37: 14225 tightened table ceilings, 116 exact dimensions, 20 new-priority candidates; 3518 provisional N1.. Portfolio of candidate gains; overlapping and pre-existing results not counted as unique world records. Author exact rational certificates and explicit constructions; #464 formalizes ten earlier candidates.. [Comparator/source](https://github.com/Foundation-0/quotient-lp-bounds/blob/e090aea59863a11f268cb9ca8196e973db43486c/studies/gf2-gf7-gf8-gf9-grand-slam/prior_art/FINDINGS.md).
- [Foundation-0/quotient-lp-bounds#36](https://github.com/Foundation-0/quotient-lp-bounds/pull/36) [24h] **Quantum stabilizer coding tables**: See pinned comparison tables → 137 exact distance closures, of which 46 provisional N1; 1430 tightened ceilings, 67 provisional N1.. Portfolio of candidate gains; overlapping and pre-existing results not counted as unique world records. Author exact checker.. [Comparator/source](https://github.com/Foundation-0/quotient-lp-bounds/blob/e35c347fc354d6216023281d400bb5c9095c1100/studies/binary-stabilizer-shadow-lp-bounds/prior_art/FINDINGS.md).
- [Foundation-0/quotient-lp-bounds#42](https://github.com/Foundation-0/quotient-lp-bounds/pull/42) [24h] **Exact spherical designs and frames**: See pinned comparison tables → Five two-sphere designs with two fewer points each; 22 Weyl-Heisenberg SIC fiducials verified.. Portfolio of candidate gains; overlapping and pre-existing results not counted as unique world records. Author exact algebra and Lean module.. [Comparator/source](https://github.com/Foundation-0/quotient-lp-bounds/blob/ca919539b6b64be67f12a0cc6e10c4bbca5404c8/studies/equiangular-sic-mub-tdesigns/README.md).
- [Foundation-0/quotient-lp-bounds#44](https://github.com/Foundation-0/quotient-lp-bounds/pull/44) [24h] **Spherical designs and algebraic SICs**: See pinned comparison tables → 51 fewer-node design certificates across S²/S³/S⁴; five algebraic SIC-POVMs in dimensions 39,52,67,103,199.. Portfolio of candidate gains; overlapping and pre-existing results not counted as unique world records. Author exact enclosure verifiers and Lean framework.. [Comparator/source](https://github.com/Foundation-0/quotient-lp-bounds/blob/06380c59c827da1294c3c5aee7d40668d15f4af8/studies/spherical-designs-high-strength/README.md).
- [Foundation-0/quotient-lp-bounds#45](https://github.com/Foundation-0/quotient-lp-bounds/pull/45) [24h] **Ternary code upper bounds**: See pinned comparison tables → Seven strict distance upper-bound reductions by one vs pinned tables.. Portfolio of candidate gains; overlapping and pre-existing results not counted as unique world records. Author exact Farkas checks and spectrum-infeasibility Lean module.. [Comparator/source](https://github.com/Foundation-0/quotient-lp-bounds/pull/45).
- [Foundation-0/quotient-lp-bounds#49](https://github.com/Foundation-0/quotient-lp-bounds/pull/49) [24h] **Mixed-alphabet covering codes**: See pinned comparison tables → 19 strict lower-bound improvements among 35 exact certificates, total length 14.. Portfolio of candidate gains; overlapping and pre-existing results not counted as unique world records. Author exact integer/rational checks and Lean LP dual soundness.. [Comparator/source](https://github.com/Foundation-0/quotient-lp-bounds/pull/49).
- [Foundation-0/quotient-lp-bounds#50](https://github.com/Foundation-0/quotient-lp-bounds/pull/50) [24h] **Hermitian quaternary distance ceilings**: See pinned comparison tables → Five strict table improvements; unconditional [191,10] and [195,10] reductions; three extension-licensed in this package.. Portfolio of candidate gains; overlapping and pre-existing results not counted as unique world records. Author exact Farkas replay and Lean Hermitian calculus.. [Comparator/source](https://github.com/Foundation-0/quotient-lp-bounds/blob/c47870f229bb127260c4d5a4f62b9f14f81b6bb7/f4_hermitian_bounds/README.md).
- [Foundation-0/math0#462](https://github.com/Foundation-0/math0/pull/462) [24h] **Clifford+T circuit benchmarks**: See pinned comparison tables → 15 count and 25 depth gains among 43 unambiguous benchmarks, original width.. Portfolio of candidate gains; overlapping and pre-existing results not counted as unique world records. Author exact unitary certificates.. [Comparator/source](https://github.com/Foundation-0/math0/blob/c3c04c3647723dab5b0357d4008fdc6aebb9fcf9/studies/clifford-t-wave2/README.md).
- [Foundation-0/math0#475](https://github.com/Foundation-0/math0/pull/475) [24h] **Weighing matrices: exact certificate portfolio**: See pinned comparison tables → 158 certificates; 66 table gaps filled, 11 candidate new values at orders 180 and 184; coverage at five orders combined with published results.. Portfolio of candidate gains; overlapping and pre-existing results not counted as unique world records. Author exact verifier and Lean framework; prior lemma checked.. [Comparator/source](https://github.com/Foundation-0/math0/pull/475).
- [Foundation-0/math0#484](https://github.com/Foundation-0/math0/pull/484) [24h] **Fixed-rank multiplication sparsity records**: See pinned comparison tables → 20 fixed-multiplication-count improvements, including 2 shorter addition circuits; 35 complex-rank intervals with 9 closed endpoints.. Portfolio of candidate gains; overlapping and pre-existing results not counted as unique world records. Author exact verifier and Lean finite certificate.. [Comparator/source](https://github.com/Foundation-0/math0/pull/484).
- [Foundation-0/physics0#27](https://github.com/Foundation-0/physics0/pull/27) [24h] **Exact PDE enclosures and energy-gap certificates**: See pinned comparison tables → Matched Kuramoto–Sivashinsky error 0.084→≤0.00328; matched Swift–Hohenberg enclosure within 1/5500 of prior interval half-widths.. Portfolio of candidate gains; overlapping and pre-existing results not counted as unique world records. Author two exact verifiers, Lean scalar kernels.. [Comparator/source](https://github.com/Foundation-0/physics0/pull/27).
- [Foundation-0/math0#482](https://github.com/Foundation-0/math0/pull/482) [24h] **Exact arithmetic circuit schedules**: See pinned comparison tables → Depth reductions for specified linear layers and 1.71× fewer total reductions for an inverse transform in the stated arithmetic model.. Portfolio of candidate gains; overlapping and pre-existing results not counted as unique world records. Author exact integer verifier and Lean arithmetic certificates.. [Comparator/source](https://github.com/Foundation-0/math0/pull/482).
### Superseded Internal

- [Foundation-0/math0#471](https://github.com/Foundation-0/math0/pull/471) [24h] **Directed (3,6)**: 336 → 360. Audited table; superseded internally by 432. Author checker. [Comparator/source](https://github.com/Foundation-0/math0/blob/8500eeda689b454cac3c4c38ca422f2c8a21aeaf/studies/degree-diameter-cages-ramanujan/README.md). Superseded by Foundation-0/math0#478.
- [Foundation-0/physics0#32](https://github.com/Foundation-0/physics0/pull/32) [24h] **Kagome lower bound**: −0.449032265 → −0.447865601. Prior unreviewed exact certificate. Author Python + handwritten transfer only. [Comparator/source](https://github.com/Foundation-0/physics0/pull/32). Superseded by Foundation-0/physics0#34.

## Editorial shortlist for the site team

### Conjecture and theorem headliners

**Taletskii k=3 and weighted boundary**
- [Foundation-0/math0#352](https://github.com/Foundation-0/math0/pull/352) **Taletskii’s domination inequality** (merged; headline) — Remaining k=3 case: for average degree ≤3, 3-dominating sets ≤ independent sets, equality precisely 3-regular; variable-demand extension.  
  Evidence: Independent pinned Lean compilation and exact oracles. Limits: Connected k=4 remains open. [Source](https://github.com/Foundation-0/math0/blob/cd541778193852ba341c5f17c1a2dfb0cae5b743/studies/taletskii-k3-domination-threshold/README.md)
- [Foundation-0/math0#367](https://github.com/Foundation-0/math0/pull/367) **Exact weighted Taletskii phase boundary** (merged; headline) — 6λ³ ≤ 5λ+2; critical λ≈1.069983, sharp eight-vertex witness; exact unit exchange interval.  
  Evidence: Independent build and oracle. Limits: Demands 0–3, specified minimum-rate conditions. [Source](https://github.com/Foundation-0/math0/blob/ef19229193ff6f572cd560548066a4e09aa1be75/studies/taletskii-fugacity-boundary/README.md)

**Sadhu counterexamples and exact Zarankiewicz families**
- [Foundation-0/math0#381](https://github.com/Foundation-0/math0/pull/381) **Sadhu conjecture 9.1 counterexample** (merged; headline) — z(10,61+36j;3,6+3j)=301+180j, not 302+180j.  
  Evidence: Independent source check, Lean replay and exact witnesses. Limits: For j≥1 repeated-block interpretation; simple-design counterexample at j=0. [Source](https://github.com/Foundation-0/math0/blob/4543f70636ae44a5847d1bc80205afe641f3c599/studies/zarankiewicz-sadhu-conj91-disproof/FINDINGS.md)
- [Foundation-0/math0#390](https://github.com/Foundation-0/math0/pull/390) **Zarankiewicz quadratic defect** (merged; headline) — z(10,25;3,2)=100 vs predicted 102; z(10,64+36j;3,6+3j)=311+180j; 207 exact maxima, 215/216 prediction comparisons.  
  Evidence: Independent replay and independent witness/hypothesis check. Limits: Sharp asymptotic 2/105 via written Keevash argument; not 215 exact maxima. [Source](https://github.com/Foundation-0/math0/blob/6442602814a4a1a771480f9d2bdf17087dfa38ea/studies/zarankiewicz-quadratic-defect-classification/FINDINGS.md)
- [Foundation-0/math0#384](https://github.com/Foundation-0/math0/pull/384) **Five Zarankiewicz exact infinite families** (merged; theorem) — Two Table 4 values 78 and 68, five general families.  
  Evidence: Team exact certificates and Lean. Limits: Forbidden width grows with parameter; compare cited prior upper bounds. [Source](https://github.com/Foundation-0/math0/blob/3d5a7497f16f2a25f66d94c5cb7b71f958c566be/studies/zarankiewicz-table4-improvements/FINDINGS.md)

**Multicolour Lubell theorem**
- [Foundation-0/math0#449](https://github.com/Foundation-0/math0/pull/449) **Sharp multicolour Lubell theorem** (merged; headline) — All n≥4 and k≥1; at most two colours above weight 1; n=6,k=4 exceptional 4.1.  
  Evidence: Independent build, oracle and direct 720-chain enumeration; Lean upper bound. Limits: Single-colour maximum was already proved by Si v2 and others; no first-priority claim. [Source](https://github.com/Foundation-0/math0/blob/e657ea9541f741f43e183f6d29cc8405efed4501/studies/lubell-multicolour/README.md)
- [Foundation-0/math0#439](https://github.com/Foundation-0/math0/pull/439) **Lubell heavy-family rigidity** (merged; theorem) — Every legal family above weight 1 classified by a middle set, with weight 1+1/C(n,|M|).  
  Evidence: Lean and independently checked n=6 enumeration. Limits: Prior single-family maximum/equality known; merge with #449 narrative. [Source](https://github.com/Foundation-0/math0/blob/f8dc5e401f850b96ea20ad095d327e1253dafb0a/studies/lubell-forbidden-triple-rigidity/README.md)

**Odd-girth fractional covering**
- [Foundation-0/math0#357](https://github.com/Foundation-0/math0/pull/357) **Odd-girth fractional covering** (open; headline) — Sharp N²/g² for all odd g≥5; integral bound for stated graph classes.  
  Evidence: Upstream solved-conjectures #3030 merged after independent replay. Limits: Cinna Davis prior g=5,7,9,11; new range g≥13; full integral Erdős 23 open. [Source](https://github.com/Foundation-0/math0/blob/58b203b9344a482cc43cd6efbac2e16bc6ae5c30/studies/erdos23-odd-girth-structure/README.md)

**Towell distinct-variable Rado**
- [Foundation-0/math0#213](https://github.com/Foundation-0/math0/pull/213) **Towell's fourth conjecture: odd coefficients** (merged; merged_backlog) — With #222, exact odd k≥9 threshold (k²+4k+7)/4.  
  Evidence: Independent exact-head Lean replay; both merged. Limits: Older research, merged this week. Finite k=3,5,7 computational; #230 even extension still open. [Source](https://github.com/Foundation-0/math0/blob/dedf372594d713ae69035fd23857da0b18d2e376/studies/towell-distinct-rado-4t-minus-1/README.md)
- [Foundation-0/math0#222](https://github.com/Foundation-0/math0/pull/222) **Towell fourth conjecture: complementary odd residue class** (merged; merged_backlog) — k=4t+1, t≥2, exact distinct-variable two-colour Rado threshold 4t²+6t+3; complements #213 for all odd k≥9.  
  Evidence: Independent exact-head replay and merge; author Lean and Python artifacts. Limits: Finite odd k=3,5,7 computational; even/k=1 #230 open. Same result family as #213, do not count as another complete solve. [Source](https://github.com/Foundation-0/math0/tree/e8df08f365c90b16c2f72c5a460bdfe55040e7eb/studies/towell-distinct-rado-4t-plus-1)
- [Foundation-0/math0#230](https://github.com/Foundation-0/math0/pull/230) **All positive coefficients for distinct Rado equation** (open; candidate) — Even k=2m, m≥6: m²+ceil(5m/2)+2, plus exceptions and k=1; combines with #213/#222.  
  Evidence: Independent replay and approval, open. Limits: Not yet merged; older PR; finite odd exceptions computational. [Source](https://github.com/Foundation-0/math0/blob/a44c75722dbae0883407c7a986845fcf91707927/studies/towell-distinct-rado-even-k/README.md)

**Exact quantum check-circuit scheduling**
- [Foundation-0/math0#450](https://github.com/Foundation-0/math0/pull/450) **Exact quantum check-circuit depth** (merged; headline) — m+n+(mn mod 2) rounds for regular square-free term-coloured lifted products, including general odd weights.  
  Evidence: Independent build, axiom audit and oracle; prior odd upper construction known. Limits: Repeated-product cases excluded; not general fault-tolerant hardware. [Source](https://github.com/Foundation-0/math0/blob/48835b2e79cdefa1212f03a21947769ec02052b6/studies/qldpc-hook-cohomology/README.md)

**Walsh, Fibonacci and character-table exact laws**
- [Foundation-0/math0#378](https://github.com/Foundation-0/math0/pull/378) **Zero-drift Walsh rounding classification** (merged; headline) — All dimensions: five construction rules for safe protected row sets, one infinite and five exceptional obstruction patterns.  
  Evidence: Independent build and replay; classification for Safe as defined; other matroid parts written. Limits: Preserves protected null edits, not arbitrary weight quantization. [Source](https://github.com/Foundation-0/math0/blob/9bc6ce92b195cc77b399bda043b248268e3a49ac/studies/abelian-walsh-unimodularity/README.md)
- [Foundation-0/math0#376](https://github.com/Foundation-0/math0/pull/376) **Fibonacci carry-free rectangle law** (merged; headline) — For F_(n+1)<N≤F_(n+2), peak area and number of inclusion-maximal rectangles both 2F_n (peak sides≥2).  
  Evidence: Independent fresh Lean replay and brute force twelve cutoffs. Limits: Some tie/count decoding arguments written; priority not established. [Source](https://github.com/Foundation-0/math0/blob/6942d18080416d342f23645e35f2bfd995b20390/studies/carry-free-zeckendorf-duality/FINDINGS.md)
- [Foundation-0/math0#379](https://github.com/Foundation-0/math0/pull/379) **Integral character-table gluing** (merged; headline) — Exactly 2^n−n−1 comparison bits necessary and sufficient in normalized integral model; rank 3 needs four.  
  Evidence: Independent build/review and enumeration; all-rank relative test. Limits: Not proof of BSD. [Source](https://github.com/Foundation-0/math0/blob/81194e458b834c13e73e23d949e2af3a0c299178/studies/quadratic-gluing-character-tables/FINDINGS.md)

**Spherical geometry and square packing**
- [Foundation-0/math0#365](https://github.com/Foundation-0/math0/pull/365) **Spherical SDP phase diagram** (merged; headline) — Exact pair-LP Welch optimum, three-point phase transition/uniqueness and forced-clique cutoff floor(d/k)+2.  
  Evidence: Independent review/build; written measure-theoretic bridge. Limits: Obtuse unit codes N=d+k; not general spherical packing. [Source](https://github.com/Foundation-0/math0/blob/1cbd79a7c59ce96fc122b1463c0a214a2b6588c0/studies/spherical-sdp-obtuse-phase/README.md)
- [Foundation-0/math0#386](https://github.com/Foundation-0/math0/pull/386) **Exact square packing with label separation** (merged; headline) — Minimum side ceil(sum_i ceil(2√n_i)/2); sharp uniform guarantee √3/2.  
  Evidence: Independent review; 84 Init theorems, exact oracles. Limits: Each row and column at most one label; not unrestricted packing. [Source](https://github.com/Foundation-0/math0/blob/024935356bcd997f8e9c4687cac084670c37f680/studies/block-square-arrangement/FINDINGS.md)

**Verge exact phase thresholds**
- [Foundation-0/verge#40](https://github.com/Foundation-0/verge/pull/40) **Signed Choi–Lam sum-of-squares phase diagram** (merged; headline) — SOS iff A>−L²/4 and ε≥4/[L²(L²+4A)], L=√B+√C+√D; exact rational length 4–7.  
  Evidence: Team reported cross-family fresh Lean and exact-rational audits. Limits: Specific quartic family; no general SOS solution. [Source](https://github.com/Foundation-0/verge/blob/cc3abc2e5f5a61a18ef3dd7403216559a8d17f4a/studies/choi_lam_signed_a_phase_diagram/README.md)
- [Foundation-0/verge#41](https://github.com/Foundation-0/verge/pull/41) **Exact Bloch supercell aliasing threshold** (merged; headline) — Degree d≥2: cumulative or adjacent-pair periods detect all negative curves iff P≥d+2; single period needs P≥2d.  
  Evidence: Team reported dual cross-family Lean/nanoda and verifier. Limits: Mean-one cosine-polynomial model; not full physical stability certification. [Source](https://github.com/Foundation-0/verge/blob/fb895b62a78688b28bc3d6f3a59a9ea6a882818b/studies/bloch-supercell-threshold/README.md)

**Witt-level stability**
- [Foundation-0/definition#49](https://github.com/Foundation-0/definition/pull/49) **Witt-level stability and pole spectrum** (merged; headline) — Normalized level profile stable iff superadditive; exact one-centre three-coordinate pole dimension over odd primes.  
  Evidence: Independent cold replay, 42 unshared parameter checks. Limits: Universal Witt support and generic reduction written; two-centre/tower collapse open. [Source](https://github.com/Foundation-0/definition/blob/138ede14fe3c05f0775787378680b1729c589e61/studies/witt-pole-spectrum/README.md)

**Christmas-paper extensions**
- [Foundation-0/math0#373](https://github.com/Foundation-0/math0/pull/373) **Christmas papers: two open seams** (merged; headline) — Paper 2 missing triangle Euler-characteristic spectral term and sharp range; Paper 8 integral sign gluing requires compatibility (2N of 2^N signs in model).  
  Evidence: Independent team review and algebraic Lean portions. Limits: Extensions of specified inputs; not full-paper formalization or BSD proof. [Source](https://github.com/Foundation-0/math0/blob/d3b8cbdd3a65cc019df197b6484de15d2d8685c7/studies/openai-dec25-p2-p8-seams/FINDINGS.md)

**Exact multiplication obstruction and convolution**
- [Foundation-0/math0#440](https://github.com/Foundation-0/math0/pull/440) **Integer 4×4 multiplication obstruction** (merged; headline) — Fixed 32 integral products of known rank-48 rational scheme require exactly 17 remaining integer products: 49 total.  
  Evidence: Independent exhaustive C++/Python replay and Lean bounds/witness. Limits: Not unrestricted integer rank; exact 17 proof computational, not fully Lean. [Source](https://github.com/Foundation-0/math0/blob/deda5efc180ea680efd3a318e49721f5f31ef454/studies/fmm-444-remainder-rank17/README.md)
- [Foundation-0/math0#393](https://github.com/Foundation-0/math0/pull/393) **Exact division-free XOR convolution optimum** (merged; headline) — Four-point convolution: 8 products, 19 additions over Z and GF(2), vs 9 and 20.  
  Evidence: Independent C++ exclusion of rank 7, Lean identity/counts, exact coefficient check. Limits: Structured circuit; nested Gauss slightly faster on tested CPU. [Source](https://github.com/Foundation-0/math0/blob/32178d3235cae9fa2b63365c5f5db862d5e20d3a/studies/four-point-xor-convolution/FINDINGS.md)

### New candidates to prioritize for review

**Binary K₃,₅ matching-order theorem candidate**
- [Foundation-0/math0#495](https://github.com/Foundation-0/math0/pull/495) **Binary matroidal K₃,₅ matching-order construction** (open; candidate) — Cubic graph gives 2^(2m) points in dimension 3m, gcd(m,6)=1, avoiding K₃,₅ pair-sum configurations; matches Ge's 2/3 exponent.  
  Evidence: Independent examination of 522,753 shift pairs at m=5, max fiber 4; m=4 negative control reaches 16. Written conic argument checked. Limits: General geometric bridge not fully Lean; remove zero and check binary representation equivalence/padding for matroidal interpretation; priority pending. Not a direct improvement over PTT in a different ambient setting. [Source](https://github.com/Foundation-0/math0/blob/89ecd3e11cb93f9c22c29e2444585a4f3e6374c3/studies/binary-matroidal-kst-k35/README.md)

**Laver A3 rank 13 over every field**
- [Foundation-0/math0#493](https://github.com/Foundation-0/math0/pull/493) **Exact Laver A3 multiplication tensor rank** (open; candidate) — Rank exactly 13 over every field for the 8-element Laver table.  
  Evidence: Author kernel replay; independent reconstruction of A3 table, all 512 self-distributivity instances, 512 integer tensor coefficients, and unit-coordinate separations for the 4+3+6 lower proof. General lower-proof assembly and fresh kernel build pending. Limits: Independent kernel replay and literature priority pending; not a general width formula or faster hardware. [Source](https://github.com/Foundation-0/math0/blob/0490b4e431cefb60508ecd8d169d5a3387891b74/studies/laver-a3-tensor-rank-bounds/LaverTensorRank.lean)

**Symmetric binary tensor rank 23**
- [Foundation-0/math0#494](https://github.com/Foundation-0/math0/pull/494) **Exact symmetric binary tensor rank 23** (open; candidate) — Explicit ten-variable symmetric 3-tensor over F2 has rank 23 and minimum independent-layer depth 3. Separately d≤60 for [98,16] over F4.  
  Evidence: Author kernel replay; independent subset-XOR replay of 8+8+7 layers verifies all 23 masks and independent layer sizes. Symmetric rank lower proof not independently replayed. Limits: Rank is symmetric, not unrestricted. Coding-branch general argument not Lean; independent review pending. [98,16] supersedes conditional bound in quotient #50. [Source](https://github.com/Foundation-0/math0/blob/8d26607fe4245c0d2b512b2de692e277300aa394/studies/witt-golay-rank23-duality-cert/WittGolay/Rank23.lean)

**Butson BH(19,15) nonexistence**
- [Foundation-0/math0#480](https://github.com/Foundation-0/math0/pull/480) **Butson BH(19,15) nonexistence and determinant bound** (open; candidate) — Candidate exclusion of 19×19 fifteenth-root Hadamard matrix; proposed order-65 determinant ceiling 0.956% below Barba.  
  Evidence: Pinned checker, terminal Lean contradictions; Aalto table lists BH(19,15) unknown. Limits: Missing proof that all arbitrary matrices reduce to the two tested block families; projected Gram, larger block exclusion and symmetry coverage needed. C++ cross-check is separate Legendre task. Lower determinant ties prior; priority pending. Credit arXiv:2611.24322. [Source](https://github.com/Foundation-0/math0/blob/aaeeda457b441ce84bcf8987805831a5a4241f37/studies/butson-bh19-15-nonexistence-maxdet/README.md)

**Continuant-period conjectures**
- [Foundation-0/math0#364](https://github.com/Foundation-0/math0/pull/364) **Continuant-period conjectures** (open; candidate) — Two MathOverflow conjectures generalized to all integer slopes and positive moduli; Franel valuation and finite screen optima.  
  Evidence: Author reported fresh Lean kernel; external priority/replay pending. Limits: Open, no full universality of screens. [Source](https://github.com/Foundation-0/math0/blob/431cd59821e179245046fdebe5c3b6b460971516/studies/formal-conjectures-lean4/FINDINGS.md)

**Mixed-characteristic tensor lifting**
- [Foundation-0/math0#430](https://github.com/Foundation-0/math0/pull/430) **Mixed-characteristic tensor correction** (open; candidate) — Three-term cancellation mod p² precisely five families; witness needs≥4 for every prime despite rank-three flattenings.  
  Evidence: Author Lean + independent-style Python; external review pending. Limits: Structural arithmetic obstruction, not faster multiplier. [Source](https://github.com/Foundation-0/math0/blob/ef1bd7049b78bc2622f3921f92cd417e2fc99338/studies/delta3-mod-p2-lifting-strassen-obstruction/README.md)
- [Foundation-0/math0#432](https://github.com/Foundation-0/math0/pull/432) **Two-term lifting classification** (open; candidate) — Every prime/shape: two-term carry reachable iff secant or tangent.  
  Evidence: Author Lean plus separate checker. Limits: Open; related #435 extends matrix and length≤3 border equivalence. [Source](https://github.com/Foundation-0/math0/blob/b0a65d9b27784459b7c6a83298bb3f74cf050201/studies/delta2-segre-tangent-cayley-obstruction/README.md)
- [Foundation-0/math0#435](https://github.com/Foundation-0/math0/pull/435) **Witt carry versus first-order border** (open; candidate) — All matrices and all lengths; third-order tensors with two or three terms.  
  Evidence: Author Lean; 2,064,755 dual tensor tests. Limits: Carry coset, not raw carry; higher lengths/orders open. [Source](https://github.com/Foundation-0/math0/blob/58f8f2c5d42353ad6a135e837b80c8cbabe339d3/studies/witt-carry-dual-quadratic-sieve/FINDINGS.md)
- [Foundation-0/math0#438](https://github.com/Foundation-0/math0/pull/438) **Integrality rigidity of 4×4 rank-48 formula** (open; candidate) — At least 16 terms fractional under allowed cyclic rational basis changes; equality forces scalar-unimodular.  
  Evidence: Independent coefficient, trace-conflict and determinant checks, author Lean. Limits: Specific orbit; unrestricted rank open. [Source](https://github.com/Foundation-0/math0/blob/24b9b605a2740bb0c2dff4102c69b26176edb5b0/studies/fmm-integrality-rigidity/README.md)

**Distance-preserving bilayer quantum memory**
- [Foundation-0/math0#487](https://github.com/Foundation-0/math0/pull/487) **High-distance bilayer quantum memory** (open; candidate) — 13 finite codes; [[180,4,14]] achieves claimed circuit distance 14 in 5 CNOT layers at weight 5.  
  Evidence: Author Lean framework and exact saved-witness verifier; README inspected. Limits: Need independent replay of full distance-lower certificates, not just witness structure; model-specific, no hardware demonstration. [Source](https://github.com/Foundation-0/math0/blob/37c89257642a9eb4345cf382a8399363767988a4/studies/bilayer-qldpc-circuit-codesign/README.md)
- [Foundation-0/math0#489](https://github.com/Foundation-0/math0/pull/489) **Zero circuit-distance loss in cyclic product codes** (open; candidate) — Five bilayer constructions preserve code distance in both CSS sectors, including [[840,12,14]] depth 6 and [[1638,16,13]] depth 5.  
  Evidence: Author exact Python/SAT witnesses and Lean hook-holonomy criterion. Limits: One clean-start extraction cycle with ideal closing syndrome. Scope limited to listed families; do not infer all non-product codes lose distance. [Source](https://github.com/Foundation-0/math0/blob/5c97cd1a9ee955efc07a80c41a55bf4f72342647/studies/quantum-holonomy-circuit-qldpc/README.md)
- [Foundation-0/math0#472](https://github.com/Foundation-0/math0/pull/472) **Quantum memory circuit distance** (open; candidate) — 132 physical/2 logical, circuit distance 12 over five CNOT layers; 1 vs 106 failed blocks for Gross in 131072 shots at p=.005.  
  Evidence: Author exact certificates, 49 Lean theorems, benchmark receipts. Limits: Single noisy cycle ideal closure; lower logical capacity; no hardware or threshold claim. [Source](https://github.com/Foundation-0/math0/blob/6b6dd078789878c4fc38d2193105eef7f0a21397/studies/fault-tolerant-qldpc-circuit-distance/BENCHMARK_RESULTS.md)

### Records and compute, separate from solves

**Conditional zeta challenge record**
- [Foundation-0/math0#349](https://github.com/Foundation-0/math0/pull/349) **Zeta: simple-or-double zeros** (merged; headline) — 97.678944493980% under the challenge RH foundation; broke the public record Dec 26. Now rank 3 (Dec 30 recheck); Sofia de la Cerda leads at 97.7864336152%.  
  Evidence: Independent Lean and nanoda challenge attestation; internal merge. Limits: Not a proof of RH; conditioned on challenge foundation. [Source](https://github.com/Foundation-0/math0/blob/c130aa5c5f786e76bbeb01c8a42ea712b40045f2/projects/zeta-simple-or-double/full-basis/README.md)

**Independently replayed cage and directed graph records**
- [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) **Girth-seven cage and directed interconnects** (open; record) — 14,204 vertices for a connected 20-regular girth-7 graph, 28 fewer than Millions' dated 14,232 witness; directed degree-3 diameter-6 Cayley graph 432 vs dated public table 333 and internal 360.  
  Evidence: Independent raw adjacency replay, all-root girth exclusion and explicit 7-cycle; independent generator reconstruction and exhaustive directed BFS. Limits: Not optimality or table adoption; unequal distance profiles show only this witness is non-transitive. Other 25 comparison rows / 21 distinct witnesses remain author-reported. [Source](https://github.com/Foundation-0/math0/blob/2cdcd754510a5c5878a9212fe434c87440e8dbdf/studies/cayley-degree-diameter-and-cages-wave2/results/cages/regular_20_7.json)

**Independently checked Sidon–Ramsey partition**
- [Foundation-0/math0#486](https://github.com/Foundation-0/math0/pull/486) **Sidon–Ramsey lower bound** (open; record) — 13 Sidon classes partition 1–179, giving SR(13)≥180 vs cited 175; 13 tighter C4-free graph ceilings.  
  Evidence: Independently extracted the 13 classes from the pinned Lean file and verified complete partition 1–179 and all 1,324 unordered pair sums within classes (including doubles); inspected Lean SR13_lower. Author reports fresh kernel replay. Limits: Upper endpoint 213 reported, not solved. Graph inequalities rely on written counting proof; priority pending. [Source](https://github.com/Foundation-0/math0/blob/288e5e36645749639853b538d574861d224b5fd9/studies/sidon-ramsey-sr13-extremal-witnesses/lean/SidonRamseySR13.lean)

**Apple Silicon numerical and circuit laws**
- [Foundation-0/silic0n#19](https://github.com/Foundation-0/silic0n/pull/19) **Sharp numerical recovery radii on Apple Silicon** (open; headline) — FP16 Walsh transform recoverable squared radius 4202500 ties-away vs 2105353 ties-even; 8388609 with one parity bit. 1,835,008 ANE raw outputs match inferred model.  
  Evidence: Independent x86 exact replay; team reported cross-family Lean and live M1. Limits: Specific rounding model and tested device/gauges; not universal hardware guarantee. [Source](https://github.com/Foundation-0/silic0n/blob/edff945609daa154bf811afbc2ed9b9c04148948/studies/hadamard-rna-rne-radii/README.md)
- [Foundation-0/silic0n#20](https://github.com/Foundation-0/silic0n/pull/20) **Walsh maximin phase break and hardware collisions** (open; headline) — At dimension 128 continuous maximin exceeds Boolean baseline; 200 signed-int8 collision pairs on CPU/GPU separated on ANE in tested lossless gauges.  
  Evidence: Team reported exact Lean and live ANE/Metal/AMX. Limits: Exact threshold bracket 95≤Bmin≤125, not fully determined; no general quantization speedup. [Source](https://github.com/Foundation-0/silic0n/blob/32124e45e82f09b199549e40653be40eff3462f3/studies/hadamard-minimax-int8-rne/README.md)
- [Foundation-0/silic0n#21](https://github.com/Foundation-0/silic0n/pull/21) **Interconnect double phase transition** (open; headline) — DI beats all causal 1-strobe encoders at small coupling (<8.324713); causal beats every DI code at >114.6885 in stated model.  
  Evidence: Independent x86 certificate regeneration and verifier; author Lean. Limits: 34-track model, weighted switching/delay, not measured silicon. [Source](https://github.com/Foundation-0/silic0n/blob/6e3cdd15599df6a94b14d2583e5181b60aafdd08/studies/interconnect-double-phase/README.md)
- [Foundation-0/silic0n#23](https://github.com/Foundation-0/silic0n/pull/23) **Exact memory traffic with weight bypass** (open; headline) — Exact ordered MAC traffic laws, strict barrier-vs-fusion gaps, exceptional period-7 formula and spill transition.  
  Evidence: Independent x86 build and verifier; author fresh Lean. Limits: Abstract memory model motivated by ANE; actual hardware traffic untested. [Source](https://github.com/Foundation-0/silic0n/blob/f8e07986e94ee2d2526248d47283865ffdaa429c/studies/weight-bypass-pebbling/README.md)

**Matrix arithmetic count gains, not rank or speed gains**
- [Foundation-0/math0#490](https://github.com/Foundation-0/math0/pull/490) **Sparser matrix-multiplication formulas and shorter circuits** (open; record) — 2×6×8 307→300 additions; rank-48 4×4×4 681→616 nonzero coefficients; other fixed-rank sparsity gains.  
  Evidence: Author exact verifier; 4×4×4 Lean certificate of support and tensor identity; pinned README inspected. Limits: No rank reduction, asymptotic or wall-time improvement; comparator priority and independent replay pending. [Source](https://github.com/Foundation-0/math0/blob/6b6f3071f7e8df618c9df8d0e3a31b7b333766ca/studies/fmm-wave2-circuit-reductions/README.md)
- [Foundation-0/math0#461](https://github.com/Foundation-0/math0/pull/461) **Rectangular multiplication certificates** (open; record) — 202 exact formulas, 154 formats, 244 improvements against audited catalogue; 16×18×23 integer 3878→3780.  
  Evidence: Author exact coefficient checker. Limits: Not global optimum or measured compute speed. [Source](https://github.com/Foundation-0/math0/blob/0cce963f65b41d65faa7fc2a8423fb40bb5a428e/studies/exact-fmm-wave2/README.md)
- [Foundation-0/math0#484](https://github.com/Foundation-0/math0/pull/484) **Fixed-rank multiplication sparsity records** (open; record) — 20 fixed-multiplication-count improvements, including 2 shorter addition circuits; 35 complex-rank intervals with 9 closed endpoints.  
  Evidence: Author exact verifier and Lean finite certificate. Limits: No lower rank or better exponent; do not aggregate overlapping follow-up with #490. [Source](https://github.com/Foundation-0/math0/pull/484)

**New fixed-width quantum circuit schedules and physics certificate candidates**
- [Foundation-0/math0#498](https://github.com/Foundation-0/math0/pull/498) **Fixed-width Clifford+T gate schedules** (open; record) — 19 benchmarks, 73 QASM schedules; qcla_adder_10 79/79/232→79/20/208, qcla_com_7 67/49/125→67/16/120, GF(2^8) 115/114/805→99/5/712 (T/depth/CNOT).  
  Evidence: Author exact verifier and pinned README; five endpoints partly covered by #499. Limits: Tradeoffs, prior T-par lower depth under different model; only 639 run schedules searched. Field comparisons T count only; no hardware or global optimum. [Source](https://github.com/Foundation-0/math0/blob/62cd1a3ae10004af5fb1dab90e8a8c47a6707f7e/studies/clifford-t-fixed-width-arithmetic-frontier/README.md)
- [Foundation-0/math0#499](https://github.com/Foundation-0/math0/pull/499) **Five fixed-width Clifford+T Lean equivalence proofs** (open; theorem) — Exact complex amplitudes including global phase for five bundled gate lists; 10-bit QCLA 79 T, depth 20, 208 CNOTs.  
  Evidence: Author kernel replay, 24 negative controls; pinned README read. Limits: No global optimum or other widths; references not compared to upstream originals, no hardware. [Source](https://github.com/Foundation-0/math0/blob/e15f901b4b0854b6278a8710b258288081872fee/studies/clifford-t-fixed-width-arithmetic-lean/README.md)
- [Foundation-0/physics0#34](https://github.com/Foundation-0/physics0/pull/34) **Kagome 16-site exact lower bound** (open; record) — −0.445942291 vs −0.447865601 internal, −0.446080 and −0.445996 archived numerical comparators.  
  Evidence: Author exact 19,305 pivots and written transfer; certificate binaries external. Limits: Record candidate against named proposals, not worldwide priority; no Lean main bound; credits jjoshua2 and collaborators. [Source](https://github.com/Foundation-0/physics0/pull/34)
- [Foundation-0/physics0#35](https://github.com/Foundation-0/physics0/pull/35) **Square-lattice J1–J2 Heisenberg lower bounds** (open; record) — g=0: −0.678873 vs −0.678874405 cited; g=.4: −0.529750; g=.5: −0.503815 vs numerical Wang −0.510813; g=.6: −0.528073173998.  
  Evidence: Author exact 106,930 roots and written transfer, certificate binaries external. Limits: Named-comparator candidate; g=.6 weaker than numerical −0.505984; no phase identification, independent replay or Lean main proof. [Source](https://github.com/Foundation-0/physics0/pull/35)


## Full Friday-to-now catalogue

### Headline

#### Zeta: simple-or-double zeros
- **Result:** 97.678944493980% under the challenge RH foundation; broke the public record Dec 26. Now rank 3 (Dec 30 recheck); Sofia de la Cerda leads at 97.7864336152%.
- **Evidence:** Independent Lean and nanoda challenge attestation; internal merge.
- **Boundary:** Not a proof of RH; conditioned on challenge foundation.
- **State:** merged · [Foundation-0/math0#349](https://github.com/Foundation-0/math0/pull/349) · [Source](https://github.com/Foundation-0/math0/blob/c130aa5c5f786e76bbeb01c8a42ea712b40045f2/projects/zeta-simple-or-double/full-basis/README.md) · head `c130aa5c` · @ahrazzle
- **Date:** 2026-12-26T10:38:50Z · older_merged_last_24h
- **Record status:** externally_verified_challenge_record
- **Editorial note:** Historical verified record, not current #1. Live board: https://www.riemannzeta.fun/challenges/simple-or-double

#### Taletskii’s domination inequality
- **Result:** Remaining k=3 case: for average degree ≤3, 3-dominating sets ≤ independent sets, equality precisely 3-regular; variable-demand extension.
- **Evidence:** Independent pinned Lean compilation and exact oracles.
- **Boundary:** Connected k=4 remains open.
- **State:** merged · [Foundation-0/math0#352](https://github.com/Foundation-0/math0/pull/352) · [Source](https://github.com/Foundation-0/math0/blob/cd541778193852ba341c5f17c1a2dfb0cae5b743/studies/taletskii-k3-domination-threshold/README.md) · head `cd541778` · @ahrazzle
- **Date:** 2026-12-26T17:38:03Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Lead candidate; verify final claim/credit before public release.

#### Exact weighted Taletskii phase boundary
- **Result:** 6λ³ ≤ 5λ+2; critical λ≈1.069983, sharp eight-vertex witness; exact unit exchange interval.
- **Evidence:** Independent build and oracle.
- **Boundary:** Demands 0–3, specified minimum-rate conditions.
- **State:** merged · [Foundation-0/math0#367](https://github.com/Foundation-0/math0/pull/367) · [Source](https://github.com/Foundation-0/math0/blob/ef19229193ff6f572cd560548066a4e09aa1be75/studies/taletskii-fugacity-boundary/README.md) · head `ef192291` · @orda-aska
- **Date:** 2026-12-27T08:57:09Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Lead candidate; verify final claim/credit before public release.

#### Sadhu conjecture 9.1 counterexample
- **Result:** z(10,61+36j;3,6+3j)=301+180j, not 302+180j.
- **Evidence:** Independent source check, Lean replay and exact witnesses.
- **Boundary:** For j≥1 repeated-block interpretation; simple-design counterexample at j=0.
- **State:** merged · [Foundation-0/math0#381](https://github.com/Foundation-0/math0/pull/381) · [Source](https://github.com/Foundation-0/math0/blob/4543f70636ae44a5847d1bc80205afe641f3c599/studies/zarankiewicz-sadhu-conj91-disproof/FINDINGS.md) · head `4543f706` · @ahrazzle
- **Date:** 2026-12-27T19:52:37Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Lead candidate; verify final claim/credit before public release.

#### Zarankiewicz quadratic defect
- **Result:** z(10,25;3,2)=100 vs predicted 102; z(10,64+36j;3,6+3j)=311+180j; 207 exact maxima, 215/216 prediction comparisons.
- **Evidence:** Independent replay and independent witness/hypothesis check.
- **Boundary:** Sharp asymptotic 2/105 via written Keevash argument; not 215 exact maxima.
- **State:** merged · [Foundation-0/math0#390](https://github.com/Foundation-0/math0/pull/390) · [Source](https://github.com/Foundation-0/math0/blob/6442602814a4a1a771480f9d2bdf17087dfa38ea/studies/zarankiewicz-quadratic-defect-classification/FINDINGS.md) · head `64426028` · @ahrazzle
- **Date:** 2026-12-27T20:49:17Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Lead candidate; verify final claim/credit before public release.

#### Sharp multicolour Lubell theorem
- **Result:** All n≥4 and k≥1; at most two colours above weight 1; n=6,k=4 exceptional 4.1.
- **Evidence:** Independent build, oracle and direct 720-chain enumeration; Lean upper bound.
- **Boundary:** Single-colour maximum was already proved by Si v2 and others; no first-priority claim.
- **State:** merged · [Foundation-0/math0#449](https://github.com/Foundation-0/math0/pull/449) · [Source](https://github.com/Foundation-0/math0/blob/e657ea9541f741f43e183f6d29cc8405efed4501/studies/lubell-multicolour/README.md) · head `e657ea95` · @ahrazzle
- **Date:** 2026-12-29T00:43:00Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Lead candidate; verify final claim/credit before public release.

#### Exact quantum check-circuit depth
- **Result:** m+n+(mn mod 2) rounds for regular square-free term-coloured lifted products, including general odd weights.
- **Evidence:** Independent build, axiom audit and oracle; prior odd upper construction known.
- **Boundary:** Repeated-product cases excluded; not general fault-tolerant hardware.
- **State:** merged · [Foundation-0/math0#450](https://github.com/Foundation-0/math0/pull/450) · [Source](https://github.com/Foundation-0/math0/blob/48835b2e79cdefa1212f03a21947769ec02052b6/studies/qldpc-hook-cohomology/README.md) · head `48835b2e` · @ahrazzle
- **Date:** 2026-12-29T02:26:12Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Lead candidate; verify final claim/credit before public release.

#### Zero-drift Walsh rounding classification
- **Result:** All dimensions: five construction rules for safe protected row sets, one infinite and five exceptional obstruction patterns.
- **Evidence:** Independent build and replay; classification for Safe as defined; other matroid parts written.
- **Boundary:** Preserves protected null edits, not arbitrary weight quantization.
- **State:** merged · [Foundation-0/math0#378](https://github.com/Foundation-0/math0/pull/378) · [Source](https://github.com/Foundation-0/math0/blob/9bc6ce92b195cc77b399bda043b248268e3a49ac/studies/abelian-walsh-unimodularity/README.md) · head `9bc6ce92` · @orda-aska
- **Date:** 2026-12-27T14:23:49Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Lead candidate; verify final claim/credit before public release.

#### Fibonacci carry-free rectangle law
- **Result:** For F_(n+1)<N≤F_(n+2), peak area and number of inclusion-maximal rectangles both 2F_n (peak sides≥2).
- **Evidence:** Independent fresh Lean replay and brute force twelve cutoffs.
- **Boundary:** Some tie/count decoding arguments written; priority not established.
- **State:** merged · [Foundation-0/math0#376](https://github.com/Foundation-0/math0/pull/376) · [Source](https://github.com/Foundation-0/math0/blob/6942d18080416d342f23645e35f2bfd995b20390/studies/carry-free-zeckendorf-duality/FINDINGS.md) · head `6942d180` · @ahrazzle
- **Date:** 2026-12-27T11:17:24Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Lead candidate; verify final claim/credit before public release.

#### Integral character-table gluing
- **Result:** Exactly 2^n−n−1 comparison bits necessary and sufficient in normalized integral model; rank 3 needs four.
- **Evidence:** Independent build/review and enumeration; all-rank relative test.
- **Boundary:** Not proof of BSD.
- **State:** merged · [Foundation-0/math0#379](https://github.com/Foundation-0/math0/pull/379) · [Source](https://github.com/Foundation-0/math0/blob/81194e458b834c13e73e23d949e2af3a0c299178/studies/quadratic-gluing-character-tables/FINDINGS.md) · head `81194e45` · @ahrazzle
- **Date:** 2026-12-27T19:22:04Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Lead candidate; verify final claim/credit before public release.

#### Exact square packing with label separation
- **Result:** Minimum side ceil(sum_i ceil(2√n_i)/2); sharp uniform guarantee √3/2.
- **Evidence:** Independent review; 84 Init theorems, exact oracles.
- **Boundary:** Each row and column at most one label; not unrestricted packing.
- **State:** merged · [Foundation-0/math0#386](https://github.com/Foundation-0/math0/pull/386) · [Source](https://github.com/Foundation-0/math0/blob/024935356bcd997f8e9c4687cac084670c37f680/studies/block-square-arrangement/FINDINGS.md) · head `02493535` · @ahrazzle
- **Date:** 2026-12-27T20:04:49Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Lead candidate; verify final claim/credit before public release.

#### Spherical SDP phase diagram
- **Result:** Exact pair-LP Welch optimum, three-point phase transition/uniqueness and forced-clique cutoff floor(d/k)+2.
- **Evidence:** Independent review/build; written measure-theoretic bridge.
- **Boundary:** Obtuse unit codes N=d+k; not general spherical packing.
- **State:** merged · [Foundation-0/math0#365](https://github.com/Foundation-0/math0/pull/365) · [Source](https://github.com/Foundation-0/math0/blob/1cbd79a7c59ce96fc122b1463c0a214a2b6588c0/studies/spherical-sdp-obtuse-phase/README.md) · head `1cbd79a7` · @orda-aska
- **Date:** 2026-12-27T08:07:08Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Lead candidate; verify final claim/credit before public release.

#### Exact division-free XOR convolution optimum
- **Result:** Four-point convolution: 8 products, 19 additions over Z and GF(2), vs 9 and 20.
- **Evidence:** Independent C++ exclusion of rank 7, Lean identity/counts, exact coefficient check.
- **Boundary:** Structured circuit; nested Gauss slightly faster on tested CPU.
- **State:** merged · [Foundation-0/math0#393](https://github.com/Foundation-0/math0/pull/393) · [Source](https://github.com/Foundation-0/math0/blob/32178d3235cae9fa2b63365c5f5db862d5e20d3a/studies/four-point-xor-convolution/FINDINGS.md) · head `32178d32` · @ahrazzle
- **Date:** 2026-12-27T21:11:19Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Lead candidate; verify final claim/credit before public release.

#### Integer 4×4 multiplication obstruction
- **Result:** Fixed 32 integral products of known rank-48 rational scheme require exactly 17 remaining integer products: 49 total.
- **Evidence:** Independent exhaustive C++/Python replay and Lean bounds/witness.
- **Boundary:** Not unrestricted integer rank; exact 17 proof computational, not fully Lean.
- **State:** merged · [Foundation-0/math0#440](https://github.com/Foundation-0/math0/pull/440) · [Source](https://github.com/Foundation-0/math0/blob/deda5efc180ea680efd3a318e49721f5f31ef454/studies/fmm-444-remainder-rank17/README.md) · head `deda5efc` · @ahrazzle
- **Date:** 2026-12-28T18:28:00Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Lead candidate; verify final claim/credit before public release.

#### Christmas papers: two open seams
- **Result:** Paper 2 missing triangle Euler-characteristic spectral term and sharp range; Paper 8 integral sign gluing requires compatibility (2N of 2^N signs in model).
- **Evidence:** Independent team review and algebraic Lean portions.
- **Boundary:** Extensions of specified inputs; not full-paper formalization or BSD proof.
- **State:** merged · [Foundation-0/math0#373](https://github.com/Foundation-0/math0/pull/373) · [Source](https://github.com/Foundation-0/math0/blob/d3b8cbdd3a65cc019df197b6484de15d2d8685c7/studies/openai-dec25-p2-p8-seams/FINDINGS.md) · head `d3b8cbdd` · @ahrazzle
- **Date:** 2026-12-27T10:44:22Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Lead candidate; verify final claim/credit before public release.

#### Odd-girth fractional covering
- **Result:** Sharp N²/g² for all odd g≥5; integral bound for stated graph classes.
- **Evidence:** Upstream solved-conjectures #3030 merged after independent replay.
- **Boundary:** Cinna Davis prior g=5,7,9,11; new range g≥13; full integral Erdős 23 open.
- **State:** open · [Foundation-0/math0#357](https://github.com/Foundation-0/math0/pull/357) · [Source](https://github.com/Foundation-0/math0/blob/58b203b9344a482cc43cd6efbac2e16bc6ae5c30/studies/erdos23-odd-girth-structure/README.md) · head `58b203b9` · @ahrazzle
- **Date:** 2026-12-26T22:09:50Z · older_updated_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Lead candidate; verify final claim/credit before public release.

#### Witt-level stability and pole spectrum
- **Result:** Normalized level profile stable iff superadditive; exact one-centre three-coordinate pole dimension over odd primes.
- **Evidence:** Independent cold replay, 42 unshared parameter checks.
- **Boundary:** Universal Witt support and generic reduction written; two-centre/tower collapse open.
- **State:** merged · [Foundation-0/definition#49](https://github.com/Foundation-0/definition/pull/49) · [Source](https://github.com/Foundation-0/definition/blob/138ede14fe3c05f0775787378680b1729c589e61/studies/witt-pole-spectrum/README.md) · head `138ede14` · @orda-aska
- **Date:** 2026-12-27T11:55:04Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Lead candidate; verify final claim/credit before public release.

#### Signed Choi–Lam sum-of-squares phase diagram
- **Result:** SOS iff A>−L²/4 and ε≥4/[L²(L²+4A)], L=√B+√C+√D; exact rational length 4–7.
- **Evidence:** Team reported cross-family fresh Lean and exact-rational audits.
- **Boundary:** Specific quartic family; no general SOS solution.
- **State:** merged · [Foundation-0/verge#40](https://github.com/Foundation-0/verge/pull/40) · [Source](https://github.com/Foundation-0/verge/blob/cc3abc2e5f5a61a18ef3dd7403216559a8d17f4a/studies/choi_lam_signed_a_phase_diagram/README.md) · head `cc3abc2e` · @orda-aska
- **Date:** 2026-12-27T06:28:50Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Lead candidate; verify final claim/credit before public release.

#### Exact Bloch supercell aliasing threshold
- **Result:** Degree d≥2: cumulative or adjacent-pair periods detect all negative curves iff P≥d+2; single period needs P≥2d.
- **Evidence:** Team reported dual cross-family Lean/nanoda and verifier.
- **Boundary:** Mean-one cosine-polynomial model; not full physical stability certification.
- **State:** merged · [Foundation-0/verge#41](https://github.com/Foundation-0/verge/pull/41) · [Source](https://github.com/Foundation-0/verge/blob/fb895b62a78688b28bc3d6f3a59a9ea6a882818b/studies/bloch-supercell-threshold/README.md) · head `fb895b62` · @orda-aska
- **Date:** 2026-12-27T11:48:12Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Lead candidate; verify final claim/credit before public release.

#### Sharp numerical recovery radii on Apple Silicon
- **Result:** FP16 Walsh transform recoverable squared radius 4202500 ties-away vs 2105353 ties-even; 8388609 with one parity bit. 1,835,008 ANE raw outputs match inferred model.
- **Evidence:** Independent x86 exact replay; team reported cross-family Lean and live M1.
- **Boundary:** Specific rounding model and tested device/gauges; not universal hardware guarantee.
- **State:** open · [Foundation-0/silic0n#19](https://github.com/Foundation-0/silic0n/pull/19) · [Source](https://github.com/Foundation-0/silic0n/blob/edff945609daa154bf811afbc2ed9b9c04148948/studies/hadamard-rna-rne-radii/README.md) · head `edff9456` · @orda-aska
- **Date:** 2026-12-27T06:25:19Z · earlier_since_friday
- **Record status:** not_a_record_claim
- **Editorial note:** Lead candidate; verify final claim/credit before public release.

#### Walsh maximin phase break and hardware collisions
- **Result:** At dimension 128 continuous maximin exceeds Boolean baseline; 200 signed-int8 collision pairs on CPU/GPU separated on ANE in tested lossless gauges.
- **Evidence:** Team reported exact Lean and live ANE/Metal/AMX.
- **Boundary:** Exact threshold bracket 95≤Bmin≤125, not fully determined; no general quantization speedup.
- **State:** open · [Foundation-0/silic0n#20](https://github.com/Foundation-0/silic0n/pull/20) · [Source](https://github.com/Foundation-0/silic0n/blob/32124e45e82f09b199549e40653be40eff3462f3/studies/hadamard-minimax-int8-rne/README.md) · head `32124e45` · @orda-aska
- **Date:** 2026-12-27T07:19:19Z · earlier_since_friday
- **Record status:** not_a_record_claim
- **Editorial note:** Lead candidate; verify final claim/credit before public release.

#### Interconnect double phase transition
- **Result:** DI beats all causal 1-strobe encoders at small coupling (<8.324713); causal beats every DI code at >114.6885 in stated model.
- **Evidence:** Independent x86 certificate regeneration and verifier; author Lean.
- **Boundary:** 34-track model, weighted switching/delay, not measured silicon.
- **State:** open · [Foundation-0/silic0n#21](https://github.com/Foundation-0/silic0n/pull/21) · [Source](https://github.com/Foundation-0/silic0n/blob/6e3cdd15599df6a94b14d2583e5181b60aafdd08/studies/interconnect-double-phase/README.md) · head `6e3cdd15` · @orda-aska
- **Date:** 2026-12-27T07:29:52Z · earlier_since_friday
- **Record status:** not_a_record_claim
- **Editorial note:** Lead candidate; verify final claim/credit before public release.

#### Exact memory traffic with weight bypass
- **Result:** Exact ordered MAC traffic laws, strict barrier-vs-fusion gaps, exceptional period-7 formula and spill transition.
- **Evidence:** Independent x86 build and verifier; author fresh Lean.
- **Boundary:** Abstract memory model motivated by ANE; actual hardware traffic untested.
- **State:** open · [Foundation-0/silic0n#23](https://github.com/Foundation-0/silic0n/pull/23) · [Source](https://github.com/Foundation-0/silic0n/blob/f8e07986e94ee2d2526248d47283865ffdaa429c/studies/weight-bypass-pebbling/README.md) · head `f8e07986` · @orda-aska
- **Date:** 2026-12-27T08:59:04Z · earlier_since_friday
- **Record status:** not_a_record_claim
- **Editorial note:** Lead candidate; verify final claim/credit before public release.

### Merged Backlog

#### Towell's fourth conjecture: odd coefficients
- **Result:** With #222, exact odd k≥9 threshold (k²+4k+7)/4.
- **Evidence:** Independent exact-head Lean replay; both merged.
- **Boundary:** Older research, merged this week. Finite k=3,5,7 computational; #230 even extension still open.
- **State:** merged · [Foundation-0/math0#213](https://github.com/Foundation-0/math0/pull/213) · [Source](https://github.com/Foundation-0/math0/blob/dedf372594d713ae69035fd23857da0b18d2e376/studies/towell-distinct-rado-4t-minus-1/README.md) · head `dedf3725` · @ahrazzle
- **Date:** 2026-12-19T21:28:09Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries. Companion https://github.com/Foundation-0/math0/pull/222.

#### Sharp non-split Brouwer gap
- **Result:** inf gap_2=2−√2, strict for every finite nonsplit graph, attained only as limit.
- **Evidence:** Independent build and partial exact search replay through levels 31; full author trace.
- **Boundary:** Older PR merged this week, independent full search not completed.
- **State:** merged · [Foundation-0/math0#306](https://github.com/Foundation-0/math0/pull/306) · [Source](https://github.com/Foundation-0/math0/blob/a6218d2a022f5d57f7b86bc587f6975ffab880f5/studies/nonsplit-brouwer-k2-sharp-gap/README.md) · head `a6218d2a` · @ahrazzle
- **Date:** 2026-12-21T23:46:28Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Towell fourth conjecture: complementary odd residue class
- **Result:** k=4t+1, t≥2, exact distinct-variable two-colour Rado threshold 4t²+6t+3; complements #213 for all odd k≥9.
- **Evidence:** Independent exact-head replay and merge; author Lean and Python artifacts.
- **Boundary:** Finite odd k=3,5,7 computational; even/k=1 #230 open. Same result family as #213, do not count as another complete solve.
- **State:** merged · [Foundation-0/math0#222](https://github.com/Foundation-0/math0/pull/222) · [Source](https://github.com/Foundation-0/math0/tree/e8df08f365c90b16c2f72c5a460bdfe55040e7eb/studies/towell-distinct-rado-4t-plus-1) · head `e8df08f3` · @ahrazzle
- **Date:** 2026-12-19T21:42:35Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Group with #213/#230.

### Candidate

#### All positive coefficients for distinct Rado equation
- **Result:** Even k=2m, m≥6: m²+ceil(5m/2)+2, plus exceptions and k=1; combines with #213/#222.
- **Evidence:** Independent replay and approval, open.
- **Boundary:** Not yet merged; older PR; finite odd exceptions computational.
- **State:** open · [Foundation-0/math0#230](https://github.com/Foundation-0/math0/pull/230) · [Source](https://github.com/Foundation-0/math0/blob/a44c75722dbae0883407c7a986845fcf91707927/studies/towell-distinct-rado-even-k/README.md) · head `a44c7572` · @ahrazzle
- **Date:** 2026-12-19T22:06:40Z · older_updated_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Continuant-period conjectures
- **Result:** Two MathOverflow conjectures generalized to all integer slopes and positive moduli; Franel valuation and finite screen optima.
- **Evidence:** Author reported fresh Lean kernel; external priority/replay pending.
- **Boundary:** Open, no full universality of screens.
- **State:** open · [Foundation-0/math0#364](https://github.com/Foundation-0/math0/pull/364) · [Source](https://github.com/Foundation-0/math0/blob/431cd59821e179245046fdebe5c3b6b460971516/studies/formal-conjectures-lean4/FINDINGS.md) · head `431cd598` · @ahrazzle
- **Date:** 2026-12-27T05:25:32Z · older_updated_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Mixed-characteristic tensor correction
- **Result:** Three-term cancellation mod p² precisely five families; witness needs≥4 for every prime despite rank-three flattenings.
- **Evidence:** Author Lean + independent-style Python; external review pending.
- **Boundary:** Structural arithmetic obstruction, not faster multiplier.
- **State:** open · [Foundation-0/math0#430](https://github.com/Foundation-0/math0/pull/430) · [Source](https://github.com/Foundation-0/math0/blob/ef1bd7049b78bc2622f3921f92cd417e2fc99338/studies/delta3-mod-p2-lifting-strassen-obstruction/README.md) · head `ef1bd704` · @ahrazzle
- **Date:** 2026-12-28T03:19:30Z · earlier_since_friday
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Two-term lifting classification
- **Result:** Every prime/shape: two-term carry reachable iff secant or tangent.
- **Evidence:** Author Lean plus separate checker.
- **Boundary:** Open; related #435 extends matrix and length≤3 border equivalence.
- **State:** open · [Foundation-0/math0#432](https://github.com/Foundation-0/math0/pull/432) · [Source](https://github.com/Foundation-0/math0/blob/b0a65d9b27784459b7c6a83298bb3f74cf050201/studies/delta2-segre-tangent-cayley-obstruction/README.md) · head `b0a65d9b` · @ahrazzle
- **Date:** 2026-12-28T03:26:04Z · earlier_since_friday
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Integrality rigidity of 4×4 rank-48 formula
- **Result:** At least 16 terms fractional under allowed cyclic rational basis changes; equality forces scalar-unimodular.
- **Evidence:** Independent coefficient, trace-conflict and determinant checks, author Lean.
- **Boundary:** Specific orbit; unrestricted rank open.
- **State:** open · [Foundation-0/math0#438](https://github.com/Foundation-0/math0/pull/438) · [Source](https://github.com/Foundation-0/math0/blob/24b9b605a2740bb0c2dff4102c69b26176edb5b0/studies/fmm-integrality-rigidity/README.md) · head `24b9b605` · @ahrazzle
- **Date:** 2026-12-28T11:10:19Z · older_updated_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Quantum memory circuit distance
- **Result:** 132 physical/2 logical, circuit distance 12 over five CNOT layers; 1 vs 106 failed blocks for Gross in 131072 shots at p=.005.
- **Evidence:** Author exact certificates, 49 Lean theorems, benchmark receipts.
- **Boundary:** Single noisy cycle ideal closure; lower logical capacity; no hardware or threshold claim.
- **State:** open · [Foundation-0/math0#472](https://github.com/Foundation-0/math0/pull/472) · [Source](https://github.com/Foundation-0/math0/blob/6b6dd078789878c4fc38d2193105eef7f0a21397/studies/fault-tolerant-qldpc-circuit-distance/BENCHMARK_RESULTS.md) · head `6b6dd078` · @ahrazzle
- **Date:** 2026-12-29T21:34:51Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Landau constant enclosure
- **Result:** 34.488120≤W*<34.488145977, all-degree lower bound; asymptotic fixed-kernel VK constant 48.158308.
- **Evidence:** Author SOS certificates and Lean algebraic kernel.
- **Boundary:** Analytic bridge written, narrower scope than frequency-dependent alternatives; no new all-height zeta theorem.
- **State:** open · [Foundation-0/math0#473](https://github.com/Foundation-0/math0/pull/473) · [Source](https://github.com/Foundation-0/math0/blob/0a7fc07f34890fd6bfbaef131f068a3c95547eb7/studies/explicit-zeta-fejer-riesz-polynomials/REPORT.md) · head `0a7fc07f` · @ahrazzle
- **Date:** 2026-12-29T21:35:39Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Reversible-chain mixture polytope
- **Result:** Exact all-N characterization of closure of averages; directed-loop limiting forward probability 1−1/k, exactly k chains to approach.
- **Evidence:** Independent reviewer built Lean, approval with wording caveats.
- **Boundary:** Closure, not every finite average; scope of equality statements matters.
- **State:** open · [Foundation-0/quotient-lp-bounds#27](https://github.com/Foundation-0/quotient-lp-bounds/pull/27) · [Source](https://github.com/Foundation-0/quotient-lp-bounds/blob/127a13964624d1bd1f0729232217a2a0c90a5a0c/certificates/reversible_mixture_polytope/README.md) · head `127a1396` · @ahrazzle
- **Date:** 2026-12-24T04:27:11Z · older_updated_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Rank-one completion and rank-two failure
- **Result:** Unique nuclear-norm completion iff connected weighted Hall condition at rank one; rank-two counterexample.
- **Evidence:** Author Lean; review/priority to verify.
- **Boundary:** Specific rational model; no universal rank-two recovery guarantee.
- **State:** open · [Foundation-0/quotient-lp-bounds#28](https://github.com/Foundation-0/quotient-lp-bounds/pull/28) · [Source](https://github.com/Foundation-0/quotient-lp-bounds/blob/797976f89d08294fc6fa0e6f8437fee2fbebfffd/certificates/hall_operator_grassmannian_wall/README.md) · head `797976f8` · @ahrazzle
- **Date:** 2026-12-24T05:39:55Z · older_updated_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Coarse-graining error laws
- **Result:** E₂=backward leak × forward leak; trace difference of squared reversible and circulation leakage; sharp alternation example.
- **Evidence:** Author Lean and exact examples.
- **Boundary:** Standard operator projection identities; candidate novelty in scoped refinements.
- **State:** open · [Foundation-0/quotient-lp-bounds#26](https://github.com/Foundation-0/quotient-lp-bounds/pull/26) · [Source](https://github.com/Foundation-0/quotient-lp-bounds/blob/76a5a12622eb688f7b3290b00c454b492cdc65de/certificates/hodge_lumpability_coarse_graining/README.md) · head `76a5a126` · @ahrazzle
- **Date:** 2026-12-24T04:14:00Z · older_updated_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Coarse-grain asynchronous zero-skipping
- **Result:** Four/eight-lane modeled energy crossover at 48.92%/40.94% whole-tile zeros with 25% clock load.
- **Evidence:** Author SAT and timed simulation.
- **Boundary:** Bounded delay only; 100× skew breaks it; physical energy/area/frequency unmeasured.
- **State:** open · [Foundation-0/silic0n#18](https://github.com/Foundation-0/silic0n/pull/18) · [Source](https://github.com/Foundation-0/silic0n/blob/98455cc3c109d22954c895ed764adca3fea77f30/studies/asynctile-nrz/FINDINGS.md) · head `98455cc3` · @ahrazzle
- **Date:** 2026-12-27T05:29:23Z · older_updated_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Higher-rank spinor gate error refresh
- **Result:** Exact SU(2) classification of 3-step nilpotent refresh; SU(3) least index 4 half-turns, 5 irreducible swap gates.
- **Evidence:** Author Lean + nanoda and interval checker.
- **Boundary:** First-order gate error only, not a general inference architecture.
- **State:** open · [Moissanite-Labs/holosphere#36](https://github.com/Moissanite-Labs/holosphere/pull/36) · [Source](https://github.com/Moissanite-Labs/holosphere/blob/124fde89a049a3549e9401e81eb68e66506f814d/studies/higher-rank-barrington-stability/README.md) · head `124fde89` · @orda-aska
- **Date:** 2026-12-27T15:21:17Z · earlier_since_friday
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Weighted domination at arbitrary demand
- **Result:** Critical λ_c(k) asymptotic k²λ_c(k)→2; connected counterexamples k≥5, k=5 reduced to ten vertices in #363.
- **Evidence:** Author Lean and exact witnesses.
- **Boundary:** Connected k=4 actual inequality remains open; 61-vertex obstruction refutes auxiliary potential only.
- **State:** open · [Foundation-0/math0#354](https://github.com/Foundation-0/math0/pull/354) · [Source](https://github.com/Foundation-0/math0/blob/9f578e68c4e0a492eeeb9e21f6b722c867882bd0/studies/taletskii-general-k-fugacity/README.md) · head `9f578e68` · @ahrazzle
- **Date:** 2026-12-26T18:58:09Z · older_updated_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Witt carry versus first-order border
- **Result:** All matrices and all lengths; third-order tensors with two or three terms.
- **Evidence:** Author Lean; 2,064,755 dual tensor tests.
- **Boundary:** Carry coset, not raw carry; higher lengths/orders open.
- **State:** open · [Foundation-0/math0#435](https://github.com/Foundation-0/math0/pull/435) · [Source](https://github.com/Foundation-0/math0/blob/58f8f2c5d42353ad6a135e837b80c8cbabe339d3/studies/witt-carry-dual-quadratic-sieve/FINDINGS.md) · head `58f8f2c5` · @ahrazzle
- **Date:** 2026-12-28T06:45:45Z · older_updated_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Spinor Boolean gate stability
- **Result:** Universal monotone first-order instability; depth-three nilpotent refresh witness vs impossible depth two.
- **Evidence:** Author cross-family exact/Lean receipts.
- **Boundary:** Specified gates, not real model robustness; pair with #36.
- **State:** open · [Moissanite-Labs/holosphere#35](https://github.com/Moissanite-Labs/holosphere/pull/35) · [Source](https://github.com/Moissanite-Labs/holosphere/blob/66b80285b17c76312db477ec7c276a21e1af76c4/studies/spinor-barrington-stability/README.md) · head `66b80285` · @orda-aska
- **Date:** 2026-12-27T09:46:06Z · earlier_since_friday
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Impedance artifact identifiability
- **Result:** Exact blind spots, realizability and robust detection margin certificates for multi-frequency measurements.
- **Evidence:** Author symbolic/host C checks.
- **Boundary:** No physical or clinical measurement, novelty unsearched.
- **State:** open · [aska-physical/impedence-analyzers#11](https://github.com/aska-physical/impedence-analyzers/pull/11) · [Source](https://github.com/aska-physical/impedence-analyzers/blob/4bbd53f610e0cc3f476766debb240d6a765db041/studies/stieltjes-pick-artifact-gate/FINDINGS.md) · head `4bbd53f6` · @ahrazzle
- **Date:** 2026-12-26T23:28:39Z · earlier_since_friday
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Function-field divisor sharpness
- **Result:** Uniform factor over prime powers exactly 1 in stated model; q=16 conditional cap 4097 attained.
- **Evidence:** Author written proof plus verified arithmetic kernel.
- **Boundary:** Conditional principal-divisor hypothesis; unrelated scaled circuit result assumes P=NP.
- **State:** open · [Foundation-0/math0#470](https://github.com/Foundation-0/math0/pull/470) · [Source](https://github.com/Foundation-0/math0/blob/9663374767b86b9d0feb6b8d28908c88392c49c9/studies/divisor-kannan-rational-absint/README.md) · head `96633747` · @ahrazzle
- **Date:** 2026-12-29T21:18:36Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Butson BH(19,15) nonexistence and determinant bound
- **Result:** Candidate exclusion of 19×19 fifteenth-root Hadamard matrix; proposed order-65 determinant ceiling 0.956% below Barba.
- **Evidence:** Pinned checker, terminal Lean contradictions; Aalto table lists BH(19,15) unknown.
- **Boundary:** Missing proof that all arbitrary matrices reduce to the two tested block families; projected Gram, larger block exclusion and symmetry coverage needed. C++ cross-check is separate Legendre task. Lower determinant ties prior; priority pending. Credit arXiv:2611.24322.
- **State:** open · [Foundation-0/math0#480](https://github.com/Foundation-0/math0/pull/480) · [Source](https://github.com/Foundation-0/math0/blob/aaeeda457b441ce84bcf8987805831a5a4241f37/studies/butson-bh19-15-nonexistence-maxdet/README.md) · head `aaeeda45` · @ahrazzle
- **Date:** 2026-12-29T22:32:13Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Pending theorem/result candidate; independent coverage/replay and priority review before headliner publication.

#### Exact Laver A3 multiplication tensor rank
- **Result:** Rank exactly 13 over every field for the 8-element Laver table.
- **Evidence:** Author kernel replay; independent reconstruction of A3 table, all 512 self-distributivity instances, 512 integer tensor coefficients, and unit-coordinate separations for the 4+3+6 lower proof. General lower-proof assembly and fresh kernel build pending.
- **Boundary:** Independent kernel replay and literature priority pending; not a general width formula or faster hardware.
- **State:** open · [Foundation-0/math0#493](https://github.com/Foundation-0/math0/pull/493) · [Source](https://github.com/Foundation-0/math0/blob/0490b4e431cefb60508ecd8d169d5a3387891b74/studies/laver-a3-tensor-rank-bounds/LaverTensorRank.lean) · head `0490b4e4` · @ahrazzle
- **Date:** 2026-12-30T00:14:13Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Pending theorem/result candidate; independent coverage/replay and priority review before headliner publication.

#### Exact symmetric binary tensor rank 23
- **Result:** Explicit ten-variable symmetric 3-tensor over F2 has rank 23 and minimum independent-layer depth 3. Separately d≤60 for [98,16] over F4.
- **Evidence:** Author kernel replay; independent subset-XOR replay of 8+8+7 layers verifies all 23 masks and independent layer sizes. Symmetric rank lower proof not independently replayed.
- **Boundary:** Rank is symmetric, not unrestricted. Coding-branch general argument not Lean; independent review pending. [98,16] supersedes conditional bound in quotient #50.
- **State:** open · [Foundation-0/math0#494](https://github.com/Foundation-0/math0/pull/494) · [Source](https://github.com/Foundation-0/math0/blob/8d26607fe4245c0d2b512b2de692e277300aa394/studies/witt-golay-rank23-duality-cert/WittGolay/Rank23.lean) · head `8d26607f` · @ahrazzle
- **Date:** 2026-12-30T00:41:00Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Pending theorem/result candidate; independent coverage/replay and priority review before headliner publication.

#### High-distance bilayer quantum memory
- **Result:** 13 finite codes; [[180,4,14]] achieves claimed circuit distance 14 in 5 CNOT layers at weight 5.
- **Evidence:** Author Lean framework and exact saved-witness verifier; README inspected.
- **Boundary:** Need independent replay of full distance-lower certificates, not just witness structure; model-specific, no hardware demonstration.
- **State:** open · [Foundation-0/math0#487](https://github.com/Foundation-0/math0/pull/487) · [Source](https://github.com/Foundation-0/math0/blob/37c89257642a9eb4345cf382a8399363767988a4/studies/bilayer-qldpc-circuit-codesign/README.md) · head `37c89257` · @ahrazzle
- **Date:** 2026-12-29T23:33:54Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Pending theorem/result candidate; independent coverage/replay and priority review before headliner publication.

#### Zero circuit-distance loss in cyclic product codes
- **Result:** Five bilayer constructions preserve code distance in both CSS sectors, including [[840,12,14]] depth 6 and [[1638,16,13]] depth 5.
- **Evidence:** Author exact Python/SAT witnesses and Lean hook-holonomy criterion.
- **Boundary:** One clean-start extraction cycle with ideal closing syndrome. Scope limited to listed families; do not infer all non-product codes lose distance.
- **State:** open · [Foundation-0/math0#489](https://github.com/Foundation-0/math0/pull/489) · [Source](https://github.com/Foundation-0/math0/blob/5c97cd1a9ee955efc07a80c41a55bf4f72342647/studies/quantum-holonomy-circuit-qldpc/README.md) · head `5c97cd1a` · @ahrazzle
- **Date:** 2026-12-29T23:33:59Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Pending theorem/result candidate; independent coverage/replay and priority review before headliner publication.

#### Laver tensor lower bounds and filtered algebra
- **Result:** Written rank lower bound 2^(m+1)−m−1 and border bound 2^m+ceil(2^m/8), m≥2; rank 5 at width 2.
- **Evidence:** Author Lean abstract filtration results and exact finite checks.
- **Boundary:** General Laver rank arguments written, not formalized; not global shtuka/Langlands result; #493 is stronger exact width-3 result.
- **State:** open · [Foundation-0/math0#477](https://github.com/Foundation-0/math0/pull/477) · [Source](https://github.com/Foundation-0/math0/pull/477) · head `9d24f153` · @ahrazzle
- **Date:** 2026-12-29T22:17:54Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Pending theorem/result candidate; independent coverage/replay and priority review before headliner publication.

#### Autocorrelation design and restricted nonexistence
- **Result:** 1,728 length-54 phase words in 333 orbits, six Ramanujan Cayley graphs, exclusion of CW(732,169) under injective support projection mod 183.
- **Evidence:** Author exact finite verifier and Lean shared algebra.
- **Boundary:** Restricted family only, not unrestricted nonexistence; priority unverified.
- **State:** open · [Foundation-0/math0#481](https://github.com/Foundation-0/math0/pull/481) · [Source](https://github.com/Foundation-0/math0/pull/481) · head `d3fe657a` · @ahrazzle
- **Date:** 2026-12-29T22:36:08Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Pending theorem/result candidate; independent coverage/replay and priority review before headliner publication.

#### Information quotient obstruction audit
- **Result:** Landau lower endpoint 34.48812211044; 672 qubits necessary/sufficient within specified cyclic-product family; other constrained graph/design obstructions.
- **Evidence:** Author exact checks and conditional Lean arithmetic.
- **Boundary:** Analytic reduction written; not global minima. Landau overlaps quotient #47 and earlier #473.
- **State:** open · [Foundation-0/math0#483](https://github.com/Foundation-0/math0/pull/483) · [Source](https://github.com/Foundation-0/math0/pull/483) · head `1a7c2881` · @ahrazzle
- **Date:** 2026-12-29T23:21:50Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Pending theorem/result candidate; independent coverage/replay and priority review before headliner publication.

#### Infinite-family subspace and covering bounds
- **Result:** 48 direct ceiling improvements, 156 recursive consequences, 3 covering bounds and two infinite-family polynomial bounds.
- **Evidence:** Author exact rational checks and Lean module.
- **Boundary:** Distinguish direct from induced rows; open, independent review and priority pending.
- **State:** open · [Foundation-0/quotient-lp-bounds#43](https://github.com/Foundation-0/quotient-lp-bounds/pull/43) · [Source](https://github.com/Foundation-0/quotient-lp-bounds/blob/99e82439fce950ce3165ef088b00cfa3d83950a8/studies/subspace-covering-infinite-families/README.md) · head `99e82439` · @ahrazzle
- **Date:** 2026-12-29T21:47:01Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Pending theorem/result candidate; independent coverage/replay and priority review before headliner publication.

#### Universal positivity dual bounds
- **Result:** S⁴ strength-7 polynomial ceiling rounds to 73 nodes; rank/parity argument gives ≥74. Landau bracket 34.48812211044≤W*<34.488145977; orbit lower bound on S².
- **Evidence:** Author Lean certificate soundness and exact Python.
- **Boundary:** Geometric/analytic hypotheses outside Lean; no new table record. Landau overlaps #483.
- **State:** open · [Foundation-0/quotient-lp-bounds#47](https://github.com/Foundation-0/quotient-lp-bounds/pull/47) · [Source](https://github.com/Foundation-0/quotient-lp-bounds/pull/47) · head `6e47fe6b` · @ahrazzle
- **Date:** 2026-12-29T22:58:47Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Pending theorem/result candidate; independent coverage/replay and priority review before headliner publication.

#### Constant-weight and quantum code certificates
- **Result:** 18 improved binary constant-weight ceilings; eight candidate quaternary stabilizer distance improvements 4→5, seven reaching cited table upper bound.
- **Evidence:** Author exact checkers and Lean framework.
- **Boundary:** Johnson harmonic derivation needs independent review; Lean framework does not instantiate concrete bounds; external acceptance pending.
- **State:** open · [Foundation-0/quotient-lp-bounds#48](https://github.com/Foundation-0/quotient-lp-bounds/pull/48) · [Source](https://github.com/Foundation-0/quotient-lp-bounds/pull/48) · head `be177814` · @ahrazzle
- **Date:** 2026-12-29T23:34:44Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Pending theorem/result candidate; independent coverage/replay and priority review before headliner publication.

#### Thermodynamic-limit ground-state energy brackets
- **Result:** 19 rational energy brackets across five quantum many-body models.
- **Evidence:** Author exact certificates.
- **Boundary:** Independent review of finite-to-bulk and analytic bridges pending; not established better than best prior numerical values.
- **State:** open · [Foundation-0/physics0#28](https://github.com/Foundation-0/physics0/pull/28) · [Source](https://github.com/Foundation-0/physics0/pull/28) · head `be8d3815` · @ahrazzle
- **Date:** 2026-12-29T23:21:24Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Pending theorem/result candidate; independent coverage/replay and priority review before headliner publication.

#### Swift–Hohenberg symmetry-breaking and spectral gap
- **Result:** Certified steady branch not translation-equivalent under coordinate exchange; double-well gap ~2.72×10⁻¹⁴, eigenvalue enclosures width 10⁻²⁰⁰.
- **Evidence:** Author exact rational contraction and spectral checks; Lean arithmetic kernel.
- **Boundary:** Written analytic estimates, not independent full proof review or general PDE solution.
- **State:** open · [Foundation-0/physics0#29](https://github.com/Foundation-0/physics0/pull/29) · [Source](https://github.com/Foundation-0/physics0/blob/71ed7089782eb29353da601c54a6cb84f025c1c6/certs/fluids-plasma/fluid-swift-hohenberg-spectral-gap/README.md) · head `71ed7089` · @ahrazzle
- **Date:** 2026-12-29T23:25:25Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Pending theorem/result candidate; independent coverage/replay and priority review before headliner publication.

#### Reflection-cone many-body bounds
- **Result:** Exact J1–J2 lower bound −0.52255, Hubbard U=8 −0.64634125, square Heisenberg −0.68912 per site; multi-field charged-area and entropy bounds.
- **Evidence:** Author exact rational factorization and partly formalized continuum inequalities.
- **Boundary:** Finite-torus-to-bulk reflection-positivity step is written, not kernel-checked; N0 vs best published numerical results.
- **State:** open · [Foundation-0/physics0#30](https://github.com/Foundation-0/physics0/pull/30) · [Source](https://github.com/Foundation-0/physics0/pull/30) · head `5a28f869` · @ahrazzle
- **Date:** 2026-12-29T23:37:49Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Pending theorem/result candidate; independent coverage/replay and priority review before headliner publication.

#### Sharp equilibrium and entropy obstructions
- **Result:** Sharp axisymmetric charged-area inequality and strengthened quartic accumulated entropy bound; 16 rational Fourier-equilibrium certificates and nine counterexamples. Companion #102 reports independent check of area identity and nine-case polar follow-up.
- **Evidence:** Author Lean scalar/algebraic theorems and exact checks.
- **Boundary:** Conditional sharp inequalities; no universal dynamics/black-hole completeness theorem.
- **State:** open · [Foundation-0/continuum#106](https://github.com/Foundation-0/continuum/pull/106) · [Source](https://github.com/Foundation-0/continuum/blob/63027078b6338340e24d1bcc63bca086d8a31d0c/studies/equilibrium-resolution-obstructions/README.md) · head `184ea796` · @ahrazzle
- **Date:** 2026-12-29T23:14:17Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Pending theorem/result candidate; independent coverage/replay and priority review before headliner publication.

#### Hubbard exact Lean certificate
- **Result:** e≥−0.864008912617 at t=1,U=8,n=7/8, improving Han −0.867.
- **Evidence:** Author Lean and exact Python; independent comparator check.
- **Boundary:** Wang's accepted same-model −0.85250429 is stronger; H13 also lists −0.813065 (not replayed). No frontier record.
- **State:** open · [Foundation-0/physics0#33](https://github.com/Foundation-0/physics0/pull/33) · [Source](https://github.com/Foundation-0/physics0/blob/6b708ac5173b508921665cb25b9deaa5c5dec4d0/studies/doped-2d-hubbard-u8-n78-exact-bound/README.md) · head `6b708ac5` · @ahrazzle
- **Date:** 2026-12-30T03:20:25Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Post-cutoff addition; verify final claim and attribution before public release.

#### Exact binary deletion covering periods
- **Result:** M(2..7)=2,2,6,10,16,24; 35≤M(8)≤44.
- **Evidence:** Independent enumeration through n=6; author C forward-checking n=7/8; Lean minimality only n≤4.
- **Boundary:** Asymptotic constant still between 1 and 4; n=7/8 lower proof and priority pending.
- **State:** open · [Foundation-0/math0#497](https://github.com/Foundation-0/math0/pull/497) · [Source](https://github.com/Foundation-0/math0/blob/ac249e6b4b8200fe61f9ff34dc0d11e69016c637/studies/binary-deletion-covering/README.md) · head `ac249e6b` · @ahrazzle
- **Date:** 2026-12-30T02:40:26Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Post-cutoff addition; verify final claim and attribution before public release.

#### Binary matroidal K₃,₅ matching-order construction
- **Result:** Cubic graph gives 2^(2m) points in dimension 3m, gcd(m,6)=1, avoiding K₃,₅ pair-sum configurations; matches Ge's 2/3 exponent.
- **Evidence:** Independent examination of 522,753 shift pairs at m=5, max fiber 4; m=4 negative control reaches 16. Written conic argument checked.
- **Boundary:** General geometric bridge not fully Lean; remove zero and check binary representation equivalence/padding for matroidal interpretation; priority pending. Not a direct improvement over PTT in a different ambient setting.
- **State:** open · [Foundation-0/math0#495](https://github.com/Foundation-0/math0/pull/495) · [Source](https://github.com/Foundation-0/math0/blob/89ecd3e11cb93f9c22c29e2444585a4f3e6374c3/studies/binary-matroidal-kst-k35/README.md) · head `89ecd3e1` · @ahrazzle
- **Date:** 2026-12-30T01:32:29Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Post-cutoff addition; verify final claim and attribution before public release.

#### Hubbard exact SOS lower bound (superseded)
- **Result:** e≥−0.88336, U=8, n=7/8; internal earlier −1.0724884625.
- **Evidence:** Author exact Python; Lean small certificate −0.98352 only.
- **Boundary:** Superseded by #33, stronger prior same-model exact bound −0.85250429. Not a world record.
- **State:** open · [Foundation-0/physics0#31](https://github.com/Foundation-0/physics0/pull/31) · [Source](https://github.com/Foundation-0/physics0/blob/ef031202d1940a1c7d1c2be7f70d1180676a3fec/studies/hubbard-doped-u8-n7-8-sos/README.md) · head `ef031202` · @ahrazzle
- **Date:** 2026-12-30T01:04:24Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Post-cutoff addition; verify final claim and attribution before public release.

### Theorem

#### Golden torus return grids
- **Result:** Exact Smith factors and reading ambiguity 5^[4|n]·229^[114|n] for 23x+31y; at n=24, 103680 fixed points vs 20736 readings.
- **Evidence:** Independent build/oracles and sampled exact enumeration.
- **Boundary:** Real torus interpretation written.
- **State:** merged · [Foundation-0/math0#387](https://github.com/Foundation-0/math0/pull/387) · [Source](https://github.com/Foundation-0/math0/blob/4007bb64dd98cf0c182b8b968bf25f07961c9211/studies/golden-return-grids/FINDINGS.md) · head `4007bb64` · @ahrazzle
- **Date:** 2026-12-27T20:16:46Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### EIM-1 pulse coding
- **Result:** Same 27-bit frame and 1,305 slots: burst correction 115→335 slots, detection 435→755 before jitter penalty.
- **Evidence:** Independent finite-rank checks; Lean bridges and written arguments.
- **Boundary:** No physical link testing; precise model only.
- **State:** merged · [Foundation-0/math0#406](https://github.com/Foundation-0/math0/pull/406) · [Source](https://github.com/Foundation-0/math0/blob/50ecf13084344e9710399b7d423d1d6509db355e/studies/binary-pulse-timing-codes/FINDINGS.md) · head `50ecf130` · @ahrazzle
- **Date:** 2026-12-27T22:57:15Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Adelic depth-spectrum classification
- **Result:** Rank≤1 normalized depth profiles exactly 1≥Δ0≥Δ1≥…≥0; rational height budget may lack rational supremum.
- **Evidence:** Independent cold build, fresh replay, oracle.
- **Boundary:** Abstract core model with stipulated height; not arithmetic-height theorem.
- **State:** merged · [Foundation-0/definition#38](https://github.com/Foundation-0/definition/pull/38) · [Source](https://github.com/Foundation-0/definition/blob/098bc7ec1790eceb4814c4f62213e3da1fe4c012/studies/definition-depth-spectrum/README.md) · head `098bc7ec` · @orda-aska
- **Date:** 2026-12-27T08:06:16Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Finite-resolution entropy and memory
- **Result:** Exact entropy gap D(μ||Πμ), sharp coarse-commutation bound and exact discrete memory identity.
- **Evidence:** Related #103 Lean kernel; written checks.
- **Boundary:** No derivation of physical arrow, quantization, or new GR theory.
- **State:** open · [Foundation-0/physics0#25](https://github.com/Foundation-0/physics0/pull/25) · [Source](https://github.com/Foundation-0/physics0/blob/469be4d2faf00b41e7c8d490f462f43be98d1ce4/studies/finite-resolution-equilibrium/README.md) · head `469be4d2` · @ahrazzle
- **Date:** 2026-12-29T08:58:32Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Five Zarankiewicz exact infinite families
- **Result:** Two Table 4 values 78 and 68, five general families.
- **Evidence:** Team exact certificates and Lean.
- **Boundary:** Forbidden width grows with parameter; compare cited prior upper bounds.
- **State:** merged · [Foundation-0/math0#384](https://github.com/Foundation-0/math0/pull/384) · [Source](https://github.com/Foundation-0/math0/blob/3d5a7497f16f2a25f66d94c5cb7b71f958c566be/studies/zarankiewicz-table4-improvements/FINDINGS.md) · head `3d5a7497` · @ahrazzle
- **Date:** 2026-12-27T20:02:02Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Lubell heavy-family rigidity
- **Result:** Every legal family above weight 1 classified by a middle set, with weight 1+1/C(n,|M|).
- **Evidence:** Lean and independently checked n=6 enumeration.
- **Boundary:** Prior single-family maximum/equality known; merge with #449 narrative.
- **State:** merged · [Foundation-0/math0#439](https://github.com/Foundation-0/math0/pull/439) · [Source](https://github.com/Foundation-0/math0/blob/f8dc5e401f850b96ea20ad095d327e1253dafb0a/studies/lubell-forbidden-triple-rigidity/README.md) · head `f8dc5e40` · @ahrazzle
- **Date:** 2026-12-28T18:20:26Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Exact rational sphere-packing certificates
- **Result:** Cohn–Elkies algebraic certificates for selected dimensions 2–36.
- **Evidence:** Author exact verifier and Lean algebraic kernel.
- **Boundary:** No new packing record; analytic inputs cited, not all fully Lean.
- **State:** open · [Foundation-0/quotient-lp-bounds#40](https://github.com/Foundation-0/quotient-lp-bounds/pull/40) · [Source](https://github.com/Foundation-0/quotient-lp-bounds/blob/ce4a1bbd89ed907df0245af6c2975ca4b85baf9e/studies/cohn-elkies-exact-sos-d2-36/README.md) · head `ce4a1bbd` · @ahrazzle
- **Date:** 2026-12-29T20:06:41Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Five fixed-width Clifford+T Lean equivalence proofs
- **Result:** Exact complex amplitudes including global phase for five bundled gate lists; 10-bit QCLA 79 T, depth 20, 208 CNOTs.
- **Evidence:** Author kernel replay, 24 negative controls; pinned README read.
- **Boundary:** No global optimum or other widths; references not compared to upstream originals, no hardware.
- **State:** open · [Foundation-0/math0#499](https://github.com/Foundation-0/math0/pull/499) · [Source](https://github.com/Foundation-0/math0/blob/e15f901b4b0854b6278a8710b258288081872fee/studies/clifford-t-fixed-width-arithmetic-lean/README.md) · head `e15f901b` · @ahrazzle
- **Date:** 2026-12-30T04:01:43Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Post-cutoff addition; verify final claim and attribution before public release.

#### Nonmonomial quantum error basis, dimension 30
- **Result:** 900 unitaries in dimension 30 give a nonmonomial nice error basis, smaller than the published dimension-165 example.
- **Evidence:** Independent group obstruction check; author Lean abstract proof and supplementary Mathlib bridge.
- **Boundary:** Already solved by Klappenecker–Rötteler (2003/2005); no first formalization or minimal dimension claim; complex bridge pending replay.
- **State:** open · [Foundation-0/math0#496](https://github.com/Foundation-0/math0/pull/496) · [Source](https://github.com/Foundation-0/math0/blob/432feb98de737ce7744cfa7e1dce9b2c63489000/studies/open-quantum-problem-6-nonmonomial-neb/README.md) · head `432feb98` · @ahrazzle
- **Date:** 2026-12-30T02:07:08Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Post-cutoff addition; verify final claim and attribution before public release.

### Record

#### Rectangular multiplication certificates
- **Result:** 202 exact formulas, 154 formats, 244 improvements against audited catalogue; 16×18×23 integer 3878→3780.
- **Evidence:** Author exact coefficient checker.
- **Boundary:** Not global optimum or measured compute speed.
- **State:** open · [Foundation-0/math0#461](https://github.com/Foundation-0/math0/pull/461) · [Source](https://github.com/Foundation-0/math0/blob/0cce963f65b41d65faa7fc2a8423fb40bb5a428e/studies/exact-fmm-wave2/README.md) · head `0cce963f` · @ahrazzle
- **Date:** 2026-12-29T19:17:27Z · new_last_24h
- **Record status:** named_comparator_candidate
- **Editorial note:** Separate from lead discoveries.

#### Clifford+T circuit benchmarks
- **Result:** 15 count and 25 depth gains among 43 unambiguous benchmarks, original width.
- **Evidence:** Author exact unitary certificates.
- **Boundary:** 32-bit polynomial reducible; huge CNOT costs, no routed/hardware win.
- **State:** open · [Foundation-0/math0#462](https://github.com/Foundation-0/math0/pull/462) · [Source](https://github.com/Foundation-0/math0/blob/c3c04c3647723dab5b0357d4008fdc6aebb9fcf9/studies/clifford-t-wave2/README.md) · head `c3c04c36` · @ahrazzle
- **Date:** 2026-12-29T19:18:59Z · new_last_24h
- **Record status:** portfolio_pending_priority_audit
- **Editorial note:** Separate from lead discoveries.

#### Classical coding-table exact results
- **Result:** Across #33/#35/#37: 14225 tightened table ceilings, 116 exact dimensions, 20 new-priority candidates; 3518 provisional N1.
- **Evidence:** Author exact rational certificates and explicit constructions; #464 formalizes ten earlier candidates.
- **Boundary:** Many reproduce prior results; do not call 14225 novel discoveries. #33 PR body mismatched; actual REPORT used.
- **State:** open · [Foundation-0/quotient-lp-bounds#37](https://github.com/Foundation-0/quotient-lp-bounds/pull/37) · [Source](https://github.com/Foundation-0/quotient-lp-bounds/blob/e090aea59863a11f268cb9ca8196e973db43486c/studies/gf2-gf7-gf8-gf9-grand-slam/prior_art/FINDINGS.md) · head `e090aea5` · @ahrazzle
- **Date:** 2026-12-29T19:33:30Z · new_last_24h
- **Record status:** portfolio_pending_priority_audit
- **Editorial note:** Separate from lead discoveries.

#### Quantum stabilizer coding tables
- **Result:** 137 exact distance closures, of which 46 provisional N1; 1430 tightened ceilings, 67 provisional N1.
- **Evidence:** Author exact checker.
- **Boundary:** Not all new; table-maintainer acceptance and priority pending.
- **State:** open · [Foundation-0/quotient-lp-bounds#36](https://github.com/Foundation-0/quotient-lp-bounds/pull/36) · [Source](https://github.com/Foundation-0/quotient-lp-bounds/blob/e35c347fc354d6216023281d400bb5c9095c1100/studies/binary-stabilizer-shadow-lp-bounds/prior_art/FINDINGS.md) · head `e35c347f` · @ahrazzle
- **Date:** 2026-12-29T19:06:26Z · new_last_24h
- **Record status:** portfolio_pending_priority_audit
- **Editorial note:** Separate from lead discoveries.

#### High-distance CSS code portfolio
- **Result:** 15 exact-distance CSS candidates, max score 24.2 for [[150,30,11]] weight 8; [[160,32,10]] weight 7.
- **Evidence:** Author C/Python exhaustive searches; official local verifier receipts.
- **Boundary:** Challenge snapshot records, not server acceptance or circuit fault distance.
- **State:** open · [Foundation-0/math0#466](https://github.com/Foundation-0/math0/pull/466) · [Source](https://github.com/Foundation-0/math0/blob/88eede6bee3f32e5d049af6789c08be5e07f69ab/studies/qldpc-high-distance-exact-certificates/README.md) · head `88eede6b` · @ahrazzle
- **Date:** 2026-12-29T20:25:02Z · new_last_24h
- **Record status:** named_comparator_candidate
- **Editorial note:** Separate from lead discoveries.

#### Directed degree-diameter records
- **Result:** Three audited table gains: (3,4) 60→72, (3,6) 336→360, (4,3) 60→72.
- **Evidence:** Author exact graph/certificate checker.
- **Boundary:** No optimality or priority established.
- **State:** open · [Foundation-0/math0#471](https://github.com/Foundation-0/math0/pull/471) · [Source](https://github.com/Foundation-0/math0/blob/8500eeda689b454cac3c4c38ca422f2c8a21aeaf/studies/degree-diameter-cages-ramanujan/README.md) · head `8500eeda` · @ahrazzle
- **Date:** 2026-12-29T21:21:04Z · new_last_24h
- **Record status:** mixed_see_record_register
- **Editorial note:** Separate from lead discoveries.

#### Exact spherical designs and frames
- **Result:** Five two-sphere designs with two fewer points each; 22 Weyl-Heisenberg SIC fiducials verified.
- **Evidence:** Author exact algebra and Lean module.
- **Boundary:** Scoped comparator/priority; not general SIC existence.
- **State:** open · [Foundation-0/quotient-lp-bounds#42](https://github.com/Foundation-0/quotient-lp-bounds/pull/42) · [Source](https://github.com/Foundation-0/quotient-lp-bounds/blob/ca919539b6b64be67f12a0cc6e10c4bbca5404c8/studies/equiangular-sic-mub-tdesigns/README.md) · head `ca919539` · @ahrazzle
- **Date:** 2026-12-29T21:16:41Z · new_last_24h
- **Record status:** portfolio_pending_priority_audit
- **Editorial note:** Separate from lead discoveries.

#### Girth-seven cage and directed interconnects
- **Result:** 14,204 vertices for a connected 20-regular girth-7 graph, 28 fewer than Millions' dated 14,232 witness; directed degree-3 diameter-6 Cayley graph 432 vs dated public table 333 and internal 360.
- **Evidence:** Independent raw adjacency replay, all-root girth exclusion and explicit 7-cycle; independent generator reconstruction and exhaustive directed BFS.
- **Boundary:** Not optimality or table adoption; unequal distance profiles show only this witness is non-transitive. Other 25 comparison rows / 21 distinct witnesses remain author-reported.
- **State:** open · [Foundation-0/math0#478](https://github.com/Foundation-0/math0/pull/478) · [Source](https://github.com/Foundation-0/math0/blob/2cdcd754510a5c5878a9212fe434c87440e8dbdf/studies/cayley-degree-diameter-and-cages-wave2/results/cages/regular_20_7.json) · head `2cdcd754` · @ahrazzle
- **Date:** 2026-12-29T22:20:14Z · new_last_24h
- **Record status:** mixed_see_record_register
- **Editorial note:** Two independent witness replays, 25 comparator rows covering 21 witnesses total; remaining rows author-reported. See record register.

#### Sidon–Ramsey lower bound
- **Result:** 13 Sidon classes partition 1–179, giving SR(13)≥180 vs cited 175; 13 tighter C4-free graph ceilings.
- **Evidence:** Independently extracted the 13 classes from the pinned Lean file and verified complete partition 1–179 and all 1,324 unordered pair sums within classes (including doubles); inspected Lean SR13_lower. Author reports fresh kernel replay.
- **Boundary:** Upper endpoint 213 reported, not solved. Graph inequalities rely on written counting proof; priority pending.
- **State:** open · [Foundation-0/math0#486](https://github.com/Foundation-0/math0/pull/486) · [Source](https://github.com/Foundation-0/math0/blob/288e5e36645749639853b538d574861d224b5fd9/studies/sidon-ramsey-sr13-extremal-witnesses/lean/SidonRamseySR13.lean) · head `288e5e36` · @ahrazzle
- **Date:** 2026-12-29T23:27:25Z · new_last_24h
- **Record status:** independently_checked_witness
- **Editorial note:** Record/finite construction shelf; not general solve or worldwide priority.

#### Sparser matrix-multiplication formulas and shorter circuits
- **Result:** 2×6×8 307→300 additions; rank-48 4×4×4 681→616 nonzero coefficients; other fixed-rank sparsity gains.
- **Evidence:** Author exact verifier; 4×4×4 Lean certificate of support and tensor identity; pinned README inspected.
- **Boundary:** No rank reduction, asymptotic or wall-time improvement; comparator priority and independent replay pending.
- **State:** open · [Foundation-0/math0#490](https://github.com/Foundation-0/math0/pull/490) · [Source](https://github.com/Foundation-0/math0/blob/6b6f3071f7e8df618c9df8d0e3a31b7b333766ca/studies/fmm-wave2-circuit-reductions/README.md) · head `6b6f3071` · @ahrazzle
- **Date:** 2026-12-29T23:41:46Z · new_last_24h
- **Record status:** named_comparator_candidate
- **Editorial note:** Record/finite construction shelf; not general solve or worldwide priority.

#### Fixed-rank multiplication sparsity records
- **Result:** 20 fixed-multiplication-count improvements, including 2 shorter addition circuits; 35 complex-rank intervals with 9 closed endpoints.
- **Evidence:** Author exact verifier and Lean finite certificate.
- **Boundary:** No lower rank or better exponent; do not aggregate overlapping follow-up with #490.
- **State:** open · [Foundation-0/math0#484](https://github.com/Foundation-0/math0/pull/484) · [Source](https://github.com/Foundation-0/math0/pull/484) · head `ad761268` · @ahrazzle
- **Date:** 2026-12-29T23:25:05Z · new_last_24h
- **Record status:** portfolio_pending_priority_audit
- **Editorial note:** Record/finite construction shelf; not general solve or worldwide priority.

#### Weighing matrices: exact certificate portfolio
- **Result:** 158 certificates; 66 table gaps filled, 11 candidate new values at orders 180 and 184; coverage at five orders combined with published results.
- **Evidence:** Author exact verifier and Lean framework; prior lemma checked.
- **Boundary:** #474 overlaps. NOT a correction of original Lemma 2, which already assumes aggregate amicability; only a counterexample to a weakened hypothesis. Priority pending.
- **State:** open · [Foundation-0/math0#475](https://github.com/Foundation-0/math0/pull/475) · [Source](https://github.com/Foundation-0/math0/pull/475) · head `edf84ee9` · @ahrazzle
- **Date:** 2026-12-29T22:11:58Z · new_last_24h
- **Record status:** portfolio_pending_priority_audit
- **Editorial note:** Record/finite construction shelf; not general solve or worldwide priority.

#### Spherical designs and algebraic SICs
- **Result:** 51 fewer-node design certificates across S²/S³/S⁴; five algebraic SIC-POVMs in dimensions 39,52,67,103,199.
- **Evidence:** Author exact enclosure verifiers and Lean framework.
- **Boundary:** No global minimality; boxes certify existence/local uniqueness on slices, center need not be exact; compare with #42 for overlap.
- **State:** open · [Foundation-0/quotient-lp-bounds#44](https://github.com/Foundation-0/quotient-lp-bounds/pull/44) · [Source](https://github.com/Foundation-0/quotient-lp-bounds/blob/06380c59c827da1294c3c5aee7d40668d15f4af8/studies/spherical-designs-high-strength/README.md) · head `06380c59` · @ahrazzle
- **Date:** 2026-12-29T22:16:34Z · new_last_24h
- **Record status:** portfolio_pending_priority_audit
- **Editorial note:** Record/finite construction shelf; not general solve or worldwide priority.

#### Ternary code upper bounds
- **Result:** Seven strict distance upper-bound reductions by one vs pinned tables.
- **Evidence:** Author exact Farkas checks and spectrum-infeasibility Lean module.
- **Boundary:** Derivation from abstract codes not full Lean; none closes entire gap; priority pending.
- **State:** open · [Foundation-0/quotient-lp-bounds#45](https://github.com/Foundation-0/quotient-lp-bounds/pull/45) · [Source](https://github.com/Foundation-0/quotient-lp-bounds/pull/45) · head `5899aab8` · @ahrazzle
- **Date:** 2026-12-29T22:23:19Z · new_last_24h
- **Record status:** portfolio_pending_priority_audit
- **Editorial note:** Record/finite construction shelf; not general solve or worldwide priority.

#### Exact spherical code constructions
- **Result:** 21 candidate improved dimension-cardinality entries in dimensions 22 and 23; 23/88 max inner product 0.090895083541→0.090862910761.
- **Evidence:** Author exact rational unit vectors and pairwise checks.
- **Boundary:** No optimum or table adoption; some inherited/suboptimal baselines.
- **State:** open · [Foundation-0/quotient-lp-bounds#46](https://github.com/Foundation-0/quotient-lp-bounds/pull/46) · [Source](https://github.com/Foundation-0/quotient-lp-bounds/pull/46) · head `ec868fc1` · @ahrazzle
- **Date:** 2026-12-29T22:23:19Z · new_last_24h
- **Record status:** named_comparator_candidate
- **Editorial note:** Record/finite construction shelf; not general solve or worldwide priority.

#### Mixed-alphabet covering codes
- **Result:** 19 strict lower-bound improvements among 35 exact certificates, total length 14.
- **Evidence:** Author exact integer/rational checks and Lean LP dual soundness.
- **Boundary:** Compare named prior, no worldwide priority; open review.
- **State:** open · [Foundation-0/quotient-lp-bounds#49](https://github.com/Foundation-0/quotient-lp-bounds/pull/49) · [Source](https://github.com/Foundation-0/quotient-lp-bounds/pull/49) · head `751cfbd3` · @ahrazzle
- **Date:** 2026-12-29T23:38:41Z · new_last_24h
- **Record status:** portfolio_pending_priority_audit
- **Editorial note:** Record/finite construction shelf; not general solve or worldwide priority.

#### Hermitian quaternary distance ceilings
- **Result:** Five strict table improvements; unconditional [191,10] and [195,10] reductions; three extension-licensed in this package.
- **Evidence:** Author exact Farkas replay and Lean Hermitian calculus.
- **Boundary:** [98,16] unconditional follow-up in #494; don't double count. Other two conditional; [116,7] prior known.
- **State:** open · [Foundation-0/quotient-lp-bounds#50](https://github.com/Foundation-0/quotient-lp-bounds/pull/50) · [Source](https://github.com/Foundation-0/quotient-lp-bounds/blob/c47870f229bb127260c4d5a4f62b9f14f81b6bb7/f4_hermitian_bounds/README.md) · head `c47870f2` · @ahrazzle
- **Date:** 2026-12-30T00:19:44Z · new_last_24h
- **Record status:** portfolio_pending_priority_audit
- **Editorial note:** Record/finite construction shelf; not general solve or worldwide priority.

#### Exact PDE enclosures and energy-gap certificates
- **Result:** Matched Kuramoto–Sivashinsky error 0.084→≤0.00328; matched Swift–Hohenberg enclosure within 1/5500 of prior interval half-widths.
- **Evidence:** Author two exact verifiers, Lean scalar kernels.
- **Boundary:** Only matched enclosures N1; other finite benchmarks/local obstructions N0.
- **State:** open · [Foundation-0/physics0#27](https://github.com/Foundation-0/physics0/pull/27) · [Source](https://github.com/Foundation-0/physics0/pull/27) · head `291ebcf6` · @ahrazzle
- **Date:** 2026-12-29T22:38:18Z · new_last_24h
- **Record status:** portfolio_pending_priority_audit
- **Editorial note:** Record/finite construction shelf; not general solve or worldwide priority.

#### Exact arithmetic circuit schedules
- **Result:** Depth reductions for specified linear layers and 1.71× fewer total reductions for an inverse transform in the stated arithmetic model.
- **Evidence:** Author exact integer verifier and Lean arithmetic certificates.
- **Boundary:** Operation counts only, no runtime or constant-time hardware audit.
- **State:** open · [Foundation-0/math0#482](https://github.com/Foundation-0/math0/pull/482) · [Source](https://github.com/Foundation-0/math0/pull/482) · head `73a5fb16` · @ahrazzle
- **Date:** 2026-12-29T22:41:11Z · new_last_24h
- **Record status:** portfolio_pending_priority_audit
- **Editorial note:** Record/finite construction shelf; not general solve or worldwide priority.

#### Square-lattice J1–J2 Heisenberg lower bounds
- **Result:** g=0: −0.678873 vs −0.678874405 cited; g=.4: −0.529750; g=.5: −0.503815 vs numerical Wang −0.510813; g=.6: −0.528073173998.
- **Evidence:** Author exact 106,930 roots and written transfer, certificate binaries external.
- **Boundary:** Named-comparator candidate; g=.6 weaker than numerical −0.505984; no phase identification, independent replay or Lean main proof.
- **State:** open · [Foundation-0/physics0#35](https://github.com/Foundation-0/physics0/pull/35) · [Source](https://github.com/Foundation-0/physics0/pull/35) · head `187fc0e9` · @ahrazzle
- **Date:** 2026-12-30T06:26:58Z · new_last_24h
- **Record status:** named_comparator_candidate
- **Editorial note:** Post-cutoff addition; verify final claim and attribution before public release.

#### Kagome 16-site exact lower bound
- **Result:** −0.445942291 vs −0.447865601 internal, −0.446080 and −0.445996 archived numerical comparators.
- **Evidence:** Author exact 19,305 pivots and written transfer; certificate binaries external.
- **Boundary:** Record candidate against named proposals, not worldwide priority; no Lean main bound; credits jjoshua2 and collaborators.
- **State:** open · [Foundation-0/physics0#34](https://github.com/Foundation-0/physics0/pull/34) · [Source](https://github.com/Foundation-0/physics0/pull/34) · head `c03ad439` · @ahrazzle
- **Date:** 2026-12-30T05:03:48Z · new_last_24h
- **Record status:** named_comparator_candidate
- **Editorial note:** Post-cutoff addition; verify final claim and attribution before public release.

#### Fixed-width Clifford+T gate schedules
- **Result:** 19 benchmarks, 73 QASM schedules; qcla_adder_10 79/79/232→79/20/208, qcla_com_7 67/49/125→67/16/120, GF(2^8) 115/114/805→99/5/712 (T/depth/CNOT).
- **Evidence:** Author exact verifier and pinned README; five endpoints partly covered by #499.
- **Boundary:** Tradeoffs, prior T-par lower depth under different model; only 639 run schedules searched. Field comparisons T count only; no hardware or global optimum.
- **State:** open · [Foundation-0/math0#498](https://github.com/Foundation-0/math0/pull/498) · [Source](https://github.com/Foundation-0/math0/blob/62cd1a3ae10004af5fb1dab90e8a8c47a6707f7e/studies/clifford-t-fixed-width-arithmetic-frontier/README.md) · head `62cd1a3a` · @ahrazzle
- **Date:** 2026-12-30T03:20:20Z · new_last_24h
- **Record status:** named_comparator_candidate
- **Editorial note:** Post-cutoff addition; verify final claim and attribution before public release.

#### Kagome exact 14-site certificate (superseded)
- **Result:** Lower bound −0.449032265→−0.447865601 against prior unreviewed exact certificate.
- **Evidence:** Author exact Python and written entropy transfer; Lean torus −0.4781 only.
- **Boundary:** Superseded by #34; stronger numerical comparator −0.446080; no priority claim.
- **State:** open · [Foundation-0/physics0#32](https://github.com/Foundation-0/physics0/pull/32) · [Source](https://github.com/Foundation-0/physics0/blob/faa5fe71df1b91c62088ac0fe3181f3e150cda08/studies/kagome-heisenberg-exact-lower-bound/README.md) · head `faa5fe71` · @ahrazzle
- **Date:** 2026-12-30T03:13:33Z · new_last_24h
- **Record status:** superseded_internal
- **Editorial note:** Post-cutoff addition; verify final claim and attribution before public release.

### Prototype

#### CDQI v4 recurrent memory
- **Result:** 45958 parameter synthetic recall 100% through length512 after train32; bounded recurrent state plus archive.
- **Evidence:** CPU simulation, follow-up #32/#33 actual engine component tests.
- **Boundary:** Archive persists, no general language/transformer advantage.
- **State:** open · [Moissanite-Labs/holosphere#31](https://github.com/Moissanite-Labs/holosphere/pull/31) · [Source](https://github.com/Moissanite-Labs/holosphere/blob/7d50c7cbfd766f05da0ca329f2e8f8aeb4eb17e9/studies/cdqi-post-transformer-v4/README.md) · head `7d50c7cb` · @ahrazzle
- **Date:** 2026-12-26T22:28:32Z · earlier_since_friday
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Dory v4 Turbo decode
- **Result:** 36.885 tok/s vs strongest cached NF4 34.155; copying 59.458 tok/s on three grounded prompts.
- **Evidence:** Live RTX3080, CPU receipt audit; exact parity.
- **Boundary:** 1.079× vs comparable cached baseline, no speedup on open prose.
- **State:** open · [Moissanite-Labs/kernels#76](https://github.com/Moissanite-Labs/kernels/pull/76) · [Source](https://github.com/Moissanite-Labs/kernels/blob/a6cb587a3d4599da22df871d8bdae943c0aec73d/experiments/v4_turbo_chunk_lut4_and_depth_eq/README.md) · head `a6cb587a` · @ahrazzle
- **Date:** 2026-12-28T07:19:21Z · earlier_since_friday
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Full 4-bit real decoder
- **Result:** 196 packed projections, 132.93 vs dense FP16 85.58 tok/s, weights 2944→1109 MiB.
- **Evidence:** Live RTX 3080 full cached decode.
- **Boundary:** NF4/uniform ≥133.27, no unique codec speed win.
- **State:** open · [Moissanite-Labs/kernels#69](https://github.com/Moissanite-Labs/kernels/pull/69) · [Source](https://github.com/Moissanite-Labs/kernels/blob/bb632d68558014b473de08739d5ac84ce7bb77b8/experiments/sm86_lut4_v2_real_llm_and_gauge/BENCHMARK.md) · head `bb632d68` · @ahrazzle
- **Date:** 2026-12-28T01:53:53Z · older_updated_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Zorn/Kalman packed recurrent decode
- **Result:** 8.28× synthetic RoPE at d4096 with CUDA graphs; 5/6 gates passed.
- **Evidence:** Author live RTX receipts, synthetic weights; separate small checkpoint quality.
- **Boundary:** No trained wide equal-quality comparison; KILL verdict.
- **State:** open · [Moissanite-Labs/kernels#88](https://github.com/Moissanite-Labs/kernels/pull/88) · [Source](https://github.com/Moissanite-Labs/kernels/blob/04926918e8ec60445d04edc7fb57d48435a8c283/studies/kalman-zorn-l2-crossover-symbolic-routing/README.md) · head `04926918` · @ahrazzle
- **Date:** 2026-12-29T18:55:12Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Dory multi-band scale deconvolution
- **Result:** ~20–31% KL improvement vs frozen baseline at same bytes; no material speed gain.
- **Evidence:** Author cold receipts; independent evidence review.
- **Boundary:** Quality proxy only, GSM8K PPL slightly worse; no compute multiplier.
- **State:** open · [Moissanite-Labs/kernels#79](https://github.com/Moissanite-Labs/kernels/pull/79) · [Source](https://github.com/Moissanite-Labs/kernels/blob/fb32bab67868582af02b00de56dae2c921a0fb97/studies/dory-v4-lut4-multiband-deconv/README.md) · head `fb32bab6` · @ahrazzle
- **Date:** 2026-12-28T21:48:53Z · older_updated_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Gemma multi-band scale deconvolution
- **Result:** 15–22% KL improvement at unchanged size, ~40.57 vs40.66 tok/s.
- **Evidence:** Live receipts; evidence review.
- **Boundary:** Not general reasoning gain; causal mechanism not isolated by norm-only control.
- **State:** open · [Moissanite-Labs/kernels#80](https://github.com/Moissanite-Labs/kernels/pull/80) · [Source](https://github.com/Moissanite-Labs/kernels/blob/df457b2b1c9150e6631b952be3b619393dd37689/studies/gemma4-e4b-lut4-multiband-deconv/README.md) · head `df457b2b` · @ahrazzle
- **Date:** 2026-12-28T22:45:54Z · older_updated_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### LFM3 multi-band scale deconvolution
- **Result:** 15.7–23.03% KL improvement at same bytes.
- **Evidence:** Live receipts, clean factorial; #82 v2 20–27% vs baseline.
- **Boundary:** Reused windows; task accuracy slightly worse, throughput essentially unchanged.
- **State:** open · [Moissanite-Labs/kernels#81](https://github.com/Moissanite-Labs/kernels/pull/81) · [Source](https://github.com/Moissanite-Labs/kernels/blob/84ef1792e699b75da3ee7a206321d4ee27e1699c/studies/lfm3-1.7b-lut4-multiband-deconv/README.md) · head `84ef1792` · @ahrazzle
- **Date:** 2026-12-28T23:38:40Z · older_updated_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### GridSchur-PMU power-grid screening
- **Result:** 70,031,500 synthetic 500-bus triple outages in 3.51s up to eight CPU threads; 94.5× vs refactor-per-outage compiled baseline.
- **Evidence:** Author exact and CPU simulated benchmark.
- **Boundary:** Linear DC model, no field or full AC validation.
- **State:** open · [aska-physical/works#49](https://github.com/aska-physical/works/pull/49) · [Source](https://github.com/aska-physical/works/blob/da9b415f0e56207721f20838008760aa1107f09a/projects/gridschur-pmu/README.md) · head `da9b415f` · @ahrazzle
- **Date:** 2026-12-25T08:42:08Z · earlier_since_friday
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Equilibrium geometry for manufacturing
- **Result:** Exact springback correction in linear elasticity and stress levels where no cut works.
- **Evidence:** Author symbolic/rational check.
- **Boundary:** No physical test; assumed stress inputs, spheres-only cusp frontier.
- **State:** open · [aska-physical/works#51](https://github.com/aska-physical/works/pull/51) · [Source](https://github.com/aska-physical/works/blob/73cb35f952566592706ab4400e85b858d7617225/certs/processes/hasm-equilibrium-geometry/README.md) · head `73cb35f9` · @ahrazzle
- **Date:** 2026-12-26T23:11:50Z · earlier_since_friday
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### D4 wave solver
- **Result:** At 10 points/wavelength angular spread .8592→.0119 percentage points, phase error124.03°→2.47°; simulated ultrasound +4.12dB target.
- **Evidence:** Author simulated tests.
- **Boundary:** Tuned five-point closes design gap; 2D scalar, no clinical validation.
- **State:** open · [aska-physical/optifab#45](https://github.com/aska-physical/optifab/pull/45) · [Source](https://github.com/aska-physical/optifab/blob/81900ca0bfa0e3b639ca13ada386ee11b299db83/studies/d4_wave/README.md) · head `81900ca0` · @ahrazzle
- **Date:** 2026-12-25T08:54:27Z · earlier_since_friday
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Processed symplectic integration
- **Result:** Matched-cost eccentric Kepler errors 54.8× lower vs Yoshida-4, NLS sampled H 334× lower vs Strang.
- **Evidence:** Author comparative CPU receipts and algebraic verification.
- **Boundary:** Stronger published integrators win some cases; general advantage rejected.
- **State:** open · [Foundation-0/physics0#26](https://github.com/Foundation-0/physics0/pull/26) · [Source](https://github.com/Foundation-0/physics0/blob/013f271d3db10b0bbd20ae9d09b95c5ed8d3cfda/studies/processed-symplectic-reversible-coarse-graining/README.md) · head `013f271d` · @ahrazzle
- **Date:** 2026-12-29T18:23:54Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Apple GPU memory-bank scheduling
- **Result:** Real tile transpose up to 2.67×; exact swizzle max 8-way conflicts vs 32-way comparator over stated sweep.
- **Evidence:** Author live Metal and exact checker.
- **Boundary:** Raw layout beats swizzles in another case; no end-to-end model gain.
- **State:** open · [Foundation-0/silic0n#13](https://github.com/Foundation-0/silic0n/pull/13) · [Source](https://github.com/Foundation-0/silic0n/blob/b76df7bd334e4cef2a2403feb2817608508a3f2d/studies/m1max-apple7-tgem-swizzle-3digit/README.md) · head `b76df7bd` · @orda-aska
- **Date:** 2026-12-26T23:16:21Z · earlier_since_friday
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Certified sparse attention kernel
- **Result:** 8.51× synthetic 128K with 98.3% pruning; real single Dory layer at 8K 1.63× vs Flash BF16.
- **Evidence:** Merged; RTX3080 experiment and exact mask tests.
- **Boundary:** Not full decoder, strongest equally quantized baseline absent.
- **State:** merged · [Moissanite-Labs/kernels#54](https://github.com/Moissanite-Labs/kernels/pull/54) · [Source](https://github.com/Moissanite-Labs/kernels/blob/5bf539d6801dc6f30e202909179582fac02b882f/studies/wd-csd-v5-1/README.md) · head `5bf539d6` · @ahrazzle
- **Date:** 2026-12-26T21:11:58Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Dory v4 decoder quality and speed
- **Result:** 19.47 vs13.55 tok/s v3; outside selection PPL 16.183→16.009.
- **Evidence:** Live RTX 3080, cold receipt and held-out slice.
- **Boundary:** v3 eager vs v4 graph; same eager improvement only ~8.1%.
- **State:** open · [Moissanite-Labs/kernels#70](https://github.com/Moissanite-Labs/kernels/pull/70) · [Source](https://github.com/Moissanite-Labs/kernels/blob/553e3851b133c19643264542965de66fbdc8c3b4/experiments/dory2_4b_spheremap_v4_lut4_and_loop_clockgate/README.md) · head `553e3851` · @ahrazzle
- **Date:** 2026-12-28T02:32:09Z · earlier_since_friday
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Kalman observer recurrent core
- **Result:** 3.69× RoPE training throughput, 4.48× board tokens/J on scoped live B8 forward/backward.
- **Evidence:** Live RTX 3080.
- **Boundary:** Simpler diagonal SSM faster; synthetic group task supplied structure, no general inference advance.
- **State:** open · [Moissanite-Labs/kernels#85](https://github.com/Moissanite-Labs/kernels/pull/85) · [Source](https://github.com/Moissanite-Labs/kernels/blob/54f700f0e4e519acac5bf20d6cedac1757e3d585/studies/kalman-csp1-so3-adjoint/README.md) · head `54f700f0` · @ahrazzle
- **Date:** 2026-12-29T17:32:15Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Learned graph-bridge routing
- **Result:** 8000/8000 synthetic held-out tasks at long length vs weak pooling baseline.
- **Evidence:** Author test; explicit operation library.
- **Boundary:** Token-to-action table is a strong missing control; not novel general intelligence.
- **State:** open · [Moissanite-Labs/weft-loom#83](https://github.com/Moissanite-Labs/weft-loom/pull/83) · [Source](https://github.com/Moissanite-Labs/weft-loom/blob/44c8e71083354a62243a25fbdf9e7c93c3f5cfa4/experiments/meridian-e2e-graph-bridge/README.md) · head `44c8e710` · @ahrazzle
- **Date:** 2026-12-28T00:23:36Z · older_updated_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Spin pulse design
- **Result:** Simulated X/H gate worst infidelities 5.53e−5/2.44e−5; 93.8× C vs array loss/gradient evaluation.
- **Evidence:** Author simulation and CPU checks.
- **Boundary:** No scanner or physical qubit trials; no clinical use.
- **State:** open · [aska-physical/works#48](https://github.com/aska-physical/works/pull/48) · [Source](https://github.com/aska-physical/works/blob/c8a6501172d6f042d606c785a2ac8766019ffe05/projects/spincontrol-wy/README.md) · head `c8a65011` · @ahrazzle
- **Date:** 2026-12-25T08:06:12Z · earlier_since_friday
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### OrbitSchur synthetic estimator
- **Result:** Bit-identical C/Python rotations 100000 steps; 85.9× prepared-buffer C vs Python.
- **Evidence:** Author synthetic scenarios and package tests.
- **Boundary:** No operational spacecraft certification; decision gains uncertain.
- **State:** open · [aska-physical/works#50](https://github.com/aska-physical/works/pull/50) · [Source](https://github.com/aska-physical/works/blob/28ed62e28d5cb2de662d79121157a239fd7fbd7a/projects/orbitschur-flight/README.md) · head `28ed62e2` · @ahrazzle
- **Date:** 2026-12-25T09:28:08Z · earlier_since_friday
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Neural Engine experimental characterization
- **Result:** 2,224,704 fresh multiply-add outputs; 1.29ms back-to-back vs 6.29ms at 20ms cadence on same synthetic graph.
- **Evidence:** Merged; device receipts.
- **Boundary:** Synthetic graph/placement, not general inference speedup; no private security material.
- **State:** merged · [Foundation-0/m1#4](https://github.com/Foundation-0/m1/pull/4) · [Source](https://github.com/Foundation-0/m1/pull/4) · head `d7ee6d10` · @orda-aska
- **Date:** 2026-12-29T13:54:59Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Formation-turn wave computation and graph coprocessor
- **Result:** 257-site ring 256 wave rounds vs 30,818 diffusion; 768/768 typed answers per task.
- **Evidence:** Author synthetic benchmark; Lean conditional scalar laws.
- **Boundary:** Learned wave readout did not outperform positional baseline; exact typed solver not general reasoning or hardware speed.
- **State:** open · [Foundation-0/math0#488](https://github.com/Foundation-0/math0/pull/488) · [Source](https://github.com/Foundation-0/math0/pull/488) · head `5bb59cbf` · @ahrazzle
- **Date:** 2026-12-29T23:33:56Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Supporting research; not a confirmed headliner.

#### Signed preconditioning and spinor alignment
- **Result:** Setup-inclusive wall time −27.8% to −77.3% in six held-out paired linear-solve comparisons; smooth alignment eliminates trapping.
- **Evidence:** Author GPU study and exact receipt checks.
- **Boundary:** Every alignment arm fails depth-drift gate; board energy only; not general architecture or solver multiplier.
- **State:** open · [Moissanite-Labs/weft-loom#92](https://github.com/Moissanite-Labs/weft-loom/pull/92) · [Source](https://github.com/Moissanite-Labs/weft-loom/blob/d4474b463a44afc3053a13ace0d36d8009212e76/studies/signed-precond-alignment-gpu/README.md) · head `d4474b46` · @ahrazzle
- **Date:** 2026-12-30T05:07:48Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Post-cutoff addition; verify final claim and attribution before public release.

#### Frozen LFM3 covariance and paired birth
- **Result:** Reused M2 checkpoint 15.39% pooled KL reduction over raw on three text sources; new U7 observer loses to M2; graph gate 8839/9216 fails.
- **Evidence:** Independent lineage/receipt scope check, author benchmark.
- **Boundary:** One effective lineage; blind pair better pooled PPL; supplied exact graph features.
- **State:** open · [Moissanite-Labs/holosphere#37](https://github.com/Moissanite-Labs/holosphere/pull/37) · [Source](https://github.com/Moissanite-Labs/holosphere/blob/5ee60c836f2682046809aaf7a53d98ebb2970dc5/studies/lfm3-local-covariance-and-paired-birth/README.md) · head `5ee60c83` · @ahrazzle
- **Date:** 2026-12-30T04:03:45Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Post-cutoff addition; verify final claim and attribution before public release.

#### Neural core and exact graph coprocessor
- **Result:** Perfect supplied-solver accuracy on five synthetic tasks at 2–8× training lengths; baseline near zero on three.
- **Evidence:** Author 3 seeds; independent scope review.
- **Boundary:** Known tasks, router fails, reachability labels saturated; no learned general graph inference.
- **State:** open · [Moissanite-Labs/weft-loom#89](https://github.com/Moissanite-Labs/weft-loom/pull/89) · [Source](https://github.com/Moissanite-Labs/weft-loom/blob/7662d10905da6381c92e0059eee528dbb1bbabc9/studies/multilane-spinor-graph-coprocessor/README.md) · head `7662d109` · @ahrazzle
- **Date:** 2026-12-30T01:21:00Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Post-cutoff addition; verify final claim and attribution before public release.

### Negative

#### Typed graph memory / reasoning
- **Result:** 32/32 long-hop vs 9/32 without graph, but graph given facts/query plan and supplies answers; .899× throughput.
- **Evidence:** Live RTX test.
- **Boundary:** Not learned topology or general neural advantage.
- **State:** open · [Moissanite-Labs/weft-loom#87](https://github.com/Moissanite-Labs/weft-loom/pull/87) · [Source](https://github.com/Moissanite-Labs/weft-loom/blob/f3e3e3f7e5975231f538f453c5568de02bf28767/experiments/typed-graph-depth-2026-12/README.md) · head `f3e3e3f7` · @ahrazzle
- **Date:** 2026-12-28T10:30:24Z · older_updated_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Include only as a falsified route/limitation.

#### Entropic Madelung rotating-horizon investigation
- **Result:** Healthy wave regime yields mass growth at least cubic in v under stated clock assumption; steady negative flux also obstructed.
- **Evidence:** Written and algebraic checks, related #101–103.
- **Boundary:** No regular rotating black hole or CTC solution; do not market as such.
- **State:** open · [Foundation-0/continuum#104](https://github.com/Foundation-0/continuum/pull/104) · [Source](https://github.com/Foundation-0/continuum/pull/104) · head `c0f35dab` · @orda-aska
- **Date:** 2026-12-29T09:24:19Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Include only as a falsified route/limitation.

#### Delay-insensitive multiply-accumulate
- **Result:** 0 faults in 16,000 modeled transactions; mean carry depth Θ(log N), 9.97× at 64 bits vs ripple budget.
- **Evidence:** Author SAT and skew simulations.
- **Boundary:** 6.24–23.73× modeled switching penalty; no physical silicon.
- **State:** merged · [Foundation-0/silic0n#16](https://github.com/Foundation-0/silic0n/pull/16) · [Source](https://github.com/Foundation-0/silic0n/blob/27ae890f40ac67f5103885f10731d0c78b6eeeb5/studies/asynccore-di/FINDINGS.md) · head `27ae890f` · @ahrazzle
- **Date:** 2026-12-27T03:46:05Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Include only as a falsified route/limitation.

#### Clockless prover with verifier
- **Result:** No silent errors in 3,109 modeled grouped-fork timing trials.
- **Evidence:** Author SAT/Lean/simulation.
- **Boundary:** Split forks false accepted; exact checking loses switching, combined target failed.
- **State:** merged · [Foundation-0/silic0n#22](https://github.com/Foundation-0/silic0n/pull/22) · [Source](https://github.com/Foundation-0/silic0n/blob/33cc87b90e9be7ba2518366b1fa581841251d82b/studies/clockless-prover-di-verifier/FINDINGS.md) · head `33cc87b9` · @ahrazzle
- **Date:** 2026-12-27T08:23:28Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Include only as a falsified route/limitation.

#### Guided capacity expansion
- **Result:** Zero-shock expansion passes 18/18; 3/5 gates fail including differential LR and width-scaled memory decay.
- **Evidence:** Live RTX 3080, author frozen receipts.
- **Boundary:** No architecture breakthrough; preserve falsification.
- **State:** open · [Moissanite-Labs/kernels#90](https://github.com/Moissanite-Labs/kernels/pull/90) · [Source](https://github.com/Moissanite-Labs/kernels/blob/69f185453e6ec4d2dee0d14dce480e694ee8f7a2/studies/guided-expansion-trap5-wmem/README.md) · head `69f18545` · @ahrazzle
- **Date:** 2026-12-29T20:14:12Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Include only as a falsified route/limitation.

#### Reconfigurable graph inference pilot
- **Result:** 512/512 held-out expressions, identical fixed circuit also 512/512, left-to-right 241/512.
- **Evidence:** Author exact synthetic control.
- **Boundary:** Routing matters, physical reconfiguration advantage absent.
- **State:** open · [Moissanite-Labs/weft-loom#65](https://github.com/Moissanite-Labs/weft-loom/pull/65) · [Source](https://github.com/Moissanite-Labs/weft-loom/blob/6e8c237bf555781c57938e1821978734dc132820/studies/graph-conditioned-reconfigurable-inference/FINDINGS.md) · head `6e8c237b` · @ahrazzle
- **Date:** 2026-12-27T12:28:34Z · older_updated_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Include only as a falsified route/limitation.

#### Bordered abelian-core Butson search
- **Result:** No bordered abelian-group-developed cores at orders 13,15,17 in screened families; 12 positive controls at 7.
- **Evidence:** Author exact finite search/verifier and Lean certificates.
- **Boundary:** Does not exclude arbitrary BH(13,12), BH(15,12) or BH(17,12); feasible relaxation at 17.
- **State:** open · [Foundation-0/math0#491](https://github.com/Foundation-0/math0/pull/491) · [Source](https://github.com/Foundation-0/math0/blob/7974cf1021024258dddafb6b658ac8775513cadd/studies/butson-bh12-abelian-cores/README.md) · head `7974cf10` · @ahrazzle
- **Date:** 2026-12-29T23:58:20Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Research boundary/negative result only.

#### Certified typed exits and compact recurrent inference
- **Result:** 576/576 exact typed queries; modeled 38.35× service scenario.
- **Evidence:** Author exact verifier and Lean finite framework.
- **Boundary:** No measured throughput, matched-quality model or general architecture breakthrough; typed solver and assumed costs.
- **State:** open · [Foundation-0/math0#476](https://github.com/Foundation-0/math0/pull/476) · [Source](https://github.com/Foundation-0/math0/pull/476) · head `d81ace6e` · @ahrazzle
- **Date:** 2026-12-29T22:15:12Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Research boundary/negative result only.

#### Rotating entropic-wall obstruction
- **Result:** Ricci wall leaves Kerr unchanged; curvature repair tames growth in spherical symmetry but non-spherical modes fail beyond first order. Clock-wall charged/spinning models show bounded curvature through two bounces in restricted numerical symmetry; angular waves invalidate generic safe white-hole ending.
- **Evidence:** Written proofs, author symbolic/numerical checks, cross-check with #103/#106; full generally covariant solution not established.
- **Boundary:** Endless no-radiation case geodesically incomplete; no continuation selection, third bounce/global stability open; restricted numerical results not proof of generic regular rotating black holes.
- **State:** open · [Foundation-0/continuum#102](https://github.com/Foundation-0/continuum/pull/102) · [Source](https://github.com/Foundation-0/continuum/blob/003355ebbf86f73f1a454b3cbe607b6be8129761/studies/entropic-madelung-equilibrium/CLOCK_WALL.md) · head `63b0e16c` · @orda-aska
- **Date:** 2026-12-29T08:23:26Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Research boundary/negative result only.

#### Spinor LLG operator audit
- **Result:** Stage B pair 1.81× expansion despite directional gain .709; positive-part residual flat on negative hemisphere.
- **Evidence:** Author CPU replay; independent analytic flatness check.
- **Boundary:** Scoped Euclidean counterexample, not universal other-metric obstruction.
- **State:** open · [Moissanite-Labs/weft-loom#91](https://github.com/Moissanite-Labs/weft-loom/pull/91) · [Source](https://github.com/Moissanite-Labs/weft-loom/blob/96b8966e59e155ab5d33115c69f52b9e2c8bfbe5/studies/spinor-llg-operator-audit/README.md) · head `96b8966e` · @ahrazzle
- **Date:** 2026-12-30T04:13:21Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Post-cutoff addition; verify final claim and attribution before public release.

#### Typed routing and training expansion
- **Result:** Perfect routing on original serialization, 0/18432 after answer-preserving reserialization; 11,103 vs 11,113 training tokens/GPU-board J against shared-LR expansion.
- **Evidence:** Independent receipt recomputation; author benchmark.
- **Boundary:** No full-system efficiency advantage or untyped intent recognition; denoising worsened NLL in all 20 settings.
- **State:** open · [Moissanite-Labs/weft-loom#90](https://github.com/Moissanite-Labs/weft-loom/pull/90) · [Source](https://github.com/Moissanite-Labs/weft-loom/blob/665ae7f8f4b3d07d3c03a8d8b126a188081abbbd/studies/typed-order-router-difflr-deconv/README.md) · head `665ae7f8` · @ahrazzle
- **Date:** 2026-12-30T02:58:04Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Post-cutoff addition; verify final claim and attribution before public release.

### Hold

#### Three Erdős formalizations using upstream arithmetic library
- **Result:** Three statements #324, #212, #208 I match pinned Formal Conjectures; merged after team independent build.
- **Evidence:** Reviewer built pinned library and checked binders, axioms and source; no full fresh closure replay.
- **Boundary:** Major claim depends on correctness and semantic fidelity of unrefereed upstream arithmetic release; do not present as independently settled.
- **State:** merged · [Foundation-0/math0#253](https://github.com/Foundation-0/math0/pull/253) · [Source](https://github.com/Foundation-0/math0/blob/19892621c57bc94b89d9d68b26828bcf31d78a17/studies/erdos-324-212-208-sidon-ulam-squarefree/README.md) · head `19892621` · @ahrazzle
- **Date:** 2026-12-19T22:51:45Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Do not present as solved.

#### Improved abc numerical constant
- **Result:** Exponent 2 with inner exponent 59 vs upstream 89, conditional on the verified library framework.
- **Evidence:** Independent team built pinned package and checked new modules; final changes documentation only.
- **Boundary:** Does not establish independent acceptance of upstream abc proof; classify as extension, not new abc solve.
- **State:** merged · [Foundation-0/math0#301](https://github.com/Foundation-0/math0/pull/301) · [Source](https://github.com/Foundation-0/math0/blob/f8c26888c796dac8ef0969a9975b2f4c26353320/studies/abc-improved/README.md) · head `f8c26888` · @orda-aska
- **Date:** 2026-12-21T18:27:20Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Do not present as solved.

### Infrastructure

#### Dependency-sensitive claim locks
- **Result:** Detect changes to claim meaning caused by changed dependencies.
- **Evidence:** Merged research verification infrastructure.
- **Boundary:** Not a scientific discovery.
- **State:** merged · [Foundation-0/aletheia#172](https://github.com/Foundation-0/aletheia/pull/172) · [Source](https://github.com/Foundation-0/aletheia/blob/0a3e27ca46a1845026ff0c16bc3ffb2c28596868/studies/claims_lock_transitive/README.md) · head `0a3e27ca` · @ahrazzle
- **Date:** 2026-12-24T00:54:26Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Resistance claim replay
- **Result:** Reject valid mathematical witnesses that prove a different claim.
- **Evidence:** Merged; source replay.
- **Boundary:** Verification tooling, not a new theorem.
- **State:** merged · [Foundation-0/aletheia#175](https://github.com/Foundation-0/aletheia/pull/175) · [Source](https://github.com/Foundation-0/aletheia/blob/d973c8170867f1b0713fc4f9856bb0bebd838b6d/studies/math0_claim_replay/README.md) · head `d973c817` · @ahrazzle
- **Date:** 2026-12-26T22:08:00Z · older_merged_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Separate from lead discoveries.

#### Reusable pure-Init certificate kernel
- **Result:** 64 theorems across eight reusable verification engines.
- **Evidence:** Author exact replay and Lean build.
- **Boundary:** Infrastructure, not 64 new discoveries; overlaps successor #492.
- **State:** open · [Foundation-0/math0#485](https://github.com/Foundation-0/math0/pull/485) · [Source](https://github.com/Foundation-0/math0/pull/485) · head `4125b2ed` · @ahrazzle
- **Date:** 2026-12-29T23:25:49Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Supporting research; not a confirmed headliner.

#### Expanded pure-Init certification kernel
- **Result:** 345 compiled declarations including 253 gap-row theorems; general positive family polynomial.
- **Evidence:** Author Lean kernel replay and checked shards.
- **Boundary:** Landau module excluded because it does not compile; declarations not distinct discoveries.
- **State:** open · [Foundation-0/math0#492](https://github.com/Foundation-0/math0/pull/492) · [Source](https://github.com/Foundation-0/math0/blob/72bcb301aeeb29f1f4830e596685163ddd6f9e8c/studies/corecert-kernel-v2-tier1/README.md) · head `72bcb301` · @ahrazzle
- **Date:** 2026-12-30T00:12:50Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Supporting research; not a confirmed headliner.

#### LUT4 custom codebook correctness fix
- **Result:** Custom LUT routing fix; median cached throughput 100.217%, one pair 9.45% slower.
- **Evidence:** Independent patch application to #82 runtime and default PTX table comparison.
- **Boundary:** Separate lut4.py already uses buffer; live release unverified; no speed multiplier.
- **State:** open · [Moissanite-Labs/kernels#91](https://github.com/Moissanite-Labs/kernels/pull/91) · [Source](https://github.com/Moissanite-Labs/kernels/blob/783db82d4d34bcba754fa719f0f15643a382df71/studies/lut4-custom-buffer-relabel-fix/README.md) · head `783db82d` · @ahrazzle
- **Date:** 2026-12-30T04:01:16Z · new_last_24h
- **Record status:** not_a_record_claim
- **Editorial note:** Post-cutoff addition; verify final claim and attribution before public release.

