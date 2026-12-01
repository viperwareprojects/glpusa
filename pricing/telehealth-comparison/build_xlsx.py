"""Build telehealth-pricing-comparison.xlsx from the CSVs in this folder. Run build.py first."""
import csv, os
from collections import OrderedDict
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from openpyxl.comments import Comment
from openpyxl.formatting.rule import CellIsRule, FormulaRule

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "telehealth-pricing-comparison.xlsx")
F = "Arial"
def font(**k): k.setdefault("name", F); return Font(**k)
HDR = font(bold=True, color="FFFFFF"); HFILL = PatternFill("solid", fgColor="1F3864")
SEC = font(bold=True, size=12); SFILL = PatternFill("solid", fgColor="D9E1F2")
INPUT = font(color="0000FF"); YELLOW = PatternFill("solid", fgColor="FFFF00")
GREEN = font(color="008000"); NOTE = font(italic=True, color="595959", size=9)
thin = Side(style="thin", color="BFBFBF"); BORDER = Border(bottom=thin)
CUR = '$#,##0.00;($#,##0.00);-'; PCT = '0.0%;(0.0%);-'; INT = '#,##0'

def header(ws, row, cols, widths=None):
    for i, c in enumerate(cols, 1):
        cell = ws.cell(row=row, column=i, value=c); cell.font = HDR; cell.fill = HFILL
        cell.alignment = Alignment(wrap_text=True, vertical="center")
    ws.row_dimensions[row].height = 32
    if widths:
        for i, w in enumerate(widths, 1): ws.column_dimensions[get_column_letter(i)].width = w
def style_all(ws):
    for row in ws.iter_rows():
        for c in row:
            if c.font == Font() or c.font.name != F:
                c.font = font(bold=c.font.bold, italic=c.font.italic, color=c.font.color, size=c.font.size or 10)

rows = list(csv.DictReader(open(os.path.join(HERE, "rimo-vs-orbit.csv"))))
rimo = list(csv.DictReader(open(os.path.join(HERE, "rimo-health.csv"))))
orbit = list(csv.DictReader(open(os.path.join(HERE, "orbit.csv"))))

wb = Workbook()

# ------------------------------------------------------------------ Offers
ws = wb.active; ws.title = "Offers"
ws["A1"] = "Telehealth Pricing Comparison: Rimo Health vs Orbit"; ws["A1"].font = font(bold=True, size=14)
ws["A2"] = "Prepared 2026-12-01 from the Rimo tiered client price sheet (2 Day Air) and the myorbit catalog export. Orbit is the current vendor."; ws["A2"].font = NOTE
ws["A4"] = "Rimo Health offers"; ws["A4"].font = SEC; ws["A4"].fill = SFILL
header(ws, 5, ["Tier", "Commitment", "Monthly minimum ($)", "Deposit", "Shipping", "Included in price", "Notes"], [22, 22, 20, 16, 14, 34, 60])
offers = [
    ("Growth", "$2,500 per month", 2500, "No", "2 Day Air", "Shipping, syringe kit, pharmacy fees", "Entry tier. Highest unit prices; loses to Orbit on every tirzepatide and semaglutide injectable step."),
    ("Enterprise", "$5,000 per month", 5000, "No", "2 Day Air", "Shipping, syringe kit, pharmacy fees", "Mid tier. Beats Orbit on orals and most peptides; still above Orbit on all GLP-1 injectables except none."),
    ("Enterprise T1", "Upfront deposit", None, "Yes (amount not stated on sheet)", "2 Day Air", "Shipping, syringe kit, pharmacy fees", "Best unit prices. Beats Orbit on every tirzepatide injectable step from 5 mg/wk, all orals, and most peptides. Deposit amount must be confirmed with Rimo."),
]
for i, o in enumerate(offers, 6):
    for j, v in enumerate(o, 1):
        c = ws.cell(row=i, column=j, value=v)
        if j == 3: c.number_format = '$#,##0'; c.font = INPUT
    ws.cell(row=i, column=7).alignment = Alignment(wrap_text=True)
