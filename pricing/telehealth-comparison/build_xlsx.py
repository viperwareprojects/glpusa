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
ws["A2"] = "Prepared 2026-12-01 from the Rimo tiered client price sheet (2 Day Air) and the Orbit (MyOrbit Health) pricing-portal export. Both vendors are candidates for the GLPUSA launch."; ws["A2"].font = NOTE
ws["A4"] = "Rimo Health offers"; ws["A4"].font = SEC; ws["A4"].fill = SFILL
header(ws, 5, ["Tier", "Commitment", "Monthly minimum ($)", "Deposit", "Shipping", "Included in price", "Notes"], [22, 22, 20, 16, 14, 34, 60])
offers = [
    ("Growth", "$2,500 per month platform fee", 2500, "No", "2 Day Air", "Shipping, syringe kit, pharmacy fees", "Flat fee, no revenue share, no transaction fees. Standard front-page medication pricing. Loses to Orbit on every semaglutide and tirzepatide injectable step."),
    ("Enterprise", "$5,000 per month platform fee", 5000, "No", "2 Day Air", "Shipping, syringe kit, pharmacy fees", "Flat fee, no revenue share, no transaction fees. Better medication pricing from day one. Beats Orbit on orals and most peptides; still above Orbit on GLP-1 injectables."),
    ("Enterprise T1", "Enterprise fee prepaid upfront", 5000, "Yes: $20k (3 mo), $25k (6 mo) or $30k (12 mo)", "2 Day Air", "Shipping, syringe kit, pharmacy fees", "Lowest medication pricing, locked permanently while on Enterprise. Deposit is prepaid platform fee, not an extra charge. Beats Orbit on every tirzepatide injectable step from 5 mg/wk, all orals, most peptides. Source: Carlo Dela Cruz (Rimo) recap email, 2026-12-01."),
]
for i, o in enumerate(offers, 6):
    for j, v in enumerate(o, 1):
        c = ws.cell(row=i, column=j, value=v)
        if j == 3: c.number_format = '$#,##0'; c.font = INPUT
    ws.cell(row=i, column=7).alignment = Alignment(wrap_text=True); ws.cell(row=i, column=4).alignment = Alignment(wrap_text=True)
ws["A9"] = "Full fee schedule, consult fees, startup costs and year-1 total cost on the 'Fees & Year 1' sheet."; ws["A9"].font = NOTE
ws["A10"] = "Orbit offer (fees not yet provided)"; ws["A10"].font = SEC; ws["A10"].fill = SFILL
header(ws, 11, ["Vendor", "Pricing model", "Tiers", "Pharmacies", "Shipping", "Included in price", "Notes"])
for j, v in enumerate(["Orbit", "One catalog price per item", "None", "5 fulfilling pharmacies (codes P, R, S, G, V)", "Not stated", "Not stated in export", "Pricing portal export carries 526 items. Orbit has not yet provided platform fees, consult fees, startup costs or shipping terms. Ask on the follow-up call."], 1):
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
ws["A1"] = "Matched compounds: Orbit vs Rimo Health tiers"; ws["A1"].font = font(bold=True, size=14)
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
VS_TOTAL = t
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
    ("Quick View", "Rimo's cheapest tier (T1) next to Orbit for every matched compound and strength; green = cheaper, red = more expensive."),
    ("Offers", "Rimo's three tiers and what each requires; Orbit's single-price model; live scorecard."),
    ("Strength Grid", "Every mg strength either vendor offers, side by side by molecule and route, with $/mg and which vendor is cheaper at that strength."),
    ("All Strengths", "The same strengths as one flat list for filtering and sorting."),
    ("Fees & Year 1", "Platform fees, startup costs, consult fees and product cost rolled into a year-1 total for each option. Orbit's fees are inputs because Orbit has not provided them."),
    ("Comparison", "Every compound matched between the two vendors on the same basis, with per-unit deltas and the cheapest vendor."),
    ("Volume Scenario", "Multiply your monthly patient mix by each vendor's unit price; checks Rimo tier minimums."),
    ("Rimo Price Sheet / Orbit Catalog", "Both source sheets in full, as printed."),
    ("Unmatched", "Rimo items without a comparable Orbit product."),
    ("Sources", "Rimo: Tiered Rimo Enterprise Pricing (Rimo T1 Enterprise) PDF and Carlo Dela Cruz recap email of 2026-12-01 (fees, consults, deposit, timeline). Orbit: myorbit-pharmacy-pricing.csv portal export; no fee terms received yet."),
], 3):
    ws.cell(row=k, column=1, value=t[0]).font = font(bold=True); ws.cell(row=k, column=2, value=t[1])
