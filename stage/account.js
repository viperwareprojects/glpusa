// Account page: switch between log in and create account, validate, and explain that sign-in opens with the first prescription.
(function () {
  var root = document.querySelector('[data-auth]'); if (!root) return;
  var forms = { login: root.querySelector('[data-auth-form="login"]'), signup: root.querySelector('[data-auth-form="signup"]') };
  var kicker = root.querySelector('[data-auth-kicker]');
  var NOTE = 'Sign-in opens with your first prescription: after a provider approves your intake you get an email with your portal link and a one-time code to set your password.';
  function show(mode, focus) {
    Object.keys(forms).forEach(function (k) { forms[k].hidden = k !== mode; });
    kicker.textContent = mode === 'signup' ? 'Sign up' : 'Login';
    document.title = (mode === 'signup' ? 'Create an account' : 'Log in') + ' · GLPUSA';
    if (history.replaceState) history.replaceState(null, '', mode === 'signup' ? '#signup' : '#login');
    if (focus) { var f = forms[mode].querySelector('input'); if (f) f.focus(); }
  }
  function note(form, text) { var n = form.querySelector('[data-auth-note]'); n.textContent = text; n.hidden = false; n.scrollIntoView({ block: 'nearest' }); }
  function validate(form) {
    var ok = true;
    form.querySelectorAll('.fld').forEach(function (fld) {
      var inp = fld.querySelector('input'); var v = inp.value.trim(); var bad = false;
      if (inp.required && !v) bad = true;
      else if (inp.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) bad = true;
      else if (inp.minLength > 0 && v.length < inp.minLength) bad = true;
      fld.classList.toggle('has-err', bad); inp.setAttribute('aria-invalid', bad ? 'true' : 'false');
      if (bad && ok) { ok = false; inp.focus(); }
    });
    return ok;
  }
  root.querySelectorAll('[data-auth-switch]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); show(a.getAttribute('data-auth-switch'), true); }); });
  root.querySelectorAll('[data-auth-forgot]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); note(forms.login, 'Password resets go out by email once your account exists. ' + NOTE); }); });
  root.querySelectorAll('[data-auth-social]').forEach(function (b) { b.addEventListener('click', function () { var form = b.closest('form'); note(form, (b.getAttribute('data-auth-social') === 'apple' ? 'Apple' : 'Google') + ' sign-in connects when accounts open. ' + NOTE); }); });
  Object.keys(forms).forEach(function (k) {
    forms[k].addEventListener('submit', function (e) { e.preventDefault(); if (!validate(forms[k])) return; note(forms[k], k === 'signup' ? 'Thanks. ' + NOTE + ' Start with the 60-second intake to get there.' : NOTE); });
    forms[k].querySelectorAll('input').forEach(function (inp) { inp.addEventListener('input', function () { inp.closest('.fld').classList.remove('has-err'); }); });
  });
  show(location.hash === '#signup' ? 'signup' : 'login', false);
})();
