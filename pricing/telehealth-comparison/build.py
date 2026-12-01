import csv, json, os
from collections import OrderedDict

OUT = os.path.dirname(os.path.abspath(__file__))
os.makedirs(OUT, exist_ok=True)

VENDOR = "Rimo Health"
SOURCE = "Tiered Rimo Enterprise Pricing (Rimo T1 Enterprise) — Tiered Client Price Sheet, 2 Day Air"
TIERS = OrderedDict([
    ("growth",        {"label": "Growth",        "commitment": "$2,500/mo"}),
    ("enterprise",    {"label": "Enterprise",    "commitment": "$5,000/mo"}),
    ("enterprise_t1", {"label": "Enterprise T1", "commitment": "Upfront deposit"}),
])

# section, category, protocol, medication, form, strength, dosing, supply, growth, enterprise, enterprise_t1
R = []
def add(section, category, protocol, med, form, strength, dosing, supply, g, e, t):
    R.append(dict(vendor=VENDOR, section=section, category=category, protocol=protocol,
                  medication=med, form=form, strength=strength, dosing=dosing, supply=supply,
                  growth=g, enterprise=e, enterprise_t1=t))

S = "GLP-1 Injectables"
for p, d, g, e, t in [
    ("Step 1 / Microdose", "Up to 0.25 mg weekly", 55, 53, 39),
    ("Step 2", "Up to 0.5 mg weekly", 60, 58, 52),
    ("Step 3", "Up to 1 mg weekly", 64, 61, 57),
    ("Step 4", "Up to 1.7 mg weekly", 76, 72, 62),
    ("Step 5", "Up to 2.4 mg weekly", 84, 80, 67),
]:
    add(S, "Weight Loss", p, "Semaglutide + Glycine", "Injectable",
        "1 / 1 mg/mL" if p.startswith("Step 1") else "2.5 / 5 mg/mL", d, "1 vial", g, e, t)
for p, d, g, e, t in [
    ("Step 1 / Microdose", "Up to 2.5 mg weekly", 92, 72, 52),
    ("Step 2", "Up to 5 mg weekly", 119, 77, 57),
    ("Step 3", "Up to 7.5 mg weekly", 158, 97, 67),
    ("Step 4", "Up to 10 mg weekly", 186, 117, 72),
    ("Step 5", "Up to 12.5 mg weekly", 208, 157, 92),
    ("Step 6", "Up to 15 mg weekly", 226, 157, 92),
]:
    add(S, "Weight Loss", p, "Tirzepatide + Glycine", "Injectable", "10 / 5 mg/mL", d, "1 vial", g, e, t)

S = "GLP-1 Orals · Rapid-Dissolve Tablets"
for p, mg, g, e, t in [
    ("Step 1 / Microdose", 4, 84.52, 80, 70),
    ("Step 2", 6, 97.40, 84, 78),
    ("Step 3 (Maintain)", 12, 136.23, 110, 98),
    ("Step 4 Extreme", 24, 218, 170, 150),
]:
    add(S, "Weight Loss", p, f"Semaglutide {mg} mg / Pyridoxine 10 mg", "Tablet – RDT", f"{mg} mg", f"{mg} mg daily", "28 tablets", g, e, t)
for p, mg, g, e, t in [
    ("Low Dose · Step 1 / Microdose", 3, 132.96, 89, 74),
    ("Step 2", 4, 142.20, 95, 78),
    ("Step 3", 5, 151.72, 111, 82),
    ("Step 4", 6, 165, 120, 85),
    ("High Dose · Step 5", 10, 200, 150, 102),
    ("High Dose · Step 6", 20, 215, 170, 152),
]:
    add(S, "Weight Loss", p, "Tirzepatide", "Tablet – RDT", f"{mg} mg", f"{mg} mg daily", "28 tablets", g, e, t)

