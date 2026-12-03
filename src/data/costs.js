// Platform cost inputs. Nothing here is rendered on the site; it is the cost side of the numbers in catalog.js.
// Consult fees are what the treating practice charges per patient consultation on the Rimo platform.
// Each consult covers the stated number of months of refills before the patient has to re-consult.
// Source: Rimo consult fee schedule, 3 Dec 2026. Update here when the schedule changes.

const CONSULT_FEES = [
  { key: 'oral',          label: 'Orals / non-sterile',          fee: 18, coversMonths: 12 },
  { key: 'injectable',    label: 'Injectables (GLP-1, etc.)',    fee: 30, coversMonths: 6 },
  { key: 'hrt',           label: 'HRT',                          fee: 20, coversMonths: 3 },
  { key: 'glpNonInject',  label: 'Non-injectable GLP',           fee: 18, coversMonths: 6 },
];

// Consult cost spread over the months it covers, e.g. the $30 injectable consult is $5 per month of refills.
function consultPerMonth(key) {
  const c = CONSULT_FEES.find((f) => f.key === key);
  return c ? c.fee / c.coversMonths : null;
}

module.exports = { CONSULT_FEES, consultPerMonth };
