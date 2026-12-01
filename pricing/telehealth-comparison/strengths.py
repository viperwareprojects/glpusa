"""Every strength both vendors offer, by molecule and route. Total mg per unit is the comparison key.
Rimo vial mg is inferred from the printed concentration and step dose (1 mg/mL x 1 mL = 1 mg; 2.5 mg/mL sized 1,2,3,4 mL; tirzepatide 10 mg/mL sized 1-6 mL).
Orbit mg is parsed from the product name (concentration x volume, or the printed vial total)."""
# (molecule, route, vendor, item, pharmacy, total_mg, growth, enterprise, t1, orbit_price, note)
S = []
def rimo(mol, route, item, mg, g, e, t, note=""): S.append(dict(molecule=mol, route=route, vendor="Rimo Health", item=item, pharmacy="", mg=mg, growth=g, enterprise=e, t1=t, orbit=None, note=note))
def orb(mol, route, item, ph, mg, p, note=""): S.append(dict(molecule=mol, route=route, vendor="Orbit", item=item, pharmacy=ph, mg=mg, growth=None, enterprise=None, t1=None, orbit=p, note=note))

M, R = "Semaglutide", "Injectable"
rimo(M, R, "Semaglutide + Glycine 1/1 mg/mL · Step 1 (0.25 mg/wk)", 1, 55, 53, 39)
rimo(M, R, "Semaglutide + Glycine 2.5/5 mg/mL · Step 2 (0.5 mg/wk)", 2.5, 60, 58, 52, "1 mL vial inferred")
rimo(M, R, "Semaglutide + Glycine 2.5/5 mg/mL · Step 3 (1 mg/wk)", 5, 64, 61, 57, "2 mL vial inferred")
rimo(M, R, "Semaglutide + Glycine 2.5/5 mg/mL · Step 4 (1.7 mg/wk)", 7.5, 76, 72, 62, "3 mL vial inferred")
rimo(M, R, "Semaglutide + Glycine 2.5/5 mg/mL · Step 5 (2.4 mg/wk)", 10, 84, 80, 67, "4 mL vial inferred")
orb(M, R, "Semaglutide 2.5mg/mL (.5ml)", "G", 1.25, 36.00)
orb(M, R, "Semaglutide 2.5mg/mL (1ml)", "G", 2.5, 38.40)
orb(M, R, "Semaglutide 2.5mg/mL (2ml)", "G", 5, 43.20)
orb(M, R, "Semaglutide 2.5mg/mL (3ml)", "G", 7.5, 50.40)
orb(M, R, "Semaglutide 2.5mg/mL (4ml)", "G", 10, 62.40)
orb(M, R, "Semaglutide 5mg/mL (5ml)", "G", 25, 150.00)
orb(M, R, "Semaglutide 10mg/mL (5ml)", "G", 50, 216.00)
orb(M, R, "Semaglutide/Pyridoxine 0.25mg/0.5mg/0.5mL (2 mL step vial)", "S", 1, 34.80, "0.25 mg/wk step")
orb(M, R, "Semaglutide/Pyridoxine 0.5mg/0.5mg/0.5mL (2 mL step vial)", "S", 2, 38.40, "0.5 mg/wk step")
orb(M, R, "Semaglutide/Pyridoxine 1mg/1mg/0.5mL (2 mL step vial)", "S", 4, 40.80, "1 mg/wk step")
orb(M, R, "Semaglutide/Pyridoxine 1.7mg/1mg/0.5mL (2 mL step vial)", "S", 6.8, 45.60, "1.7 mg/wk step")
orb(M, R, "Semaglutide/Pyridoxine 2mg/1mg/0.5mL (2 mL step vial)", "S", 8, 50.40, "2 mg/wk step")
orb(M, R, "Semaglutide/Pyridoxine 2.5mg/1mg/0.5ml (2ml)", "S", 10, 62.40, "2.5 mg/wk step")
orb(M, R, "Semaglutide/Pyridoxine 2.5mg/1mg/0.5ml (5ml)", "S", 25, 150.00)
orb(M, R, "Semaglutide/Cyanocobalamin 0.25mg/0.5mg/0.5ml (2 mL)", "S", 1, 37.20)
orb(M, R, "Semaglutide/Cyanocobalamin 5mg/1mg/ml (3ml)", "S", 15, 92.40)
orb(M, R, "Semaglutide/Cyanocobalamin 5mg/1mg/ml (5ml)", "S", 25, 150.00)
orb(M, R, "DMP-Semaglutide 1 mg/B12 0.5mg/mL #1ml (1mg Vial)", "R", 1, 40.80)
orb(M, R, "DMP-Semaglutide 2 mg/B12 0.5mg/mL #1ml (2mg Vial)", "R", 2, 46.80)
orb(M, R, "DMP-Semaglutide 4 mg/B12 0.5mg/mL #1ml (4mg Vial)", "R", 4, 58.80)
orb(M, R, "DMP-Semaglutide 6 mg/B12 0.5mg/mL #1ml (6mg Vial)", "R", 6, 76.80)
orb(M, R, "DMP-Semaglutide 10 mg/B12 0.5mg/mL #1ml (10mg Vial)", "R", 10, 88.80)
orb(M, R, "SEMAGLUTIDE/GLYCINE/B12 5/5/1 mg/ml 0.5ml Vial", "V", 2.5, 85.80, "Closest match to Rimo's glycine formulation")
orb(M, R, "SEMAGLUTIDE/GLYCINE/B12 5/5/1 MG/ML 1ML VIAL", "V", 5, 109.20, "Closest match to Rimo's glycine formulation")
orb(M, R, "SEMAGLUTIDE/GLYCINE/B12 5/5/1 mg/ml 2ml Vial", "V", 10, 140.40, "Closest match to Rimo's glycine formulation")