S = "Peptide Therapy (New)"
add(S, "Peptide Therapy", "BPC-157", "BPC-157", "Injectable", "3mg/1ml", "Daily", "Vial", 75, 73, 69)
add(S, "Peptide Therapy", "MOTS-C", "MOTS-C", "Injectable", "2mg/1ml", "Daily", "Vial", 75, 73, 69)
add(S, "Peptide Therapy", "TB-500", "TB-500", "Injectable", "10mg/3ml", "Daily", "Vial", 75, 73, 69)
add(S, "Peptide Therapy", "Anti-Aging Injection", "Sermorelin High Dose", "Injectable", "9 mg", "", "9 mL", 90, 75, 65)
add(S, "Peptide Therapy", "Anti-Aging Injection", "Glutathione", "Injectable", "2,000 mg", "", "30", 80, 75, 65)
add(S, "Peptide Therapy", "Anti-Aging Injection", "NAD+ 100 mg/mL", "Injectable", "1,000 mg", "", "30", 95, 85, 65)
add(S, "Peptide Therapy", "Anti-Aging", "NAD+ 200 mg (Nasal Spray)", "Nasal Spray", "200 mg", "", "30", 105, 100, 95)
add(S, "Peptide Therapy", "Anti-Aging Injection", "MIC B12", "Injectable", "10ml", "", "30", 60, 60, 50)
add(S, "Peptide Therapy", "Clear Skin Cream", "GHK-CU Face Cream", "Topical Cream", "30 g", "Topical", "1 Jar", 120, 100, 70)

S = "Men's Sexual Health · ODT"
def odt(protocol, med, strength, prices, t1=None):
    for qty, price in zip((6, 12, 18), prices):
        add(S, "Sexual Health – Male", protocol, med, "ODT", strength, "PRN", f"{qty} tablets", price, price, price)
odt("Generic", "Sildenafil 50 mg (generic Viagra)", "50 mg", (13.40, 14.30, 15.20))
odt("Generic", "Sildenafil 100 mg (generic Viagra)", "100 mg", (13.58, 14.66, 15.74))
odt("Generic", "Tadalafil 20 mg (generic Cialis)", "20 mg", (13.28, 14.06, 14.84))
odt("Overdrive", "Tadalafil 20 mg / Pycnogenol 25 mg", "45 mg", (22.02, 29.04, 36.06))
odt("Drive", "Sildenafil 80 mg / Pycnogenol 50 mg", "130 mg", (21, 27, 33))
odt("Overdrive Plus", "Tadalafil 20 mg / Bremelanotide 5 mg / Pycnogenol 25 mg", "50 mg", (36, 57, 78))
odt("Drive Plus", "Sildenafil 80 mg / Bremelanotide 10 mg / Pycnogenol 50 mg", "140 mg", (54, 93, 132))
odt("Mach 1", "Tadalafil 20 mg / Sildenafil 70 mg", "90 mg", (40.98, 66.96, 92.94))
odt("Ignite4", "Tadalafil 20 mg / Sildenafil 70 mg / Apomorphine 4 mg", "94 mg", (56, 92, 128))
add(S, "Sexual Health – Male", "Cruise Control", "Tadalafil 5 mg / NMN 50 mg", "ODT", "55 mg", "Daily", "30 tablets", 54.90, 54.90, 54.90)
add(S, "Sexual Health – Male", "Epic Chew", "Tadalafil 5 mg / Vardenafil 5 mg / Vit D3 200 IU / Vit K2 1 mg", "Gum", "~11 mg + vitamins", "Daily", "30 pieces", 30, 30, 30)

S = "Men's Sexual Health · Specialty Oral Solutions"
def sol(protocol, med, ge, t1):
    for qty, a, b in zip((5, 10, 15, 20), ge, t1):
        add(S, "Sexual Health – Male", protocol, med, "Oral Solution", "2 mL", "PRN", f"{qty}-pack", a, a, b)
sol("Quatro", "Apomorphine / Sildenafil / Tadalafil / Vardenafil", (37, 48, 59, 72), (35, 46, 57, 70))
sol("QuatroMAX", "Apomorphine / Sildenafil / Tadalafil / Vardenafil", (43, 54, 65, 78), (41, 52, 63, 76))
sol("Forte/TriShot", "Apomorphine / Sildenafil / Tadalafil", (37, 48, 59, 72), (35, 46, 57, 70))
sol("Forte/TriShotMAX", "Apomorphine / Sildenafil / Tadalafil", (43, 54, 65, 78), (41, 52, 63, 78))  # 20-pack T1 = $78 as printed