ws["A10"] = "Orbit offer"; ws["A10"].font = SEC; ws["A10"].fill = SFILL
header(ws, 11, ["Vendor", "Pricing model", "Tiers", "Pharmacies", "Shipping", "Included in price", "Notes"])
for j, v in enumerate(["Orbit", "One catalog price per item", "None", "5 fulfilling pharmacies (codes P, R, S, G, V)", "Not stated", "Not stated in export", "Catalog export carries 526 items across weight loss, HRT, wellness, sexual health, skin & hair, peptides, recovery, mental health. Confirm whether shipping and kit are extra."], 1):
    ws.cell(row=12, column=j, value=v)
ws.cell(row=12, column=7).alignment = Alignment(wrap_text=True)
ws["A14"] = "Scorecard (live from the Comparison sheet)"; ws["A14"].font = SEC; ws["A14"].fill = SFILL
header(ws, 15, ["Measure", "Rimo Growth", "Rimo Enterprise", "Rimo Enterprise T1", "", "", ""])
n = len(rows); last = 5 + n  # comparison data rows 6..last
ws["A16"] = "Matched compounds compared"; ws["B16"] = f"=COUNTA(Comparison!B6:B{last})"; ws["C16"] = f"=COUNTA(Comparison!B6:B{last})"; ws["D16"] = f"=COUNTA(Comparison!B6:B{last})"
ws["A17"] = "Compounds where Rimo is cheaper than Orbit"
ws["B17"] = f"=SUMPRODUCT(--(Comparison!N6:N{last}<Comparison!Q6:Q{last}))"
ws["C17"] = f"=SUMPRODUCT(--(Comparison!O6:O{last}<Comparison!Q6:Q{last}))"
ws["D17"] = f"=SUMPRODUCT(--(Comparison!P6:P{last}<Comparison!Q6:Q{last}))"
ws["A18"] = "Compounds where Orbit is cheaper"
for col, src in zip("BCD", "NOP"): ws[f"{col}18"] = f"=SUMPRODUCT(--(Comparison!{src}6:{src}{last}>Comparison!Q6:Q{last}))"
ws["A19"] = "Average Rimo premium / (discount) vs Orbit, per unit"
for col, src in zip("BCD", "RST"): ws[f"{col}19"] = f"=AVERAGE(Comparison!{src}6:{src}{last})"; ws[f"{col}19"].number_format = PCT
ws["A20"] = "Median Rimo premium / (discount) vs Orbit, per unit"
for col, src in zip("BCD", "RST"): ws[f"{col}20"] = f"=MEDIAN(Comparison!{src}6:{src}{last})"; ws[f"{col}20"].number_format = PCT
for r in range(16, 21):
    for col in "BCD": ws[f"{col}{r}"].font = GREEN
    if r < 19:
        for col in "BCD": ws[f"{col}{r}"].number_format = INT
ws["A22"] = "Category view (average per-unit Rimo T1 vs Orbit)"; ws["A22"].font = SEC; ws["A22"].fill = SFILL
header(ws, 23, ["Category", "Items", "Avg Orbit", "Avg Rimo Growth", "Avg Rimo Enterprise", "Avg Rimo T1", "T1 vs Orbit"])
groups = list(OrderedDict((r["group"], 1) for r in rows))
for i, g in enumerate(groups, 24):
    ws.cell(row=i, column=1, value=g)
    ws.cell(row=i, column=2, value=f'=COUNTIF(Comparison!A6:A{last},A{i})').number_format = INT
    for col, src in zip("CDEF", "QNOP"):
        ws[f"{col}{i}"] = f'=AVERAGEIF(Comparison!$A$6:$A${last},$A{i},Comparison!{src}$6:{src}${last})'; ws[f"{col}{i}"].number_format = CUR; ws[f"{col}{i}"].font = GREEN
    ws[f"G{i}"] = f"=IF(C{i}=0,0,F{i}/C{i}-1)"; ws[f"G{i}"].number_format = PCT
ws.cell(row=24 + len(groups) + 1, column=1, value="Positive % = Rimo costs more than Orbit. Negative = Rimo is cheaper. Green cells are formulas pulling from the Comparison sheet.").font = NOTE
ws.freeze_panes = "A6"