ws.column_dimensions["A"].width = 34; ws.column_dimensions["B"].width = 110
ws["A3"].font = font(bold=True, color="0000FF"); ws["A5"].font = font(bold=True, color="008000"); ws["A6"].fill = YELLOW


# ------------------------------------------------------------------ Strength Grid + All Strengths
import importlib.util
spec = importlib.util.spec_from_file_location("strengths", os.path.join(HERE, "strengths.py")); st = importlib.util.module_from_spec(spec); spec.loader.exec_module(st)
SR = st.S
ws = wb.create_sheet("All Strengths", 1)
ws["A1"] = "Every strength either vendor offers, one row per SKU"; ws["A1"].font = font(bold=True, size=14)
ws["A2"] = "Total mg per unit is the comparison key. $/mg = price / total mg. For Rimo, $/mg uses the Enterprise T1 price; Growth and Enterprise $/mg are in their own columns."; ws["A2"].font = NOTE
acols = ["Molecule", "Route", "Vendor", "Item", "Pharmacy", "Total mg per unit", "Rimo Growth $", "Rimo Enterprise $", "Rimo T1 $", "Orbit $", "Growth $/mg", "Enterprise $/mg", "T1 $/mg", "Orbit $/mg", "Note"]
header(ws, 4, acols, [14, 11, 12, 62, 9, 11, 11, 11, 11, 11, 10, 10, 10, 10, 50])
order = {"Semaglutide": 0, "Tirzepatide": 1, "BPC-157": 2, "TB-500": 3, "MOTS-C": 4, "Sermorelin": 5, "NAD+": 6, "Glutathione": 7}
SR_sorted = sorted(SR, key=lambda r: (order[r["molecule"]], r["route"] != "Injectable", r["mg"], r["vendor"] != "Rimo Health"))
for i, r in enumerate(SR_sorted, 5):
    for j, k in enumerate(["molecule", "route", "vendor", "item", "pharmacy"], 1): ws.cell(row=i, column=j, value=r[k])
    c = ws.cell(row=i, column=6, value=r["mg"]); c.font = INPUT; c.number_format = '0.##'
    for j, k in zip((7, 8, 9, 10), ("growth", "enterprise", "t1", "orbit")):
        if r[k] is not None:
            c = ws.cell(row=i, column=j, value=r[k]); c.font = INPUT; c.number_format = CUR
    for col, src in zip("KLMN", "GHIJ"):
        ws[f"{col}{i}"] = f'=IF({src}{i}="","",{src}{i}/$F{i})'; ws[f"{col}{i}"].number_format = '$#,##0.000'
    ws.cell(row=i, column=15, value=r["note"]).font = NOTE
alast = 4 + len(SR_sorted)
ws.freeze_panes = "D5"; ws.auto_filter.ref = f"A4:O{alast}"