S = "Hair Care"
add(S, "Hair Care - Men", "Beard Growth Combo", "Bimatoprost / Minoxidil / Tretinoin with Argan Oil (Beard)", "Solution", "0.03/7/0.0125%", "Daily", "30ml", 47, 47, 46)
add(S, "Hair Care - Men", "7 In One Super Combo", "Ascorbic Acid / Biotin / Dutasteride / Folic Acid / Minoxidil / Vitamin D3 / Zinc", "Capsule", "100/2.5/0.5MG/400MCG/1.25MG/2,000IU/15MG", "Daily", "30-pack", 42, 42, 41)
add(S, "Hair Care - Men", "Finasteride Men's Hair Combo", "Finasteride / Minoxidil / Vitamin D3 / Zinc", "Capsule", "1/1.25MG/2,000IU/15MG", "Daily", "30-pack", 46, 46, 45)
add(S, "Hair Care - Woman", "7 In One Super Combo", "Ascorbic Acid / Biotin / Folic Acid / Minoxidil / Spironolactone / Vitamin D3 / Zinc", "Capsule", "100/2.5MG/400MCG/1.25/25MG/2,000IU/15MG", "Daily", "30-pack", 42, 42, 41)
add(S, "Hair Care - Woman", "Women's 4-Ingredient Topical", "Latanoprost / Minoxidil / Spironolactone / Tretinoin", "Solution", "0.05/7/0.25/0.0125%", "Daily", "30ml", 54, 54, 53)
add(S, "Hair Care - Men", "Men's 4-Ingredient Topical", "Finasteride / Latanoprost / Minoxidil / Tretinoin", "Solution", "0.1/0.05/6/0.0125%", "Daily", "30ml", 54, 54, 53)

S = "Women's Sexual Health"
for qty, a, b in zip((5, 10, 15, 20), (41.20, 57.45, 76.20, 84.95), (39.20, 55.45, 74.20, 82.95)):
    add(S, "Sexual Health – Female", "Desira", "Oxytocin / Bremelanotide", "ODT", "40 IU / 2 mg", "PRN", f"{qty} tablets", a, a, b)

S = "Hormone Therapy · HRT"
add(S, "HRT", "Daily Application · High Dose", "Estradiol / Progesterone", "Topical Cream", "1 / 100 mg per g", "Daily", "45 g", 72, 72, 68)

NOTES = [
    "All prices are per unit and include shipping (2 Day Air), syringe kit, and pharmacy fees.",
    "Pricing is Rimo standard rate.",
    "Compounded medications are dispensed only against a valid prescription from a licensed provider.",
    "Availability by state follows the dispensing pharmacy's active licensure.",
]

# ---- CSV
cols = ["vendor","section","category","protocol","medication","form","strength","dosing","supply",
        "growth","enterprise","enterprise_t1","enterprise_t1_vs_growth_pct"]
def pct(a, b):
    return round((a - b) / a * 100, 1) if a else 0
with open(f"{OUT}/rimo-health.csv", "w", newline="") as f:
    w = csv.DictWriter(f, fieldnames=cols)
    w.writeheader()
    for r in R:
        row = dict(r); row["enterprise_t1_vs_growth_pct"] = pct(r["growth"], r["enterprise_t1"])
        w.writerow(row)

# ---- JSON
with open(f"{OUT}/rimo-health.json", "w") as f:
    json.dump({"vendor": VENDOR, "source": SOURCE, "shipping": "2 Day Air", "currency": "USD",
               "tiers": TIERS, "notes": NOTES, "items": R}, f, indent=2)


# =====================================================================
# ORBIT (current vendor) — normalize the raw catalog export
# =====================================================================
ORBIT = "Orbit"
orbit_rows = []
with open(f"{OUT}/sources/orbit-pharmacy-pricing.csv", newline="") as f:
    for r in csv.DictReader(f):
        if not r.get("Product") or not r.get("Price (USD)"):
            continue
        orbit_rows.append(dict(vendor=ORBIT, section=r["Category"], pharmacy=r["Pharmacy"],
                               product=r["Product"].strip(), price=float(r["Price (USD)"]), unit=r["Unit"],
                               bundle="Bundle" in r["Product"]))
with open(f"{OUT}/orbit.csv", "w", newline="") as f:
    w = csv.DictWriter(f, fieldnames=["vendor","section","pharmacy","product","price","unit","bundle"])
    w.writeheader(); w.writerows(orbit_rows)
with open(f"{OUT}/orbit.json", "w") as f:
    json.dump({"vendor": ORBIT, "source": "myorbit pharmacy pricing export (sources/orbit-pharmacy-pricing.csv)",
               "currency": "USD", "tiers": None,
               "notes": ["Single price per item, no volume tiers.",
                         "Pharmacy column is Orbit's fulfilling-pharmacy code (P, R, S, G, V).",
                         "Export does not state whether shipping, syringe kits or pharmacy fees are included."],
               "items": orbit_rows}, f, indent=2)
OP = {r["product"]: r for r in orbit_rows}
def op(name):
    r = OP[name]; return r["price"], f'{name} [{r["pharmacy"]}]'

