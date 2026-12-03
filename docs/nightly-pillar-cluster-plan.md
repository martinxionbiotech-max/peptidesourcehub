# PeptideSourceHub — Nightly Pillar & Cluster Plan

Start: 2026-12-04  
Cadence: one task every 3 days at 02:00 Asia/Shanghai  
Total tasks: 19  
Target completion: within 60 days (approx. 2027-01-30)

Repository:

```text
/root/.openclaw/workspace/repos/peptidesourcehub
```

## Execution rules

Every nightly task must:

1. Read `docs/nightly-progress.md` and find `Next task`; only work on that task.
2. Read the current versions of:
   - `/root/.openclaw/agents/main/agent/workshop-skills/pillar-batch-publishing/SKILL.md`
   - `/root/.openclaw/agents/main/agent/workshop-skills/content-quality-audit/SKILL.md`
   - `/root/.openclaw/agents/main/agent/workshop-skills/seedream-image-generation/SKILL.md`
3. Perform a **before audit** of the existing page or nearest content cluster: word count, H2 count, source count, internal links, duplication/depth notes.
4. Rewrite or create the assigned content with native English, not translated filler. Preserve existing product facts, URLs and working schema.
5. Add:
   - a distinct `## The Author's Take` with Position / Reasoning / Disclosure;
   - at least one concrete scenario case (decision table or worked buyer/lab example);
   - one image: biomedical AI illustration or clean industrial vector diagram;
   - descriptive `alt` text;
   - 2–4 relevant internal links beyond the product grid;
   - a `## Sources` section with real URLs.
6. Perform an **after audit**: word count, H2 count, source count, internal links, rendered title/description/H1, broken links.
7. Run `npm run build`, check site scan and commit + push.
8. Update `docs/nightly-progress.md`: mark task done, add audit delta and commit hash, set next task.
9. Stop within the run window. Do not modify other projects.

## Image rules

- For biomedical subjects: use a clean scientific illustration; no fake company, factory, certificate, batch photo or human clinical imagery.
- For process/selection pages: an industrial vector diagram is acceptable.
- No text inside the image. No logos, labels, signatures or fake assay values.
- File path: `public/images/pillar-cluster/<slug>.webp` or `.svg`.
- `alt` must describe the visual, not repeat the H1.
- Use Seedream only if `ARK_API_KEY` is available; otherwise create a clean inline/standalone SVG vector.
- If AI image is used, add the standard illustrative-image declaration to the legal page if not already present.

## Task queue

### N01 — Metabolic pillar

File: `src/pages/products/metabolic/index.astro`  
Target: 3,000–3,800 words; 10–12 H2.  
Angle: GLP-1/GIP/glucagon landscape, receptor selectivity, product-selection matrix, documentation.  
Image: metabolic receptor-axis scientific illustration, 16:9, alt text.  
Links: all 13 metabolic products, GLP-1 buyer guide, cagrilintide guide, compare hub.  
Status: pending

### N02 — Semaglutide vs Tirzepatide vs Retatrutide

File: `src/data/compare.ts` + existing compare route.  
Slug: `semaglutide-vs-tirzepatide-vs-retatrutide`.  
Target: 700–900 words; 5–7 H2.  
Angle: single, dual and triple incretin agonism; identity, half-life, assay context.  
Image: three-receptor comparison vector, 16:9, alt text.  
Status: pending

### N03 — Muscle/GH axis pillar

File: `src/pages/products/muscle-growth/index.astro`  
Target: 3,000–3,800 words; 10–12 H2.  
Angle: HGH vs secretagogues; CJC-1295 DAC/no DAC; GHRP-2/6; ipamorelin; IGF-1 LR3; MGF/PEG-MGF.  
Image: GH/IGF-1 axis scientific illustration, 16:9, alt text.  
Status: pending

### N04 — HGH vs CJC-1295 vs Ipamorelin vs GHRP-6

File: `src/data/compare.ts`.  
Slug: `hgh-vs-cjc-1295-vs-ipamorelin-vs-ghrp-6`.  
Target: 700–900 words; 5–7 H2.  
Angle: exogenous GH vs secretagogue pathways; what each model actually tests.  
Image: GH-axis decision diagram, vector, alt text.  
Status: pending

### N05 — Cosmetic/skin pillar

File: `src/pages/products/cosmetic-skin/index.astro`  
Target: 2,800–3,500 words; 10–12 H2.  
Angle: copper peptides vs carrier peptides; GHK-Cu/AHK-Cu; Argireline/SNAP-8/Leuphasyl/Matrixyl; hyaluronic acid; model distinctions.  
Image: skin-layer / peptide-delivery scientific illustration, 16:9, alt text.  
Status: pending

### N06 — GHK-Cu vs AHK-Cu vs Matrixyl

File: `src/data/compare.ts`.  
Slug: `ghk-cu-vs-ahk-cu-vs-matrixyl`.  
Target: 700–900 words; 5–7 H2.  
Angle: copper coordination vs carrier-peptide mechanism; assay endpoints.  
Image: copper-peptide vs carrier-peptide vector, alt text.  
Status: pending

