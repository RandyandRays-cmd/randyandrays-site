// The CRM screen. It talks to /api/admin/* and never touches the database directly.
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var SDK = 'https://www.gstatic.com/firebasejs/10.14.1/';
  var PROJECTS = ['Paver driveway', 'Pool deck', 'Patio', 'Outdoor kitchen or fire pit', 'Wall', 'Pergola or shade', 'Specialty stone', 'Cleaning or sealing', 'Repairs', 'Not sure yet'];
  var dev = false, auth = null, stages = [], leads = [], openId = null;

  function loadScript(src) {
    return new Promise(function (ok, bad) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { bad(new Error('Could not load ' + src)); }; document.head.appendChild(s); });
  }
  function token() { return dev ? Promise.resolve('dev') : auth.currentUser.getIdToken(); }
  function api(path, opts) {
    opts = opts || {};
    return token().then(function (t) {
      return fetch('/api/admin' + path, { method: opts.method || 'GET', headers: { Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' }, body: opts.body ? JSON.stringify(opts.body) : undefined });
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || !j.ok) { var e = new Error(j.error || 'Something went wrong.'); e.status = r.status; throw e; } return j; });
    });
  }
  var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };
  var when = function (iso) { var d = new Date(iso); return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ', ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); };
  function ago(iso) {
    var m = Math.round((Date.now() - new Date(iso)) / 60000);
    if (m < 1) return 'just now'; if (m < 60) return m + ' min ago';
    if (m < 1440) return Math.round(m / 60) + ' hr ago';
    return Math.round(m / 1440) + ' d ago';
  }
  var label = function (id) { var s = stages.filter(function (x) { return x.id === id; })[0]; return s ? s.label : id; };
  function say(t) { $('#msg').textContent = t || ''; }

  function showGate(text, canSignIn) {
    $('#crm').hidden = true; $('#who').hidden = true; $('#gate').hidden = false;
    $('#gateMsg').textContent = text; $('#signin').hidden = !canSignIn;
  }

  function enter() {
    return api('/me').then(function (me) {
      stages = me.stages;
      $('#whoEmail').textContent = me.email; $('#who').hidden = false; $('#signout').hidden = dev;
      $('#addService').innerHTML = PROJECTS.map(function (p) { return '<option>' + esc(p) + '</option>'; }).join('');
      $('#addSource').innerHTML = me.sources.filter(function (s) { return s !== 'Website form'; }).map(function (s) { return '<option>' + esc(s) + '</option>'; }).join('');
      $('#gate').hidden = true; $('#crm').hidden = false;
      return load();
    }).catch(function (e) {
      showGate(e.status === 403 ? e.message + ' Ask Randy to add you, or sign in with a different Google account.' : e.message, !dev);
    });
  }

  function load() {
    return api('/leads').then(function (j) { leads = j.leads; draw(); say(''); }).catch(function (e) { say(e.message); });
  }

  function draw() {
    var open = leads.filter(function (l) { return ['new', 'contacted', 'visit', 'quoted'].indexOf(l.stage) >= 0; });
    var pipe = leads.filter(function (l) { return l.stage === 'quoted' || l.stage === 'won'; }).reduce(function (a, l) { return a + (l.quoteAmount || 0); }, 0);
    var fresh = leads.filter(function (l) { return l.stage === 'new'; }).length;
    $('#stats').innerHTML = '<span>New<b>' + fresh + '</b></span><span>Open leads<b>' + open.length + '</b></span><span>Quoted and won<b>' + money(pipe) + '</b></span>';
    var cols = stages.filter(function (s) { return s.id === 'lost' ? $('#showLost').checked : s.id !== 'pitch' || $('#showPitch').checked; });
    var pitches = leads.filter(function (l) { return l.stage === 'pitch'; }).length;
    $('#pitchLabel').textContent = 'Show sales pitches' + (pitches ? ' (' + pitches + ')' : '');
    $('#board').innerHTML = cols.map(function (s) {
      var ls = leads.filter(function (l) { return l.stage === s.id; });
      return '<section class="col" aria-label="' + esc(s.label) + '"><h3><span>' + esc(s.label) + '</span><span>' + ls.length + '</span></h3>' +
        (ls.length ? ls.map(function (l) {
          return '<button type="button" class="lead' + (l.stage === 'new' ? ' fresh' : '') + '" data-id="' + esc(l.id) + '"><span class="nm">' + esc(l.name || 'No name') + '</span><span class="sv">' + esc(l.service) + (l.address ? ' · ' + esc(l.address) : '') + '</span><span class="meta"><span>' + esc(l.source) + ' · ' + ago(l.createdAt) + '</span><span class="amt">' + (l.quoteAmount ? money(l.quoteAmount) : '') + '</span></span></button>';
        }).join('') : '<p class="none">Nothing here.</p>') + '</section>';
    }).join('');
  }

  function drawLead(l) {
    var i = stages.map(function (s) { return s.id; }).indexOf(l.stage);
    var main = stages.filter(function (s) { return s.id !== 'lost' && s.id !== 'pitch'; });
    var closed = l.stage === 'lost' || l.stage === 'pitch';
    var prev = closed ? null : main[i - 1], next = closed ? null : main[i + 1];
    var digits = (l.phone || '').replace(/[^\d+]/g, '');
    $('#leadBody').innerHTML = '<div class="ld"><div class="hd"><div><h2 id="ldName">' + esc(l.name || 'No name') + '</h2><span class="pill">' + esc(label(l.stage)) + '</span></div><button type="button" class="btn" data-close>Close</button></div>' +
      '<div class="btns">' + (digits ? '<a class="btn pri" href="tel:' + esc(digits) + '">Call</a><a class="btn" href="sms:' + esc(digits) + '">Text</a>' : '') + (l.email ? '<a class="btn" href="mailto:' + esc(l.email) + '">Email</a>' : '') + '</div>' +
      '<dl class="kv"><dt>Project</dt><dd>' + esc(l.service) + '</dd><dt>Where</dt><dd>' + esc(l.address || '—') + '</dd><dt>Size</dt><dd>' + esc(l.size || '—') + '</dd><dt>Notes</dt><dd>' + esc(l.description || '—') + '</dd><dt>Phone</dt><dd>' + esc(l.phone || '—') + '</dd><dt>Email</dt><dd>' + esc(l.email || '—') + '</dd><dt>Best time</dt><dd>' + esc(l.bestTime || '—') + '</dd><dt>Source</dt><dd>' + esc(l.source) + ', ' + esc(when(l.createdAt)) + '</dd></dl>' +
      '<div class="sect"><h3>Move it along</h3><div class="btns">' +
        (prev ? '<button type="button" class="btn" data-stage="' + prev.id + '">← ' + esc(prev.label) + '</button>' : '') +
        (next ? '<button type="button" class="btn pri" data-stage="' + next.id + '">Move to ' + esc(next.label) + ' →</button>' : '') +
        (closed ? '<button type="button" class="btn pri" data-stage="new">' + (l.stage === 'pitch' ? 'Not a pitch, move to New' : 'Reopen as New') + '</button>' : '<button type="button" class="btn" data-stage="lost">Mark lost</button>') +
        (l.stage === 'pitch' ? '' : '<button type="button" class="btn" data-stage="pitch">Sales pitch</button>') + '</div></div>' +
      '<div class="sect"><h3>Quote amount</h3><form class="inline" id="quoteForm"><label style="max-width:200px">Dollars<input id="quoteAmt" inputmode="decimal" value="' + (l.quoteAmount == null ? '' : esc(l.quoteAmount)) + '"></label><button class="btn">Save amount</button></form></div>' +
      '<div class="sect"><h3>Add a note</h3><form id="noteForm" style="display:flex;flex-direction:column;gap:8px"><label>Note<textarea id="noteText" maxlength="2000" placeholder="Called, left a voicemail. Site visit Thursday 9am."></textarea></label><div><button class="btn">Save note</button></div></form></div>' +
      '<p class="err" id="ldErr" role="alert"></p>' +
      '<div class="sect"><h3>History</h3><ul class="tl">' + (l.activity || []).map(function (a) { return '<li>' + esc(a.text) + '<small>' + esc(when(a.at)) + ' · ' + esc(a.by) + '</small></li>'; }).join('') + '</ul></div></div>';
  }

  function openLead(id) {
    openId = id;
    return api('/leads/' + encodeURIComponent(id)).then(function (j) { drawLead(j.lead); var d = $('#leadDlg'); if (!d.open) d.showModal(); }).catch(function (e) { say(e.message); });
  }
  function patch(body) {
    return api('/leads/' + encodeURIComponent(openId), { method: 'PATCH', body: body }).then(function (j) { drawLead(j.lead); return load(); }).catch(function (e) { var el = $('#ldErr'); if (el) el.textContent = e.message; });
  }

  $('#board').addEventListener('click', function (e) { var b = e.target.closest('[data-id]'); if (b) openLead(b.getAttribute('data-id')); });
  $('#leadBody').addEventListener('click', function (e) {
    if (e.target.closest('[data-close]')) return $('#leadDlg').close();
    var s = e.target.closest('[data-stage]'); if (s) patch({ stage: s.getAttribute('data-stage') });
  });
  $('#leadBody').addEventListener('submit', function (e) {
    e.preventDefault();
    if (e.target.id === 'quoteForm') patch({ quoteAmount: $('#quoteAmt').value.replace(/[$,\s]/g, '') });
    if (e.target.id === 'noteForm' && $('#noteText').value.trim()) patch({ note: $('#noteText').value });
  });
  $('#refresh').addEventListener('click', load);
  $('#showLost').addEventListener('change', draw);
  $('#showPitch').addEventListener('change', draw);
  $('#add').addEventListener('click', function () { $('#addForm').reset(); $('#addErr').textContent = ''; $('#addDlg').showModal(); });
  $('#addCancel').addEventListener('click', function () { $('#addDlg').close(); });
  $('#addForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var body = {}; new FormData(e.target).forEach(function (v, k) { body[k] = v; });
    api('/leads', { method: 'POST', body: body }).then(function () { $('#addDlg').close(); return load(); }).catch(function (ex) { $('#addErr').textContent = ex.message; });
  });
  $('#signin').addEventListener('click', function () {
    auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(function (e) { $('#gateMsg').textContent = 'Sign-in did not finish. ' + (e && e.message ? e.message : ''); });
  });
  $('#signout').addEventListener('click', function () { auth.signOut(); });

  // New website requests show up on their own every minute while the page is open.
  setInterval(function () { if (!$('#crm').hidden && !document.hidden && !$('#leadDlg').open && !$('#addDlg').open) load(); }, 60000);

  fetch('/api/health').then(function (r) { return r.json(); }).then(function (h) {
    if (h.dev) { dev = true; return enter(); }
    // Firebase Hosting hands out the sign-in settings itself; the backend is the fallback.
    return fetch('/__/firebase/init.json').then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }).then(function (cfg) {
      if (!cfg || !cfg.apiKey) cfg = h.firebase;
      if (!cfg || !cfg.apiKey) throw new Error('no sign-in settings');
      return loadScript(SDK + 'firebase-app-compat.js')
        .then(function () { return loadScript(SDK + 'firebase-auth-compat.js'); })
        .then(function () {
          firebase.initializeApp(cfg);
          auth = firebase.auth();
          auth.onAuthStateChanged(function (u) { if (u) enter(); else showGate('Use the Google account Randy added to the admin list.', true); });
        });
    });
  }).catch(function () { showGate('The CRM could not start. Check your connection and reload.', false); });
})();