M = "Tirzepatide"
rimo(M, R, "Tirzepatide + Glycine 10/5 mg/mL · Step 1 (2.5 mg/wk)", 10, 92, 72, 52, "1 mL vial inferred")
rimo(M, R, "Tirzepatide + Glycine 10/5 mg/mL · Step 2 (5 mg/wk)", 20, 119, 77, 57, "2 mL vial inferred")
rimo(M, R, "Tirzepatide + Glycine 10/5 mg/mL · Step 3 (7.5 mg/wk)", 30, 158, 97, 67, "3 mL vial inferred")
rimo(M, R, "Tirzepatide + Glycine 10/5 mg/mL · Step 4 (10 mg/wk)", 40, 186, 117, 72, "4 mL vial inferred")
rimo(M, R, "Tirzepatide + Glycine 10/5 mg/mL · Step 5 (12.5 mg/wk)", 50, 208, 157, 92, "5 mL vial inferred")
rimo(M, R, "Tirzepatide + Glycine 10/5 mg/mL · Step 6 (15 mg/wk)", 60, 226, 157, 92, "6 mL vial inferred")
for ml, p in ((1, 54), (2, 72), (3, 90), (5, 126)): orb(M, R, f"Tirzepatide 10mg/mL ({ml}ml)", "G", 10*ml, p)
for ml, p in ((1, 60), (2, 90), (3, 114), (4, 150), (5, 156)): orb(M, R, f"Tirzepatide 15mg/mL ({ml}ml)", "G", 15*ml, p)
for ml, p in ((1, 72), (3, 150), (5, 240)): orb(M, R, f"Tirzepatide 20mg/mL ({ml}ml)", "G", 20*ml, p)
orb(M, R, "Tirzepatide/Glycine 20mg/5mg/mL (5ml)", "G", 100, 252.00, "Glycine formulation like Rimo")
orb(M, R, "Tirzepatide/NAD+ 20mg/200mg/mL (5ml)", "G", 100, 252.00)
for wk, mg, p in ((2.5, 10, 54), (5, 20, 72), (7.5, 30, 90), (10, 40, 108), (12.5, 50, 126)):
    orb(M, R, f"Tirzepatide/Pyridoxine {wk}mg/1mg/0.5ml (2 mL step vial)", "S", mg, p, f"{wk} mg/wk step")