# =====================================================================
# HEAD-TO-HEAD: Rimo line item vs best matching Orbit item, same basis
# =====================================================================
def rimo(med, protocol=None, supply=None, form=None):
    for r in R:
        if r["medication"] == med and (protocol is None or r["protocol"] == protocol) \
           and (supply is None or r["supply"] == supply) and (form is None or r["form"] == form):
            return r
    raise KeyError((med, protocol, supply))

H = []  # group, item, basis, rimo row, rimo divisor, orbit price, orbit label, orbit divisor, note
def h(group, item, basis, rr, orbit_name, rdiv=1, odiv=1, note=""):
    o, lab = op(orbit_name)
    H.append(dict(group=group, item=item, basis=basis,
                  rimo_growth=round(rr["growth"]/rdiv, 2), rimo_enterprise=round(rr["enterprise"]/rdiv, 2),
                  rimo_t1=round(rr["enterprise_t1"]/rdiv, 2), orbit=round(o/odiv, 2), orbit_item=lab, note=note,
                  rimo_item=f"{rr['medication']} · {rr['protocol']} · {rr['supply']}",
                  rimo_pack_growth=rr["growth"], rimo_pack_enterprise=rr["enterprise"], rimo_pack_t1=rr["enterprise_t1"],
                  rimo_units=rdiv, orbit_pack=o, orbit_units=odiv, orbit_pharmacy=OP[orbit_name]["pharmacy"], orbit_product=orbit_name))

G = "GLP-1 injectables (4-week vial at step dose)"
for step, dose, orb in [("Step 1 / Microdose","0.25 mg/wk","Semaglutide/Pyridoxine 0.25mg/0.5mg/0.5mL"),
                        ("Step 2","0.5 mg/wk","Semaglutide/Pyridoxine 0.5mg/0.5mg/0.5mL"),
                        ("Step 3","1 mg/wk","Semaglutide/Pyridoxine 1mg/1mg/0.5mL"),
                        ("Step 4","1.7 mg/wk","Semaglutide/Pyridoxine 1.7mg/1mg/0.5mL"),
                        ("Step 5","2.4 mg/wk","Semaglutide/Pyridoxine 2.5mg/1mg/0.5ml (2ml)")]:
    h(G, f"Semaglutide {dose}", "per 4-wk vial", rimo("Semaglutide + Glycine", step), orb,
      note="Rimo = sema+glycine; Orbit = sema+pyridoxine (B6). Orbit step 5 vial is 2.5 mg/wk.")
for step, dose, orb in [("Step 1 / Microdose","2.5 mg/wk","Tirzepatide/Pyridoxine 2.5mg/1mg/0.5ml"),
                        ("Step 2","5 mg/wk","Tirzepatide/Pyridoxine 5mg/1mg/0.5ml"),
                        ("Step 3","7.5 mg/wk","Tirzepatide/Pyridoxine 7.5mg/1mg/0.5ml"),
                        ("Step 4","10 mg/wk","Tirzepatide/Pyridoxine 10mg/1mg/0.5ml"),
                        ("Step 5","12.5 mg/wk","Tirzepatide/Pyridoxine 12.5mg/1mg/0.5ml"),
                        ("Step 6","15 mg/wk","Tirzepatide/Pyridoxine 15mg/1mg/0.5ml (2ml)")]:
    h(G, f"Tirzepatide {dose}", "per 4-wk vial", rimo("Tirzepatide + Glycine", step), orb,
      note="Rimo = tirz+glycine; Orbit = tirz+pyridoxine. Orbit G-pharmacy plain tirzepatide by mg is never cheaper than these.")

G = "GLP-1 orals (per pack)"
h(G, "Semaglutide RDT 4 mg vs Orbit 2 mg", "per pack", rimo("Semaglutide 4 mg / Pyridoxine 10 mg"), "Semaglutide 2mg ODT Tablet", note="Nearest strength; Orbit has no 4 mg.")
h(G, "Semaglutide RDT 6 mg", "per pack (Rimo 28 tabs; Orbit pack size not stated)", rimo("Semaglutide 6 mg / Pyridoxine 10 mg"), "Semaglutide 6mg ODT Tablet")
h(G, "Semaglutide RDT 12 mg vs Orbit 10 mg", "per pack", rimo("Semaglutide 12 mg / Pyridoxine 10 mg"), "Semaglutide 10mg ODT Tablet", note="Nearest strength; Orbit has no 12 mg.")
h(G, "Tirzepatide RDT 4 mg", "per pack", rimo("Tirzepatide", "Step 2", form="Tablet – RDT"), "Tirzepatide 4mg ODT Tablet")
h(G, "Tirzepatide RDT 6 mg vs Orbit 8 mg", "per pack", rimo("Tirzepatide", "Step 4", form="Tablet – RDT"), "Tirzepatide 8mg ODT Tablet", note="Nearest strength.")
h(G, "Tirzepatide RDT 10 mg", "per pack", rimo("Tirzepatide", "High Dose · Step 5", form="Tablet – RDT"), "Tirzepatide 10mg ODT Tablet")
h(G, "Tirzepatide RDT 20 mg", "per pack", rimo("Tirzepatide", "High Dose · Step 6", form="Tablet – RDT"), "Tirzepatide 20mg ODT Tablet")

