# PeptideSourceHub — Full-Site Content Audit

Date: 2026-12-03  
Site: https://peptidesourcehub.net  
Repo: `/root/.openclaw/workspace/repos/peptidesourcehub`

Scope: content quality and content metadata. Regulatory, medical and advertising compliance are not assessed here.

## 1. Scope and build

- 61 product records in `src/content/products/*.json`
- 8 blog articles in `src/pages/blog/*.astro`
- 17 other static pages
- 99 built HTML pages
- 98 sitemap URLs
- Build exit code: 0
- Product routes: 72 rendered pages including category/hub routes
- Product JSON pages: 61

Method:

- Product-specific text was extracted from JSON content fields, not from the shared product template.
- Blog and static page text was extracted from the built HTML.
- Duplication uses lowercased 4-gram Jaccard.
- Unique-sentence share uses sentences of at least 60 characters.

## 2. Overall assessment

**Content quality: strong. The site is not thin and is not template-flooded.**

| Dimension | Result | Severity | Key number |
|---|---|---|---|
| Duplication | PASS | — | 0 product pairs at ≥0.30; blog max 0.054 |
| AI / mechanical texture | PASS | — | `comprehensive` 0; empty-phrase list 0 |
| Thin content | PARTIAL | P1 | `/products/compare/` is 288 words |
| Low-value / interchangeable copy | PASS | — | 0 empty sales phrases; product content differentiated |
| Editorial viewpoint | PARTIAL | P2 | 6 pages with an opinion phrase; no strong stance block |
| Originality vs source corpus | PARTIAL | — | No source corpus; blog references 8/8 |
| SEO configuration | PARTIAL | P1 | 61 Product schemas have no price; one thin page |

## 3. Product content

### Distribution

```text
61 product records
JSON content words: min 257 / mean 373.5 / median 378 / max 494
Rendered product pages: 607–1,021 words
No rendered product page under 300 words
```

The JSON word count excludes shared presentation copy, so it is the better measure of product-specific information. The rendered total is still within the 300–1,000 range.

### Duplication

```text
Product pairs with Jaccard ≥0.30: 0
Product unique-sentence share:
  mean 0.868
  median 0.871
  min 0.652
```

Lowest product-specific pages:

```text
0.652  ghk-cu
0.672  bpc-157
0.696  semaglutide
```

No product is a near-copy of another product's body. The repeated strings found are configuration-table labels (`Standard Kit`, `Bulk Kit`, `Custom`) and appear as a shared commercial block, not duplicated technical prose.

### Field depth

```text
description:       61/61
researchAreas:     61/61
qualitySpecs:      61/61
faq:               61/61
pricingTiers:      61/61
relatedProducts:   61/61
mechanisms:        57/61
researchContext:   12/61
researchNotes:      9/61
```

The product set is strongest on specifications, quality criteria, FAQ and related products. `researchContext` and `researchNotes` are the main depth gaps: 49 and 52 products respectively do not have those fields.

## 4. Blog content

```text
8 articles
words: 821–1,567
max pairwise Jaccard: 0.054
```

All eight articles have a References section.

The blog layer is highly differentiated. No duplication or template article problem was found.

## 5. AI / mechanical texture

```text
comprehensive: 0
Furthermore:   0
Moreover:     0
It is important to: 0
In this article: 0
High-quality / premium-quality / best-quality: 0
Professional/leading/trusted manufacturer: 0
```

Only two individual pages contained one remaining `However`-type hit each.

This is a clean result for the mechanical-phrase checks used in the audit.

## 6. Thin and low-value content

Rendered pages below 300 words:

```text
/products/compare/   288 words
```

That is the only thin route in the site scan.

No empty marketing phrases from the audit list were found. The product records contain concrete specifications, quality criteria and FAQs rather than interchangeable sales copy.

## 7. Editorial viewpoint

Opinion-pattern hits:

```text
6 pages, one phrase each
```

Pages:

```text
/disclaimer
/shipping
/products/klow-blend
/blog/cagrilintide-wholesale-guide
/blog/shipping-customs-duties-guide
/blog/peptide-storage-reconstitution-stability
```

This is sparse, but it is not a hard failure: the site is primarily a specification and sourcing reference. The P2 opportunity is to add a structured editorial block to the strongest buyer guides and the product hub, not to force an opinion into every page.

## 8. Originality

No source corpus for peptidesourcehub.net was available in the workspace. Therefore:

- Source-echo duplication cannot be measured.
- Originality is **not certified**.
- The result is PARTIAL, not PASS.

Citation discipline:

```text
Blog References: 8/8
Product JSON: no source/reference field
```

The blog layer has a clear source habit. Product records rely on specifications and internal quality criteria rather than a bibliography.

## 9. SEO / metadata configuration note

This is not a full SEO audit, but the built output was checked because it affects content discoverability.

```text
Sitemap URLs: 98
Built HTML pages: 99 (includes 404)
Title >60: 0
Description >160: 0
Missing title/description/canonical: 0
H1 != 1: 0
Broken links: 0
Orphan pages: 0
```

Structured data:

```text
Product: 61
Article: 8
FAQPage: 88
Organization: 98
BreadcrumbList: 98
WebPage: 13
CollectionPage: 8
Dataset: 1
```

Product schema issue:

```text
Product pages: 61
With price or priceSpecification.price: 0
```

All 61 Product offers lack price/priceSpecification. This will limit Product rich-result eligibility. It is an SEO configuration gap, not a content-quality failure.

## 10. Priority matrix

### P1

1. Expand `/products/compare/` above 300 words or consolidate it into the product hub.
2. Add price/priceSpecification to Product offers, or remove offers if no public price exists.
3. Add `researchContext` or `researchNotes` to more product records; currently only 12/61 and 9/61.

### P2

4. Add a structured editorial viewpoint to 2–4 high-value buyer guides, not every page.
5. Review the six one-off opinion phrases for consistency.
6. Add a source/provenance field to product records where specifications come from a supplier COA or a named reference.

## 11. Verdict

PeptideSourceHub’s content is materially cleaner than a typical templated peptide catalog:

```text
61 product records
0 product pairs at ≥0.30 Jaccard
mean unique-sentence share 0.868
8/8 blog articles with references
0 empty-phrase hits
0 comprehensive/AI summary-word hits
```

The remaining work is concentrated:

```text
one thin compare page
Product schema price completeness
more product-specific research context
a small editorial-stance layer
```

No P0 content-quality issue was found.
