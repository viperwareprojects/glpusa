# Telehealth Pricing Comparison

Vendor price sheets normalized into one format so telehealth suppliers can be compared line by line. Orbit is the current vendor. Rimo Health is the candidate. Regenerate everything with `python3 build.py`.

| Vendor | Role | Files | Items | Pricing model | Shipping/fees | Added |
|---|---|---|---|---|---|---|
| Orbit | Current | `orbit.csv` / `orbit.json` | 526 | One price per item, 5 pharmacy codes | Not stated in export | 2026-12-01 |
| Rimo Health | Candidate | `rimo-health.csv` / `rimo-health.json` | 86 | 3 tiers by monthly commitment | 2 Day Air, kit and fees included | 2026-12-01 |

## Rimo vs Orbit: head to head

Matched line items only, on the same basis. Full detail in `rimo-vs-orbit.csv`. Positive delta means Rimo costs more than Orbit at that tier.

| | Rimo Growth | Rimo Enterprise | Rimo Enterprise T1 |
|---|---:|---:|---:|
| Matched items where Rimo beats Orbit (of 41) | 17 | 19 | 27 |

### GLP-1 injectables (4-week vial at step dose)

| Item | Orbit (current) | Rimo Growth | Rimo Enterprise | Rimo T1 | T1 vs Orbit | Orbit item matched |
|---|---:|---:|---:|---:|---:|---|
| Semaglutide 0.25 mg/wk | $34.80 | $55.00 | $53.00 | **$39.00** | +12% | Semaglutide/Pyridoxine 0.25mg/0.5mg/0.5mL [S] |
| Semaglutide 0.5 mg/wk | $38.40 | $60.00 | $58.00 | **$52.00** | +35% | Semaglutide/Pyridoxine 0.5mg/0.5mg/0.5mL [S] |
| Semaglutide 1 mg/wk | $40.80 | $64.00 | $61.00 | **$57.00** | +40% | Semaglutide/Pyridoxine 1mg/1mg/0.5mL [S] |
| Semaglutide 1.7 mg/wk | $45.60 | $76.00 | $72.00 | **$62.00** | +36% | Semaglutide/Pyridoxine 1.7mg/1mg/0.5mL [S] |
| Semaglutide 2.4 mg/wk | $62.40 | $84.00 | $80.00 | **$67.00** | +7% | Semaglutide/Pyridoxine 2.5mg/1mg/0.5ml (2ml) [S] |
| Tirzepatide 2.5 mg/wk | $54.00 | $92.00 | $72.00 | **$52.00** | -4% | Tirzepatide/Pyridoxine 2.5mg/1mg/0.5ml [S] |
| Tirzepatide 5 mg/wk | $72.00 | $119.00 | $77.00 | **$57.00** | -21% | Tirzepatide/Pyridoxine 5mg/1mg/0.5ml [S] |
| Tirzepatide 7.5 mg/wk | $90.00 | $158.00 | $97.00 | **$67.00** | -26% | Tirzepatide/Pyridoxine 7.5mg/1mg/0.5ml [S] |
| Tirzepatide 10 mg/wk | $108.00 | $186.00 | $117.00 | **$72.00** | -33% | Tirzepatide/Pyridoxine 10mg/1mg/0.5ml [S] |
| Tirzepatide 12.5 mg/wk | $126.00 | $208.00 | $157.00 | **$92.00** | -27% | Tirzepatide/Pyridoxine 12.5mg/1mg/0.5ml [S] |
| Tirzepatide 15 mg/wk | $150.00 | $226.00 | $157.00 | **$92.00** | -39% | Tirzepatide/Pyridoxine 15mg/1mg/0.5ml (2ml) [S] |

- Rimo = sema+glycine; Orbit = sema+pyridoxine (B6). Orbit step 5 vial is 2.5 mg/wk.
- Rimo = tirz+glycine; Orbit = tirz+pyridoxine. Orbit G-pharmacy plain tirzepatide by mg is never cheaper than these.

### GLP-1 orals (per pack)

