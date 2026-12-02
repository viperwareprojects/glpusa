// Product pages: plan pricing (month-to-month, 3, 6, 12 months) on top of the strength price, and the offer card.
// Runs after site.js, so its outputs win. Plan prices are the month-to-month price times a multiplier, rounded to the nearest $..9.
(function () {
  var box = document.querySelector('[data-configurator]'); if (!box) return;
  var hasPlans = box.hasAttribute('data-plans');
  var FIRST = 49;
  var PLANS = {
    m1: { months: 1, mult: 1, label: 'Month-to-month', short: 'month-to-month' },
    m3: { months: 3, mult: 0.93, label: '3-month plan', short: '3-month plan' },
    m6: { months: 6, mult: 0.80, label: '6-month plan', short: '6-month plan' },
    m12: { months: 12, mult: 0.66, label: '12-month plan', short: '12-month plan' }
  };
  function near9(x) { var lo = Math.floor(x / 10) * 10 - 1, hi = lo + 10; return (x - lo) <= (hi - x) ? lo : hi; }
  function money(n) { return '$' + n; }
  function firstPriced() { return box.querySelector('input[name=strength][data-price]'); }
  function strengthInput() { return box.querySelector('input[name=strength]:checked') || firstPriced(); }
  function base() { var r = strengthInput(); var p = +(r && r.dataset.price); if (!p) { var f = firstPriced(); p = +(f && f.dataset.price); } return p || 0; }
  function planId() { var r = box.querySelector('input[name=plan]:checked'); return hasPlans && r ? r.value : 'm1'; }
  function priceFor(b, id) { var pl = PLANS[id]; return pl.months === 1 ? b : near9(b * pl.mult); }
  function totalFor(id, per) { var pl = PLANS[id]; return pl.months === 1 ? per : FIRST + (pl.months - 1) * per; }
  function fmtMoney(n) { return '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function setAll(sel, fn) { document.querySelectorAll(sel).forEach(fn); }
  function withPlan(href, id) { try { var u = new URL(href, location.origin); if (hasPlans) u.searchParams.set('plan', id); return u.pathname + u.search; } catch (e) { return href; } }
  function render() {
    var b = base(); var id = planId(); var pl = PLANS[id]; var per = priceFor(b, id);
    var r = strengthInput(); var f = firstPriced();
    var sLabel = r && r.value !== 'auto' ? r.value : (f ? f.value + ' starter' : '');
    Object.keys(PLANS).forEach(function (k) {
      var pr = priceFor(b, k);
      setAll('[data-plan-price="' + k + '"]', function (e) { e.textContent = money(pr); });
      setAll('[data-plan-was="' + k + '"]', function (e) { e.textContent = money(b); });
      setAll('[data-plan-save="' + k + '"]', function (e) { e.textContent = Math.round((1 - pr / b) * 100) + '%'; });
      setAll('[data-plan-bill="' + k + '"]', function (e) { e.textContent = PLANS[k].months === 1 ? 'Billed monthly' : 'Billed ' + fmtMoney(totalFor(k, pr)) + ' upfront'; });
    });
    setAll('[data-out="price"]', function (e) { e.textContent = money(per); });
    setAll('[data-out="cadence"]', function (e) { e.textContent = 'per month at ' + sLabel + ', ' + (hasPlans ? pl.short : 'billed monthly'); });
    setAll('[data-out="cadence-short"]', function (e) { e.textContent = hasPlans ? pl.short : 'billed monthly'; });
    setAll('[data-out="cta"]', function (e) { e.textContent = 'Start intake, ' + money(per) + '/mo'; });
    var total = totalFor(id, per);
    setAll('[data-out="promo"]', function (e) { if (hasPlans && pl.months > 1) { e.textContent = pl.label + ': ' + fmtMoney(total) + ' billed upfront for ' + pl.months + ' months (first month ' + money(FIRST) + ', then ' + money(per) + '/mo). Membership included.'; e.hidden = false; } else { e.hidden = true; } });
    setAll('[data-out="offer-sub"]', function (e) { e.textContent = sLabel + ' · ' + (hasPlans ? pl.label : 'Billed monthly') + ' · ' + (box.dataset.ship || 'ships cold-packed'); });
    setAll('[data-out="offer-note"]', function (e) { e.textContent = hasPlans && pl.months > 1 ? fmtMoney(total) + ' billed upfront' : 'Billed monthly · cancel any time'; });
    var dl = box.querySelector('[data-strength-detail]'); if (dl && hasPlans && r) dl.textContent = (r.dataset.detail || '').replace(/\s*·\s*\$\d+\/mo.*$/, '').replace(/\s*\(\$\d+\/mo\)/, '');
    box.querySelectorAll('[data-intake-link]').forEach(function (a) { a.setAttribute('href', withPlan(a.getAttribute('href'), id)); });
    var sl = document.querySelector('[data-sticky-link]'); if (sl) sl.setAttribute('href', withPlan(sl.getAttribute('href'), id));
    try { if (hasPlans) sessionStorage.setItem('glpusa.plan', id + ':' + per + ':' + total); else sessionStorage.removeItem('glpusa.plan'); } catch (e) {}
  }
  var q = new URLSearchParams(location.search); var pq = q.get('plan');
  if (hasPlans && pq && box.querySelector('input[name=plan][value="' + pq + '"]')) box.querySelector('input[name=plan][value="' + pq + '"]').checked = true;
  box.querySelectorAll('input[name=strength], input[name=plan]').forEach(function (i) { i.addEventListener('change', function () { setTimeout(render, 0); }); });
  var pick = document.querySelector('[data-sticky-strength]'); if (pick && hasPlans) pick.querySelectorAll('option').forEach(function (o) { o.textContent = o.textContent.replace(/\s*·\s*\$\d+(\/mo)?/, ''); }); if (pick) pick.addEventListener('change', function () { setTimeout(render, 0); });
  render();
})();
