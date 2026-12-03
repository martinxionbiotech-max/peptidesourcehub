# PeptideSourceHub — Multilingual Content Audit

Date: 2026-12-03  
Site: https://peptidesourcehub.net  
Scope: German, French, Italian and Spanish pages  
Status: read-only audit; no content changes

## 1. Coverage

```text
English site pages: 103
Localized pages: 4
Localized routes: /de/ /fr/ /it/ /es/
Coverage: 4 of 103 pages
```

Localized page scope:

- complete localized landing page
- localized header and footer
- language switch
- localized meta title and description
- localized FAQ
- hreflang

Not localized:

```text
61 product pages
8 blog articles
17 static pages
```

This is the central finding: the site has four high-quality language entry pages, not a complete four-language website.

## 2. Page metrics

| Locale | Words | Title length | Description length | H1 | Canonical |
|---|---:|---:|---:|---|---|
| German | 432 | 53 | 160 | 1 | yes |
| French | 526 | 51 | 140 | 1 | yes |
| Italian | 472 | 53 | 147 | 1 | yes |
| Spanish | 506 | 60 | 143 | 1 | yes |

English home for comparison: approximately 720 words.

The localized pages are shorter than the English home page, but not thin landing pages: each has a hero, introduction, six category cards, quality section, process section, FAQ and CTA.

## 3. Content coverage

Present in all four localized pages:

```text
hero
procurement introduction
six research categories
quality/documentation section
inquiry-to-batch process
three FAQs
CTA
localized footer disclaimer
```

Present on the English home page but absent or reduced in all four localized pages:

- explicit specification table (purity, form, kit size, CAS, storage, shipping)
- product count and kit-size statement
- wholesale price-list download
- English value-proposition cards
- fourth FAQ
- explicit free-shipping threshold

This is not a translation error. It is a coverage gap: the localized pages are complete landing pages, but they are not at parity with the English home page.

## 4. Language quality

### German

Good formal B2B register. Terms such as `Spezifikation`, `Charge`, `COA`, `Einkauf` and `Private Label` are used appropriately. No grammatical errors found in the audited copy.

Minor wording observations:

- `Longevity-Forschung` is an accepted loanword in biotech German, but `Langlebigkeitsforschung` is more native.
- `Anti-Aging` is common; no correction required.

### French

Good professional register. `traçabilité`, `lot`, `documentation` and `approvisionnement` are used coherently. No grammatical errors found.

Minor wording observations:

- Meta title `Peptides de recherche en gros` is understandable but slightly commercial. `Grossiste en peptides de recherche` is a more natural search-facing title.
- `marque privée` is correct for private label.

### Italian

Good professional register. `specifiche`, `lotto`, `controllo` and `fornitura` are coherent. No grammatical errors found.

Minor wording observations:

- `Nootropi` should preferably be `Nootropici`.
- `anti-età` is understandable but `anti-invecchiamento` is more idiomatic.
- `private label` is common in Italian B2B, though `marchio privato` is more native.

### Spanish

Good professional register. `especificación`, `lote`, `trazabilidad` and `suministro` are coherent. No grammatical errors found.

No material terminology issue found.

## 5. Content precision

Checked against the English site:

```text
≥99% HPLC: consistent
COA per batch: consistent
six research categories: consistent
research-use-only warning: present in localized footer
Shenzhen origin: consistent
```

No contradictory factual claim was found in the localized pages.

Two precision gaps remain:

1. The localized pages do not state the product count or kit size, while the English home page does.
2. The localized CTA and internal links lead to English product/contact pages, so the language experience is not end-to-end.

## 6. Language and SEO configuration

```text
html lang: correct for all four pages
hreflang: en, de, fr, it, es, x-default
hreflang pages: 5
Title >60: 0
Description >160: 0
Missing canonical: 0
H1 != 1: 0
Broken links: 0
Orphan pages: 0
```

Positive:

- English home now declares the four localized alternates.
- Localized pages reciprocate hreflang.
- Language switcher is present in English header/mobile menu and in localized header/footer.
- Localized pages are included in the sitemap.

Limitations:

- hreflang exists only for the five home-page equivalents.
- Product, blog and static pages have no localized equivalents and no alternate links.
- Localized pages contain eight internal links to English pages and only the language switch points back into the localized section.
- Organization `contactPoint.availableLanguage` still lists only English and Chinese, not the four new languages.

## 7. Translation quality vs direct translation

The four pages are not sentence-by-sentence translations. They use:

- German: procurement and batch-documentation framing
- French: traceability and lot-documentation framing
- Italian: supplier and specification framing
- Spanish: supply and traceability framing

This is the correct approach. The pages read as native B2B landing pages rather than translated English copy.

## 8. Priority findings

### P0

**Coverage is not complete.** Only 4 of 103 pages are localized. Product, blog and static pages remain English-only.

### P1

1. Category and contact links leave the localized page for English pages.
2. Localized pages omit the English specification table and product-count/kit-size information.
3. `Organization.contactPoint.availableLanguage` does not list German, French, Italian or Spanish.
4. No localized product, blog or core static pages exist.

### P2

1. Italian terminology polish: `Nootropici`, `anti-invecchiamento`, optional `marchio privato`.
2. French meta title could use `Grossiste en peptides de recherche`.
3. German `Longevity-Forschung` could become `Langlebigkeitsforschung`.

## 9. Verdict

The four localized landing pages are:

```text
grammatically strong
native-sounding
not direct translations
SEO-baseline clean
properly connected by hreflang
```

But they are:

```text
4 of 103 pages
not end-to-end localized
not linked to localized catalog/blog content
missing the English homepage specification depth
```

Final assessment: **localization quality is good; localization coverage is incomplete.**