G = "Peptides and anti-aging (per vial / unit)"
h(G, "BPC-157 3 mg/mL", "per vial", rimo("BPC-157"), "BPC-157 3mg/1ml 5ml", note="Rimo vial volume not stated; Orbit is 5 mL.")
h(G, "MOTS-C 2 mg/mL", "per vial", rimo("MOTS-C"), "DMP- MOTS-C 2mg/mL", note="Rimo vial volume not stated.")
h(G, "TB-500 10 mg/3 mL", "per vial", rimo("TB-500"), "TB-500 10mg/3ml")
h(G, "Sermorelin 9 mg", "per vial", rimo("Sermorelin High Dose"), "Sermorelin(503B) - 9mg vial (0.9mg/ml x 10ml vial) - (IM or SQ)")
h(G, "Glutathione 2,000 mg", "per vial", rimo("Glutathione"), "GLUTATHIONE 200MG/ML 10ml Vial")
h(G, "NAD+ 1,000 mg injectable", "per vial", rimo("NAD+ 100 mg/mL"), "NAD+ Solution 200mg/1.0ml (5ml)", note="Orbit is 200 mg/mL x 5 mL = 1,000 mg; S-pharmacy 100 mg/mL x 10 mL is $84.")
h(G, "MIC B12 10 mL", "per vial", rimo("MIC B12"), "MICC (METHIONINE/INOSITOL/CHOLINE CHLORIDE/CYANOCOBALAMIN) 25MG/50MG/50MG/330MCG/ML 10ML VIAL")
h(G, "GHK-Cu face cream 30 g", "per jar", rimo("GHK-CU Face Cream"), "GHK-Cu - 2mg/gm Cream 30gm")

G = "Men's sexual health (per tablet)"
h(G, "Sildenafil 50 mg", "per tab (Rimo 18-pack ODT; Orbit plain tablet)", rimo("Sildenafil 50 mg (generic Viagra)", supply="18 tablets"), "Sildenafil - 50mg - Tablet", rdiv=18)
h(G, "Sildenafil 100 mg", "per tab (Rimo 18-pack ODT; Orbit plain tablet)", rimo("Sildenafil 100 mg (generic Viagra)", supply="18 tablets"), "Sildenafil - 100mg - Tablet", rdiv=18)
h(G, "Tadalafil 20 mg", "per tab (Rimo 18-pack ODT; Orbit plain tablet)", rimo("Tadalafil 20 mg (generic Cialis)", supply="18 tablets"), "Tadalafil - 20mg - Tablet", rdiv=18, note="Orbit tadalafil 20 mg troche is $1.80.")
h(G, "Tadalafil 20 + Sildenafil 70 (Mach 1)", "per tab (Rimo 18-pack)", rimo("Tadalafil 20 mg / Sildenafil 70 mg", supply="18 tablets"), "Sildenafil 110mg/Tadalafil 20mg Oral Dissolvable Troche", rdiv=18, note="Orbit troche is sildenafil 110 mg.")
h(G, "Tad 20 + Sil 70 + Apomorphine 4 (Ignite4)", "per tab (Rimo 18-pack)", rimo("Tadalafil 20 mg / Sildenafil 70 mg / Apomorphine 4 mg", supply="18 tablets"), "Sildenafil 110mg/Tadalafil 20mg/Apomorphine 2mg Oral Dissolvable Tablet", rdiv=18, note="Orbit is sil 110 / apo 2 mg.")
h(G, "Tadalafil 5 mg daily (Cruise Control)", "per tab (Rimo 30-pack incl. NMN)", rimo("Tadalafil 5 mg / NMN 50 mg"), "Tadalafil - 5mg - Tablet", rdiv=30, note="Orbit is plain tadalafil, no NMN.")

G = "Women's sexual health (per tablet)"
h(G, "Oxytocin 40 IU / Bremelanotide 2 mg (Desira)", "per tab (Rimo 20-pack; Orbit 30-pack)", rimo("Oxytocin / Bremelanotide", supply="20 tablets"), "Olympus Max (Bremelanotide/Oxytocin) 2MG/40IU 30 each", rdiv=20, odiv=30)