| Item | Orbit (current) | Rimo Growth | Rimo Enterprise | Rimo T1 | T1 vs Orbit | Orbit item matched |
|---|---:|---:|---:|---:|---:|---|
| Semaglutide RDT 4 mg vs Orbit 2 mg | $113.16 | $84.52 | $80.00 | **$70.00** | -38% | Semaglutide 2mg ODT Tablet [P] |
| Semaglutide RDT 6 mg | $179.40 | $97.40 | $84.00 | **$78.00** | -57% | Semaglutide 6mg ODT Tablet [P] |
| Semaglutide RDT 12 mg vs Orbit 10 mg | $223.56 | $136.23 | $110.00 | **$98.00** | -56% | Semaglutide 10mg ODT Tablet [P] |
| Tirzepatide RDT 4 mg | $135.24 | $142.20 | $95.00 | **$78.00** | -42% | Tirzepatide 4mg ODT Tablet [P] |
| Tirzepatide RDT 6 mg vs Orbit 8 mg | $223.56 | $165.00 | $120.00 | **$85.00** | -62% | Tirzepatide 8mg ODT Tablet [P] |
| Tirzepatide RDT 10 mg | $313.26 | $200.00 | $150.00 | **$102.00** | -67% | Tirzepatide 10mg ODT Tablet [P] |
| Tirzepatide RDT 20 mg | $313.26 | $215.00 | $170.00 | **$152.00** | -51% | Tirzepatide 20mg ODT Tablet [P] |

- Nearest strength.
- Nearest strength; Orbit has no 12 mg.
- Nearest strength; Orbit has no 4 mg.

### Peptides and anti-aging (per vial / unit)

| Item | Orbit (current) | Rimo Growth | Rimo Enterprise | Rimo T1 | T1 vs Orbit | Orbit item matched |
|---|---:|---:|---:|---:|---:|---|
| BPC-157 3 mg/mL | $84.00 | $75.00 | $73.00 | **$69.00** | -18% | BPC-157 3mg/1ml 5ml [S] |
| MOTS-C 2 mg/mL | $82.80 | $75.00 | $73.00 | **$69.00** | -17% | DMP- MOTS-C 2mg/mL [R] |
| TB-500 10 mg/3 mL | $78.00 | $75.00 | $73.00 | **$69.00** | -12% | TB-500 10mg/3ml [S] |
| Sermorelin 9 mg | $88.80 | $90.00 | $75.00 | **$65.00** | -27% | Sermorelin(503B) - 9mg vial (0.9mg/ml x 10ml vial) - (IM or SQ) [P] |
| Glutathione 2,000 mg | $46.80 | $80.00 | $75.00 | **$65.00** | +39% | GLUTATHIONE 200MG/ML 10ml Vial [V] |
| NAD+ 1,000 mg injectable | $72.00 | $95.00 | $85.00 | **$65.00** | -10% | NAD+ Solution 200mg/1.0ml (5ml) [G] |
| MIC B12 10 mL | $54.60 | $60.00 | $60.00 | **$50.00** | -8% | MICC (METHIONINE/INOSITOL/CHOLINE CHLORIDE/CYANOCOBALAMIN) 25MG/50MG/50MG/330MCG/ML 10ML VIAL [V] |
| GHK-Cu face cream 30 g | $55.20 | $120.00 | $100.00 | **$70.00** | +27% | GHK-Cu - 2mg/gm Cream 30gm [P] |

- Orbit is 200 mg/mL x 5 mL = 1,000 mg; S-pharmacy 100 mg/mL x 10 mL is $84.
- Rimo vial volume not stated.
- Rimo vial volume not stated; Orbit is 5 mL.

### Men's sexual health (per tablet)

| Item | Orbit (current) | Rimo Growth | Rimo Enterprise | Rimo T1 | T1 vs Orbit | Orbit item matched |
|---|---:|---:|---:|---:|---:|---|
| Sildenafil 50 mg | $0.90 | $0.84 | $0.84 | **$0.84** | -7% | Sildenafil - 50mg - Tablet [P] |
| Sildenafil 100 mg | $0.90 | $0.87 | $0.87 | **$0.87** | -3% | Sildenafil - 100mg - Tablet [P] |
| Tadalafil 20 mg | $0.90 | $0.82 | $0.82 | **$0.82** | -9% | Tadalafil - 20mg - Tablet [P] |
| Tadalafil 20 + Sildenafil 70 (Mach 1) | $2.41 | $5.16 | $5.16 | **$5.16** | +114% | Sildenafil 110mg/Tadalafil 20mg Oral Dissolvable Troche [P] |
| Tad 20 + Sil 70 + Apomorphine 4 (Ignite4) | $2.76 | $7.11 | $7.11 | **$7.11** | +158% | Sildenafil 110mg/Tadalafil 20mg/Apomorphine 2mg Oral Dissolvable Tablet [P] |
| Tadalafil 5 mg daily (Cruise Control) | $0.90 | $1.83 | $1.83 | **$1.83** | +103% | Tadalafil - 5mg - Tablet [P] |