### N07 — Nootropic/longevity pillar

File: `src/pages/products/nootropic-anti-aging/index.astro`  
Target: 3,000–3,800 words; 10–12 H2.  
Angle: cognitive vs mitochondrial vs longevity categories; Semax/Selank; Epithalon/Pinealon; NAD+/MOTS-c/SS-31; evidence limits.  
Image: mitochondrial/longevity pathway scientific illustration, 16:9, alt text.  
Status: pending

### N08 — NAD+ vs MOTS-c vs SS-31

File: `src/data/compare.ts`.  
Slug: `nad-vs-mots-c-vs-ss-31`.  
Target: 700–900 words; 5–7 H2.  
Angle: cofactor, mitochondrial-derived peptide and cardiolipin-binding peptide — three different research objects.  
Image: mitochondrial comparison vector, alt text.  
Status: pending

### N09 — Healing/recovery pillar

File: `src/pages/products/healing-recovery/index.astro`  
Target: 2,800–3,500 words; 10–12 H2.  
Angle: BPC-157/TB-500/Tβ4; LL-37/KPV/ARA-290/Thymosin Alpha-1; model and endpoint distinctions.  
Image: tissue-repair research illustration, 16:9, alt text.  
Status: pending

### N10 — BPC-157/TB-500 blend vs individual components

File: `src/data/compare.ts`.  
Slug: `bpc-tb-blend-vs-individual`.  
Target: 700–900 words; 5–7 H2.  
Angle: blend convenience vs component traceability; ratio and certificate scope.  
Image: two-vial vs blend vector, alt text.  
Status: pending

### N11 — Specialty stacks pillar

File: `src/pages/products/specialty-stacks/index.astro`  
Target: 2,500–3,200 words; 9–11 H2.  
Angle: why a blend is not automatically better; BPC/TB, CJC/Ipa, Cag/Sema, GLOW/KLOW; ancillary supplies.  
Image: stack-composition vector, alt text.  
Status: pending

### N12 — Quality/sourcing pillar

File: `src/pages/quality-and-testing/index.astro`  
Target: 2,800–3,500 words; 9–11 H2.  
Angle: specification → sample/COA → batch → shipment; link the six quality/sourcing articles.  
Image: COA/HPLC workflow diagram, vector, alt text.  
Status: pending

### N13 — Cagrilintide vs Semaglutide

File: `src/data/compare.ts`.  
Slug: `cagrilintide-vs-semaglutide`.  
Target: 700–900 words; 5–7 H2.  
Angle: amylin vs GLP-1 receptor biology; identity and formulation.  
Image: amylin/GLP-1 receptor diagram, alt text.  
Status: pending

### N14 — Epithalon vs Pinealon

File: `src/data/compare.ts`.  
Slug: `epithalon-vs-pinealon`.  
Target: 650–850 words; 5–6 H2.  
Angle: peptide length, proposed research context, identity and documentation.  
Image: peptide-structure vector, alt text.  
Status: pending

### N15 — MGF vs PEG-MGF

File: `src/data/compare.ts`.  
Slug: `mgf-vs-peg-mgf`.  
Target: 650–850 words; 5–6 H2.  
Angle: PEGylation, mass, stability and analytical consequences.  
Image: PEGylated peptide vector, alt text.  
Status: pending

### N16 — Melanotan I vs Melanotan II

File: `src/data/compare.ts`.  
Slug: `melanotan-i-vs-melanotan-ii`.  
Target: 650–850 words; 5–6 H2.  
Angle: sequence/terminal group and receptor-selectivity context.  
Image: peptide sequence comparison vector, alt text.  
Status: pending

### N17 — GLOW vs KLOW

File: `src/data/compare.ts`.  
Slug: `glow-vs-klow`.  
Target: 650–850 words; 5–6 H2.  
Angle: number of components, ratio, homogeneity and documentation.  
Image: component matrix vector, alt text.  
Status: pending

### N18 — Argireline vs SNAP-8 vs Leuphasyl vs Matrixyl

File: `src/data/compare.ts`.  
Slug: `argireline-vs-snap-8-vs-leuphasyl-vs-matrixyl`.  
Target: 750–950 words; 6–8 H2.  
Angle: SNAP-25 mimetics vs carrier/matrix peptides; assay model differences.  
Image: cosmetic peptide comparison vector, alt text.  
Status: pending

### N19 — Thymosin Beta-4 vs TB-500

File: `src/data/compare.ts`.  
Slug: `thymosin-beta-4-vs-tb-500`.  
Target: 650–850 words; 5–6 H2.  
Angle: full protein vs fragment; only continue if records are genuinely distinct; otherwise consolidate.  
Image: parent/fragment diagram, alt text.  
Status: pending

## Completion criteria

- All 19 tasks marked complete in `docs/nightly-progress.md`.
- All pillar pages 2,500+ words, 9+ H2, Author's Take, Sources, image + alt.
- All cluster pages 650+ words, comparison table, selection guidance, Sources, image + alt.
- Build passes; no broken internal links; title ≤60; description ≤160; H1 = 1.
- Every task has a before/after audit note.
- Git clean; commits pushed.