ws = wb.create_sheet("Strength Grid", 1)
ws["A1"] = "Strengths side by side: every mg either vendor offers, cheapest vendor per strength"; ws["A1"].font = font(bold=True, size=14)
ws["A2"] = "One row per total-mg size. Orbit column shows its cheapest SKU at that exact mg. 'Cheaper' compares Rimo T1 to Orbit; Growth and Enterprise verdicts alongside. Blank = that vendor has no SKU at this mg."; ws["A2"].font = NOTE
ws["A3"] = "Rimo vial sizes are inferred from printed concentration and step dose (not printed on the sheet). Orbit ODT pack sizes are assumed 30. See notes column."; ws["A3"].font = NOTE
gcols = ["Molecule / route", "Total mg per unit", "Rimo item", "Rimo Growth $", "Rimo Enterprise $", "Rimo T1 $", "Orbit cheapest item", "Pharm", "Orbit $",
         "Rimo T1 $/mg", "Orbit $/mg", "Cheaper (T1 vs Orbit)", "Cheaper (Enterprise vs Orbit)", "Cheaper (Growth vs Orbit)", "T1 vs Orbit %", "Other Orbit SKUs at this mg", "Notes"]
header(ws, 5, gcols, [22, 10, 50, 11, 11, 11, 50, 7, 11, 10, 10, 16, 16, 16, 11, 40, 40])
i = 6; first_data = i
blocks = OrderedDict()
for r in SR_sorted: blocks.setdefault((r["molecule"], r["route"]), []).append(r)
for (mol, route), rs in blocks.items():
    ws.cell(row=i, column=1, value=f"{mol} · {route}").font = SEC
    for j in range(1, 18): ws.cell(row=i, column=j).fill = SFILL
    i += 1
    mgs = sorted({r["mg"] for r in rs})
    for mg in mgs:
        rim = [r for r in rs if r["mg"] == mg and r["vendor"] == "Rimo Health"]
        orb = sorted([r for r in rs if r["mg"] == mg and r["vendor"] == "Orbit"], key=lambda r: r["orbit"])
        ws.cell(row=i, column=1, value=f"{mol} · {route}")
        c = ws.cell(row=i, column=2, value=mg); c.number_format = '0.##'; c.font = INPUT
        notes = []
        if rim:
            r0 = rim[0]; ws.cell(row=i, column=3, value=r0["item"])
            for j, k in zip((4, 5, 6), ("growth", "enterprise", "t1")):
                c = ws.cell(row=i, column=j, value=r0[k]); c.font = INPUT; c.number_format = CUR
            if r0["note"]: notes.append("Rimo: " + r0["note"])
        if orb:
            o0 = orb[0]; ws.cell(row=i, column=7, value=o0["item"]); ws.cell(row=i, column=8, value=o0["pharmacy"])
            c = ws.cell(row=i, column=9, value=o0["orbit"]); c.font = INPUT; c.number_format = CUR
            if o0["note"]: notes.append("Orbit: " + o0["note"])
            if len(orb) > 1: ws.cell(row=i, column=16, value="; ".join(f'{o["item"]} [{o["pharmacy"]}] ${o["orbit"]:,.2f}' for o in orb[1:])).font = NOTE
        ws[f"J{i}"] = f'=IF(F{i}="","",F{i}/B{i})'; ws[f"K{i}"] = f'=IF(I{i}="","",I{i}/B{i})'
        for col, src in zip("LMN", "FED"):
            ws[f"{col}{i}"] = f'=IF({src}{i}="","Orbit only",IF(I{i}="","Rimo only",IF({src}{i}<I{i},"Rimo",IF({src}{i}>I{i},"Orbit","Tie"))))'
        ws[f"O{i}"] = f'=IF(OR(F{i}="",I{i}=""),"",F{i}/I{i}-1)'; ws[f"O{i}"].number_format = PCT
        ws[f"J{i}"].number_format = '$#,##0.000'; ws[f"K{i}"].number_format = '$#,##0.000'
        ws.cell(row=i, column=17, value=" | ".join(notes)).font = NOTE
        for col in "CGPQ": ws[f"{col}{i}"].alignment = Alignment(wrap_text=True, vertical="top")
        i += 1
    i += 1