- Orbit is plain tadalafil, no NMN.
- Orbit is sil 110 / apo 2 mg.
- Orbit tadalafil 20 mg troche is $1.80.
- Orbit troche is sildenafil 110 mg.

### Women's sexual health (per tablet)

| Item | Orbit (current) | Rimo Growth | Rimo Enterprise | Rimo T1 | T1 vs Orbit | Orbit item matched |
|---|---:|---:|---:|---:|---:|---|
| Oxytocin 40 IU / Bremelanotide 2 mg (Desira) | $5.46 | $4.25 | $4.25 | **$4.15** | -24% | Olympus Max (Bremelanotide/Oxytocin) 2MG/40IU 30 each [V] |
| Oxytocin 40 IU / Bremelanotide 2 mg (Desira) 5-pack | $5.46 | $8.24 | $8.24 | **$7.84** | +44% | Olympus Max (Bremelanotide/Oxytocin) 2MG/40IU 30 each [V] |
| Apomorphine/Sildenafil/Tadalafil/Vardenafil (Quatro 20-pack vs Orbit VAST) | $4.30 | $3.60 | $3.60 | **$3.50** | -19% | VAST (Apomorphine HCl/Tadalafil/Vardenafil) 3/20/15MG [V] |

- Orbit VAST unit is 'each' with no count; 30 assumed. Formulations differ.
- Rimo small pack vs Orbit 30-count.

### Hair care (per unit)

| Item | Orbit (current) | Rimo Growth | Rimo Enterprise | Rimo T1 | T1 vs Orbit | Orbit item matched |
|---|---:|---:|---:|---:|---:|---|
| Men's finasteride/minoxidil capsules 30-pack | $35.28 | $46.00 | $46.00 | **$45.00** | +28% | CEDAR (BIOTIN/FINASTERIDE/MINOXIDIL) 5/1/2.5 mg [V] |
| Men's dutasteride/minoxidil capsules 30-pack | $35.28 | $42.00 | $42.00 | **$41.00** | +16% | IVY (Dutasteride/Minoxidil w/Biotin) 1mg/0.4mg/5mg [V] |
| Women's minoxidil/spironolactone capsules 30-pack | $42.12 | $42.00 | $42.00 | **$41.00** | -3% | Willow (Minoxidil/Spironolactone w/Biotin) 1/60MG [V] |
| Men's 4-ingredient topical (Rimo 30 mL vs Orbit RAVEN 50 mL) | $62.40 | $54.00 | $54.00 | **$53.00** | -15% | RAVEN (FINASTERIDE/FLUOCINOLONE ACETONIDE/MINOXIDIL/TRETINOIN w/VITAMIN E) 0.25/0.01/5/0.01% 50 ml [V] |
| Women's 4-ingredient topical (Rimo 30 mL vs Orbit scalp solution 50 mL) | $62.40 | $54.00 | $54.00 | **$53.00** | -15% | WOMENS SCALP SOL S (AZELAIC ACID/ESTRADIOL/LIOTHYRONINE/PROGESTERONE) mL 50 mL [V] |

- Different actives (Orbit swaps latanoprost for fluocinolone) and bottle size.
- Different actives entirely; closest women's scalp product Orbit carries.
- Orbit unit says 'each'; assumed 30-count.

### HRT (per unit)

| Item | Orbit (current) | Rimo Growth | Rimo Enterprise | Rimo T1 | T1 vs Orbit | Orbit item matched |
|---|---:|---:|---:|---:|---:|---|
| Estradiol/Progesterone cream (Rimo 45 g combined vs Orbit 30 g estradiol cream only) | $44.16 | $72.00 | $72.00 | **$68.00** | +54% | Estradiol 1mg/mL HRT Cream [P] |