h(G, "Oxytocin 40 IU / Bremelanotide 2 mg (Desira) 5-pack", "per tab (Rimo 5-pack; Orbit 30-pack)", rimo("Oxytocin / Bremelanotide", supply="5 tablets"), "Olympus Max (Bremelanotide/Oxytocin) 2MG/40IU 30 each", rdiv=5, odiv=30, note="Rimo small pack vs Orbit 30-count.")
h(G, "Apomorphine/Sildenafil/Tadalafil/Vardenafil (Quatro 20-pack vs Orbit VAST)", "per dose (Orbit VAST assumed 30-count, no sildenafil)", rimo("Apomorphine / Sildenafil / Tadalafil / Vardenafil", "Quatro", supply="20-pack"), "VAST (Apomorphine HCl/Tadalafil/Vardenafil) 3/20/15MG", rdiv=20, odiv=30, note="Orbit VAST unit is 'each' with no count; 30 assumed. Formulations differ.")
G = "Hair care (per unit)"
h(G, "Men's finasteride/minoxidil capsules 30-pack", "per 30-pack", rimo("Finasteride / Minoxidil / Vitamin D3 / Zinc"), "CEDAR (BIOTIN/FINASTERIDE/MINOXIDIL) 5/1/2.5 mg", note="Orbit unit says 'each'; assumed 30-count.")
h(G, "Men's dutasteride/minoxidil capsules 30-pack", "per 30-pack", rimo("Ascorbic Acid / Biotin / Dutasteride / Folic Acid / Minoxidil / Vitamin D3 / Zinc"), "IVY (Dutasteride/Minoxidil w/Biotin) 1mg/0.4mg/5mg", note="Orbit unit says 'each'; assumed 30-count.")
h(G, "Women's minoxidil/spironolactone capsules 30-pack", "per 30-pack", rimo("Ascorbic Acid / Biotin / Folic Acid / Minoxidil / Spironolactone / Vitamin D3 / Zinc"), "Willow (Minoxidil/Spironolactone w/Biotin) 1/60MG", note="Orbit unit says 'each'; assumed 30-count.")
h(G, "Men's 4-ingredient topical (Rimo 30 mL vs Orbit RAVEN 50 mL)", "per bottle", rimo("Finasteride / Latanoprost / Minoxidil / Tretinoin"), "RAVEN (FINASTERIDE/FLUOCINOLONE ACETONIDE/MINOXIDIL/TRETINOIN w/VITAMIN E) 0.25/0.01/5/0.01% 50 ml", note="Different actives (Orbit swaps latanoprost for fluocinolone) and bottle size.")

h(G, "Women's 4-ingredient topical (Rimo 30 mL vs Orbit scalp solution 50 mL)", "per bottle", rimo("Latanoprost / Minoxidil / Spironolactone / Tretinoin"), "WOMENS SCALP SOL S (AZELAIC ACID/ESTRADIOL/LIOTHYRONINE/PROGESTERONE) mL 50 mL", note="Different actives entirely; closest women's scalp product Orbit carries.")
G = "HRT (per unit)"
h(G, "Estradiol/Progesterone cream (Rimo 45 g combined vs Orbit 30 g estradiol cream only)", "per tube", rimo("Estradiol / Progesterone"), "Estradiol 1mg/mL HRT Cream", note="Orbit sells estradiol and progesterone creams separately at $44.16 each (30 g).")

with open(f"{OUT}/rimo-vs-orbit.csv", "w", newline="") as f:
    cols = ["group","item","basis","rimo_item","rimo_pack_growth","rimo_pack_enterprise","rimo_pack_t1","rimo_units",
            "orbit_product","orbit_pharmacy","orbit_pack","orbit_units",
            "rimo_growth","rimo_enterprise","rimo_t1","orbit","orbit_item","t1_vs_orbit_pct","note"]
    w = csv.DictWriter(f, fieldnames=cols); w.writeheader()
    for x in H:
        y = dict(x); y["t1_vs_orbit_pct"] = round((x["rimo_t1"] - x["orbit"]) / x["orbit"] * 100, 1); w.writerow(y)

# =====================================================================
# README
# =====================================================================
def money(x): return f"${x:,.2f}"
def delta(rimo_v, orbit_v):
    d = (rimo_v - orbit_v) / orbit_v * 100
    return ("+" if d > 0 else "") + f"{d:.0f}%"
L = []
L.append("# Telehealth Pricing Comparison\n")
L.append("Vendor price sheets normalized into one format so telehealth suppliers can be compared line by line. "
         "Orbit is the current vendor. Rimo Health is the candidate. Regenerate everything with `python3 build.py`.\n")
