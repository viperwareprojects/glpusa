"""Export the Quick View tab to quick-view.pdf. Run after build_xlsx.py + recalc."""
import os, subprocess, sys, shutil
from copy import copy
from openpyxl import load_workbook, Workbook
from openpyxl.utils import get_column_letter
HERE = os.path.dirname(os.path.abspath(__file__))
src_vals = load_workbook(os.path.join(HERE, "telehealth-pricing-comparison.xlsx"), data_only=True)["Quick View"]
src_fmt = load_workbook(os.path.join(HERE, "telehealth-pricing-comparison.xlsx"))["Quick View"]
wb = Workbook(); ws = wb.active; ws.title = "Quick View"
for row in src_fmt.iter_rows():
    for c in row:
        v = src_vals[c.coordinate].value
        n = ws[c.coordinate]; n.value = v
        n.font = copy(c.font); n.fill = copy(c.fill); n.number_format = c.number_format; n.alignment = copy(c.alignment); n.border = copy(c.border)
for col, dim in src_fmt.column_dimensions.items(): ws.column_dimensions[col].width = dim.width
for r, dim in src_fmt.row_dimensions.items(): ws.row_dimensions[r].height = dim.height
# drop the side tally columns from the print area; keep A:H
ws.print_area = f"A1:H{src_fmt.max_row}"
ws.page_setup.orientation = "landscape"; ws.page_setup.paperSize = ws.PAPERSIZE_LETTER
ws.page_setup.fitToWidth = 1; ws.page_setup.fitToHeight = 0; ws.sheet_properties.pageSetUpPr.fitToPage = True
ws.print_title_rows = "4:4"
ws.page_margins.left = ws.page_margins.right = 0.4; ws.page_margins.top = ws.page_margins.bottom = 0.5
ws.oddFooter.center.text = "Rimo Health vs Orbit · Quick View · Page &P of &N"
ws.column_dimensions["H"].width = 46
tmp = os.path.join(HERE, "_quickview_tmp.xlsx"); wb.save(tmp)
outdir = os.path.join(HERE, "_pdf"); os.makedirs(outdir, exist_ok=True)
r = subprocess.run([sys.executable, os.path.expanduser("~/.claude/skills/synced/e8b957c1-e670-4a72-881a-087020d1bb6e_e96c423c-4e9b-491f-b48c-88868f9dc341/xlsx/scripts/office/soffice.py"),
                    "--headless", "--convert-to", "pdf", "--outdir", outdir, tmp], capture_output=True, text=True)
if r.returncode != 0:
    r = subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "--outdir", outdir, tmp], capture_output=True, text=True)
print(r.stdout[-300:], r.stderr[-300:])
pdf = os.path.join(outdir, "_quickview_tmp.pdf")
shutil.move(pdf, os.path.join(HERE, "quick-view.pdf")); os.remove(tmp); shutil.rmtree(outdir)
print("saved", os.path.join(HERE, "quick-view.pdf"))
