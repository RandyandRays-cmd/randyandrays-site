// Small bits of behaviour for the public site: mobile menu, project filter, quote form.
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // Mobile menu
  var burger = $('#burger'), menu = $('#rrmenu');
  if (burger && menu) burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });

  // Project filter
  var gal = $('#gal');
  if (gal) $$('[data-gf]').forEach(function (b) {
    b.addEventListener('click', function () {
      var c = b.getAttribute('data-gf');
      $$('[data-gf]').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
      $$('[data-cat]', gal).forEach(function (el) { el.hidden = c !== 'All' && el.getAttribute('data-cat') !== c; });
    });
  });

  // Quote form: three steps on /free-estimate, one short step in the home page hero
  var form = $('#qform');
  if (!form) return;
  var steps = $$('fieldset[data-step]', form), typeInput = $('#q_type'), err = $('#qerr');
  var short = !steps.length, step = 1;
  $('#q_started').value = String(Date.now());
  if (!short) setUpSteps();

  function show(n, focus) {
    step = n;
    steps.forEach(function (f) { f.hidden = +f.getAttribute('data-step') !== n; });
    $$('#qprog i').forEach(function (i, k) { i.classList.toggle('on', k < n); });
    $('#qcount').textContent = 'Step ' + n + ' of 3';
    if (n === 2) $('#qh2').textContent = (typeInput.value || 'Your project') + ': tell us a little more';
    if (focus) { var f = $('input:not([type=hidden]),textarea,button', steps[n - 1]); if (f) f.focus(); }
  }
  function setUpSteps() {
    $('#qprog').hidden = false; $('#qcount').hidden = false;
    function pick(t) {
      typeInput.value = t;
      $$('[data-pt]', form).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-pt') === t); });
      $('#qnext1').disabled = !t;
    }
    $$('[data-pt]', form).forEach(function (b) { b.addEventListener('click', function () { pick(b.getAttribute('data-pt')); }); });
    $$('[data-qnext]', form).forEach(function (b) { b.addEventListener('click', function () { show(+b.getAttribute('data-qnext'), true); }); });

    // A service page can pre-pick the project type: /free-estimate?type=Pool%20deck
    var pre = new URLSearchParams(location.search).get('type');
    if (pre && $$('[data-pt]', form).some(function (b) { return b.getAttribute('data-pt') === pre; })) { pick(pre); show(2); } else show(1);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!short && step < 3) { if (step === 1 && !typeInput.value) return; show(step + 1, true); return; }
    var data = {};
    new FormData(form).forEach(function (v, k) { if (typeof v === 'string' && !(k in data && !v)) data[k] = v.trim(); });
    err.textContent = '';
    if (short && !(data.firstName && data.phone)) {
      err.textContent = 'Add your first name and phone number so Randy can reach you.';
      $(data.firstName ? '#q_phone' : '#q_first').focus(); return;
    }
    if (!data.firstName || !(data.phone || data.email)) { err.textContent = 'Add your first name and a phone number or email so Randy can reach you.'; return; }
    if (data.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) { err.textContent = 'That email address doesn\'t look right. Check it and try again.'; return; }
    data.page = location.pathname; data.referrer = document.referrer || '';
    var send = $('#qsend'); send.disabled = true; send.textContent = 'Sending…';
    fetch('/api/quote', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || !j.ok) throw new Error(j.error || 'failed'); }); })
      .then(function () {
        $('#qsteps').hidden = true;
        $('#qthanks').textContent = 'Thanks, ' + data.firstName + '. Randy has your request.';
        var when = data.bestTime && data.bestTime !== 'Any time' ? ', ' + data.bestTime.toLowerCase().split(' (')[0] : '';
        $('#qwhen').textContent = 'You\'ll get a call within one business day' + when + '.';
        var done = $('#qdone'); done.hidden = false; done.focus();
      })
      .catch(function (ex) {
        send.disabled = false; send.textContent = 'Send my request';
        err.textContent = ex.message && ex.message !== 'failed' && ex.message.length < 140 ? ex.message : 'Sorry, that didn\'t go through. Please try again, or call (904) 874-5800.';
      });
  });
})();