# ------------------------------------------------------------------ Comparison
ws = wb.create_sheet("Comparison")
ws["A1"] = "Matched compounds: Orbit (current) vs Rimo Health tiers"; ws["A1"].font = font(bold=True, size=14)
ws["A2"] = "Pack prices are as printed on each vendor's sheet (blue). Units per pack normalize both to the same basis. Per-unit prices, cheapest vendor and deltas are formulas."; ws["A2"].font = NOTE
ws["A3"] = "Delta columns: positive = Rimo costs more than Orbit; negative = Rimo is cheaper."; ws["A3"].font = NOTE
cols = ["Category", "Compound / match", "Basis", "Rimo item (as printed)", "Rimo Growth pack $", "Rimo Enterprise pack $", "Rimo T1 pack $", "Rimo units per pack",
        "Orbit product (as printed)", "Orbit pharmacy", "Orbit pack $", "Orbit units per pack",
        "Rimo item key", "Rimo Growth per unit", "Rimo Enterprise per unit", "Rimo T1 per unit", "Orbit per unit",
        "Growth vs Orbit %", "Enterprise vs Orbit %", "T1 vs Orbit %", "T1 vs Orbit $ per unit", "Cheapest", "Notes / caveats"]
header(ws, 5, cols, [30, 38, 26, 40, 12, 12, 12, 10, 48, 9, 11, 10, 2, 12, 12, 12, 12, 11, 11, 11, 12, 16, 60])
ws.column_dimensions["M"].hidden = True
for i, r in enumerate(rows, 6):
    ws.cell(row=i, column=1, value=r["group"]); ws.cell(row=i, column=2, value=r["item"]); ws.cell(row=i, column=3, value=r["basis"])
    ws.cell(row=i, column=4, value=r["rimo_item"])
    for j, k in zip((5, 6, 7), ("rimo_pack_growth", "rimo_pack_enterprise", "rimo_pack_t1")):
        c = ws.cell(row=i, column=j, value=float(r[k])); c.number_format = CUR; c.font = INPUT
    c = ws.cell(row=i, column=8, value=float(r["rimo_units"])); c.font = INPUT; c.number_format = '0.##'
    ws.cell(row=i, column=9, value=r["orbit_product"]); ws.cell(row=i, column=10, value=r["orbit_pharmacy"])
    c = ws.cell(row=i, column=11, value=float(r["orbit_pack"])); c.number_format = CUR; c.font = INPUT
    c = ws.cell(row=i, column=12, value=float(r["orbit_units"])); c.font = INPUT; c.number_format = '0.##'
    ws.cell(row=i, column=13, value=r["item"])
    ws[f"N{i}"] = f"=E{i}/H{i}"; ws[f"O{i}"] = f"=F{i}/H{i}"; ws[f"P{i}"] = f"=G{i}/H{i}"; ws[f"Q{i}"] = f"=K{i}/L{i}"
    ws[f"R{i}"] = f"=IF(Q{i}=0,0,N{i}/Q{i}-1)"; ws[f"S{i}"] = f"=IF(Q{i}=0,0,O{i}/Q{i}-1)"; ws[f"T{i}"] = f"=IF(Q{i}=0,0,P{i}/Q{i}-1)"
    ws[f"U{i}"] = f"=P{i}-Q{i}"
    ws[f"V{i}"] = f'=IF(MIN(N{i},O{i},P{i},Q{i})=Q{i},"Orbit",IF(P{i}=MIN(N{i},O{i},P{i}),"Rimo T1",IF(O{i}=MIN(N{i},O{i}),"Rimo Enterprise","Rimo Growth")))'
    for col in "NOPQU": ws[f"{col}{i}"].number_format = CUR
    for col in "RST": ws[f"{col}{i}"].number_format = PCT
    ws.cell(row=i, column=23, value=r["note"]).alignment = Alignment(wrap_text=True, vertical="top")
    for col in "ABCDI": ws[f"{col}{i}"].alignment = Alignment(wrap_text=True, vertical="top")