- Orbit sells estradiol and progesterone creams separately at $44.16 each (30 g).

### Takeaways

- **Semaglutide injectables:** Orbit is cheaper than every Rimo tier at every step. Rimo T1 is closest at the top step.
- **Tirzepatide injectables:** Rimo T1 is cheaper than Orbit from step 2 up and the gap widens with dose (about 39% less at 15 mg/wk). Rimo Growth is more expensive than Orbit at every step.
- **GLP-1 orals:** Rimo is far cheaper at every tier, but Orbit's ODT pack size is not stated in the export, so confirm before relying on this.
- **Peptides:** Rimo T1 beats Orbit on BPC-157, MOTS-C, TB-500, sermorelin and NAD+. Orbit is cheaper on glutathione and MIC B12.
- **Men's ED:** generics are a wash. On combination troches Orbit is roughly half the per-tablet price, though Rimo's are ODTs with different strengths.
- **Hair, HRT, women's sexual health:** mostly within a few dollars; formulations differ enough that these are approximate.

### Assumptions to confirm

- Rimo's weight-loss "1 vial" is treated as a 4-week supply at the step's maximum weekly dose. The sheet's vial concentrations imply this but do not state vial volume.
- Rimo prices include 2 Day Air shipping, syringe kit and pharmacy fees. The Orbit export does not say what its prices include, so Orbit's landed cost may be higher than shown.
- Orbit "per pack" ODT prices have no stated pack size. Orbit capsule products marked "each" are assumed to be 30-count.
- Where Orbit sells the same molecule from several pharmacies, the cheapest matching option was used.

## Rimo Health

Source: Tiered Rimo Enterprise Pricing (Rimo T1 Enterprise) — Tiered Client Price Sheet, 2 Day Air.

| Tier | Commitment |
|---|---|
| Growth | $2,500/mo |
| Enterprise | $5,000/mo |
| Enterprise T1 | Upfront deposit |

Tier discounts are concentrated in weight loss and peptides. Sexual health ODTs, hair care and most specialty oral solutions are flat or within a couple of dollars across tiers.

| Section | Items | Avg Growth | Avg Enterprise | Avg Enterprise T1 | T1 saving vs Growth |
|---|---:|---:|---:|---:|---:|
| GLP-1 Injectables | 11 | $120.73 | $91.00 | $64.45 | 46.6% |
| GLP-1 Orals · Rapid-Dissolve Tablets | 10 | $154.30 | $117.90 | $96.90 | 37.2% |
| Peptide Therapy (New) | 9 | $86.11 | $79.33 | $68.56 | 20.4% |
| Men's Sexual Health · ODT | 29 | $45.14 | $45.14 | $45.14 | 0.0% |
| Men's Sexual Health · Specialty Oral Solutions | 16 | $57.00 | $57.00 | $55.12 | 3.3% |
| Hair Care | 6 | $47.50 | $47.50 | $46.50 | 2.1% |
| Women's Sexual Health | 4 | $64.95 | $64.95 | $62.95 | 3.1% |
| Hormone Therapy · HRT | 1 | $72.00 | $72.00 | $68.00 | 5.6% |

### Weight loss: price per unit by tier

