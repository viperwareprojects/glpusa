/* GLPUSA — interaction layer. No framework, no tracking. */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CAT = JSON.parse($('#glpusa-catalog').textContent);
  const ART = JSON.parse($('#glpusa-art').textContent);
  const PRODUCT = Object.fromEntries(CAT.products.map((p) => [p.sku, p]));
  const money = (n) => '$' + Number(n).toLocaleString('en-US');
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
    del(k) { try { localStorage.removeItem(k); } catch {} },
  };
  const ICON_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/></svg>';

  /* ---------- announcement + header ---------- */
  const ann = $('[data-announce]');
  if (ann) {
    if (store.get('glpusa.announce', false)) ann.hidden = true;
    $('[data-announce-dismiss]', ann)?.addEventListener('click', () => { ann.hidden = true; store.set('glpusa.announce', true); });
  }
  const header = $('[data-header]');
  const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const mnav = $('[data-mobile-nav]');
  $$('[data-nav-toggle]').forEach((b) =>
    b.addEventListener('click', () => {
      const open = !mnav.classList.contains('is-open');
      mnav.classList.toggle('is-open', open);
      mnav.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('no-scroll', open);
      $$('[data-nav-toggle]').forEach((x) => x.setAttribute('aria-expanded', String(open)));
    })
  );

  /* ---------- cart ---------- */
  const cart = {
    key: 'glpusa.cart',
    get() { const c = store.get(this.key, null); return c && PRODUCT[c.sku] ? c : null; },
    set(c) { if (c) store.set(this.key, c); else store.del(this.key); this.render(); },
    price(c) {
      const p = PRODUCT[c.sku];
      const s = p.strengths.find((x) => x.label === c.strength) || (p.plans ? p.strengths[0] : null);
      if (!s) return p.minPrice;
      const plan = p.plans ? c.plan || 'm2m' : 'm2m';
      return plan !== 'm2m' && s.plan && s.plan[plan] ? s.plan[plan] : s.price;
    },
    plan(c) {
      const p = PRODUCT[c.sku];
      return p.plans ? p.plans.find((x) => x.id === (c.plan || 'm2m')) || p.plans[p.plans.length - 1] : null;
    },
    planQ(c) { return PRODUCT[c.sku].plans ? '&plan=' + encodeURIComponent(c.plan || 'm2m') : ''; },
    render() {
      const c = this.get();
      const count = $('[data-cart-count]');
      if (count) { count.hidden = !c; count.textContent = c ? '1' : '0'; }
      const body = $('[data-cart-body]'), foot = $('[data-cart-foot]');
      if (!body) return;
      if (!c) {
        body.innerHTML = `<div class="cart-empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><p>Nothing here yet.</p><p class="small mt-8">Pick a form, choose a plan, and your selection lands here.</p><div class="row mt-24" style="justify-content:center"><a class="btn btn--secondary btn--sm" href="/tablets">Tablets</a><a class="btn btn--secondary btn--sm" href="/injectable-vials">Vials</a><a class="btn btn--secondary btn--sm" href="/weight-loss-pens">Pens</a></div></div>`;
        foot.innerHTML = '';
        return;
      }
      const p = PRODUCT[c.sku];
      const per = this.price(c);
      const pl = this.plan(c);
      const planMeta = pl ? `<div class="meta">${pl.label}${pl.id !== 'm2m' ? ' · first month ' + money(p.firstMonth) + ' · membership included' : ' · cancel any time'}</div>` : '';
      body.innerHTML = `<div class="cartline">
        <div class="art">${ART[c.sku]}</div>
        <div><b>${p.name}</b><div class="meta">${c.strength === 'auto' ? 'Strength set by your provider · starts at ' + p.strengths[0].label : c.strength + ' · ' + p.unit}</div>${planMeta}
          <div class="meta">${PRODUCT[c.sku].maker === 'glpusa' ? 'Compounded · not FDA-approved' : PRODUCT[c.sku].indication === 't2d' ? 'FDA-approved for type 2 diabetes' : 'FDA-approved for weight loss'} · billed monthly</div>
          <button class="remove" data-cart-remove>Remove</button></div>
      </div>
      <div class="cart-incl"><h4>Included</h4><ul>${p.inBox.map((t) => `<li>${ICON_CHECK}<span>${t}</span></li>`).join('')}</ul></div>`;
      foot.innerHTML = `<div class="cart-total"><span><small>${pl && pl.id !== 'm2m' ? pl.label + ', billed monthly' : 'Billed monthly, cancel any time'}</small></span><span><b class="num">${money(per)}</b><small>/mo</small></span></div>
        <a class="btn btn--primary btn--block btn--lg" href="/intake?sku=${c.sku}&strength=${encodeURIComponent(c.strength)}${this.planQ(c)}">Review and continue</a>
        <p class="cart-note">Not charged until a licensed provider approves your prescription.</p>`;
      $('[data-cart-remove]', body).addEventListener('click', () => this.set(null));
    },
    open() {
      $('[data-cart-drawer]').classList.add('is-open');
      $('[data-cart-drawer]').setAttribute('aria-hidden', 'false');
      $('[data-backdrop]').classList.add('is-on');
      document.body.classList.add('no-scroll');
      this.render();
    },
    close() {
      $('[data-cart-drawer]')?.classList.remove('is-open');
      $('[data-cart-drawer]')?.setAttribute('aria-hidden', 'true');
      $('[data-backdrop]')?.classList.remove('is-on');
      document.body.classList.remove('no-scroll');
    },
  };
  $$('[data-cart-open]').forEach((b) => b.addEventListener('click', () => cart.open()));
  $$('[data-cart-close], [data-backdrop]').forEach((b) => b.addEventListener('click', () => cart.close()));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { cart.close(); if (mnav?.classList.contains('is-open')) $('[data-nav-toggle]').click(); } });
  cart.render();

  /* ---------- hero form switch ---------- */
  $$('[data-form-switch]').forEach((root) => {
    const buttons = $$('[data-form]', root).filter((b) => b.tagName === 'BUTTON');
    const stage = $('[data-stage]', root) || document;
    const apply = (form, save = true) => {
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.form === form)));
      $$('[data-stage-item]', stage).forEach((el) => el.toggleAttribute('data-active', el.dataset.stageItem === form));
      $$('[data-stage-glow]', stage).forEach((el) => el.toggleAttribute('data-active', el.dataset.stageGlow === form));
      $$('[data-caption]', root).forEach((el) => (el.hidden = el.dataset.caption !== form));
      $$('[data-form-cta]', root).forEach((a) => { const h = a.dataset['href' + form.charAt(0).toUpperCase() + form.slice(1)]; if (h) a.href = h; });
      $$('[data-compare] [data-col]').forEach((td) => td.classList.toggle('is-hi', td.dataset.col === form));
      $$('[data-form-label]', root).forEach((el) => (el.textContent = 'See ' + CAT.forms.find((f) => f.key === form).name.toLowerCase()));
      if (save) store.set('glpusa.form', form);
    };
    buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.form)));
    const initial = root.dataset.formSwitch || store.get('glpusa.form', 'vial');
    apply(['tablet', 'vial', 'pen'].includes(initial) ? initial : 'vial', false);
  });

  /* ---------- pointer tilt on stages ---------- */
  if (!reduced && window.matchMedia('(hover: hover)').matches) {
    $$('[data-tilt]').forEach((el) => {
      const target = $('[data-active] svg', el) ? null : $('svg', el);
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        $$('svg', el).forEach((s) => (s.style.transform = `perspective(1200px) rotateY(${x * 10}deg) rotateX(${-y * 8}deg) translateY(${-Math.abs(x) * 6}px)`));
      });
      el.addEventListener('pointerleave', () => $$('svg', el).forEach((s) => (s.style.transform = '')));
      void target;
    });
  }

  /* ---------- catalog filters ---------- */
  $$('[data-filter-group]').forEach((group) => {
    const chips = $$('[data-filter]', group);
    const grid = $(group.dataset.filterGroup);
    if (!grid) return;
    chips.forEach((c) =>
      c.addEventListener('click', () => {
        chips.forEach((x) => x.setAttribute('aria-pressed', String(x === c)));
        const v = c.dataset.filter;
        $$('[data-form]', grid).forEach((card) => {
          const show = v === 'all' || card.dataset.form === v || card.dataset.compound === v || card.dataset.maker === v;
          card.classList.toggle('is-hidden', !show);
        });
      })
    );
  });

  /* ---------- accordion ---------- */
  $$('[data-accordion]').forEach((acc) => {
    const items = $$('.acc__item', acc);
    const openItem = (item, open) => {
      const btn = $('.acc__btn', item), panel = $('.acc__panel', item);
      btn.setAttribute('aria-expanded', String(open));
      panel.classList.toggle('is-open', open);
    };
    items.forEach((item) =>
      $('.acc__btn', item).addEventListener('click', () => {
        const isOpen = $('.acc__btn', item).getAttribute('aria-expanded') === 'true';
        items.forEach((x) => openItem(x, false));
        openItem(item, !isOpen);
        if (!isOpen) history.replaceState(null, '', '#' + item.id);
      })
    );
    if (location.hash) { const t = $(location.hash); if (t && acc.contains(t)) { openItem(t, true); setTimeout(() => t.scrollIntoView({ block: 'center' }), 50); } }
    const search = $('[data-faq-search]');
    if (search && acc.id === 'faq-all') {
      search.addEventListener('input', () => {
        const q = search.value.trim().toLowerCase();
        items.forEach((item) => { const hit = !q || item.dataset.q.includes(q) || $('.acc__panel p', item).textContent.toLowerCase().includes(q); item.classList.toggle('is-hidden', !hit); });
        $$('[data-faq-group]').forEach((g) => (g.hidden = !$$('.acc__item:not(.is-hidden)', g).length));
      });
    }
  });

  /* ---------- product configurator ---------- */
  $$('[data-configurator]').forEach((box) => {
    const sku = box.dataset.configurator;
    const p = PRODUCT[sku];
    const sticky = $('[data-sticky]');
    const out = (k) => $$(`[data-out="${k}"]`);
    const state = () => {
      const st = { sku, strength: ($('input[name=strength]:checked', box) || {}).value || 'auto' };
      if (p.plans) st.plan = ($('input[name=plan]:checked', box) || {}).value || 'm2m';
      return st;
    };
    const update = () => {
      const s = state();
      const per = cart.price(s);
      const st = p.strengths.find((x) => x.label === s.strength);
      const pl = cart.plan(s);
      out('price').forEach((el) => (el.textContent = money(per)));
      out('cadence').forEach((el) => (el.textContent = `per month at ${st ? st.label : p.strengths[0].label + ' starter'}, ${pl && pl.id !== 'm2m' ? pl.label : 'billed monthly'}`));
      out('cta').forEach((el) => (el.textContent = `Start intake, ${money(per)}/mo`));
      out('strength').forEach((el) => (el.textContent = s.strength === 'auto' ? 'Provider-set strength' : s.strength));
      out('plan').forEach((el) => (el.textContent = pl ? pl.label : ''));
      out('first').forEach((el) => (el.textContent = pl && pl.id !== 'm2m' ? `First month ${money(p.firstMonth)}, then ${money(per)}/mo. Membership included.` : `Billed monthly, cancel any time. Membership optional at $14.99/mo.`));
      $$('[data-intake-link]', box).forEach((a) => (a.href = `/intake?sku=${sku}&strength=${encodeURIComponent(s.strength)}${cart.planQ(s)}`));
      if (p.plans) {
        // strength tiles follow the chosen plan; plan rows follow the chosen strength; sticky picker follows both
        const base = st || p.strengths[0];
        $$('.strength', box).forEach((tile) => {
          const inp = $('input', tile), sm = $('[data-strength-price]', tile);
          if (inp && sm && p.strengths.some((y) => y.label === inp.value)) sm.textContent = money(cart.price({ sku, strength: inp.value, plan: s.plan })) + '/mo';
        });
        $$('[data-plan-price]', box).forEach((b) => (b.textContent = money(cart.price({ sku, strength: base.label, plan: b.dataset.planPrice }))));
        const sel = $('[data-sticky-strength]');
        if (sel) $$('option', sel).forEach((o) => {
          o.textContent = o.value === 'auto' ? `Provider picks · ${money(cart.price({ sku, strength: 'auto', plan: s.plan }))}` : `${o.value} · ${money(cart.price({ sku, strength: o.value, plan: s.plan }))}/mo`;
        });
      }
      const stageLabel = $('[data-stage-strength]');
      if (stageLabel) stageLabel.textContent = s.strength === 'auto' ? p.strengths[0].label + ' starter' : s.strength;
    };
    $$('input', box).forEach((i) => i.addEventListener('change', update));
    $$('[data-add-cart]', box).forEach((b) =>
      b.addEventListener('click', () => { cart.set(state()); cart.open(); })
    );
    const q = new URLSearchParams(location.search);
    if (q.get('strength') && $(`input[name=strength][value="${q.get('strength')}"]`, box)) $(`input[name=strength][value="${q.get('strength')}"]`, box).checked = true;
    if (q.get('plan') && $(`input[name=plan][value="${q.get('plan')}"]`, box)) $(`input[name=plan][value="${q.get('plan')}"]`, box).checked = true;
    update();
    if (sticky) {
      const io = new IntersectionObserver(([e]) => sticky.classList.toggle('is-on', !e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
      io.observe(box);
    }
    // thumbnails
    $$('[data-thumb]').forEach((t) =>
      t.addEventListener('click', () => {
        $$('[data-thumb]').forEach((x) => x.setAttribute('aria-pressed', String(x === t)));
        const stage = $('[data-pstage]');
        $$('[data-view]', stage).forEach((v) => (v.hidden = v.dataset.view !== t.dataset.thumb));
      })
    );
  });

  /* ---------- quiz ---------- */
  $$('[data-quiz]').forEach((root) => {
    const qs = $$('.quiz__q', root), prog = $$('.quiz__prog i', root), res = $('[data-quiz-result]', root);
    const answers = [];
    let i = 0;
    const show = (n) => { i = n; qs.forEach((q, k) => q.classList.toggle('is-on', k === n)); prog.forEach((b, k) => b.classList.toggle('is-on', k <= n)); res.classList.remove('is-on'); };
    const finish = () => {
      const [needle, routine, priority, molecule] = answers;
      let form = 'vial';
      if (needle === 'no') form = 'tablet';
      else if (routine === 'daily' && needle !== 'fine') form = 'tablet';
      else if (needle === 'rather-not' || priority === 'ease') form = 'pen';
      if (needle === 'fine' && priority === 'price') form = 'vial';
      const mol = molecule === 'tirzepatide' ? 'tirzepatide' : 'semaglutide';
      const sku = form === 'tablet' ? (mol === 'tirzepatide' ? 'foundayo' : 'wegovy-pill') : form === 'vial' ? (priority === 'price' ? 'glpusa-' + mol + '-vial' : 'zepbound-vial') : mol === 'tirzepatide' ? 'zepbound-kwikpen' : 'wegovy-pen';
      const p = CAT.products.find((x) => x.sku === sku);
      const why = {
        'wegovy-pill': 'FDA-approved semaglutide as a daily pill: no needle, no fridge, the lowest starting price on the site. The tradeoff is a morning rule: empty stomach, small sip of water, wait 30 minutes.',
        'foundayo': 'Lilly’s small-molecule GLP-1 pill with no food or water rules. There is no tirzepatide pill, so this is the Lilly daily option.',
        'zepbound-vial': 'FDA-approved tirzepatide in single-dose vials. A thin insulin needle once a week, and you draw up one vial per dose.',
        'glpusa-semaglutide-vial': 'Compounded semaglutide at our lowest monthly price. A thin insulin needle once a week; not FDA-approved, and we say so on the page.',
        'glpusa-tirzepatide-vial': 'Compounded tirzepatide at our lowest tirzepatide price. A thin insulin needle once a week; not FDA-approved, and we say so on the page.',
        'wegovy-pen': 'Pre-filled, single-dose, click and hold. The simplest weekly routine, and the only one with the heart-event indication.',
        'zepbound-kwikpen': 'Four weekly tirzepatide doses in one pre-filled pen: dial, press, hold. No syringes.',
      }[sku];
      $('[data-result-name]', root).textContent = p.name;
      $('[data-result-why]', root).textContent = why + (molecule === 'unsure' ? ' We defaulted to semaglutide; your provider can recommend tirzepatide if it suits you better.' : '');
      $('[data-result-art]', root).innerHTML = ART[p.sku];
      $('[data-result-link]', root).href = `/products/${p.sku}`;
      $('[data-result-link]', root).innerHTML = `Choose strength, from ${money(p.minPrice)}/mo`;
      qs.forEach((q) => q.classList.remove('is-on'));
      prog.forEach((b) => b.classList.add('is-on'));
      res.classList.add('is-on');
    };
    qs.forEach((q, k) =>
      $$('[data-answer]', q).forEach((b) =>
        b.addEventListener('click', () => { answers[k] = b.dataset.answer; if (k + 1 < qs.length) show(k + 1); else finish(); })
      )
    );
    $$('[data-quiz-back]', root).forEach((b) => b.addEventListener('click', () => show(Math.max(0, i - 1))));
    $('[data-quiz-restart]', root)?.addEventListener('click', () => { answers.length = 0; show(0); });
  });

  /* ---------- stepper progress ---------- */
  $$('[data-stepper]').forEach((el) => {
    const steps = $$('.step', el), line = $('.steps__line i', el);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        steps.forEach((s, k) => setTimeout(() => s.classList.add('is-on'), reduced ? 0 : k * 160));
        if (line) line.style.width = '100%';
        io.disconnect();
      });
    }, { threshold: 0.3 });
    io.observe(el);
  });

  /* ---------- reveal on scroll ---------- */
  const rv = $$('.reveal');
  if (rv.length) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.12 });
    rv.forEach((el) => io.observe(el));
  }

  /* ---------- BMI ---------- */
  $$('[data-bmi]').forEach((root) => {
    const ft = $('[name=ft]', root), inch = $('[name=in]', root), lb = $('[name=lb]', root), out = $('[data-bmi-out]', root);
    const calc = () => {
      const h = (Number(ft.value) || 0) * 12 + (Number(inch.value) || 0), w = Number(lb.value) || 0;
      if (h < 48 || w < 60) { out.hidden = true; return; }
      const bmi = (703 * w) / (h * h);
      const band = bmi >= 30 ? 'in the range providers typically treat' : bmi >= 27 ? 'in a range providers may treat with a weight-related condition' : bmi >= 25 ? 'above the usual threshold only with a weight-related condition' : 'below the range where GLP-1 treatment is usually appropriate';
      out.hidden = false;
      $('b', out).textContent = bmi.toFixed(1);
      $('span', out).textContent = `Your BMI is ${band}. This does not block your intake; a provider makes the call.`;
    };
    [ft, inch, lb].forEach((i) => i.addEventListener('input', calc));
  });

  /* ---------- intake ---------- */
  // Faster intake: skips questions the product page already answered, formats DOB/phone as you type,
  // checks age and ranges inline, jumps between height/weight fields, and never submits early on Enter.
  $$('[data-intake]').forEach((form) => {
    const all = $$('.intake__step', form), progWrap = $('.intake__prog', form);
    const q = new URLSearchParams(location.search);
    const sel = { sku: q.get('sku'), strength: q.get('strength') || 'auto' };
    if (q.get('plan')) sel.plan = q.get('plan');
    if (!sel.sku || !PRODUCT[sel.sku]) { const c = cart.get(); if (c) Object.assign(sel, c); }
    const prod = sel.sku && PRODUCT[sel.sku];
    // A chosen product already answers "which form / which molecule": pre-answer and skip that step.
    if (prod) {
      const f = $(`input[name=form][value="${prod.form}"]`, form); if (f) f.checked = true;
      const m = $(`input[name=molecule][value="${prod.compound}"]`, form); if (m) m.checked = true;
    }
    const steps = all.filter((s) => !(prod && s.hasAttribute('data-skip-if-product')));
    progWrap.innerHTML = steps.map((s) => `<i><span>${s.dataset.title || ''}</span></i>`).join('');
    const prog = $$('i', progWrap);
    steps.forEach((s, k) => { const e = $('.eyebrow', s); if (e) e.textContent = `Step ${k + 1} of ${steps.length}`; s.toggleAttribute('data-last', k === steps.length - 1); });
    $$('[data-intake-summary]', form).forEach((summary) => {
      if (prod) {
        summary.hidden = false;
        summary.innerHTML = `<div class="art">${ART[sel.sku]}</div><div><span class="summary__k">Your selection</span><b>${prod.name}</b><small>${sel.strength === 'auto' ? 'Strength set by your provider' : sel.strength} · ${money(cart.price(sel))}/mo${(() => { const pl = cart.plan(sel); return pl && pl.id !== 'm2m' ? ', ' + pl.label + ', first month ' + money(prod.firstMonth) : ', billed monthly'; })()}</small><a class="link small" href="/products/${sel.sku}">Change</a></div>`;
      } else if (summary.hasAttribute('data-only-if-product')) {
        summary.hidden = true;
      } else {
        summary.innerHTML = `<div class="art"></div><div><b>No product selected</b><small>That is fine. Your provider can recommend one, or <a class="link" href="/find-my-form">find your form</a> first.</small></div>`;
      }
    });

    // The preference step (form + molecule) picks a product when none came from a product page.
    const FORM_SKU = (f, m) => f === 'vial' ? (m === 'tirzepatide' ? 'glpusa-tirzepatide-vial' : m === 'semaglutide' ? 'glpusa-semaglutide-vial' : null)
      : f === 'tablet' ? (m === 'semaglutide' ? 'wegovy-pill' : m === 'orforglipron' || m === 'tirzepatide' ? 'foundayo' : null)
      : f === 'pen' ? (m === 'tirzepatide' ? 'zepbound-kwikpen' : m === 'semaglutide' ? 'wegovy-pen' : null) : null;
    const fromPage = !!prod;
    const syncPick = () => {
      if (fromPage) return;
      const f = ($('input[name=form]:checked', form) || {}).value, m = ($('input[name=molecule]:checked', form) || {}).value;
      const sku = FORM_SKU(f, m);
      sel.sku = sku || null; sel.strength = 'auto';
      $$('[data-intake-summary]', form).forEach((summary) => {
        const pp = sku && PRODUCT[sku];
        if (pp) {
          summary.hidden = false;
          summary.innerHTML = `<div class="art">${ART[sku]}</div><div><span class="summary__k">Your preference</span><b>${pp.name}</b><small>Strength and plan set with your provider · from ${money(pp.minPrice)}/mo</small><a class="link small" href="/products/${sku}">See product</a></div>`;
        } else if (summary.hasAttribute('data-only-if-product')) {
          summary.hidden = true;
        } else {
          summary.innerHTML = `<div class="art"></div><div><b>No product selected</b><small>Pick a form and molecule below, or let your provider recommend one.</small></div>`;
        }
      });
    };
    $$('input[name=form], input[name=molecule]', form).forEach((r) => r.addEventListener('change', syncPick));
    if (!fromPage && $('input[name=form]:checked', form)) syncPick();

    let i = 0;
    const show = (n, focus = true) => {
      i = n;
      steps.forEach((s, k) => s.classList.toggle('is-on', k === n));
      all.forEach((s) => { if (!steps.includes(s)) s.classList.remove('is-on'); });
      prog.forEach((b, k) => b.classList.toggle('is-on', k <= n));
      const top = form.getBoundingClientRect().top + window.scrollY - 96;
      if (window.scrollY > top) window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
      if (focus) { const h = $('h2', steps[n]); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
    };

    /* --- parsing + rules --- */
    const parseDob = (v) => {
      let m = v.match(/^\s*(\d{1,2})\s*\/\s*(\d{1,2})\s*\/\s*(\d{4})\s*$/), y, mo, d;
      if (m) { mo = +m[1]; d = +m[2]; y = +m[3]; }
      else if ((m = v.match(/^\s*(\d{4})-(\d{2})-(\d{2})\s*$/))) { y = +m[1]; mo = +m[2]; d = +m[3]; }
      else return null;
      const dt = new Date(y, mo - 1, d);
      return dt.getFullYear() === y && dt.getMonth() === mo - 1 && dt.getDate() === d ? dt : null;
    };
    const ageOf = (dt) => { const now = new Date(); let a = now.getFullYear() - dt.getFullYear(); if (now < new Date(now.getFullYear(), dt.getMonth(), dt.getDate())) a--; return a; };
    const digits = (v) => v.replace(/\D/g, '');
    const rules = {
      dob: (v) => { const dt = parseDob(v); if (!dt) return 'Enter your date of birth as MM/DD/YYYY.'; const a = ageOf(dt); if (a < 18) return 'You must be 18 or older to start treatment.'; if (a > 110) return 'Check the year.'; return ''; },
      ft: (v) => (+v >= 3 && +v <= 8 ? '' : 'Feet: 3 to 8.'),
      in: (v) => (v !== '' && +v >= 0 && +v <= 11 ? '' : 'Inches: 0 to 11.'),
      lb: (v) => (+v >= 60 && +v <= 800 ? '' : 'Weight: 60 to 800 lb.'),
      email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter a valid email.'),
      phone: (v) => (digits(v).replace(/^1(?=\d{10}$)/, '').length === 10 ? '' : 'Enter a 10-digit US mobile number.'),
    };
    const checkGroup = (group) => {
      const err = $('.err', group);
      if (err && !err.dataset.msg) err.dataset.msg = err.textContent;
      const inputs = $$('input, select, textarea', group).filter((x) => x.type !== 'hidden');
      let msg = '';
      if (inputs.some((x) => x.type === 'radio' || x.type === 'checkbox')) { if (!inputs.some((x) => x.checked)) msg = err ? err.dataset.msg : 'Required.'; }
      else for (const x of inputs) {
        if (x.value.trim() === '') { msg = err ? err.dataset.msg : 'Required.'; break; }
        const r = rules[x.name] && rules[x.name](x.value);
        if (r) { msg = r; break; }
      }
      if (err) { err.textContent = msg || err.dataset.msg; err.classList.toggle('is-on', !!msg); }
      group.classList.toggle('has-err', !!msg);
      inputs.forEach((x) => (msg ? x.setAttribute('aria-invalid', 'true') : x.removeAttribute('aria-invalid')));
      return !msg;
    };
    const validate = (step, focusFirst = true) => {
      const bad = $$('[data-required]', step).filter((g) => !checkGroup(g));
      if (bad.length && focusFirst) {
        const g = bad[0], target = $('input:not([type=radio]):not([type=checkbox]), select, textarea', g) || $('input', g);
        g.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
        if (target) setTimeout(() => target.focus({ preventScroll: true }), reduced ? 0 : 250);
      }
      return !bad.length;
    };
    // Clear an error as soon as the field is fixed; re-check after it was flagged.
    $$('[data-required]', form).forEach((g) => {
      const re = () => { if (g.classList.contains('has-err')) checkGroup(g); };
      g.addEventListener('input', re); g.addEventListener('change', re);
    });
    const next = () => { if (!validate(steps[i])) return; if (i < steps.length - 1) show(i + 1); else finish(); };
    $$('[data-next]', form).forEach((b) => b.addEventListener('click', next));
    $$('[data-prev]', form).forEach((b) => b.addEventListener('click', () => show(Math.max(0, i - 1))));

    // Enter moves to the next step instead of submitting the whole intake early.
    form.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' || e.isComposing) return;
      const t = e.target;
      if (t.tagName === 'TEXTAREA' || t.tagName === 'BUTTON' || t.tagName === 'A') return;
      e.preventDefault();
      if (t.name === 'ft') return $('[name=in]', form).focus();
      if (t.name === 'in') return $('[name=lb]', form).focus();
      if (t.name === 'first') return $('[name=last]', form).focus();
      if (t.name === 'last') return $('[name=email]', form).focus();
      if (t.name === 'email') return $('[name=phone]', form).focus();
      next();
    });

    /* --- typing helpers --- */
    const fmt = (el, f) => el && el.addEventListener('input', (e) => {
      if (e.inputType && e.inputType.startsWith('delete')) return;
      const v = f(el.value); if (v !== el.value) el.value = v;
    });
    fmt($('[name=dob]', form), (v) => {
      if (/^\d{4}-\d{2}-\d{2}$/.test(v)) { const [y, m, d] = v.split('-'); return `${m}/${d}/${y}`; } // autofill in ISO
      let d = digits(v);
      // "3/" or "3/7/" typed with single digits: pad them.
      const parts = v.split('/');
      if (parts.length > 1) d = parts.map((p, k) => (k < parts.length - 1 && p.length === 1 ? '0' + p : p)).join('').replace(/\D/g, '');
      d = d.slice(0, 8);
      if (d.length === 1 && +d > 1) d = '0' + d;
      if (d.length === 3 && +d[2] > 3) d = d.slice(0, 2) + '0' + d[2];
      return d.length > 4 ? `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}` : d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` + (d.length === 4 ? '/' : '') : d + (d.length === 2 ? '/' : '');
    });
    fmt($('[name=phone]', form), (v) => {
      let d = digits(v); if (d.length === 11 && d[0] === '1') d = d.slice(1); d = d.slice(0, 10);
      if (!d) return '';
      return d.length < 4 ? `(${d}` : d.length < 7 ? `(${d.slice(0, 3)}) ${d.slice(3)}` : `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
    });
    // Height: one digit of feet jumps to inches; a complete inches value jumps to weight.
    const ft = $('[name=ft]', form), inch = $('[name=in]', form), lb = $('[name=lb]', form);
    ft && ft.addEventListener('input', () => { if (/^[3-8]$/.test(ft.value)) inch.focus(); });
    inch && inch.addEventListener('input', () => { if (/^([02-9]|1[01])$/.test(inch.value)) lb.focus(); });

    // "None of these" and the specific conditions cancel each other out.
    const excl = $$('input[name=exclusions]', form), none = excl.find((x) => x.value === 'none');
    excl.forEach((x) => x.addEventListener('change', () => {
      if (!x.checked) return;
      if (x === none) excl.forEach((y) => { if (y !== none) y.checked = false; });
      else if (none) none.checked = false;
    }));
    // One-tap "None" answers for free-text fields.
    $$('[data-fill]', form).forEach((b) => b.addEventListener('click', () => {
      const t = $('#' + b.dataset.fillTarget, form); if (!t) return;
      t.value = b.dataset.fill; t.dispatchEvent(new Event('input', { bubbles: true }));
      $$(`[data-fill-target="${b.dataset.fillTarget}"]`, form).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    }));
    $$('[data-fill-target]', form).forEach((b) => { const t = $('#' + b.dataset.fillTarget, form); t && t.addEventListener('input', () => { if (t.value !== b.dataset.fill) b.setAttribute('aria-pressed', 'false'); }); });

    // Steps that are only taps advance on their own once every answer is in.
    steps.forEach((s, k) => {
      if ($('input:not([type=radio]):not([type=checkbox]), select, textarea', s) && !s.hasAttribute('data-auto-advance')) return;
      $$('input[type=radio]', s).forEach((r) => r.addEventListener('change', () => {
        if (k !== i || k === steps.length - 1) return;
        if ($$('[data-required]', s).every((g) => $$('input', g).some((x) => x.checked))) setTimeout(() => { if (i === k && validate(s, false)) show(k + 1); }, reduced ? 0 : 280);
      }));
    });

    // Email typo catcher: "gmial.con" -> one tap to fix.
    const email = $('[name=email]', form), hint = $('[data-email-hint]', form);
    if (email && hint) {
      const common = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com', 'aol.com', 'live.com', 'msn.com', 'comcast.net', 'me.com', 'att.net', 'verizon.net', 'protonmail.com'];
      // Edit distance where swapping two neighbouring letters ("gmial") counts as one typo.
      const dist = (a, b) => {
        const d = Array.from({ length: a.length + 1 }, (_, k) => [k]);
        for (let j = 1; j <= b.length; j++) d[0][j] = j;
        for (let x = 1; x <= a.length; x++) for (let j = 1; j <= b.length; j++) {
          d[x][j] = Math.min(d[x - 1][j] + 1, d[x][j - 1] + 1, d[x - 1][j - 1] + (a[x - 1] === b[j - 1] ? 0 : 1));
          if (x > 1 && j > 1 && a[x - 1] === b[j - 2] && a[x - 2] === b[j - 1]) d[x][j] = Math.min(d[x][j], d[x - 2][j - 2] + 1);
        }
        return d[a.length][b.length];
      };
      const check = () => {
        const v = email.value.trim().toLowerCase(), at = v.lastIndexOf('@');
        hint.hidden = true;
        if (at < 1) return;
        const dom = v.slice(at + 1); if (!dom || common.includes(dom)) return;
        const best = common.map((c) => [c, dist(dom, c)]).sort((a, b) => a[1] - b[1])[0];
        if (best[1] > 0 && best[1] <= 2) { const fix = v.slice(0, at + 1) + best[0]; hint.hidden = false; hint.innerHTML = `Did you mean <button type="button" class="link">${fix}</button>?`; $('button', hint).onclick = () => { email.value = fix; hint.hidden = true; email.dispatchEvent(new Event('input', { bubbles: true })); }; }
      };
      email.addEventListener('blur', check); email.addEventListener('input', () => { if (!hint.hidden) check(); });
    }

    // state check
    const stateSel = $('[name=state]', form);
    const stateNote = $('[data-state-note]', form);
    if (stateSel && stateNote) stateSel.addEventListener('change', () => {
      const v = stateSel.value, name = stateSel.selectedOptions[0] ? stateSel.selectedOptions[0].textContent : v, out = CAT.statesUnavailable.includes(v);
      stateNote.hidden = !v; stateNote.className = 'notice ' + (out ? 'notice--warn' : 'notice--ok') + ' mt-16';
      $('span', stateNote).textContent = out ? `We are not yet able to treat patients in ${name}. Leave your email on the contact page and we will tell you when that changes.` : `Good news: licensed providers are available in ${name}.`;
      if (!out && !$('[name=dob]', form).value) setTimeout(() => $('[name=dob]', form).focus(), 50);
    });

    // exclusion gate + submit
    const finish = () => {
      for (let k = 0; k < steps.length; k++) if (!validate(steps[k], false)) { show(k); validate(steps[k]); return; }
      const ex = $$('input[name=exclusions]:checked', form).filter((x) => x.value !== 'none');
      const data = Object.fromEntries(new FormData(form).entries());
      const dt = parseDob(data.dob || ''); if (dt) data.dob = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
      data.phone = digits(data.phone || '').replace(/^1(?=\d{10}$)/, '');
      ['exclusions', 'conditions', 'tried', 'consent'].forEach((k) => (data[k] = $$(`input[name=${k}]:checked`, form).map((x) => x.value)));
      // No PHI is stored client-side. Submission posts to the HIPAA-covered intake vendor once wired (see README).
      const endpoint = form.dataset.endpoint;
      const btn = $('button[type=submit]', form); if (btn) { btn.disabled = true; btn.classList.add('is-busy'); }
      const done = () => { store.del(cart.key); location.href = '/intake/thanks' + (ex.length ? '?review=1' : ''); };
      if (endpoint) fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, selection: sel }) }).then(done, done);
      else done();
    };
    form.addEventListener('submit', (e) => { e.preventDefault(); next(); });
    show(0, false);
  });

  /* ---------- strength picker detail line + sticky bar picker (pass 3) ---------- */
  $$('[data-configurator]').forEach((box) => {
    const sku = box.dataset.configurator;
    const radios = $$('input[name=strength]', box);
    const detail = $('[data-strength-detail]', box);
    const sticky = $('[data-sticky]');
    const pick = sticky && $('[data-sticky-strength]', sticky);
    const link = sticky && $('[data-sticky-link]', sticky);
    const sync = () => {
      const r = radios.find((x) => x.checked) || radios[0];
      if (!r) return;
      const pr = $('input[name=plan]:checked', box);
      const pp = PRODUCT[sku];
      const planId = pr ? pr.value : 'm2m';
      const planLabel = pp.plans ? (pp.plans.find((y) => y.id === planId) || {}).label : '';
      if (detail) detail.textContent = (r.dataset.detail || '') + (pp.plans ? ` · ${money(cart.price({ sku, strength: r.value, plan: planId }))}/mo${planId !== 'm2m' ? ', ' + planLabel : ', billed monthly'}` : '');
      if (pick && pick.value !== r.value) pick.value = r.value;
      if (link) link.href = `/intake?sku=${sku}&strength=${encodeURIComponent(r.value)}${pp.plans ? '&plan=' + encodeURIComponent(planId) : ''}`;
    };
    radios.forEach((r) => r.addEventListener('change', sync));
    $$('input[name=plan]', box).forEach((r) => r.addEventListener('change', sync));
    if (pick) pick.addEventListener('change', () => {
      const r = radios.find((x) => x.value === pick.value);
      if (r) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
    });
    if (sticky) new MutationObserver(() => sticky.setAttribute('aria-hidden', String(!sticky.classList.contains('is-on'))))
      .observe(sticky, { attributes: true, attributeFilter: ['class'] });
    sync();
  });

  /* ---------- homepage category menu: sticky, highlights the section you are in ---------- */
  $$('[data-catnav]').forEach((nav) => {
    const links = $$('a', nav);
    const secs = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
    const set = (id) => links.forEach((a) => {
      const on = a.getAttribute('href') === '#' + id;
      a.classList.toggle('is-on', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) set(e.target.id); }), { rootMargin: '-40% 0px -55% 0px' });
    secs.forEach((x) => io.observe(x));
    links.forEach((a) => a.addEventListener('click', (ev) => {
      const t = $(a.getAttribute('href')); if (!t) return;
      ev.preventDefault();
      t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      set(t.id);
      history.replaceState(null, '', a.getAttribute('href'));
    }));
    // shadow once it is stuck under the header
    const mark = document.createElement('div'); mark.setAttribute('aria-hidden', 'true'); nav.before(mark);
    new IntersectionObserver(([e]) => nav.classList.toggle('is-stuck', !e.isIntersecting && e.boundingClientRect.top < 120),
      { rootMargin: '-80px 0px 0px 0px' }).observe(mark);
  });

  /* ---------- details that stay open on desktop (pass 5) ---------- */
  const openWide = () => $$('[data-open-desktop]').forEach((d) => { if (window.matchMedia('(min-width: 721px)').matches) d.open = true; });
  openWide();
  window.matchMedia('(min-width: 721px)').addEventListener('change', openWide);

  /* ---------- count-up stats ---------- */
  $$('[data-count-up]').forEach((el) => {
    const to = Number(el.dataset.countUp);
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); if (reduced) { el.textContent = to; return; } const t0 = performance.now(); const step = (t) => { const k = Math.min(1, (t - t0) / 900); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); });
    io.observe(el);
  });
})();