rng = f"R6:T{last}"
ws.conditional_formatting.add(rng, CellIsRule(operator="lessThan", formula=["0"], fill=PatternFill("solid", fgColor="C6EFCE")))
ws.conditional_formatting.add(rng, CellIsRule(operator="greaterThan", formula=["0"], fill=PatternFill("solid", fgColor="FFC7CE")))
ws.conditional_formatting.add(f"V6:V{last}", FormulaRule(formula=[f'$V6="Orbit"'], fill=PatternFill("solid", fgColor="FFEB9C")))
ws.freeze_panes = "C6"; ws.auto_filter.ref = f"A5:W{last}"
e = last + 2
ws.cell(row=e, column=1, value="Assumptions").font = SEC
for k, t in enumerate([
    "Rimo weight-loss '1 vial' is treated as a 4-week supply at the step's maximum weekly dose. The sheet's concentrations imply this; vial volume is not printed.",
    "Rimo prices include 2 Day Air shipping, syringe kit and pharmacy fees (per the sheet). The Orbit export does not state what is included, so Orbit's landed cost may be higher.",
    "Orbit 'per pack' ODT prices have no printed pack size. Orbit capsule and VAST items marked 'each' are assumed 30-count.",
    "Where Orbit sells the same molecule from several pharmacies, the cheapest option on the same basis was used. Pharmacy codes are Orbit's.",
    "Formulations are matched on the primary active(s); glycine vs pyridoxine vs B12 carriers and small strength differences are noted per row.",
], 1):
    ws.cell(row=e + k, column=1, value=f"{k}. {t}").font = NOTE

# ------------------------------------------------------------------ Volume Scenario
ws = wb.create_sheet("Volume Scenario")
ws["A1"] = "Monthly spend scenario: enter patients per step (yellow cells) to size spend under each vendor"; ws["A1"].font = font(bold=True, size=14)
ws["A2"] = "Example volumes are placeholders. Replace with your real monthly mix. Prices pull from the Comparison sheet."; ws["A2"].font = NOTE
header(ws, 4, ["Compound / step", "Patients per month", "Orbit per unit", "Rimo Growth per unit", "Rimo Enterprise per unit", "Rimo T1 per unit",
               "Orbit monthly $", "Rimo Growth monthly $", "Rimo Enterprise monthly $", "Rimo T1 monthly $", "T1 saving vs Orbit $"], [40, 14, 13, 13, 13, 13, 15, 15, 15, 15, 16])
example = {"Semaglutide 0.25 mg/wk": 20, "Semaglutide 0.5 mg/wk": 30, "Semaglutide 1 mg/wk": 40, "Semaglutide 1.7 mg/wk": 25, "Semaglutide 2.4 mg/wk": 15,
           "Tirzepatide 2.5 mg/wk": 20, "Tirzepatide 5 mg/wk": 30, "Tirzepatide 7.5 mg/wk": 30, "Tirzepatide 10 mg/wk": 20, "Tirzepatide 12.5 mg/wk": 10, "Tirzepatide 15 mg/wk": 10}
scen = [r for r in rows if r["group"].startswith("GLP-1") or r["group"].startswith("Peptides")]
for i, r in enumerate(scen, 5):
    ws.cell(row=i, column=1, value=r["item"])
    c = ws.cell(row=i, column=2, value=example.get(r["item"], 0)); c.fill = YELLOW; c.font = INPUT; c.number_format = INT
    m = f'MATCH($A{i},Comparison!$M$6:$M${last},0)'
    for col, src in zip("CDEF", "QNOP"):
        ws[f"{col}{i}"] = f"=INDEX(Comparison!${src}$6:${src}${last},{m})"; ws[f"{col}{i}"].number_format = CUR; ws[f"{col}{i}"].font = GREEN
    for col, src in zip("GHIJ", "CDEF"):
        ws[f"{col}{i}"] = f"=$B{i}*{src}{i}"; ws[f"{col}{i}"].number_format = CUR
    ws[f"K{i}"] = f"=G{i}-J{i}"; ws[f"K{i}"].number_format = CUR