glast = i - 1
for col in "LMN":
    ws.conditional_formatting.add(f"{col}{first_data}:{col}{glast}", FormulaRule(formula=[f'{col}{first_data}="Rimo"'], fill=PatternFill("solid", fgColor="C6EFCE")))
    ws.conditional_formatting.add(f"{col}{first_data}:{col}{glast}", FormulaRule(formula=[f'{col}{first_data}="Orbit"'], fill=PatternFill("solid", fgColor="FFC7CE")))
ws.conditional_formatting.add(f"O{first_data}:O{glast}", CellIsRule(operator="lessThan", formula=["0"], fill=PatternFill("solid", fgColor="C6EFCE")))
ws.conditional_formatting.add(f"O{first_data}:O{glast}", CellIsRule(operator="greaterThan", formula=["0"], fill=PatternFill("solid", fgColor="FFC7CE")))
ws.freeze_panes = "C6"
# summary of verdicts at top-right of the grid
ws["S5"] = "Strengths both carry"; ws["T5"] = f'=COUNTIF(L{first_data}:L{glast},"Rimo")+COUNTIF(L{first_data}:L{glast},"Orbit")+COUNTIF(L{first_data}:L{glast},"Tie")'
ws["S6"] = "Rimo T1 cheaper"; ws["T6"] = f'=COUNTIF(L{first_data}:L{glast},"Rimo")'
ws["S7"] = "Orbit cheaper vs T1"; ws["T7"] = f'=COUNTIF(L{first_data}:L{glast},"Orbit")'
ws["S8"] = "Rimo Enterprise cheaper"; ws["T8"] = f'=COUNTIF(M{first_data}:M{glast},"Rimo")'
ws["S9"] = "Rimo Growth cheaper"; ws["T9"] = f'=COUNTIF(N{first_data}:N{glast},"Rimo")'
ws["S10"] = "Rimo-only strengths"; ws["T10"] = f'=COUNTIF(L{first_data}:L{glast},"Rimo only")'
ws["S11"] = "Orbit-only strengths"; ws["T11"] = f'=COUNTIF(L{first_data}:L{glast},"Orbit only")'
for r in range(5, 12): ws[f"S{r}"].font = font(bold=True); ws[f"T{r}"].number_format = INT
ws.column_dimensions["S"].width = 24; ws.column_dimensions["T"].width = 8