| Medication | Form | Step | Dose | Supply | Growth | Enterprise | Enterprise T1 | T1 vs Growth |
|---|---|---|---|---|---:|---:|---:|---:|
| Semaglutide + Glycine | Injectable | Step 1 / Microdose | Up to 0.25 mg weekly | 1 vial | $55.00 | $53.00 | $39.00 | -29% |
| Semaglutide + Glycine | Injectable | Step 2 | Up to 0.5 mg weekly | 1 vial | $60.00 | $58.00 | $52.00 | -13% |
| Semaglutide + Glycine | Injectable | Step 3 | Up to 1 mg weekly | 1 vial | $64.00 | $61.00 | $57.00 | -11% |
| Semaglutide + Glycine | Injectable | Step 4 | Up to 1.7 mg weekly | 1 vial | $76.00 | $72.00 | $62.00 | -18% |
| Semaglutide + Glycine | Injectable | Step 5 | Up to 2.4 mg weekly | 1 vial | $84.00 | $80.00 | $67.00 | -20% |
| Tirzepatide + Glycine | Injectable | Step 1 / Microdose | Up to 2.5 mg weekly | 1 vial | $92.00 | $72.00 | $52.00 | -44% |
| Tirzepatide + Glycine | Injectable | Step 2 | Up to 5 mg weekly | 1 vial | $119.00 | $77.00 | $57.00 | -52% |
| Tirzepatide + Glycine | Injectable | Step 3 | Up to 7.5 mg weekly | 1 vial | $158.00 | $97.00 | $67.00 | -58% |
| Tirzepatide + Glycine | Injectable | Step 4 | Up to 10 mg weekly | 1 vial | $186.00 | $117.00 | $72.00 | -61% |
| Tirzepatide + Glycine | Injectable | Step 5 | Up to 12.5 mg weekly | 1 vial | $208.00 | $157.00 | $92.00 | -56% |
| Tirzepatide + Glycine | Injectable | Step 6 | Up to 15 mg weekly | 1 vial | $226.00 | $157.00 | $92.00 | -59% |
| Semaglutide 4 mg / Pyridoxine 10 mg | Tablet – RDT | Step 1 / Microdose | 4 mg daily | 28 tablets | $84.52 | $80.00 | $70.00 | -17% |
| Semaglutide 6 mg / Pyridoxine 10 mg | Tablet – RDT | Step 2 | 6 mg daily | 28 tablets | $97.40 | $84.00 | $78.00 | -20% |
| Semaglutide 12 mg / Pyridoxine 10 mg | Tablet – RDT | Step 3 (Maintain) | 12 mg daily | 28 tablets | $136.23 | $110.00 | $98.00 | -28% |
| Semaglutide 24 mg / Pyridoxine 10 mg | Tablet – RDT | Step 4 Extreme | 24 mg daily | 28 tablets | $218.00 | $170.00 | $150.00 | -31% |
| Tirzepatide | Tablet – RDT | Low Dose · Step 1 / Microdose | 3 mg daily | 28 tablets | $132.96 | $89.00 | $74.00 | -44% |
| Tirzepatide | Tablet – RDT | Step 2 | 4 mg daily | 28 tablets | $142.20 | $95.00 | $78.00 | -45% |
| Tirzepatide | Tablet – RDT | Step 3 | 5 mg daily | 28 tablets | $151.72 | $111.00 | $82.00 | -46% |
| Tirzepatide | Tablet – RDT | Step 4 | 6 mg daily | 28 tablets | $165.00 | $120.00 | $85.00 | -48% |
| Tirzepatide | Tablet – RDT | High Dose · Step 5 | 10 mg daily | 28 tablets | $200.00 | $150.00 | $102.00 | -49% |
| Tirzepatide | Tablet – RDT | High Dose · Step 6 | 20 mg daily | 28 tablets | $215.00 | $170.00 | $152.00 | -29% |

### Peptides and anti-aging

| Medication | Form | Strength | Supply | Growth | Enterprise | Enterprise T1 | T1 vs Growth |
|---|---|---|---|---:|---:|---:|---:|
| BPC-157 | Injectable | 3mg/1ml | Vial | $75.00 | $73.00 | $69.00 | -8% |
| MOTS-C | Injectable | 2mg/1ml | Vial | $75.00 | $73.00 | $69.00 | -8% |
| TB-500 | Injectable | 10mg/3ml | Vial | $75.00 | $73.00 | $69.00 | -8% |
| Sermorelin High Dose | Injectable | 9 mg | 9 mL | $90.00 | $75.00 | $65.00 | -28% |
| Glutathione | Injectable | 2,000 mg | 30 | $80.00 | $75.00 | $65.00 | -19% |
| NAD+ 100 mg/mL | Injectable | 1,000 mg | 30 | $95.00 | $85.00 | $65.00 | -32% |
| NAD+ 200 mg (Nasal Spray) | Nasal Spray | 200 mg | 30 | $105.00 | $100.00 | $95.00 | -10% |
| MIC B12 | Injectable | 10ml | 30 | $60.00 | $60.00 | $50.00 | -17% |
| GHK-CU Face Cream | Topical Cream | 30 g | 1 Jar | $120.00 | $100.00 | $70.00 | -42% |

### Everything else (flat or near-flat across tiers)

