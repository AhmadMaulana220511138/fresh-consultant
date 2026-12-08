/* Memuat partial (navbar & footer) ke dalam halaman. Butuh web server lokal (mis. Live Server). */
(function () {
  'use strict';
  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-include]'));
  Promise.all(nodes.map(function (el) {
    return fetch(el.getAttribute('data-include'))
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (html) { el.outerHTML = html; })
      .catch(function () {
        el.outerHTML = '<div class="alert alert-warning m-3">Gagal memuat komponen. Jalankan lewat web server lokal (Live Server atau <code>python -m http.server</code>), jangan buka file langsung.</div>';
      });
  })).then(function () {
    var header = document.getElementById('fcHeader');
    if (header && document.body.dataset.navbar === 'overlay') {
      header.classList.add('is-overlay');
      var logo = document.getElementById('fcLogo'); if (logo) logo.src = 'assets/img/logo-white.svg';
    }
    // tandai menu aktif
    var page = location.pathname.split('/').pop() || 'index.html';
    Array.prototype.forEach.call(document.querySelectorAll('.dropdown-item'), function (a) {
      if (a.getAttribute('href').split('#')[0] === page) a.classList.add('active');
    });
    Array.prototype.forEach.call(document.querySelectorAll('.navbar-nav > .nav-item > a.nav-link:not(.dropdown-toggle)'), function (a) {
      if (a.getAttribute('href') === page) a.classList.add('active');
    });
    if (/pelatihan/.test(page)) { var d = document.querySelector('.nav-link.dropdown-toggle'); if (d) d.classList.add('active'); }
    document.dispatchEvent(new Event('fc:included'));
  });
})();