# ------------------------------------------------------------------ Fees & Year 1
ws = wb.create_sheet("Fees & Year 1", 1)
ws["A1"] = "Platform fees, startup costs, consult fees and product: which is cheaper"; ws["A1"].font = font(bold=True, size=14)
ws["A2"] = "Rimo figures: Carlo Dela Cruz (Rimo Health) recap email, 2026-12-01, and the tiered price sheet. Orbit has not sent fee terms; its yellow cells are blank until it does. Product cost pulls from the Volume Scenario sheet."; ws["A2"].font = NOTE
ws["A4"] = "1. Fee schedule"; ws["A4"].font = SEC; ws["A4"].fill = SFILL
header(ws, 5, ["Fee item", "Rimo Growth", "Rimo Enterprise", "Rimo Enterprise T1 (12-mo deposit)", "Orbit", "Cheaper", "Notes"], [44, 16, 16, 22, 16, 18, 70])
fees = [
    ("Platform fee, $ per month", 2500, 5000, 2500, None, "Flat; no revenue share, no transaction fees. T1 12-month deposit $30,000 = $2,500/mo effective; 6-mo $25,000 = $4,167/mo; 3-mo $20,000 = $6,667/mo. After the covered period, monthly Enterprise rate applies (negotiable per Carlo)."),
    ("Revenue share, % of revenue", 0, 0, 0, None, "Rimo: none."),
    ("Transaction fee, % per order", 0, 0, 0, None, "Rimo: none. You own the payment processor; revenue settles to you."),
    ("Upfront deposit / prepayment, $ one-time", 0, 0, 30000, None, "Rimo T1: prepaid platform fee covering 12 months (or $20k/3 mo, $25k/6 mo). Not an extra cost on top of the monthly fee for the covered months."),
    ("LegitScript certification, $ one-time", 5000, 5000, 5000, None, "Rimo handles end to end. Orbit: unknown."),
    ("Other setup / onboarding fee, $ one-time", 0, 0, 0, None, "Rimo: none stated. Timeline 2 to 2.5 weeks from signature to live."),
    ("Consult fee, orals / non-sterile, $ per consult", 18, 18, 18, None, "Rimo: covers 12 months."),
    ("Consult fee, injectables (GLP-1), $ per consult", 30, 30, 30, None, "Rimo: covers 6 months (2 consults per patient-year)."),
    ("Consult fee, HRT, $ per consult", 20, 20, 20, None, "Rimo: covers 3 months (4 consults per patient-year)."),
    ("Shipping, $ per order", 0, 0, 0, None, "Rimo: 2 Day Air included in medication price with syringe kit and pharmacy fees. Orbit: not stated."),
]
for k, (label, g, e, t, o, note) in enumerate(fees, 6):
    ws.cell(row=k, column=1, value=label)
    for j, v in zip((2, 3, 4), (g, e, t)):
        c = ws.cell(row=k, column=j, value=v); c.font = INPUT; c.number_format = CUR if "%" not in label else '0.0%'
    c = ws.cell(row=k, column=5, value=o); c.fill = YELLOW; c.font = INPUT; c.number_format = CUR if "%" not in label else '0.0%'
    col = get_column_letter(5)
    ws[f"F{k}"] = f'=IF(E{k}="","Orbit unknown",IF(MIN(B{k}:D{k})<E{k},"Rimo",IF(MIN(B{k}:D{k})>E{k},"Orbit","Tie")))'
    ws.cell(row=k, column=7, value=note).alignment = Alignment(wrap_text=True, vertical="top"); ws.cell(row=k, column=7).font = NOTE
fe = 6 + len(fees)  # next free row
ws.cell(row=fe, column=1, value="Orbit column: enter Orbit's terms when received (follow-up call scheduled 2026-12-02). Until then every fee verdict reads 'Orbit unknown'.").font = NOTE

r0 = fe + 2
ws.cell(row=r0, column=1, value="2. Volume assumptions for year 1 (edit yellow cells)").font = SEC; ws.cell(row=r0, column=1).fill = SFILL
assum = [("Active GLP-1 injectable patients per month (from Volume Scenario total)", f"='Volume Scenario'!B{{VS_TOTAL}}", False, "Pulled from the Volume Scenario sheet; edit there."),
         ("New injectable consults per month", 60, True, "Each covers 6 months at Rimo, so steady-state consults = active patients / 6 if all renew. Adjust for churn."),
         ("New oral / non-sterile consults per month", 20, True, "Covers 12 months at Rimo."),
         ("New HRT consults per month", 0, True, "Covers 3 months at Rimo."),
         ("Months in year 1", 12, True, "")]
ar = {}
for k, (label, v, is_input, note) in enumerate(assum, r0 + 1):
    ws.cell(row=k, column=1, value=label)
    c = ws.cell(row=k, column=2, value=v); c.number_format = INT
    if is_input: c.fill = YELLOW; c.font = INPUT
    else: c.font = GREEN
    ws.cell(row=k, column=7, value=note).font = NOTE
    ar[label] = k
a_pat, a_inj, a_oral, a_hrt, a_mo = [ar[a[0]] for a in assum]