L.append("| Vendor | Role | Files | Items | Pricing model | Shipping/fees | Added |\n|---|---|---|---|---|---|---|")
L.append(f"| Orbit | Current | `orbit.csv` / `orbit.json` | {len(orbit_rows)} | One price per item, 5 pharmacy codes | Not stated in export | 2026-12-01 |")
L.append(f"| Rimo Health | Candidate | `rimo-health.csv` / `rimo-health.json` | {len(R)} | 3 tiers by monthly commitment | 2 Day Air, kit and fees included | 2026-12-01 |\n")

L.append("## Rimo vs Orbit: head to head\n")
L.append("Matched line items only, on the same basis. Full detail in `rimo-vs-orbit.csv`. Positive delta means Rimo costs more than Orbit at that tier.\n")
wins = {"growth":0, "enterprise":0, "enterprise_t1":0}
for x in H:
    for k, v in (("growth", x["rimo_growth"]), ("enterprise", x["rimo_enterprise"]), ("enterprise_t1", x["rimo_t1"])):
        if v < x["orbit"]: wins[k] += 1
L.append(f"| | Rimo Growth | Rimo Enterprise | Rimo Enterprise T1 |\n|---|---:|---:|---:|")
L.append(f"| Matched items where Rimo beats Orbit (of {len(H)}) | {wins['growth']} | {wins['enterprise']} | {wins['enterprise_t1']} |\n")

groups = OrderedDict()
for x in H: groups.setdefault(x["group"], []).append(x)
for g, xs in groups.items():
    L.append(f"### {g}\n")
    L.append("| Item | Orbit (current) | Rimo Growth | Rimo Enterprise | Rimo T1 | T1 vs Orbit | Orbit item matched |\n|---|---:|---:|---:|---:|---:|---|")
    for x in xs:
        L.append(f"| {x['item']} | {money(x['orbit'])} | {money(x['rimo_growth'])} | {money(x['rimo_enterprise'])} | "
                 f"**{money(x['rimo_t1'])}** | {delta(x['rimo_t1'], x['orbit'])} | {x['orbit_item']} |")
    notes = sorted({x["note"] for x in xs if x["note"]})
    if notes:
        L.append("")
        for n in notes: L.append(f"- {n}")
    L.append("")

L.append("### Takeaways\n")
L.append("- **Semaglutide injectables:** Orbit is cheaper than every Rimo tier at every step. Rimo T1 is closest at the top step.")
L.append("- **Tirzepatide injectables:** Rimo T1 is cheaper than Orbit from step 2 up and the gap widens with dose (about 39% less at 15 mg/wk). Rimo Growth is more expensive than Orbit at every step.")
L.append("- **GLP-1 orals:** Rimo is far cheaper at every tier, but Orbit's ODT pack size is not stated in the export, so confirm before relying on this.")
L.append("- **Peptides:** Rimo T1 beats Orbit on BPC-157, MOTS-C, TB-500, sermorelin and NAD+. Orbit is cheaper on glutathione and MIC B12.")
L.append("- **Men's ED:** generics are a wash. On combination troches Orbit is roughly half the per-tablet price, though Rimo's are ODTs with different strengths.")
L.append("- **Hair, HRT, women's sexual health:** mostly within a few dollars; formulations differ enough that these are approximate.")
L.append("")
L.append("### Assumptions to confirm\n")
L.append("- Rimo's weight-loss \"1 vial\" is treated as a 4-week supply at the step's maximum weekly dose. The sheet's vial concentrations imply this but do not state vial volume.")
L.append("- Rimo prices include 2 Day Air shipping, syringe kit and pharmacy fees. The Orbit export does not say what its prices include, so Orbit's landed cost may be higher than shown.")
L.append("- Orbit \"per pack\" ODT prices have no stated pack size. Orbit capsule products marked \"each\" are assumed to be 30-count.")
L.append("- Where Orbit sells the same molecule from several pharmacies, the cheapest matching option was used.")
L.append("")