sl = 4 + len(scen); t = sl + 1
ws.cell(row=t, column=1, value="Total").font = font(bold=True)
ws[f"B{t}"] = f"=SUM(B5:B{sl})"; ws[f"B{t}"].number_format = INT
for col in "GHIJK":
    ws[f"{col}{t}"] = f"=SUM({col}5:{col}{sl})"; ws[f"{col}{t}"].number_format = CUR; ws[f"{col}{t}"].font = font(bold=True)
ws[f"A{t+2}"] = "Rimo tier check against commitment"; ws[f"A{t+2}"].font = SEC; ws[f"A{t+2}"].fill = SFILL
header(ws, t + 3, ["Tier", "Monthly minimum", "Scenario spend", "Meets minimum?", "Shortfall to minimum", "", "", "", "", "", ""])
for k, (tier, cell, spend) in enumerate([("Growth", "Offers!$C$6", f"H{t}"), ("Enterprise", "Offers!$C$7", f"I{t}"), ("Enterprise T1", "Offers!$C$8", f"J{t}")]):
    rr = t + 4 + k
    ws[f"A{rr}"] = tier; ws[f"B{rr}"] = f"={cell}"; ws[f"B{rr}"].number_format = '$#,##0;($#,##0);-'; ws[f"B{rr}"].font = GREEN
    ws[f"C{rr}"] = f"={spend}"; ws[f"C{rr}"].number_format = CUR
    ws[f"D{rr}"] = f'=IF(B{rr}="","Deposit tier: confirm amount with Rimo",IF(C{rr}>=B{rr},"Yes","No"))'
    ws[f"E{rr}"] = f'=IF(B{rr}="",0,MAX(0,B{rr}-C{rr}))'; ws[f"E{rr}"].number_format = CUR
ws.cell(row=t + 8, column=1, value="Only matched GLP-1 and peptide compounds are in this scenario. Add rows for other compounds by copying a row and changing column A to a key from the Comparison sheet.").font = NOTE
ws.freeze_panes = "B5"

# ------------------------------------------------------------------ Rimo Price Sheet
ws = wb.create_sheet("Rimo Price Sheet")
ws["A1"] = "Rimo Health tiered client price sheet (2 Day Air), all 86 items as printed"; ws["A1"].font = font(bold=True, size=14)
ws["A2"] = "Growth $2,500/mo · Enterprise $5,000/mo · Enterprise T1 upfront deposit. Prices per unit include shipping, syringe kit and pharmacy fees."; ws["A2"].font = NOTE
rc = ["Section", "Category", "Protocol", "Medication", "Form", "Strength", "Dosing", "Supply", "Growth $", "Enterprise $", "Enterprise T1 $", "T1 discount vs Growth"]
header(ws, 4, rc, [30, 20, 26, 48, 14, 24, 20, 12, 11, 11, 11, 12])
for i, r in enumerate(rimo, 5):
    for j, k in enumerate(["section", "category", "protocol", "medication", "form", "strength", "dosing", "supply"], 1): ws.cell(row=i, column=j, value=r[k])
    for j, k in zip((9, 10, 11), ("growth", "enterprise", "enterprise_t1")):
        c = ws.cell(row=i, column=j, value=float(r[k])); c.number_format = CUR; c.font = INPUT
    ws[f"L{i}"] = f"=IF(I{i}=0,0,1-K{i}/I{i})"; ws[f"L{i}"].number_format = PCT
ws.freeze_panes = "A5"; ws.auto_filter.ref = f"A4:L{4+len(rimo)}"

# ------------------------------------------------------------------ Orbit Catalog
ws = wb.create_sheet("Orbit Catalog")
ws["A1"] = "Orbit catalog export, all items as printed"; ws["A1"].font = font(bold=True, size=14)
ws["A2"] = "Pharmacy = Orbit fulfilling-pharmacy code. Bundle = 3-month bundle SKU. Export does not state what the price includes."; ws["A2"].font = NOTE
header(ws, 4, ["Category", "Pharmacy", "Product", "Price $", "Unit", "Bundle"], [24, 10, 100, 11, 11, 8])
for i, r in enumerate(orbit, 5):
    ws.cell(row=i, column=1, value=r["section"]); ws.cell(row=i, column=2, value=r["pharmacy"]); ws.cell(row=i, column=3, value=r["product"])
    c = ws.cell(row=i, column=4, value=float(r["price"])); c.number_format = CUR; c.font = INPUT
    ws.cell(row=i, column=5, value=r["unit"]); ws.cell(row=i, column=6, value="Yes" if r["bundle"] == "True" else "No")