r1 = r0 + len(assum) + 2
ws.cell(row=r1, column=1, value="3. Year-1 total cost: fees + startup + consults + product").font = SEC; ws.cell(row=r1, column=1).fill = SFILL
header(ws, r1 + 1, ["Cost line (year 1)", "Rimo Growth", "Rimo Enterprise", "Rimo Enterprise T1 (12-mo deposit)", "Orbit", "Cheaper", "How it is computed"])
lines = [
    ("Platform fees", "=B6*$B${mo}", "=C6*$B${mo}", "=D9", "=IF(E6=\"\",\"\",E6*$B${mo})", "Monthly fee x months. T1 = the $30,000 prepaid deposit (covers 12 months)."),
    ("LegitScript + other setup", "=B10+B11", "=C10+C11", "=D10+D11", "=IF(AND(E10=\"\",E11=\"\"),\"\",N(E10)+N(E11))", ""),
    ("Consult fees", "=(B12*$B${oral}+B13*$B${inj}+B14*$B${hrt})*$B${mo}", "=(C12*$B${oral}+C13*$B${inj}+C14*$B${hrt})*$B${mo}", "=(D12*$B${oral}+D13*$B${inj}+D14*$B${hrt})*$B${mo}", "=IF(AND(E12=\"\",E13=\"\",E14=\"\"),\"\",(N(E12)*$B${oral}+N(E13)*$B${inj}+N(E14)*$B${hrt})*$B${mo})", "Consults per month x fee x months."),
    ("Product cost (matched GLP-1 + peptide mix on Volume Scenario)", "='Volume Scenario'!H{vs}*$B${mo}", "='Volume Scenario'!I{vs}*$B${mo}", "='Volume Scenario'!J{vs}*$B${mo}", "='Volume Scenario'!G{vs}*$B${mo}", "Monthly product spend x months. Rimo includes shipping and kits; Orbit may not."),
    ("Revenue share / transaction fees", "=0", "=0", "=0", "=IF(AND(E7=\"\",E8=\"\"),\"\",0)", "Rimo has none. Orbit: enter % in section 1 and model against revenue separately if nonzero."),
]
lr = {}
for k, (label, g, e, t, o, how) in enumerate(lines, r1 + 2):
    ws.cell(row=k, column=1, value=label)
    for col, f in zip("BCDE", (g, e, t, o)):
        ws[f"{col}{k}"] = f.replace("{mo}", str(a_mo)).replace("{oral}", str(a_oral)).replace("{inj}", str(a_inj)).replace("{hrt}", str(a_hrt)).replace("{vs}", "{VS_TOTAL}")
        ws[f"{col}{k}"].number_format = CUR
    ws[f"F{k}"] = f'=IF(E{k}="","Orbit unknown",IF(MIN(B{k}:D{k})<E{k},"Rimo",IF(MIN(B{k}:D{k})>E{k},"Orbit","Tie")))'
    ws.cell(row=k, column=7, value=how).font = NOTE
    lr[label] = k
tot = r1 + 2 + len(lines)
ws.cell(row=tot, column=1, value="Year-1 total").font = font(bold=True)
for col in "BCD":
    ws[f"{col}{tot}"] = f"=SUM({col}{r1+2}:{col}{tot-1})"; ws[f"{col}{tot}"].number_format = CUR; ws[f"{col}{tot}"].font = font(bold=True)
ws[f"E{tot}"] = f'=IF(COUNTBLANK(E6:E15)=10,"",SUM(E{r1+2}:E{tot-1}))'; ws[f"E{tot}"].number_format = CUR; ws[f"E{tot}"].font = font(bold=True)
ws[f"F{tot}"] = f'=IF(E{tot}="","Orbit unknown",IF(MIN(B{tot}:D{tot})<E{tot},"Rimo",IF(MIN(B{tot}:D{tot})>E{tot},"Orbit","Tie")))'; ws[f"F{tot}"].font = font(bold=True)
ws.cell(row=tot, column=7, value="With Orbit fees blank, its column holds product only; see the breakeven below.").font = NOTE
ws.cell(row=tot + 1, column=1, value="Year-1 total, product only (no fees)").font = NOTE
for col in "BCDE": ws[f"{col}{tot+1}"] = f"={col}{lr['Product cost (matched GLP-1 + peptide mix on Volume Scenario)']}"; ws[f"{col}{tot+1}"].number_format = CUR; ws[f"{col}{tot+1}"].font = NOTE
ws[f"F{tot+1}"] = f'=IF(MIN(B{tot+1}:D{tot+1})<E{tot+1},"Rimo",IF(MIN(B{tot+1}:D{tot+1})>E{tot+1},"Orbit","Tie"))'

