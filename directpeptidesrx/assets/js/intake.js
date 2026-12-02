/* Direct Peptides Rx — Get Started intake.
   A client-side, multi-step telehealth intake. Answers are kept in localStorage
   (key dprx-intake) until submitted. On submit the JSON payload is POSTed to
   window.DPRX.intakeEndpoint when one is configured; otherwise the flow completes
   locally so the full patient journey can be reviewed before the backend exists.
   Nothing here replaces the clinical review: the provider decides. */
(function () {
  'use strict';
  var CFG = window.DPRX || {};
  /* Internal link helper: when window.DPRX_ROOT is set (relative builds served from a sub-path),
     '/a/b/?q' becomes ROOT + 'a/b/index.html?q'. Otherwise paths are left root-relative. */
  function dpu(p) { var r = window.DPRX_ROOT; if (!r) return p; return r + String(p).replace(/^\//, '').replace(/\/(?=(\?|#|$))/, '/index.html').replace(/^(\?|#)/, 'index.html$1'); }
  var root = document.getElementById('dp-intake');
  if (!root) return;

  var STATES = {AL:'Alabama',AK:'Alaska',AZ:'Arizona',AR:'Arkansas',CA:'California',CO:'Colorado',CT:'Connecticut',DE:'Delaware',DC:'District of Columbia',FL:'Florida',GA:'Georgia',HI:'Hawaii',ID:'Idaho',IL:'Illinois',IN:'Indiana',IA:'Iowa',KS:'Kansas',KY:'Kentucky',LA:'Louisiana',ME:'Maine',MD:'Maryland',MA:'Massachusetts',MI:'Michigan',MN:'Minnesota',MS:'Mississippi',MO:'Missouri',MT:'Montana',NE:'Nebraska',NV:'Nevada',NH:'New Hampshire',NJ:'New Jersey',NM:'New Mexico',NY:'New York',NC:'North Carolina',ND:'North Dakota',OH:'Ohio',OK:'Oklahoma',OR:'Oregon',PA:'Pennsylvania',RI:'Rhode Island',SC:'South Carolina',SD:'South Dakota',TN:'Tennessee',TX:'Texas',UT:'Utah',VT:'Vermont',VA:'Virginia',WA:'Washington',WV:'West Virginia',WI:'Wisconsin',WY:'Wyoming'};
  var EXCLUDED = CFG.excludedStates || [];
  var VIDEO = CFG.videoStates || [];
  var PRODUCTS = CFG.products || [];
  var CATS = CFG.categories || [];
  var FEE = CFG.evaluationFee || 39;

  var KEY = 'dprx-intake';
  var data = {};
  try { data = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { data = {}; }
  var qs = new URLSearchParams(location.search);
  if (qs.get('treatment')) { data.product = qs.get('treatment'); var p0 = byslug(data.product); if (p0) data.category = p0.category; }
  if (qs.get('plan')) data.plan = qs.get('plan');
  if (qs.get('goal') && !data.category) data.category = qs.get('goal');

  function byslug(s) { for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].slug === s) return PRODUCTS[i]; return null; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function h(html) { var d = document.createElement('div'); d.innerHTML = html; return d; }
  function isGlp(p) { return p && /GLP|GIP/.test(p.tag || ''); }
  function category() { return data.category; }
  function product() { return byslug(data.product); }

  var ARROW = '<span class="dp-btn__ico" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg></span>';

  /* ---- Steps ---------------------------------------------------------------- */
  var steps = [
    { id: 'treatment', title: 'What would you like help with?', intro: 'Pick a goal. You can choose a specific medication or let your provider recommend one.',
      render: function () {
        var out = '<div class="dp-field"><span class="dp-field__lbl">Goal</span><div class="dp-opts">';
        CATS.forEach(function (c) { out += '<label class="dp-opt"><input type="radio" name="category" value="' + c.key + '"' + (data.category === c.key ? ' checked' : '') + '><span><b>' + esc(c.label) + '</b><small>' + esc(c.blurb) + '</small></span></label>'; });
        out += '</div></div><div class="dp-field" id="dp-prodpick"></div>';
        return out;
      },
      mount: function (el) {
        var pick = el.querySelector('#dp-prodpick');
        var draw = function () {
          var cat = (el.querySelector('input[name="category"]:checked') || {}).value;
          if (!cat) { pick.innerHTML = ''; return; }
          var list = PRODUCTS.filter(function (p) { return p.category === cat; });
          var out = '<span class="dp-field__lbl">Medication preference</span><small>Your provider makes the final decision after reviewing your history.</small><div class="dp-opts">';
          out += '<label class="dp-opt"><input type="radio" name="product" value="recommend"' + (!data.product || data.product === 'recommend' ? ' checked' : '') + '><span><b>Let my provider recommend</b><small>Based on my history, goals and budget</small></span></label>';
          list.forEach(function (p) { out += '<label class="dp-opt"><input type="radio" name="product" value="' + p.slug + '"' + (data.product === p.slug ? ' checked' : '') + '><span class="dp-opt__img"><img src="' + dpu(p.thumb) + '" alt=""></span><span><b>' + esc(p.name) + '</b><small>' + esc(p.regLabel) + ' · from $' + p.price_from + '/mo</small></span></label>'; });
          pick.innerHTML = out + '</div>';
        };
        el.querySelectorAll('input[name="category"]').forEach(function (r) { r.addEventListener('change', function () { data.product = 'recommend'; draw(); }); });
        draw();
      },
      validate: function (el) {
        var c = el.querySelector('input[name="category"]:checked'); if (!c) return 'Choose a goal to continue.';
        data.category = c.value; var p = el.querySelector('input[name="product"]:checked'); data.product = p ? p.value : 'recommend'; return '';
      } },

    { id: 'eligibility', title: 'Let’s confirm you’re eligible.', intro: 'Telehealth prescribing is regulated state by state. We only treat patients in states where our providers are licensed.',
      render: function () {
        var opts = '<option value="">Select your state</option>';
        Object.keys(STATES).forEach(function (k) { opts += '<option value="' + k + '"' + (data.state === k ? ' selected' : '') + '>' + STATES[k] + '</option>'; });
        return '<div class="dp-row"><div class="dp-field"><label for="f-state">State of residence</label><select class="dp-select" id="f-state" name="state">' + opts + '</select><small>You must be physically in this state during your evaluation.</small></div>' +
          '<div class="dp-field"><label for="f-dob">Date of birth</label><input class="dp-input" type="date" id="f-dob" name="dob" value="' + esc(data.dob) + '" max="' + new Date().toISOString().slice(0, 10) + '"></div></div>' +
          '<div class="dp-field"><span class="dp-field__lbl">Sex assigned at birth</span><div class="dp-opts dp-opts--2"><label class="dp-opt"><input type="radio" name="sex" value="female"' + (data.sex === 'female' ? ' checked' : '') + '><b>Female</b></label><label class="dp-opt"><input type="radio" name="sex" value="male"' + (data.sex === 'male' ? ' checked' : '') + '><b>Male</b></label></div><small>Needed for dosing and for pregnancy-related safety checks.</small></div>' +
          '<div class="dp-field" id="dp-preg" hidden><span class="dp-field__lbl">Are you pregnant, breastfeeding or planning pregnancy in the next 6 months?</span><div class="dp-opts dp-opts--2"><label class="dp-opt"><input type="radio" name="pregnant" value="no"' + (data.pregnant === 'no' ? ' checked' : '') + '><b>No</b></label><label class="dp-opt"><input type="radio" name="pregnant" value="yes"' + (data.pregnant === 'yes' ? ' checked' : '') + '><b>Yes</b></label></div></div>' +
          '<label class="dp-check"><input type="checkbox" name="adult"' + (data.adult ? ' checked' : '') + '><span>I am <strong>18 years of age or older</strong> and I am completing this evaluation for myself.</span></label>' +
          '<label class="dp-check"><input type="checkbox" name="nocs"' + (data.nocs ? ' checked' : '') + '><span>I understand this platform <strong>does not prescribe controlled substances</strong> (including testosterone) and that no medication is guaranteed.</span></label>';
      },
      mount: function (el) {
        var preg = el.querySelector('#dp-preg');
        var sync = function () { var s = el.querySelector('input[name="sex"]:checked'); preg.hidden = !(s && s.value === 'female'); };
        el.querySelectorAll('input[name="sex"]').forEach(function (r) { r.addEventListener('change', sync); }); sync();
      },
      validate: function (el) {
        var st = el.querySelector('[name="state"]').value; if (!st) return 'Select your state.';
        var dob = el.querySelector('[name="dob"]').value; if (!dob) return 'Enter your date of birth.';
        var age = (Date.now() - new Date(dob).getTime()) / 31557600000; if (age < 18) return 'You must be 18 or older to use this service.';
        var sex = el.querySelector('input[name="sex"]:checked'); if (!sex) return 'Select your sex assigned at birth.';
        if (sex.value === 'female') { var pr = el.querySelector('input[name="pregnant"]:checked'); if (!pr) return 'Answer the pregnancy question.'; data.pregnant = pr.value; }
        if (!el.querySelector('[name="adult"]').checked || !el.querySelector('[name="nocs"]').checked) return 'Please confirm both statements.';
        if (EXCLUDED.indexOf(st) > -1) return 'We are not yet able to treat patients in ' + STATES[st] + '. Leave your email on the contact page and we will let you know when we launch there.';
        data.state = st; data.dob = dob; data.sex = sex.value; data.adult = true; data.nocs = true; return '';
      } },

    { id: 'health', title: 'Your health history.', intro: 'Be thorough: your provider uses this to decide what is safe to prescribe. Nothing here is shared outside your care team.',
      render: function () {
        var cat = category(); var p = product();
        var out = '';
        if (cat === 'weight') {
          out += '<div class="dp-row--3 dp-row"><div class="dp-field"><label for="f-ft">Height (ft)</label><input class="dp-input" type="number" id="f-ft" name="ft" min="3" max="8" value="' + esc(data.ft) + '"></div><div class="dp-field"><label for="f-in">Height (in)</label><input class="dp-input" type="number" id="f-in" name="in" min="0" max="11" value="' + esc(data.in) + '"></div><div class="dp-field"><label for="f-lb">Weight (lbs)</label><input class="dp-input" type="number" id="f-lb" name="lb" min="60" max="800" value="' + esc(data.lb) + '"></div></div><div class="dp-bmi" id="dp-bmi" hidden><span>Body mass index</span><b>—</b></div>';
        }
        out += '<div class="dp-field"><span class="dp-field__lbl">What are you hoping to achieve?</span><div class="dp-opts dp-opts--2">';
        var goals = { weight: ['Lose weight', 'Manage cravings and appetite', 'Improve blood sugar', 'Maintain weight after a GLP-1'], longevity: ['Energy and recovery', 'Sleep quality', 'Body composition', 'Healthy aging'], sexual: ['Erectile function', 'Desire and arousal', 'Confidence and intimacy', 'Other'], hormone: ['Low energy or mood', 'Low libido', 'Lab-confirmed low testosterone', 'Fertility-preserving option'], hair: ['Stop hair loss', 'Regrow hair', 'Both'] }[cat] || ['General wellness'];
        goals.forEach(function (g) { out += '<label class="dp-opt"><input type="checkbox" name="goals" value="' + esc(g) + '"' + ((data.goals || []).indexOf(g) > -1 ? ' checked' : '') + '><b>' + esc(g) + '</b></label>'; });
        out += '</div></div>';
        var conds = ['Medullary thyroid carcinoma (personal or family history)', 'Multiple endocrine neoplasia type 2 (MEN 2)', 'Pancreatitis', 'Gastroparesis or severe stomach problems', 'Type 1 diabetes', 'Type 2 diabetes', 'Kidney disease', 'Liver disease', 'Heart disease, heart attack or stroke', 'Uncontrolled high blood pressure', 'Eating disorder (current or past)', 'Depression, anxiety or thoughts of self-harm', 'Gallbladder disease', 'Cancer (current or in the last 5 years)', 'None of these'];
        if (cat === 'sexual') conds = ['Heart disease, heart attack or stroke', 'Chest pain with exertion', 'Uncontrolled high or low blood pressure', 'Use of nitrates (nitroglycerin, isosorbide) or poppers', 'Retinitis pigmentosa or vision loss', 'Priapism (erection over 4 hours)', 'Kidney or liver disease', 'Depression, anxiety or thoughts of self-harm', 'None of these'];
        if (cat === 'hair') conds = ['Heart disease or heart failure', 'Low blood pressure or fainting', 'Pericardial disease', 'Liver disease', 'Prostate cancer or elevated PSA', 'Depression, anxiety or thoughts of self-harm', 'Pregnant, breastfeeding or planning pregnancy (household)', 'None of these'];
        if (cat === 'hormone') conds = ['Blood clots or clotting disorder', 'Liver disease', 'Hormone-dependent cancer (prostate, breast)', 'Thyroid or adrenal disease', 'Vision disturbances', 'Depression, anxiety or thoughts of self-harm', 'Sleep apnea (untreated)', 'None of these'];
        out += '<div class="dp-field"><span class="dp-field__lbl">Have you ever been diagnosed with any of the following?</span><div class="dp-opts">';
        conds.forEach(function (c) { out += '<label class="dp-opt"><input type="checkbox" name="conds" value="' + esc(c) + '"' + ((data.conds || []).indexOf(c) > -1 ? ' checked' : '') + '><b>' + esc(c) + '</b></label>'; });
        out += '</div></div>';
        if (cat === 'weight') out += '<div class="dp-field"><span class="dp-field__lbl">Have you used a GLP-1 medication before?</span><div class="dp-opts dp-opts--2">' + ['Never', 'Currently taking one', 'Took one in the past'].map(function (v) { return '<label class="dp-opt"><input type="radio" name="glp1hx" value="' + v + '"' + (data.glp1hx === v ? ' checked' : '') + '><b>' + v + '</b></label>'; }).join('') + '</div></div><div class="dp-field" id="dp-glp1cur" hidden><label for="f-glp1dose">Which medication and current dose?</label><input class="dp-input" id="f-glp1dose" name="glp1dose" value="' + esc(data.glp1dose) + '" placeholder="e.g. compounded semaglutide 1 mg weekly"></div>';
        out += '<div class="dp-field"><label for="f-meds">Current medications and supplements</label><textarea class="dp-textarea" id="f-meds" name="meds" placeholder="List everything you take, with doses. Write “none” if none.">' + esc(data.meds) + '</textarea></div>';
        out += '<div class="dp-field"><label for="f-allergy">Drug allergies</label><input class="dp-input" id="f-allergy" name="allergy" value="' + esc(data.allergy) + '" placeholder="e.g. penicillin, sulfa, none"></div>';
        out += '<div class="dp-field"><label for="f-notes">Anything else your provider should know?</label><textarea class="dp-textarea" id="f-notes" name="notes" placeholder="Surgeries, pregnancies, recent labs, questions…">' + esc(data.notes) + '</textarea></div>';
        return out;
      },
      mount: function (el) {
        var bmi = el.querySelector('#dp-bmi');
        if (bmi) { var calc = function () { var ft = +el.querySelector('[name="ft"]').value, inch = +el.querySelector('[name="in"]').value, lb = +el.querySelector('[name="lb"]').value; if (ft && lb) { var m = (ft * 12 + inch) * 0.0254, v = lb * 0.4536 / (m * m); bmi.hidden = false; bmi.querySelector('b').textContent = v.toFixed(1); data.bmi = +v.toFixed(1); } else bmi.hidden = true; }; el.querySelectorAll('[name="ft"],[name="in"],[name="lb"]').forEach(function (i) { i.addEventListener('input', calc); }); calc(); }
        var cur = el.querySelector('#dp-glp1cur');
        if (cur) { var s = function () { var r = el.querySelector('input[name="glp1hx"]:checked'); cur.hidden = !(r && r.value !== 'Never'); }; el.querySelectorAll('input[name="glp1hx"]').forEach(function (r) { r.addEventListener('change', s); }); s(); }
        var none = el.querySelector('input[name="conds"][value="None of these"]');
        el.querySelectorAll('input[name="conds"]').forEach(function (c) { c.addEventListener('change', function () { if (c === none && c.checked) el.querySelectorAll('input[name="conds"]').forEach(function (o) { if (o !== none) o.checked = false; }); else if (c.checked && none) none.checked = false; }); });
      },
      validate: function (el) {
        var cat = category();
        if (cat === 'weight') { var ft = +el.querySelector('[name="ft"]').value, lb = +el.querySelector('[name="lb"]').value; if (!ft || !lb) return 'Enter your height and weight.'; data.ft = ft; data.in = +el.querySelector('[name="in"]').value || 0; data.lb = lb; var hx = el.querySelector('input[name="glp1hx"]:checked'); if (!hx) return 'Tell us whether you have used a GLP-1 before.'; data.glp1hx = hx.value; data.glp1dose = el.querySelector('[name="glp1dose"]').value; }
        data.goals = [].map.call(el.querySelectorAll('input[name="goals"]:checked'), function (c) { return c.value; });
        data.conds = [].map.call(el.querySelectorAll('input[name="conds"]:checked'), function (c) { return c.value; });
        if (!data.conds.length) return 'Select any conditions that apply, or “None of these”.';
        data.meds = el.querySelector('[name="meds"]').value.trim(); if (!data.meds) return 'List your medications, or write “none”.';
        data.allergy = el.querySelector('[name="allergy"]').value.trim(); if (!data.allergy) return 'List drug allergies, or write “none”.';
        data.notes = el.querySelector('[name="notes"]').value.trim();
        data.flags = [];
        if (data.conds.some(function (c) { return /thyroid carcinoma|MEN 2/.test(c); })) data.flags.push('GLP-1 contraindicated: MTC/MEN 2 history');
        if (data.conds.some(function (c) { return /nitrates/.test(c); })) data.flags.push('PDE5 contraindicated: nitrate use');
        if (data.pregnant === 'yes') data.flags.push('Pregnancy or breastfeeding');
        if (data.conds.some(function (c) { return /self-harm/.test(c); })) data.flags.push('Mental health history: provider follow-up');
        if (cat === 'weight' && data.bmi && data.bmi < 27) data.flags.push('BMI below 27: GLP-1 criteria not met');
        return '';
      } },

    { id: 'preference', title: 'Treatment preferences.', intro: 'Your provider chooses the medication, strength and form. These preferences help them match your needs and budget.',
      render: function () {
        return '<div class="dp-field"><span class="dp-field__lbl">Which would you prefer, if clinically appropriate?</span><div class="dp-opts">' +
          [['fda', 'FDA-approved brand or generic', 'Approved products such as Wegovy®, Zepbound®, generic tadalafil. Insurance may apply.'], ['compounded', 'Compounded preparation', 'Prepared by a licensed pharmacy for you. Not FDA-approved; prescribed only on documented clinical need.'], ['either', 'No preference', 'Let my provider decide.']].map(function (o) { return '<label class="dp-opt"><input type="radio" name="pref" value="' + o[0] + '"' + (data.pref === o[0] ? ' checked' : '') + '><span><b>' + o[1] + '</b><small>' + o[2] + '</small></span></label>'; }).join('') + '</div></div>' +
          '<div class="dp-field"><span class="dp-field__lbl">Preferred form</span><div class="dp-opts dp-opts--2">' + [['injection', 'Injection'], ['tablet', 'Tablet or capsule'], ['pen', 'Pre-filled pen'], ['any', 'Any']].map(function (o) { return '<label class="dp-opt"><input type="radio" name="form" value="' + o[0] + '"' + (data.form === o[0] ? ' checked' : '') + '><b>' + o[1] + '</b></label>'; }).join('') + '</div></div>' +
          '<label class="dp-check"><input type="checkbox" name="compack"' + (data.compack ? ' checked' : '') + '><span>I understand that <strong>compounded medications are not FDA-approved</strong>, that the FDA does not verify their safety, effectiveness or quality, and that my provider will only prescribe one where there is a documented clinical reason.</span></label>';
      },
      validate: function (el) {
        var p = el.querySelector('input[name="pref"]:checked'); if (!p) return 'Choose a preference.'; data.pref = p.value;
        var f = el.querySelector('input[name="form"]:checked'); if (!f) return 'Choose a preferred form.'; data.form = f.value;
        if (!el.querySelector('[name="compack"]').checked) return 'Please acknowledge the compounded-medication statement.'; data.compack = true; return '';
      } },

    { id: 'identity', title: 'About you.', intro: 'Federal and state telehealth rules require us to verify your identity before a provider can evaluate you.',
      render: function () {
        return '<div class="dp-row"><div class="dp-field"><label for="f-fn">Legal first name</label><input class="dp-input" id="f-fn" name="fn" autocomplete="given-name" value="' + esc(data.fn) + '"></div><div class="dp-field"><label for="f-ln">Legal last name</label><input class="dp-input" id="f-ln" name="ln" autocomplete="family-name" value="' + esc(data.ln) + '"></div></div>' +
          '<div class="dp-row"><div class="dp-field"><label for="f-email">Email</label><input class="dp-input" type="email" id="f-email" name="email" autocomplete="email" value="' + esc(data.email) + '"></div><div class="dp-field"><label for="f-phone">Mobile phone</label><input class="dp-input" type="tel" id="f-phone" name="phone" autocomplete="tel" value="' + esc(data.phone) + '"></div></div>' +
          '<div class="dp-field"><label for="f-addr">Shipping address</label><input class="dp-input" id="f-addr" name="addr" autocomplete="street-address" placeholder="Street address" value="' + esc(data.addr) + '"></div>' +
          '<div class="dp-row"><div class="dp-field"><label for="f-city">City</label><input class="dp-input" id="f-city" name="city" autocomplete="address-level2" value="' + esc(data.city) + '"></div><div class="dp-field"><label for="f-zip">ZIP</label><input class="dp-input" id="f-zip" name="zip" autocomplete="postal-code" inputmode="numeric" value="' + esc(data.zip) + '"></div></div>' +
          '<div class="dp-row"><label class="dp-upload' + (data.idfile ? ' is-set' : '') + '"><input type="file" name="idfile" accept="image/*,.pdf"><b>' + (data.idfile ? '✓ ' + esc(data.idfile) : 'Upload government photo ID') + '</b><span>Driver’s licence, passport or state ID</span></label>' +
          '<label class="dp-upload' + (data.selfie ? ' is-set' : '') + '"><input type="file" name="selfie" accept="image/*" capture="user"><b>' + (data.selfie ? '✓ ' + esc(data.selfie) : 'Take a selfie') + '</b><span>Matched to your ID by our care team</span></label></div>' +
          '<label class="dp-check"><input type="checkbox" name="c_tele"' + (data.c_tele ? ' checked' : '') + '><span>I have read and agree to the <a class="dp-link" href="' + dpu('/legal/telehealth-consent/') + '" target="_blank">Consent to Telehealth</a>, including that my evaluation may be asynchronous where state law allows.</span></label>' +
          '<label class="dp-check"><input type="checkbox" name="c_priv"' + (data.c_priv ? ' checked' : '') + '><span>I acknowledge the <a class="dp-link" href="' + dpu('/legal/hipaa/') + '" target="_blank">Notice of Privacy Practices</a> and agree to the <a class="dp-link" href="' + dpu('/legal/terms/') + '" target="_blank">Terms of Use</a> and <a class="dp-link" href="' + dpu('/legal/privacy/') + '" target="_blank">Privacy Policy</a>.</span></label>' +
          '<label class="dp-check"><input type="checkbox" name="c_sms"' + (data.c_sms ? ' checked' : '') + '><span>Optional: text me order and care-team updates. Message and data rates may apply. Reply STOP to opt out. <a class="dp-link" href="' + dpu('/legal/sms/') + '" target="_blank">SMS terms</a>.</span></label>';
      },
      mount: function (el) {
        el.querySelectorAll('.dp-upload input').forEach(function (inp) { inp.addEventListener('change', function () { var f = inp.files && inp.files[0]; if (!f) return; var lab = inp.closest('.dp-upload'); lab.classList.add('is-set'); lab.querySelector('b').textContent = '✓ ' + f.name; data[inp.name] = f.name; save(); }); });
      },
      validate: function (el) {
        var g = function (n) { return el.querySelector('[name="' + n + '"]').value.trim(); };
        data.fn = g('fn'); data.ln = g('ln'); data.email = g('email'); data.phone = g('phone'); data.addr = g('addr'); data.city = g('city'); data.zip = g('zip');
        if (!data.fn || !data.ln) return 'Enter your legal name.';
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) return 'Enter a valid email.';
        if (data.phone.replace(/\D/g, '').length < 10) return 'Enter a valid mobile number.';
        if (!data.addr || !data.city || !/^\d{5}(-\d{4})?$/.test(data.zip)) return 'Enter your full shipping address.';
        if (!data.idfile) return 'Upload a photo ID.'; if (!data.selfie) return 'Add a selfie so we can match it to your ID.';
        if (!el.querySelector('[name="c_tele"]').checked || !el.querySelector('[name="c_priv"]').checked) return 'Please accept the telehealth consent and privacy notice.';
        data.c_tele = true; data.c_priv = true; data.c_sms = el.querySelector('[name="c_sms"]').checked; return '';
      } },

    { id: 'visit', title: 'How would you like to be evaluated?', intro: 'A licensed provider in your state reviews every intake. Some states require a live video visit before a first prescription.',
      render: function () {
        var needVideo = VIDEO.indexOf(data.state) > -1;
        var out = needVideo ? '<div class="dp-callout">' + STATES[data.state] + ' requires a live video visit before a first prescription. Pick a time below; visits take about 10 minutes.</div>' : '';
        out += '<div class="dp-field"><div class="dp-opts">';
        if (!needVideo) out += '<label class="dp-opt"><input type="radio" name="visit" value="async"' + (data.visit !== 'video' ? ' checked' : '') + '><span><b>Online review (no appointment)</b><small>Your provider reviews your answers and messages you within ' + esc(CFG.reviewWindow || '24–48 hours') + '.</small></span></label>';
        out += '<label class="dp-opt"><input type="radio" name="visit" value="video"' + (needVideo || data.visit === 'video' ? ' checked' : '') + '><span><b>Video visit</b><small>A 10-minute secure video call with your provider.</small></span></label></div></div>';
        out += '<div class="dp-field" id="dp-slot"><label for="f-slot">Preferred time</label><select class="dp-select" id="f-slot" name="slot"><option value="">Choose a window</option>' + ['Weekday mornings', 'Weekday afternoons', 'Weekday evenings', 'Weekends'].map(function (s) { return '<option' + (data.slot === s ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select><small>We confirm an exact time by text and email.</small></div>';
        return out;
      },
      mount: function (el) { var slot = el.querySelector('#dp-slot'); var s = function () { var v = el.querySelector('input[name="visit"]:checked'); slot.hidden = !(v && v.value === 'video'); }; el.querySelectorAll('input[name="visit"]').forEach(function (r) { r.addEventListener('change', s); }); s(); },
      validate: function (el) { var v = el.querySelector('input[name="visit"]:checked'); if (!v) return 'Choose an evaluation type.'; data.visit = v.value; if (v.value === 'video') { data.slot = el.querySelector('[name="slot"]').value; if (!data.slot) return 'Choose a preferred time window.'; } return ''; } },

    { id: 'review', title: 'Review and submit.', intro: 'You pay the provider evaluation fee today. Medication is only charged if, and when, a provider prescribes it.',
      render: function () {
        var p = product(); var plan = null;
        if (p && p.plans) { plan = p.plans.filter(function (x) { return x.label === data.plan; })[0] || p.plans[0]; }
        var rows = [['Goal', (CATS.filter(function (c) { return c.key === data.category; })[0] || {}).label], ['Preference', p ? p.name : 'Provider recommends'], ['State', STATES[data.state]], ['Evaluation', data.visit === 'video' ? 'Video visit · ' + data.slot : 'Online review'], ['Name', data.fn + ' ' + data.ln], ['Contact', data.email + ' · ' + data.phone], ['Ships to', data.addr + ', ' + data.city + ' ' + data.zip]];
        var out = '<div class="dp-summary">' + rows.map(function (r) { return '<div class="dp-summary__row"><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></div>'; }).join('') + '</div>';
        if (data.flags && data.flags.length) out += '<div class="dp-callout dp-callout--warn"><b>Your provider will review these items closely:</b> ' + data.flags.map(esc).join('; ') + '. Some medications may not be appropriate for you.</div>';
        if (p && p.plans && p.plans.length) { out += '<div class="dp-field"><span class="dp-field__lbl">If prescribed, bill me on</span><div class="dp-plans">' + p.plans.map(function (x) { return '<label class="dp-plan"><input type="radio" name="plan" value="' + esc(x.label) + '"' + (plan && plan.label === x.label ? ' checked' : '') + '><b>' + esc(x.label) + '<small>' + esc(p.name) + '</small></b><span>$' + x.price + '/mo</span></label>'; }).join('') + '</div></div>'; }
        out += '<div class="dp-panel" style="padding:16px;border-radius:16px"><div class="dp-summary"><div class="dp-summary__row"><b>Due today</b><span><strong>$' + FEE + '</strong> provider evaluation. Refunded in full if we cannot evaluate you; credited to your first order if prescribed.</span></div><div class="dp-summary__row"><b>If prescribed</b><span>' + (p && plan ? '$' + plan.price + '/mo for ' + esc(p.name) + ', includes medication, supplies, shipping and provider follow-ups.' : 'Your provider will recommend a treatment and you approve the price before anything is charged.') + '</span></div></div></div>';
        out += '<div class="dp-field"><span class="dp-field__lbl">Payment</span><div id="dp-payment-element" class="dp-input" style="min-height:52px;display:grid;align-items:center;color:var(--dp-muted)">Secure card entry loads here when payments are connected. No card is charged in this preview.</div><small>HSA/FSA cards accepted. Charges appear as DIRECT PEPTIDES RX.</small></div>';
        out += '<label class="dp-check"><input type="checkbox" name="c_pay"' + (data.c_pay ? ' checked' : '') + '><span>I authorize the <strong>$' + FEE + ' evaluation fee</strong> today and understand that a prescription is not guaranteed and is at the sole discretion of a licensed provider. See the <a class="dp-link" href="' + dpu('/legal/refunds/') + '" target="_blank">refund policy</a>.</span></label>';
        return out;
      },
      validate: function (el) { var pl = el.querySelector('input[name="plan"]:checked'); if (pl) data.plan = pl.value; if (!el.querySelector('[name="c_pay"]').checked) return 'Please authorize the evaluation fee to submit.'; data.c_pay = true; return ''; },
      submit: true }
  ];

  /* ---- Engine --------------------------------------------------------------- */
  var idx = 0;
  if (qs.get('treatment') && byslug(qs.get('treatment'))) idx = 1;
  var card = root;

  function render() {
    var step = steps[idx]; var total = steps.length;
    var html = '<div class="dp-intake__prog"><span>Step ' + (idx + 1) + ' of ' + total + '</span><div class="dp-intake__bar"><i style="width:' + Math.round(((idx) / total) * 100) + '%"></i></div></div>' +
      '<h1>' + esc(step.title) + '</h1><p class="dp-intake__intro">' + esc(step.intro) + '</p>' +
      '<form class="dp-form" novalidate>' + step.render() + '<div class="dp-error" role="alert" hidden></div>' +
      '<div class="dp-intake__nav">' + (idx > 0 ? '<button type="button" class="dp-intake__back">← Back</button>' : '<span></span>') +
      '<button type="submit" class="dp-btn dp-btn--lg">' + ARROW + '<span class="dp-btn__lbl">' + (step.submit ? 'Submit for provider review' : 'Continue') + '</span></button></div></form>' +
      '<p class="dp-intake__foot">Your answers are encrypted in transit and reviewed only by licensed clinicians and the care team. Need help? <a class="dp-link" href="' + dpu('/contact/') + '">Contact us</a>.</p>';
    card.innerHTML = html;
    var form = card.querySelector('form'); var err = card.querySelector('.dp-error');
    if (step.mount) step.mount(form);
    var back = card.querySelector('.dp-intake__back'); if (back) back.addEventListener('click', function () { idx--; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = step.validate(form);
      if (msg) { err.textContent = msg; err.hidden = false; err.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
      err.hidden = true; save();
      if (step.submit) return submit(form);
      idx++; render(); window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function submit(form) {
    var btn = form.querySelector('button[type="submit"]'); btn.disabled = true; btn.querySelector('.dp-btn__lbl').textContent = 'Submitting…';
    var ref = 'DPRX-' + Date.now().toString(36).toUpperCase();
    var payload = { ref: ref, submittedAt: new Date().toISOString(), intake: data, product: product(), source: location.hostname };
    var finish = function (ok) {
      data.ref = ref; data.submitted = ok; save();
      card.innerHTML = '<div class="dp-done"><div class="dp-done__ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg></div><h1>You’re in the queue.</h1><p class="dp-intake__intro">Reference <b>' + ref + '</b>. A licensed provider in ' + esc(STATES[data.state] || 'your state') + ' will review your intake' + (data.visit === 'video' ? ' and we will text you a video time' : ' within ' + esc(CFG.reviewWindow || '24–48 hours')) + '.</p>' +
        '<ol><li>Watch for an email from ' + esc(CFG.supportEmail || 'our care team') + ' with a secure link to your patient portal and messages from your provider.</li><li>If a prescription is appropriate, you approve the final treatment and price before medication is charged and sent to the pharmacy.</li><li>Medication ships in discreet packaging with tracking, usually 2–4 days after dispensing, and your provider checks in through the portal.</li></ol>' +
        (ok ? '' : '<div class="dp-callout dp-callout--warn">Preview mode: this intake was saved on this device only because no intake endpoint is configured yet.</div>') +
        '<div class="dp-intake__nav" style="justify-content:center"><a class="dp-btn dp-btn--lg" href="' + dpu('/treatments/') + '">' + ARROW + '<span class="dp-btn__lbl">Browse treatments</span></a></div></div>';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    if (CFG.intakeEndpoint) {
      fetch(CFG.intakeEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); finish(true); })
        .catch(function () { btn.disabled = false; btn.querySelector('.dp-btn__lbl').textContent = 'Submit for provider review'; var err = form.querySelector('.dp-error'); err.textContent = 'We could not submit your intake. Please try again or contact support.'; err.hidden = false; });
    } else { setTimeout(function () { finish(false); }, 500); }
  }

  render();
})();
