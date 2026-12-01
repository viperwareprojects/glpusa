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
      const s = p.strengths.find((x) => x.label === c.strength);
      return s ? s.price : p.minPrice;
    },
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
      body.innerHTML = `<div class="cartline">
        <div class="art">${ART[c.sku]}</div>
        <div><b>${p.name}</b><div class="meta">${c.strength === 'auto' ? 'Strength set by your provider · starts at ' + p.strengths[0].label : c.strength + ' · ' + p.unit}</div>
          <div class="meta">${PRODUCT[c.sku].indication === 't2d' ? 'FDA-approved for type 2 diabetes' : 'FDA-approved for weight loss'} · billed monthly</div>
          <button class="remove" data-cart-remove>Remove</button></div>
      </div>
      <div class="cart-incl"><h4>Included</h4><ul>${p.inBox.map((t) => `<li>${ICON_CHECK}<span>${t}</span></li>`).join('')}</ul></div>`;
      foot.innerHTML = `<div class="cart-total"><span><small>Billed monthly, cancel any time</small></span><span><b class="num">${money(per)}</b><small>/mo</small></span></div>
        <a class="btn btn--primary btn--block btn--lg" href="/intake?sku=${c.sku}&strength=${encodeURIComponent(c.strength)}">Review and continue</a>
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

  /* ---------- landing gate: header slides in once it scrolls away ---------- */
  const gate = $('[data-gate]');
  if (gate) {
    const io = new IntersectionObserver(([e]) => document.body.classList.toggle('is-past-gate', e.intersectionRatio < 0.12), { threshold: [0, 0.12, 0.5, 1] });
    io.observe(gate);
  }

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
    const state = () => ({ sku, strength: ($('input[name=strength]:checked', box) || {}).value || 'auto' });
    const update = () => {
      const s = state();
      const per = cart.price(s);
      const st = p.strengths.find((x) => x.label === s.strength);
      out('price').forEach((el) => (el.textContent = money(per)));
      out('cadence').forEach((el) => (el.textContent = `per month at ${st ? st.label : p.strengths[0].label + ' starter'}, billed monthly`));
      out('cta').forEach((el) => (el.textContent = `Start intake, ${money(per)}/mo`));
      out('strength').forEach((el) => (el.textContent = s.strength === 'auto' ? 'Provider-set strength' : s.strength));
      $$('[data-intake-link]', box).forEach((a) => (a.href = `/intake?sku=${sku}&strength=${encodeURIComponent(s.strength)}`));
      const stageLabel = $('[data-stage-strength]');
      if (stageLabel) stageLabel.textContent = s.strength === 'auto' ? p.strengths[0].label + ' starter' : s.strength;
    };
    $$('input', box).forEach((i) => i.addEventListener('change', update));
    $$('[data-add-cart]', box).forEach((b) =>
      b.addEventListener('click', () => { cart.set(state()); cart.open(); })
    );
    const q = new URLSearchParams(location.search);
    if (q.get('strength') && $(`input[name=strength][value="${q.get('strength')}"]`, box)) $(`input[name=strength][value="${q.get('strength')}"]`, box).checked = true;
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
  $$('[data-intake]').forEach((form) => {
    const steps = $$('.intake__step', form), prog = $$('.intake__prog i', form);
    let i = 0;
    const q = new URLSearchParams(location.search);
    const sel = { sku: q.get('sku'), strength: q.get('strength') || 'auto' };
    if (!sel.sku || !PRODUCT[sel.sku]) { const c = cart.get(); if (c) Object.assign(sel, c); }
    const summary = $('[data-intake-summary]', form);
    if (summary) {
      if (sel.sku && PRODUCT[sel.sku]) {
        const p = PRODUCT[sel.sku];
        summary.innerHTML = `<div class="art">${ART[sel.sku]}</div><div><b>${p.name}</b><small>${sel.strength === 'auto' ? 'Strength set by your provider' : sel.strength} · ${money(cart.price(sel))}/mo, billed monthly</small><br><a class="link small" href="/products/${sel.sku}">Change</a></div>`;
      } else {
        summary.innerHTML = `<div class="art"></div><div><b>No product selected</b><small>That is fine. Your provider can recommend one, or <a class="link" href="/find-my-form">find your form</a> first.</small></div>`;
      }
    }
    const show = (n) => { i = n; steps.forEach((s, k) => s.classList.toggle('is-on', k === n)); prog.forEach((b, k) => b.classList.toggle('is-on', k <= n)); window.scrollTo({ top: form.getBoundingClientRect().top + window.scrollY - 120, behavior: reduced ? 'auto' : 'smooth' }); };
    const validate = (step) => {
      let ok = true;
      $$('[data-required]', step).forEach((group) => {
        const err = $('.err', group);
        let filled;
        const inputs = $$('input, select, textarea', group);
        if (inputs.some((x) => x.type === 'radio' || x.type === 'checkbox')) filled = inputs.some((x) => x.checked);
        else filled = inputs.every((x) => x.value.trim() !== '' && !x.validationMessage);
        if (err) err.classList.toggle('is-on', !filled);
        if (!filled) ok = false;
      });
      return ok;
    };
    const next = () => { if (validate(steps[i])) show(Math.min(steps.length - 1, i + 1)); };
    $$('[data-next]', form).forEach((b) => b.addEventListener('click', next));
    // one-tap advance
    $$('[data-auto]', form).forEach((inp) => inp.addEventListener('change', () => { if (inp.checked) setTimeout(next, 180); }));
    // "none of these" clears the rest; any other clears "none"
    $$('[data-none]', form).forEach((none) => {
      const group = $$(`input[name="${none.name}"]`, form);
      none.addEventListener('change', () => { if (none.checked) group.forEach((x) => { if (x !== none) x.checked = false; }); });
      group.forEach((x) => { if (x !== none) x.addEventListener('change', () => { if (x.checked) none.checked = false; }); });
    });
    // reveal follow-up fields
    $$('[data-reveal]', form).forEach((inp) => {
      const group = $$(`input[name="${inp.name}"]`, form);
      const sync = () => { const el = $('#' + inp.dataset.reveal, form); if (el) el.hidden = !inp.checked; };
      group.forEach((x) => x.addEventListener('change', sync));
    });
    // 18+ check
    const dob = $('[data-dob]', form);
    if (dob) dob.addEventListener('change', () => {
      const d = new Date(dob.value); const now = new Date();
      let age = now.getFullYear() - d.getFullYear();
      if (now.getMonth() < d.getMonth() || (now.getMonth() === d.getMonth() && now.getDate() < d.getDate())) age--;
      const bad = !dob.value || isNaN(d) || age < 18 || age > 110;
      dob.setCustomValidity(bad ? 'under18' : '');
      $('[data-dob-err]', form).classList.toggle('is-on', bad);
    });
    $$('[data-prev]', form).forEach((b) => b.addEventListener('click', () => show(Math.max(0, i - 1))));
    // state check
    const stateSel = $('[name=state]', form);
    const stateNote = $('[data-state-note]', form);
    if (stateSel && stateNote) stateSel.addEventListener('change', () => { const v = stateSel.value; stateNote.hidden = !v; stateNote.className = 'notice ' + (CAT.statesUnavailable.includes(v) ? 'notice--warn' : 'notice--ok'); $('span', stateNote).textContent = CAT.statesUnavailable.includes(v) ? `We are not yet able to treat patients in ${v}. Leave your email on the contact page and we will tell you when that changes.` : `Good news: licensed providers are available in ${v}.`; });
    // exclusion gate
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validate(steps[i])) return;
      const excl = $$('input[name=conditions]:checked', form).filter((x) => x.value !== 'none');
      const data = Object.fromEntries(new FormData(form).entries());
      // No PHI is stored client-side. Submission posts to the HIPAA-covered intake vendor once wired (see README).
      const endpoint = form.dataset.endpoint;
      const done = () => { store.del(cart.key); location.href = '/intake/thanks' + (excl.length ? '?review=1' : ''); };
      if (endpoint) fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, selection: sel }) }).then(done, done);
      else done();
    });
    show(0);
  });

  /* ---------- count-up stats ---------- */
  $$('[data-count-up]').forEach((el) => {
    const to = Number(el.dataset.countUp);
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); if (reduced) { el.textContent = to; return; } const t0 = performance.now(); const step = (t) => { const k = Math.min(1, (t - t0) / 900); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); });
    io.observe(el);
  });
})();
