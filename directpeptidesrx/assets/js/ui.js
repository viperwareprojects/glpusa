/* Direct Peptides Rx — site behaviour: menu, FAQ register, catalog chips, plan picker. */
(function () {
  'use strict';
  document.documentElement.classList.add('has-js');
  /* Internal link helper: when window.DPRX_ROOT is set (relative builds served from a sub-path),
     '/a/b/?q' becomes ROOT + 'a/b/index.html?q'. Otherwise paths are left root-relative. */
  function dpu(p) { var r = window.DPRX_ROOT; if (!r) return p; return r + String(p).replace(/^\//, '').replace(/\/(?=(\?|#|$))/, '/index.html').replace(/^(\?|#)/, 'index.html$1'); }

  /* Hamburger menu (DP pattern: sheet drops from under the header over a frosted scrim). */
  var burger = document.querySelector('.dp-burger');
  var nav = document.getElementById('dp-nav');
  if (burger && nav) {
    document.body.appendChild(nav);
    var setOpen = function (open) {
      nav.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.documentElement.classList.toggle('dp-menu-open', open);
    };
    burger.addEventListener('click', function () { setOpen(!nav.classList.contains('is-open')); });
    nav.addEventListener('click', function (e) { if (e.target === nav || e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  }

  /* FAQ register: one open at a time per panel. */
  document.querySelectorAll('.dp-faq__item').forEach(function (item) {
    var q = item.querySelector('.dp-faq__q');
    if (!q) return;
    q.addEventListener('click', function () {
      var open = item.classList.contains('is-open');
      var panel = item.closest('.dp-faq__grid');
      if (panel) panel.querySelectorAll('.dp-faq__item.is-open').forEach(function (o) { o.classList.remove('is-open'); o.querySelector('.dp-faq__q').setAttribute('aria-expanded', 'false'); });
      item.classList.toggle('is-open', !open);
      q.setAttribute('aria-expanded', !open ? 'true' : 'false');
    });
  });

  /* Catalog chips: filter cards by category or format. */
  var chips = document.querySelectorAll('[data-dp-chip]');
  var cards = document.querySelectorAll('[data-dp-card]');
  if (chips.length && cards.length) {
    var apply = function (key) {
      var n = 0;
      cards.forEach(function (c) {
        var cats = (c.getAttribute('data-cat') || '').split(' ');
        var fmts = (c.getAttribute('data-fmt') || '').split(' ');
        var show = key === 'all' || cats.indexOf(key) > -1 || fmts.indexOf(key) > -1;
        c.hidden = !show; if (show) n++;
      });
      var empty = document.querySelector('.dp-cat__empty'); if (empty) empty.hidden = n > 0;
      chips.forEach(function (ch) { ch.classList.toggle('is-active', ch.getAttribute('data-dp-chip') === key); ch.setAttribute('aria-pressed', ch.getAttribute('data-dp-chip') === key ? 'true' : 'false'); });
      var limit = document.querySelector('[data-dp-limit]');
      if (limit) {
        var max = parseInt(limit.getAttribute('data-dp-limit'), 10), i = 0;
        cards.forEach(function (c) { if (!c.hidden) { i++; if (i > max && !limit.dataset.expanded) c.hidden = true; } });
        limit.hidden = n <= max || !!limit.dataset.expanded;
      }
    };
    chips.forEach(function (ch) { ch.addEventListener('click', function () { apply(ch.getAttribute('data-dp-chip')); }); });
    var limitBtn = document.querySelector('[data-dp-limit]');
    if (limitBtn) limitBtn.addEventListener('click', function () { limitBtn.dataset.expanded = '1'; var act = document.querySelector('[data-dp-chip].is-active'); apply(act ? act.getAttribute('data-dp-chip') : 'all'); });
    var hash = (location.hash || '').replace('#', '');
    var initial = hash && document.querySelector('[data-dp-chip="' + hash + '"]') ? hash : 'all';
    apply(initial);
  }

  /* Plan picker on product pages: keeps the price and the Start link in sync. */
  var plans = document.querySelectorAll('input[name="dp-plan"]');
  if (plans.length) {
    var price = document.querySelector('[data-dp-price]');
    var start = document.querySelector('[data-dp-start]');
    var sync = function () {
      var sel = document.querySelector('input[name="dp-plan"]:checked'); if (!sel) return;
      if (price) price.textContent = '$' + sel.getAttribute('data-price');
      if (start) { var h = start.getAttribute('href').replace(/([?&])plan=[^&#]*&?/, '$1').replace(/[?&]$/, ''); start.setAttribute('href', h + (h.indexOf('?') > -1 ? '&' : '?') + 'plan=' + encodeURIComponent(sel.value)); }
    };
    plans.forEach(function (p) { p.addEventListener('change', sync); });
    sync();
  }

  /* Current-page link in the header. */
  document.querySelectorAll('.dp-head__links a').forEach(function (a) {
    var p = a.getAttribute('href');
    if (p && p !== '/' && location.pathname.indexOf(p.replace(/index\.html$/, '')) > -1) a.classList.add('is-current');
  });

  window.dpToast = function (msg) {
    var t = document.querySelector('.dp-toast');
    if (!t) { t = document.createElement('div'); t.className = 'dp-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('is-on');
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('is-on'); }, 2600);
  };
})();