b0 = tot + 3
ws.cell(row=b0, column=1, value="4. Breakeven: how much Orbit can charge in total year-1 fees and still be cheaper").font = SEC; ws.cell(row=b0, column=1).fill = SFILL
header(ws, b0 + 1, ["Compared against", "Rimo year-1 total", "Orbit year-1 product", "Orbit fee headroom (year 1)", "Headroom per month", "", "Reading"])
for k, (lab, col) in enumerate((("Rimo Growth", "B"), ("Rimo Enterprise", "C"), ("Rimo Enterprise T1", "D")), b0 + 2):
    ws.cell(row=k, column=1, value=lab)
    ws[f"B{k}"] = f"={col}{tot}"; ws[f"C{k}"] = f"=E{tot+1}"; ws[f"D{k}"] = f"=B{k}-C{k}"; ws[f"E{k}"] = f"=D{k}/$B${a_mo}"
    for c_ in "BCDE": ws[f"{c_}{k}"].number_format = CUR
    ws.cell(row=k, column=7, value="If Orbit's platform + consult + setup fees for the year come in under this number, Orbit is cheaper overall on this volume; above it, Rimo wins.").font = NOTE
ws.cell(row=b0 + 5, column=1, value="Caveats: Orbit product cost excludes shipping and kits if Orbit charges them separately. Product mix uses only the matched GLP-1 and peptide compounds; orals and sexual health are not in the volume model.").font = NOTE
ws.freeze_panes = "B6"
FEES_WS = ws


# ------------------------------------------------------------------ Quick View (first tab)
ws = wb.create_sheet("Quick View", 0)
ws["A1"] = "Rimo cheapest (Enterprise T1) vs Orbit: green = cheaper, red = more expensive"; ws["A1"].font = font(bold=True, size=14)
ws["A2"] = "Same basis per row. Prices pull from the Comparison and Strength Grid sheets. Rimo T1 is Rimo's lowest tier (Enterprise fee prepaid upfront)."; ws["A2"].font = NOTE
qcols = ["Compound", "Basis", "Rimo T1 $", "Orbit $", "Rimo vs Orbit $", "Rimo vs Orbit %", "Cheaper", "Orbit item matched"]
header(ws, 4, qcols, [48, 30, 13, 13, 14, 13, 12, 60])
GREENF = PatternFill("solid", fgColor="C6EFCE"); REDF = PatternFill("solid", fgColor="FFC7CE")
q = 5
def qsec(title):
    global q
    ws.cell(row=q, column=1, value=title).font = SEC
    for j in range(1, 9): ws.cell(row=q, column=j).fill = SFILL
    q += 1
def qrow(name, basis, rimo_ref, orbit_ref, item_ref):
    global q
    ws.cell(row=q, column=1, value=name); ws.cell(row=q, column=2, value=basis)
    ws[f"C{q}"] = rimo_ref; ws[f"D{q}"] = orbit_ref; ws[f"E{q}"] = f"=C{q}-D{q}"; ws[f"F{q}"] = f'=IF(D{q}=0,0,C{q}/D{q}-1)'
    ws[f"G{q}"] = f'=IF(C{q}<D{q},"Rimo",IF(C{q}>D{q},"Orbit","Tie"))'
    ws[f"H{q}"] = item_ref
    for c in "CDE": ws[f"{c}{q}"].number_format = CUR
    ws[f"F{q}"].number_format = PCT
    for c in "CD": ws[f"{c}{q}"].font = GREEN
    ws[f"H{q}"].font = NOTE
    q += 1