| Section | Protocol | Medication | Supply | Growth | Enterprise | Enterprise T1 |
|---|---|---|---|---:|---:|---:|
| Men's Sexual Health · ODT | Generic | Sildenafil 50 mg (generic Viagra) | 6 tablets | $13.40 | $13.40 | $13.40 |
| Men's Sexual Health · ODT | Generic | Sildenafil 50 mg (generic Viagra) | 12 tablets | $14.30 | $14.30 | $14.30 |
| Men's Sexual Health · ODT | Generic | Sildenafil 50 mg (generic Viagra) | 18 tablets | $15.20 | $15.20 | $15.20 |
| Men's Sexual Health · ODT | Generic | Sildenafil 100 mg (generic Viagra) | 6 tablets | $13.58 | $13.58 | $13.58 |
| Men's Sexual Health · ODT | Generic | Sildenafil 100 mg (generic Viagra) | 12 tablets | $14.66 | $14.66 | $14.66 |
| Men's Sexual Health · ODT | Generic | Sildenafil 100 mg (generic Viagra) | 18 tablets | $15.74 | $15.74 | $15.74 |
| Men's Sexual Health · ODT | Generic | Tadalafil 20 mg (generic Cialis) | 6 tablets | $13.28 | $13.28 | $13.28 |
| Men's Sexual Health · ODT | Generic | Tadalafil 20 mg (generic Cialis) | 12 tablets | $14.06 | $14.06 | $14.06 |
| Men's Sexual Health · ODT | Generic | Tadalafil 20 mg (generic Cialis) | 18 tablets | $14.84 | $14.84 | $14.84 |
| Men's Sexual Health · ODT | Overdrive | Tadalafil 20 mg / Pycnogenol 25 mg | 6 tablets | $22.02 | $22.02 | $22.02 |
| Men's Sexual Health · ODT | Overdrive | Tadalafil 20 mg / Pycnogenol 25 mg | 12 tablets | $29.04 | $29.04 | $29.04 |
| Men's Sexual Health · ODT | Overdrive | Tadalafil 20 mg / Pycnogenol 25 mg | 18 tablets | $36.06 | $36.06 | $36.06 |
| Men's Sexual Health · ODT | Drive | Sildenafil 80 mg / Pycnogenol 50 mg | 6 tablets | $21.00 | $21.00 | $21.00 |
| Men's Sexual Health · ODT | Drive | Sildenafil 80 mg / Pycnogenol 50 mg | 12 tablets | $27.00 | $27.00 | $27.00 |
| Men's Sexual Health · ODT | Drive | Sildenafil 80 mg / Pycnogenol 50 mg | 18 tablets | $33.00 | $33.00 | $33.00 |
| Men's Sexual Health · ODT | Overdrive Plus | Tadalafil 20 mg / Bremelanotide 5 mg / Pycnogenol 25 mg | 6 tablets | $36.00 | $36.00 | $36.00 |
| Men's Sexual Health · ODT | Overdrive Plus | Tadalafil 20 mg / Bremelanotide 5 mg / Pycnogenol 25 mg | 12 tablets | $57.00 | $57.00 | $57.00 |
| Men's Sexual Health · ODT | Overdrive Plus | Tadalafil 20 mg / Bremelanotide 5 mg / Pycnogenol 25 mg | 18 tablets | $78.00 | $78.00 | $78.00 |
| Men's Sexual Health · ODT | Drive Plus | Sildenafil 80 mg / Bremelanotide 10 mg / Pycnogenol 50 mg | 6 tablets | $54.00 | $54.00 | $54.00 |
| Men's Sexual Health · ODT | Drive Plus | Sildenafil 80 mg / Bremelanotide 10 mg / Pycnogenol 50 mg | 12 tablets | $93.00 | $93.00 | $93.00 |
| Men's Sexual Health · ODT | Drive Plus | Sildenafil 80 mg / Bremelanotide 10 mg / Pycnogenol 50 mg | 18 tablets | $132.00 | $132.00 | $132.00 |
| Men's Sexual Health · ODT | Mach 1 | Tadalafil 20 mg / Sildenafil 70 mg | 6 tablets | $40.98 | $40.98 | $40.98 |
| Men's Sexual Health · ODT | Mach 1 | Tadalafil 20 mg / Sildenafil 70 mg | 12 tablets | $66.96 | $66.96 | $66.96 |
| Men's Sexual Health · ODT | Mach 1 | Tadalafil 20 mg / Sildenafil 70 mg | 18 tablets | $92.94 | $92.94 | $92.94 |
| Men's Sexual Health · ODT | Ignite4 | Tadalafil 20 mg / Sildenafil 70 mg / Apomorphine 4 mg | 6 tablets | $56.00 | $56.00 | $56.00 |
| Men's Sexual Health · ODT | Ignite4 | Tadalafil 20 mg / Sildenafil 70 mg / Apomorphine 4 mg | 12 tablets | $92.00 | $92.00 | $92.00 |
| Men's Sexual Health · ODT | Ignite4 | Tadalafil 20 mg / Sildenafil 70 mg / Apomorphine 4 mg | 18 tablets | $128.00 | $128.00 | $128.00 |
| Men's Sexual Health · ODT | Cruise Control | Tadalafil 5 mg / NMN 50 mg | 30 tablets | $54.90 | $54.90 | $54.90 |
| Men's Sexual Health · ODT | Epic Chew | Tadalafil 5 mg / Vardenafil 5 mg / Vit D3 200 IU / Vit K2 1 mg | 30 pieces | $30.00 | $30.00 | $30.00 |
| Men's Sexual Health · Specialty Oral Solutions | Quatro | Apomorphine / Sildenafil / Tadalafil / Vardenafil | 5-pack | $37.00 | $37.00 | $35.00 |
| Men's Sexual Health · Specialty Oral Solutions | Quatro | Apomorphine / Sildenafil / Tadalafil / Vardenafil | 10-pack | $48.00 | $48.00 | $46.00 |
| Men's Sexual Health · Specialty Oral Solutions | Quatro | Apomorphine / Sildenafil / Tadalafil / Vardenafil | 15-pack | $59.00 | $59.00 | $57.00 |
| Men's Sexual Health · Specialty Oral Solutions | Quatro | Apomorphine / Sildenafil / Tadalafil / Vardenafil | 20-pack | $72.00 | $72.00 | $70.00 |
| Men's Sexual Health · Specialty Oral Solutions | QuatroMAX | Apomorphine / Sildenafil / Tadalafil / Vardenafil | 5-pack | $43.00 | $43.00 | $41.00 |
| Men's Sexual Health · Specialty Oral Solutions | QuatroMAX | Apomorphine / Sildenafil / Tadalafil / Vardenafil | 10-pack | $54.00 | $54.00 | $52.00 |
| Men's Sexual Health · Specialty Oral Solutions | QuatroMAX | Apomorphine / Sildenafil / Tadalafil / Vardenafil | 15-pack | $65.00 | $65.00 | $63.00 |
| Men's Sexual Health · Specialty Oral Solutions | QuatroMAX | Apomorphine / Sildenafil / Tadalafil / Vardenafil | 20-pack | $78.00 | $78.00 | $76.00 |
| Men's Sexual Health · Specialty Oral Solutions | Forte/TriShot | Apomorphine / Sildenafil / Tadalafil | 5-pack | $37.00 | $37.00 | $35.00 |
| Men's Sexual Health · Specialty Oral Solutions | Forte/TriShot | Apomorphine / Sildenafil / Tadalafil | 10-pack | $48.00 | $48.00 | $46.00 |
| Men's Sexual Health · Specialty Oral Solutions | Forte/TriShot | Apomorphine / Sildenafil / Tadalafil | 15-pack | $59.00 | $59.00 | $57.00 |
| Men's Sexual Health · Specialty Oral Solutions | Forte/TriShot | Apomorphine / Sildenafil / Tadalafil | 20-pack | $72.00 | $72.00 | $70.00 |
| Men's Sexual Health · Specialty Oral Solutions | Forte/TriShotMAX | Apomorphine / Sildenafil / Tadalafil | 5-pack | $43.00 | $43.00 | $41.00 |
| Men's Sexual Health · Specialty Oral Solutions | Forte/TriShotMAX | Apomorphine / Sildenafil / Tadalafil | 10-pack | $54.00 | $54.00 | $52.00 |
| Men's Sexual Health · Specialty Oral Solutions | Forte/TriShotMAX | Apomorphine / Sildenafil / Tadalafil | 15-pack | $65.00 | $65.00 | $63.00 |
| Men's Sexual Health · Specialty Oral Solutions | Forte/TriShotMAX | Apomorphine / Sildenafil / Tadalafil | 20-pack | $78.00 | $78.00 | $78.00 |
| Hair Care | Beard Growth Combo | Bimatoprost / Minoxidil / Tretinoin with Argan Oil (Beard) | 30ml | $47.00 | $47.00 | $46.00 |
| Hair Care | 7 In One Super Combo | Ascorbic Acid / Biotin / Dutasteride / Folic Acid / Minoxidil / Vitamin D3 / Zinc | 30-pack | $42.00 | $42.00 | $41.00 |
| Hair Care | Finasteride Men's Hair Combo | Finasteride / Minoxidil / Vitamin D3 / Zinc | 30-pack | $46.00 | $46.00 | $45.00 |
| Hair Care | 7 In One Super Combo | Ascorbic Acid / Biotin / Folic Acid / Minoxidil / Spironolactone / Vitamin D3 / Zinc | 30-pack | $42.00 | $42.00 | $41.00 |
| Hair Care | Women's 4-Ingredient Topical | Latanoprost / Minoxidil / Spironolactone / Tretinoin | 30ml | $54.00 | $54.00 | $53.00 |
| Hair Care | Men's 4-Ingredient Topical | Finasteride / Latanoprost / Minoxidil / Tretinoin | 30ml | $54.00 | $54.00 | $53.00 |
| Women's Sexual Health | Desira | Oxytocin / Bremelanotide | 5 tablets | $41.20 | $41.20 | $39.20 |
| Women's Sexual Health | Desira | Oxytocin / Bremelanotide | 10 tablets | $57.45 | $57.45 | $55.45 |
| Women's Sexual Health | Desira | Oxytocin / Bremelanotide | 15 tablets | $76.20 | $76.20 | $74.20 |
| Women's Sexual Health | Desira | Oxytocin / Bremelanotide | 20 tablets | $84.95 | $84.95 | $82.95 |
| Hormone Therapy · HRT | Daily Application · High Dose | Estradiol / Progesterone | 45 g | $72.00 | $72.00 | $68.00 |