ws.freeze_panes = "A5"; ws.auto_filter.ref = f"A4:F{4+len(orbit)}"

# ------------------------------------------------------------------ Unmatched
ws = wb.create_sheet("Unmatched")
ws["A1"] = "Rimo items with no comparable Orbit product (or not matched)"; ws["A1"].font = font(bold=True, size=14)
matched = {r["rimo_item"] for r in rows}
header(ws, 3, ["Section", "Protocol", "Medication", "Supply", "Growth $", "Enterprise $", "T1 $", "Why unmatched"], [30, 26, 48, 12, 11, 11, 11, 60])
why = {"GLP-1 Injectables": "Matched at step level (see Comparison)", "Men's Sexual Health · ODT": "Different pack size or no Orbit equivalent of this combination",
       "Men's Sexual Health · Specialty Oral Solutions": "Orbit has no 4-drug oral solution; only Quatro 20-pack approximated vs VAST",
       "Hair Care": "No Orbit product with the same actives", "Peptide Therapy (New)": "No Orbit equivalent (e.g. NAD+ nasal spray)",
       "GLP-1 Orals · Rapid-Dissolve Tablets": "No Orbit ODT at this strength", "Women's Sexual Health": "Other pack sizes of the same item; 5- and 20-pack are matched",
       "Hormone Therapy · HRT": "Matched"}
i = 4
for r in rimo:
    key = f"{r['medication']} · {r['protocol']} · {r['supply']}"
    if key in matched: continue
    for j, k in enumerate(["section", "protocol", "medication", "supply"], 1): ws.cell(row=i, column=j, value=r[k])
    for j, k in zip((5, 6, 7), ("growth", "enterprise", "enterprise_t1")):
        c = ws.cell(row=i, column=j, value=float(r[k])); c.number_format = CUR; c.font = INPUT
    ws.cell(row=i, column=8, value=why.get(r["section"], "")); i += 1
ws.freeze_panes = "A4"

# ------------------------------------------------------------------ Legend
ws = wb.create_sheet("Legend")
ws["A1"] = "How to read this workbook"; ws["A1"].font = font(bold=True, size=14)
for k, t in enumerate([
    ("Blue text", "Hardcoded price or quantity copied from a vendor sheet."),
    ("Black text", "Formula. Recalculates if you change a blue or yellow cell."),
    ("Green text", "Formula pulling from another sheet."),
    ("Yellow fill", "Your inputs: patients per month on the Volume Scenario sheet."),
    ("Offers", "Rimo's three tiers and what each requires; Orbit's single-price model; live scorecard."),
    ("Comparison", "Every compound matched between the two vendors on the same basis, with per-unit deltas and the cheapest vendor."),
    ("Volume Scenario", "Multiply your monthly patient mix by each vendor's unit price; checks Rimo tier minimums."),
    ("Rimo Price Sheet / Orbit Catalog", "Both source sheets in full, as printed."),
    ("Unmatched", "Rimo items without a comparable Orbit product."),
    ("Sources", "Rimo: Tiered Rimo Enterprise Pricing (Rimo T1 Enterprise) PDF. Orbit: myorbit-pharmacy-pricing.csv export. Both supplied by the user on 2026-12-01."),
], 3):
    ws.cell(row=k, column=1, value=t[0]).font = font(bold=True); ws.cell(row=k, column=2, value=t[1])
ws.column_dimensions["A"].width = 34; ws.column_dimensions["B"].width = 110
ws["A3"].font = font(bold=True, color="0000FF"); ws["A5"].font = font(bold=True, color="008000"); ws["A6"].fill = YELLOW

for s in wb.worksheets: style_all(s)
wb.save(OUT); print("saved", OUT)