q_first = q
cur_group = None
for i, r in enumerate(rows, 6):
    if r["group"] != cur_group:
        cur_group = r["group"]; qsec(cur_group)
    qrow(r["item"], r["basis"], f"=Comparison!P{i}", f"=Comparison!Q{i}", f"=Comparison!I{i}")
q_last = q - 1
q += 1
qsec("By strength: sizes both vendors carry (total mg per unit)")
gws = wb["Strength Grid"]
for gr in range(6, glast + 1):
    if gws[f"B{gr}"].value is not None and gws[f"F{gr}"].value is not None and gws[f"I{gr}"].value is not None:
        qrow(f'{gws[f"A{gr}"].value} · {gws[f"B{gr}"].value:g} mg', "per unit at this mg", f"='Strength Grid'!F{gr}", f"='Strength Grid'!I{gr}", f"='Strength Grid'!G{gr}")
q_end = q - 1
rngC = f"C{q_first}:C{q_end}"; rngD = f"D{q_first}:D{q_end}"
ws.conditional_formatting.add(rngC, FormulaRule(formula=[f'AND(ISNUMBER($C{q_first}),ISNUMBER($D{q_first}),$C{q_first}<$D{q_first})'], fill=GREENF))
ws.conditional_formatting.add(rngC, FormulaRule(formula=[f'AND(ISNUMBER($C{q_first}),ISNUMBER($D{q_first}),$C{q_first}>$D{q_first})'], fill=REDF))
ws.conditional_formatting.add(rngD, FormulaRule(formula=[f'AND(ISNUMBER($C{q_first}),ISNUMBER($D{q_first}),$D{q_first}<$C{q_first})'], fill=GREENF))
ws.conditional_formatting.add(rngD, FormulaRule(formula=[f'AND(ISNUMBER($C{q_first}),ISNUMBER($D{q_first}),$D{q_first}>$C{q_first})'], fill=REDF))
ws.conditional_formatting.add(f"G{q_first}:G{q_end}", FormulaRule(formula=[f'$G{q_first}="Rimo"'], fill=GREENF))
ws.conditional_formatting.add(f"G{q_first}:G{q_end}", FormulaRule(formula=[f'$G{q_first}="Orbit"'], fill=REDF))
ws.conditional_formatting.add(f"E{q_first}:F{q_end}", CellIsRule(operator="lessThan", formula=["0"], font=Font(name=F, color="006100")))
ws.conditional_formatting.add(f"E{q_first}:F{q_end}", CellIsRule(operator="greaterThan", formula=["0"], font=Font(name=F, color="9C0006")))
ws.freeze_panes = "C5"
# tally
ws["J4"] = "Tally"; ws["J4"].font = HDR; ws["J4"].fill = HFILL; ws["K4"] = ""; ws["K4"].fill = HFILL
ws["J5"] = "Rows where Rimo T1 is cheaper"; ws["K5"] = f'=COUNTIF(G{q_first}:G{q_end},"Rimo")'
ws["J6"] = "Rows where Orbit is cheaper"; ws["K6"] = f'=COUNTIF(G{q_first}:G{q_end},"Orbit")'
ws["J7"] = "Ties"; ws["K7"] = f'=COUNTIF(G{q_first}:G{q_end},"Tie")'
ws["J8"] = "Colors: green cell = cheaper vendor on that row, red = more expensive. Rimo vs Orbit $ and % are negative (green text) when Rimo is cheaper."; ws["J8"].font = NOTE
ws["K5"].fill = GREENF; ws["K6"].fill = REDF
ws.column_dimensions["J"].width = 30; ws.column_dimensions["K"].width = 8

for row in FEES_WS.iter_rows():
    for c in row:
        if isinstance(c.value, str) and "{VS_TOTAL}" in c.value: c.value = c.value.replace("{VS_TOTAL}", str(VS_TOTAL))
for s in wb.worksheets: style_all(s)
wb.save(OUT); print("saved", OUT)