orb(M, R, "Tirzepatide/Pyridoxine 15mg/1mg/0.5ml (2ml)", "S", 60, 150.00, "15 mg/wk step")
orb(M, R, "Tirzepatide/Pyridoxine 15mg/1mg/0.5ml (5ml)", "S", 150, 372.00)
for wk, mg, p in ((5, 10, 88.80), (10, 20, 112.80), (15, 30, 124.80), (20, 40, 148.80), (25, 50, 172.80), (30, 60, 196.80)):
    orb(M, R, f"DMP-Tirzepatide {wk} mg/B12 0.5mg/ml #2ml ({mg}mg Vial)", "R", mg, p)
orb(M, R, "TIRZEPATIDE/GLYCINE/B12 10mg/5mg/500mcg/ml 1ml Vial", "V", 10, 78.00, "Glycine formulation like Rimo")
orb(M, R, "TIRZEPATIDE/GLYCINE/B12 10mg/5mg/500mcg/ml 2ml Vial", "V", 20, 109.20, "Glycine formulation like Rimo")
orb(M, R, "TIRZEPATIDE/GLYCINE/B12 10mg/5mg/500mcg/ml 3ml Vial (70 units weekly)", "V", 30, 140.40, "Glycine formulation like Rimo")
orb(M, R, "TIRZEPATIDE/GLYCINE/B12 10mg/5mg/500mcg/ml 4ml Vial", "V", 40, 171.60, "Glycine formulation like Rimo")

M, R = "Semaglutide", "Oral"
for mg, g, e, t in ((4, 84.52, 80, 70), (6, 97.40, 84, 78), (12, 136.23, 110, 98), (24, 218, 170, 150)):
    rimo(M, R, f"Semaglutide {mg} mg / Pyridoxine 10 mg RDT · 28 tablets", mg*28, g, e, t, f"{mg} mg daily x 28")
for mg, p in ((1, 89.70), (2, 113.16), (6, 179.40), (10, 223.56)):
    orb(M, R, f"Semaglutide {mg}mg ODT Tablet (per pack)", "P", mg*30, p, f"{mg} mg tablet; pack size not printed, 30 assumed")
for mcg, p in ((0.25, 134.56), (0.5, 156.97), (1, 179.40)):
    orb(M, R, f"Semaglutide Lozenge {mcg} mg - 30 Lozenge", "P", mcg*30, p)
for ml, p in ((15, 54), (30, 90), (60, 144)):
    orb(M, R, f"Semaglutide 1mg/mL Suspension - {ml}mL", "P", ml, p, "oral suspension")

M = "Tirzepatide"
for mg, g, e, t in ((3, 132.96, 89, 74), (4, 142.20, 95, 78), (5, 151.72, 111, 82), (6, 165, 120, 85), (10, 200, 150, 102), (20, 215, 170, 152)):
    rimo(M, R, f"Tirzepatide {mg} mg RDT · 28 tablets", mg*28, g, e, t, f"{mg} mg daily x 28")
for mg, p in ((4, 135.24), (8, 223.56), (10, 313.26), (12, 313.26), (20, 313.26)):
    orb(M, R, f"Tirzepatide {mg}mg ODT Tablet (per pack)", "P", mg*30, p, f"{mg} mg tablet; pack size not printed, 30 assumed")
orb(M, R, "Tirzepatide 2mg/mL Suspension - 15mL", "P", 30, 86.40, "oral suspension")
orb(M, R, "Tirzepatide 2mg/mL Suspension - 30mL", "P", 60, 138.00, "oral suspension")
orb(M, R, "Tirzepatide 3mg/mL Suspension - 30mL", "P", 90, 210.00, "oral suspension")

