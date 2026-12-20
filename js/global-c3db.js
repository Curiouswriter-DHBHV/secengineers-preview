(function () {
  // one entrance per container: columns rise in turn the first time the wall or register is seen
  (function () {
    if (!('IntersectionObserver' in window) || matchMedia('not all').matches || !matchMedia('(min-width: 900px)').matches) return;
    [['.wl', '.wl > li'], ['.rg', '.rg > *']].forEach(function (g) {
      var box = document.querySelector(g[0]); if (!box || box.getBoundingClientRect().top < innerHeight * 0.9) return;
      [].slice.call(box.querySelectorAll(g[1])).forEach(function (k, i) { k.style.setProperty('--c', [0, 1, 2.2, 3.6][i % 4]); });
      if (g[0] === '.rg') { var W = ['inset(0 100% 0 0)', 'inset(0 0 100% 0)', 'inset(0 0 0 100%)', 'inset(100% 0 0 0)', 'inset(50% 50% 50% 50%)', 'inset(0 100% 0 0)', 'inset(100% 0 0 0)', 'inset(50% 50% 50% 50%)', 'inset(0 0 100% 0)'], O = [0, 1, 1.6, 2.4, 3, 3.4, 4, 4.6, 5.2];
        [].slice.call(box.children).forEach(function (k, i) { k.style.setProperty('--ci', W[i % W.length]); k.style.setProperty('--c', O[i % O.length]); }); }
      box.classList.add('wait');
      var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { box.classList.remove('wait'); io.disconnect(); } }, { threshold: 0.12 });
      io.observe(box); setTimeout(function () { box.classList.remove('wait'); }, 6000);
    });
  })();

  // text and page motion: words rise out of a mask, lines draw, lists follow in turn, a hairline tracks the scroll
  (function () {
    if (!('IntersectionObserver' in window) || matchMedia('not all').matches) return;
    var root = document.documentElement, low = innerHeight * 0.92, watch = [];
    root.classList.add('rv-on');
    function seen(el) { var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { el.classList.add('in'); io.disconnect(); } }, { threshold: 0.2 }); io.observe(el); setTimeout(function () { el.classList.add('in'); }, 7000); }
    [].slice.call(document.querySelectorAll('.mid h2')).forEach(function (h) {
      if (h.getBoundingClientRect().top < low && h.getBoundingClientRect().bottom > 0) return;
      var n = 0;
      var parts = [h].concat([].slice.call(h.querySelectorAll('em')));
      parts.forEach(function (host) { [].slice.call(host.childNodes).forEach(function (node) {
        if (node.nodeType !== 3) return;
        var f = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(function (t) {
          if (!t) return;
          if (/^\s+$/.test(t)) { f.appendChild(document.createTextNode(' ')); return; }
          var w = document.createElement('span'), i = document.createElement('span'); w.className = 'w'; i.className = 'wi'; i.style.setProperty('--i', n++); i.textContent = t; w.appendChild(i); f.appendChild(w);
        });
        host.replaceChild(f, node);
      }); });
      h.classList.add('hw'); seen(h);
    });
    [['.hd .lnk', 1], ['.nx-b p', 1], ['.nx-go', 1], ['.nx li', 3], ['.fq .qs li', 3], ['.cl h3', 1]].forEach(function (g) {
      [].slice.call(document.querySelectorAll('.mid ' + g[0])).forEach(function (el, k) {
        if (el.closest('.bl')) return;
        if (el.getBoundingClientRect().top < low && el.getBoundingClientRect().bottom > 0) return;
        el.style.setProperty('--i', k % g[1]); el.classList.add('rs'); seen(el);
      });
    });
    var ln = document.querySelector('.nx ol'); if (ln) { ln.classList.add('rl'); seen(ln); }
    var bar = document.createElement('div'); bar.className = 'sp'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar);
    var q = false;
    function tick() { q = false; var m = root.scrollHeight - innerHeight; bar.style.transform = 'scaleX(' + (m > 0 ? Math.min(1, scrollY / m) : 0) + ')'; }
    addEventListener('scroll', function () { if (!q) { q = true; requestAnimationFrame(tick); } }, { passive: true }); tick();
  })();

  // whole page: the headline rises word by word on load, the hero drifts as you leave it, the footer comes up in turn, buttons lean toward the pointer
  (function () {
    if (matchMedia('not all').matches) return;
    var fl = document.querySelector('.film-line'); if (fl && fl.textContent.indexOf('infrastructure') > -1) fl.innerHTML = fl.innerHTML.replace('infrastructure', '<em>infrastructure</em>');
    var h1 = document.querySelector('.hero h1, .gp-hero h1');
    if (h1) {
      var n = 0;
      [].slice.call(h1.childNodes).forEach(function (node) {
        var parts;
        if (node.nodeType === 3) {
          var f = document.createDocumentFragment();
          node.textContent.split(/(\s+)/).forEach(function (t) {
            if (!t) return;
            if (/^\s+$/.test(t)) { f.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'), i = document.createElement('span'); w.className = 'w'; i.className = 'wi'; i.style.setProperty('--i', n++); i.textContent = t; w.appendChild(i); f.appendChild(w);
          });
          h1.replaceChild(f, node);
        } else if (node.classList && node.classList.contains('hero-word')) {
          node.style.display = 'inline-block'; node.style.animation = 'rise-in 1000ms cubic-bezier(0.2, 0.8, 0.2, 1) ' + (300 + n++ * 90) + 'ms backwards';
        }
      });
    }
    var hc = document.querySelector('.hero-content'), hero = document.querySelector('.hero'), pend = false;
    function drift() { pend = false; var y = scrollY, h = hero.offsetHeight; if (y > h) return; var p = y / h; if (hc) { hc.style.transform = 'translateY(' + (y * 0.14).toFixed(1) + 'px)'; } }
    if (hc) addEventListener('scroll', function () { if (!pend) { pend = true; requestAnimationFrame(drift); } }, { passive: true });
    function foot() {
    if ('IntersectionObserver' in window) {
      var fs = [].slice.call(document.querySelectorAll('.site-footer .footer-brand, .site-footer .footer-col, .site-footer .footer-bottom'));
      fs.forEach(function (el, i) { el.style.setProperty('--i', i); el.classList.add('rs-f'); });
      var fio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); fio.unobserve(e.target); } }); }, { threshold: 0.15 });
      fs.forEach(function (el) { fio.observe(el); }); setTimeout(function () { fs.forEach(function (el) { el.classList.add('in'); }); }, 9000);
    }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', foot); else foot();
  })();

  // kinetic band (speeds up with scroll), photographs that drift against the scroll, spotlight edges that follow the pointer
  (function () {
    var rows = [].slice.call(document.querySelectorAll('.mq-t')), last = scrollY, rate = 1, vis = true;
    if (rows.length) {
      rows.forEach(function (r) { r.style.animationPlayState = 'running'; });
      (function loop() { var v = Math.abs(scrollY - last); last = scrollY; rate = 1; rows.forEach(function (r) { r.getAnimations().forEach(function (a) { if (a.playState !== 'running') a.play(); if (Math.abs(a.playbackRate - rate) > 0.01) a.playbackRate = rate; }); }); requestAnimationFrame(loop); })();
    }
    if (matchMedia('not all').matches) return;
  })();

  // process: each step raises the datum and turns one more level from linework to steel

})();
