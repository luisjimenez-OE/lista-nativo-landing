// Lista Nativo · demo estático.
// El formulario NO envía datos: valida, pasa al paso 2 y abre gracias.html.
// En el sitio real el envío lo hace el formulario compartido de oe-web-nextjs.
(function () {
  'use strict';

  // ---------- conecta con el video ----------
  // El link de cada video puede traer la palabra que la persona comentó: ?palabra=NATIVO (o utm_term=NATIVO).
  var eyebrow = document.querySelector('[data-eyebrow-text]');
  if (eyebrow && window.URLSearchParams) {
    var params = new URLSearchParams(window.location.search);
    var word = (params.get('palabra') || params.get('utm_term') || '').replace(/[^0-9A-Za-zÁÉÍÓÚÜÑáéíóúüñ ]/g, '').trim().slice(0, 20);
    if (word) eyebrow.textContent = 'Comentaste «' + word.toUpperCase() + '» · Aquí está tu lista';
  }

  // ---------- aviso de cookies ----------
  var cookie = document.querySelector('[data-cookie]');
  if (cookie) {
    var seen = false;
    try { seen = localStorage.getItem('ln-cookie-ok') === '1'; } catch (e) {}
    if (!seen) cookie.hidden = false;
    var ok = cookie.querySelector('[data-cookie-ok]');
    if (ok) ok.addEventListener('click', function () {
      cookie.hidden = true;
      try { localStorage.setItem('ln-cookie-ok', '1'); } catch (e) {}
    });
  }

  // ---------- formulario en dos pasos ----------
  var form = document.getElementById('formulario');
  if (form) {
    var step1 = form.querySelector('[data-step="1"]');
    var step2 = form.querySelector('[data-step="2"]');
    var label = form.querySelector('[data-step-label]');
    var bar2 = form.querySelector('[data-bar-2]');
    var back = form.querySelector('[data-back]');
    var current = 1;

    var rules = {
      nombre: function (v) { return v.trim() ? '' : 'Escribe tu nombre.'; },
      apellido: function (v) { return v.trim() ? '' : 'Escribe tu apellido.'; },
      celular: function (v) { return v.replace(/\D/g, '').length >= 7 ? '' : 'Escribe un número de celular válido.'; },
      correo: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Escribe un correo válido.'; }
    };

    function setError(id, msg) {
      var el = form.querySelector('[data-error-for="' + id + '"]');
      var input = document.getElementById(id);
      if (el) el.textContent = msg;
      if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    }

    function validateStep1() {
      var firstBad = null;
      Object.keys(rules).forEach(function (id) {
        var input = document.getElementById(id);
        var msg = rules[id](input.value);
        setError(id, msg);
        if (msg && !firstBad) firstBad = input;
      });
      if (firstBad) firstBad.focus();
      return !firstBad;
    }

    function validateStep2() {
      var age = form.querySelector('input[name="ageRange"]:checked');
      var msg = age ? '' : 'Elige un rango de edad.';
      var el = form.querySelector('[data-error-for="ageRange"]');
      if (el) el.textContent = msg;
      if (!age) { var first = form.querySelector('input[name="ageRange"]'); if (first) first.focus(); }
      return !!age;
    }

    function show(step) {
      current = step;
      step1.hidden = step !== 1;
      step2.hidden = step !== 2;
      back.hidden = step !== 2;
      label.textContent = 'Paso ' + step + ' de 2';
      form.classList.toggle('is-step2', step === 2);
      bar2.classList.toggle('on', step === 2);
      var focusTarget = step === 2 ? form.querySelector('input[name="isForMe"]:checked') : document.getElementById('nombre');
      if (focusTarget) focusTarget.focus({ preventScroll: true });
    }

    Object.keys(rules).forEach(function (id) {
      var input = document.getElementById(id);
      input.addEventListener('blur', function () { if (input.value) setError(id, rules[id](input.value)); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (current === 1) {
        if (validateStep1()) show(2);
        return;
      }
      if (!validateStep2()) return;
      var who = form.querySelector('input[name="isForMe"]:checked').value;
      var age = form.querySelector('input[name="ageRange"]:checked').value;
      // En el sitio real: un hijo/a menor de 14 va a la confirmación de Junior, sin descarga.
      window.location.href = 'gracias.html?para=' + encodeURIComponent(who) + '&edad=' + encodeURIComponent(age);
    });

    back.addEventListener('click', function () { show(1); });
  }

  // ---------- CTA que llevan al formulario ----------
  document.querySelectorAll('[data-to-form]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (!form) return;
      e.preventDefault();
      form.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      var first = current === 1 ? document.getElementById('nombre') : form.querySelector('input[name="isForMe"]:checked');
      if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 450);
    });
  });

  // ---------- barra fija en el teléfono ----------
  var sticky = document.querySelector('[data-sticky]');
  if (sticky && form && 'IntersectionObserver' in window) {
    var hero = document.querySelector('.hero');
    var io = new IntersectionObserver(function (entries) {
      var visible = entries.some(function (en) { return en.isIntersecting; });
      sticky.classList.toggle('is-visible', !visible);
      sticky.setAttribute('aria-hidden', visible ? 'true' : 'false');
      var link = sticky.querySelector('a');
      if (link) link.tabIndex = visible ? -1 : 0;
    }, { threshold: 0 });
    io.observe(form);
    if (hero) io.observe(hero);
  }

  // ---------- encuesta en gracias (demo) ----------
  var survey = document.querySelector('[data-survey]');
  if (survey) {
    var open = function () { survey.hidden = false; var c = survey.querySelector('[data-survey-close]'); if (c) c.focus(); };
    var close = function () { survey.hidden = true; };
    setTimeout(open, 900);
    survey.querySelectorAll('[data-survey-close]').forEach(function (b) { b.addEventListener('click', close); });
    survey.addEventListener('click', function (e) { if (e.target === survey) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !survey.hidden) close(); });
    survey.querySelectorAll('.survey__opt').forEach(function (b) {
      b.addEventListener('click', function () {
        survey.querySelectorAll('.survey__opt').forEach(function (o) { o.setAttribute('aria-pressed', 'false'); o.style.background = '#fff'; });
        b.setAttribute('aria-pressed', 'true'); b.style.background = '#e5f5ff';
      });
    });
  }
})();