### Notes from the Rimo sheet

- All prices are per unit and include shipping (2 Day Air), syringe kit, and pharmacy fees.
- Pricing is Rimo standard rate.
- Compounded medications are dispensed only against a valid prescription from a licensed provider.
- Availability by state follows the dispensing pharmacy's active licensure.
- Forte/TriShotMAX 20-pack shows $78 at Enterprise T1 on the source sheet, which breaks the $2 T1 discount pattern of the other packs. Kept as printed; confirm with Rimo.

## Orbit (current)

Source: `sources/orbit-pharmacy-pricing.csv`, the myorbit catalog export. One price per item, no tiers. The pharmacy code is Orbit's fulfilling pharmacy.

| Category | Items | Of which bundles |
|---|---:|---:|
| Weight Loss | 185 | 61 |
| Hormone Therapy | 122 | 0 |
| Wellness & Longevity | 107 | 4 |
| Sexual Health | 34 | 0 |
| Skin & Hair | 22 | 0 |
| Peptides | 22 | 0 |
| Recovery & Performance | 18 | 0 |
| Mental Health | 14 | 0 |
| Addiction | 2 | 0 |

| Pharmacy code | Items | What it carries |
|---|---:|---|
| P | 254 | Broad compounding catalog: HRT capsules/creams, ED tablets and troches, ODT GLP-1s, 503B vials |
| R | 73 | DMP-branded vials: semaglutide/tirzepatide + B12, NAD+, peptides |
| S | 72 | Step-dosed GLP-1 vials (+pyridoxine or +B12), peptides, NAD+ |
| G | 64 | Plain semaglutide/tirzepatide by mL, high-concentration peptides |
| V | 63 | Branded combos: glycine/B12 GLP-1s, Olympus, hair and skin lines |

## Adding a vendor

Add the raw sheet under `sources/`, normalize it in `build.py` (one CSV and JSON per vendor), add matched rows to the head-to-head, and rerun `python3 build.py`. Keep prices as the all-in per-unit number so vendors compare on the same basis.
