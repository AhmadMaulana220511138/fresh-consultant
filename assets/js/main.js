(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Toast ---------- */
  function toast(msg, ok) {
    var wrap = $('#fc-toasts'); if (!wrap || !window.bootstrap) return;
    var el = document.createElement('div');
    el.className = 'toast fc-toast align-items-center ' + (ok ? 'ok' : 'err');
    el.setAttribute('role', 'alert');
    el.innerHTML = '<div class="d-flex"><div class="toast-body"><i class="bi ' + (ok ? 'bi-check-circle' : 'bi-exclamation-circle') + ' me-2"></i></div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Tutup"></button></div>';
    el.querySelector('.toast-body').appendChild(document.createTextNode(msg));
    wrap.appendChild(el);
    var t = new bootstrap.Toast(el, { delay: 5000 }); t.show();
    el.addEventListener('hidden.bs.toast', function () { el.remove(); });
  }

  /* ---------- Validasi ---------- */
  var rules = {
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Format email tidak valid.'; },
    tel: function (v) { return /^[0-9+\-\s()]{8,20}$/.test(v) || 'Nomor HP tidak valid (8–20 digit).'; }
  };
  function setError(input, msg) {
    input.classList.toggle('is-invalid', !!msg);
    var fb = input.parentNode.querySelector('.invalid-feedback');
    if (fb) fb.textContent = msg || '';
  }
  function validateField(input) {
    var v = input.value.trim(), msg = '';
    if (input.required && !v) msg = 'Kolom ini wajib diisi.';
    else if (v && rules[input.type]) { var r = rules[input.type](v); if (r !== true) msg = r; }
    setError(input, msg);
    return !msg;
  }
  function validateScope(scope) {
    var ok = true, first = null;
    $$('input,textarea,select', scope).forEach(function (i) {
      if (i.name === 'website') return;
      if (!validateField(i)) { ok = false; first = first || i; }
    });
    if (first) first.focus();
    return ok;
  }
  document.addEventListener('blur', function (e) {
    if (e.target.matches && e.target.matches('.fc-ajax-form .fc-input')) validateField(e.target);
  }, true);
  document.addEventListener('input', function (e) {
    if (e.target.classList && e.target.classList.contains('is-invalid')) validateField(e.target);
  });

  /* ---------- Kirim form ----------
     Isi FORM_ENDPOINT dengan URL layanan form (mis. Formspree: https://formspree.io/f/xxxx).
     Jika kosong, pengiriman disimulasikan (sukses) agar alur UI bisa didemokan. */
  var FORM_ENDPOINT = '';
  function submitForm(form, onDone) {
    var btn = $('[type=submit]', form), spin = $('.spinner-border', btn);
    btn.disabled = true; spin.classList.remove('d-none');
    var fd = new FormData(form);
    var req = FORM_ENDPOINT
      ? fetch(FORM_ENDPOINT, { method: 'POST', body: fd, headers: { Accept: 'application/json' } }).then(function (r) { if (!r.ok) throw new Error(r.status); })
      : new Promise(function (res) { setTimeout(res, 900); });
    req.then(function () {
        toast('Pendaftaran berhasil dikirim. Tim kami akan segera menghubungi Anda.', true);
        form.reset(); $$('.is-invalid', form).forEach(function (i) { setError(i, ''); });
        if (onDone) onDone();
      })
      .catch(function () { toast('Pendaftaran gagal dikirim. Periksa koneksi Anda lalu coba lagi.', false); })
      .finally(function () { btn.disabled = false; spin.classList.add('d-none'); });
  }

  /* Form sidebar (sekali kirim) */
  $$('.fc-ajax-form:not(.fc-multistep)').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (f.elements.website && f.elements.website.value) return;
      if (validateScope(f)) submitForm(f);
    });
  });

  /* ---------- Multi-step ---------- */
  var reg = $('#regForm');
  if (reg) {
    var panes = $$('.step-pane', reg), bars = $$('#stepBars .bar'), cur = 0;
    var prev = $('#btnPrev'), next = $('#btnNext'), sub = $('#btnSubmit');
    function show(n) {
      cur = n;
      panes.forEach(function (p, i) { p.classList.toggle('d-none', i !== n); if (i === n) { p.classList.remove('is-entering'); void p.offsetWidth; p.classList.add('is-entering'); } });
      bars.forEach(function (b, i) { b.classList.toggle('active', i <= n); });
      $('#stepCount').textContent = 'Langkah ' + (n + 1) + ' dari ' + panes.length;
      $('#stepName').textContent = panes[n].dataset.name;
      prev.classList.toggle('invisible', n === 0);
      next.classList.toggle('d-none', n === panes.length - 1);
      sub.classList.toggle('d-none', n !== panes.length - 1);
      if (n === panes.length - 1) summary();
    }
    function summary() {
      var map = { judul: 'Judul Pelatihan', peserta: 'Jumlah Peserta', perusahaan: 'Perusahaan', nama: 'Nama', email: 'Email', telepon: 'No Hp' };
      var s = $('#summary'); s.innerHTML = '';
      Object.keys(map).forEach(function (k) {
        var v = reg.elements[k].value.trim() || '-';
        var dt = document.createElement('dt'), dd = document.createElement('dd');
        dt.textContent = map[k]; dd.textContent = v; s.appendChild(dt); s.appendChild(dd);
      });
    }
    next.addEventListener('click', function () { if (validateScope(panes[cur])) show(cur + 1); });
    prev.addEventListener('click', function () { show(cur - 1); });
    reg.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateScope(panes[cur])) return;
      submitForm(reg, function () { show(0); });
    });
  }

  /* ---------- Tab detail: scrollspy ringan ---------- */
  var tabs = $$('#detailTabs .nav-link');
  if (tabs.length && 'IntersectionObserver' in window) {
    var secs = tabs.map(function (a) { return $(a.getAttribute('href')); }).filter(Boolean);
    var spy = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (x.isIntersecting) tabs.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + x.target.id); });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    secs.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Pencarian kartu (client-side) ---------- */
  var cs = $('#courseSearch');
  if (cs) {
    var filter = function (q) {
      q = q.toLowerCase();
      $$('[data-course-list] > div').forEach(function (c) { c.classList.toggle('d-none', q && c.textContent.toLowerCase().indexOf(q) === -1); });
    };
    cs.addEventListener('submit', function (e) { e.preventDefault(); filter(cs.elements.q.value.trim()); });
    var qs = new URLSearchParams(location.search).get('q'); if (qs) { cs.elements.q.value = qs; filter(qs); }
  }

  /* ---------- Reveal kartu saat scroll ---------- */
  var cards = $$('.course-card, .reg-card');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { threshold: .1 });
    cards.forEach(function (c) { c.classList.add('reveal'); io.observe(c); });
  }
})();