L.append("## Rimo Health\n")
L.append("Source: " + SOURCE + ".\n")
L.append("| Tier | Commitment |\n|---|---|")
for k, v in TIERS.items(): L.append(f"| {v['label']} | {v['commitment']} |")
L.append("")
L.append("Tier discounts are concentrated in weight loss and peptides. Sexual health ODTs, hair care and most specialty oral solutions are flat or within a couple of dollars across tiers.\n")
L.append("| Section | Items | Avg Growth | Avg Enterprise | Avg Enterprise T1 | T1 saving vs Growth |\n|---|---:|---:|---:|---:|---:|")
sections = OrderedDict()
for r in R: sections.setdefault(r["section"], []).append(r)
for s, rows in sections.items():
    g = sum(r["growth"] for r in rows)/len(rows); e = sum(r["enterprise"] for r in rows)/len(rows); t = sum(r["enterprise_t1"] for r in rows)/len(rows)
    L.append(f"| {s} | {len(rows)} | {money(g)} | {money(e)} | {money(t)} | {pct(g, t):.1f}% |")
L.append("")
L.append("### Weight loss: price per unit by tier\n")
L.append("| Medication | Form | Step | Dose | Supply | Growth | Enterprise | Enterprise T1 | T1 vs Growth |\n|---|---|---|---|---|---:|---:|---:|---:|")
for r in R:
    if r["category"] == "Weight Loss":
        L.append(f"| {r['medication']} | {r['form']} | {r['protocol']} | {r['dosing']} | {r['supply']} | {money(r['growth'])} | {money(r['enterprise'])} | {money(r['enterprise_t1'])} | -{pct(r['growth'], r['enterprise_t1']):.0f}% |")
L.append("")
L.append("### Peptides and anti-aging\n")
L.append("| Medication | Form | Strength | Supply | Growth | Enterprise | Enterprise T1 | T1 vs Growth |\n|---|---|---|---|---:|---:|---:|---:|")
for r in R:
    if r["section"].startswith("Peptide"):
        L.append(f"| {r['medication']} | {r['form']} | {r['strength']} | {r['supply']} | {money(r['growth'])} | {money(r['enterprise'])} | {money(r['enterprise_t1'])} | -{pct(r['growth'], r['enterprise_t1']):.0f}% |")
L.append("")
L.append("### Everything else (flat or near-flat across tiers)\n")
L.append("| Section | Protocol | Medication | Supply | Growth | Enterprise | Enterprise T1 |\n|---|---|---|---|---:|---:|---:|")
for r in R:
    if r["category"] != "Weight Loss" and not r["section"].startswith("Peptide"):
        L.append(f"| {r['section']} | {r['protocol']} | {r['medication']} | {r['supply']} | {money(r['growth'])} | {money(r['enterprise'])} | {money(r['enterprise_t1'])} |")
L.append("")
L.append("### Notes from the Rimo sheet\n")
for n in NOTES: L.append(f"- {n}")
L.append("- Forte/TriShotMAX 20-pack shows $78 at Enterprise T1 on the source sheet, which breaks the $2 T1 discount pattern of the other packs. Kept as printed; confirm with Rimo.")
L.append("")

L.append("## Orbit (current)\n")
L.append("Source: `sources/orbit-pharmacy-pricing.csv`, the myorbit catalog export. One price per item, no tiers. "
         "The pharmacy code is Orbit's fulfilling pharmacy.\n")
L.append("| Category | Items | Of which bundles |\n|---|---:|---:|")
oc = OrderedDict()
for r in orbit_rows: oc.setdefault(r["section"], []).append(r)
for s, rows in sorted(oc.items(), key=lambda kv: -len(kv[1])):
    L.append(f"| {s} | {len(rows)} | {sum(1 for r in rows if r['bundle'])} |")
L.append("")
L.append("| Pharmacy code | Items | What it carries |\n|---|---:|---|")
desc = {"P": "Broad compounding catalog: HRT capsules/creams, ED tablets and troches, ODT GLP-1s, 503B vials",
        "R": "DMP-branded vials: semaglutide/tirzepatide + B12, NAD+, peptides",
        "S": "Step-dosed GLP-1 vials (+pyridoxine or +B12), peptides, NAD+",
        "G": "Plain semaglutide/tirzepatide by mL, high-concentration peptides",
        "V": "Branded combos: glycine/B12 GLP-1s, Olympus, hair and skin lines"}
for code in "PRSGV":
    L.append(f"| {code} | {sum(1 for r in orbit_rows if r['pharmacy']==code)} | {desc[code]} |")
L.append("")
L.append("## Adding a vendor\n")
L.append("Add the raw sheet under `sources/`, normalize it in `build.py` (one CSV and JSON per vendor), add matched rows to the head-to-head, and rerun `python3 build.py`. "
         "Keep prices as the all-in per-unit number so vendors compare on the same basis.\n")
with open(f"{OUT}/README.md", "w") as f: f.write("\n".join(L))
print(len(R), "Rimo items;", len(orbit_rows), "Orbit items;", len(H), "matched rows")