R = "Injectable"
M = "BPC-157"
rimo(M, R, "BPC-157 3mg/1ml vial", 15, 75, 73, 69, "Vial volume not printed; 5 mL assumed to match Orbit S")
orb(M, R, "BPC-157 3mg/1ml 5ml", "S", 15, 84.00); orb(M, R, "DMP- BPC 157 3mg/mL", "R", 15, 82.80, "volume not printed, 5 mL assumed")
orb(M, R, "BPC 157 5mg/mL (5ml)", "G", 25, 102.00); orb(M, R, "BPC 157 10mg/mL (5ml)", "G", 50, 144.00)
M = "TB-500"
rimo(M, R, "TB-500 10mg/3ml vial", 10, 75, 73, 69)
orb(M, R, "TB-500 10mg/3ml", "S", 10, 78.00); orb(M, R, "TB500 5mg/mL (5ml)", "G", 25, 180.00); orb(M, R, "TB500 10mg/mL (5ml)", "G", 50, 210.00)
M = "MOTS-C"
rimo(M, R, "MOTS-C 2mg/1ml vial", 10, 75, 73, 69, "Vial volume not printed; 5 mL assumed")
orb(M, R, "Mots-C 2mg/mL", "S", 10, 102.00, "volume not printed, 5 mL assumed"); orb(M, R, "DMP- MOTS-C 2mg/mL", "R", 10, 82.80, "volume not printed, 5 mL assumed"); orb(M, R, "Mots C 20mg/mL (5ml)", "G", 100, 132.00)
M = "Sermorelin"
rimo(M, R, "Sermorelin High Dose 9 mg / 9 mL", 9, 90, 75, 65)
orb(M, R, "Sermorelin(503B) - 9mg vial (0.9mg/ml x 10ml)", "P", 9, 88.80); orb(M, R, "SERMORELIN 1 MG/ML 9ML VIAL", "V", 9, 109.20)
orb(M, R, "SERMORELIN 1MG/ML 3ML VIAL", "V", 3, 46.80); orb(M, R, "Sermorelin 4mg/mL (5ml)", "G", 20, 90.00); orb(M, R, "SERMORELIN 1000 MCG/ML 30 mL", "V", 30, 140.40)
M = "NAD+"
rimo(M, R, "NAD+ 100 mg/mL · 1,000 mg", 1000, 95, 85, 65)
orb(M, R, "NAD+ Solution 200mg/1.0ml (5ml)", "G", 1000, 72.00); orb(M, R, "NAD+ Solution 100mg/ml (10ml)", "S", 1000, 84.00); orb(M, R, "NAD+ Solution 100mg/ml (5ml)", "S", 500, 66.00)
orb(M, R, "NAD+ 100MG/ML 6 ml", "V", 600, 78.00); orb(M, R, "NAD+ 200 MG/ML (6ml)", "V", 1200, 78.00); orb(M, R, "NAD+ 300MG/ML 6 ml", "V", 1800, 78.00)
orb(M, R, "NAD+ (Annovex) 200MG/ML (10ml)", "V", 2000, 109.20); orb(M, R, "DMP-NAD+ - 1000mg Total - 28 Days Supply", "R", 1000, 88.80); orb(M, R, "DMP-NAD+ - 500mg Total - 28 Days Supply", "R", 500, 40.80)
M = "Glutathione"
rimo(M, R, "Glutathione 2,000 mg", 2000, 80, 75, 65)
orb(M, R, "GLUTATHIONE 200MG/ML 10ml Vial", "V", 2000, 46.80); orb(M, R, "GLUTATHIONE 200MG/ML 6 ml", "V", 1200, 28.08)
orb(M, R, "Glutathione(503B) 200 mg/mL - 5mL (1000mg)", "P", 1000, 109.02); orb(M, R, "Glutathione (503B) - 200 mg/mL - 30 mL vial", "P", 6000, 109.02)
