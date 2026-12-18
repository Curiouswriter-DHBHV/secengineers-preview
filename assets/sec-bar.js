/* SEC main bar: menus, phone sheet, page progress line. Shared by every page. */
(function () {
  'use strict';
  var root = document.documentElement;
  var bar = document.querySelector('.sb');
  if (!bar) return;
  var prog = bar.querySelector('.sb-prog');
  var phone = matchMedia('(max-width: 960px)');
  var motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* a damped spring sampled into a CSS easing */
  if (window.CSS && CSS.supports('animation-timing-function', 'linear(0, 1)')) {
    var pts = [], n = 40, z = 0.86, w = 9.2, wd = w * Math.sqrt(1 - z * z);
    for (var i = 0; i <= n; i++) {
      var t = i / n;
      pts.push(i === n ? 1 : +(1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + z * w / wd * Math.sin(wd * t))).toFixed(4));
    }
    root.style.setProperty('--sb-spring', 'linear(' + pts.join(',') + ')');
  }

  /* white line along the bar: how far down the page you are */
  var queued = false;
  function progress() {
    queued = false;
    var max = root.scrollHeight - innerHeight;
    prog.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0) + ')';
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(progress); } }
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  addEventListener('load', queue);
  if (window.ResizeObserver) new ResizeObserver(queue).observe(document.body);
  progress();

  /* menus grow from the item that opened them */
  var openBtn = null, locked = false;
  function close(refocus) {
    if (!openBtn) return;
    var m = document.getElementById(openBtn.dataset.sb);
    m.classList.remove('open', 'drag');
    m.style.transform = '';
    openBtn.setAttribute('aria-expanded', 'false');
    if (refocus) openBtn.focus();
    openBtn = null;
    if (locked) { root.style.overflow = ''; locked = false; }
  }
  bar.querySelectorAll('[data-sb]').forEach(function (b) {
    b.addEventListener('click', function (e) {
      var same = openBtn === b;
      close();
      if (same) return;
      var m = document.getElementById(b.dataset.sb), r = b.getBoundingClientRect();
      if (!phone.matches) {
        var width = Math.min(1000, root.clientWidth - 24);
        m.style.setProperty('--ox', (r.left + r.width / 2 - (root.clientWidth - width) / 2) + 'px');
      } else {
        root.style.overflow = 'hidden';
        locked = true;
      }
      openBtn = b;
      b.setAttribute('aria-expanded', 'true');
      m.classList.add('open');
      if (e.detail === 0) { var a = m.querySelector('a'); setTimeout(function () { a.focus(); }, 60); }
    });
  });
  phone.addEventListener('change', function () { close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(true); });
  document.addEventListener('pointerdown', function (e) { if (openBtn && !e.target.closest('.sb-menu, .sb')) close(); });

  /* phone sheet: drag the handle down; a flick or a third of the way dismisses it */
  document.querySelectorAll('.sb-menu').forEach(function (m) {
    m.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
    var y0 = null, dy = 0, hist = [];
    m.addEventListener('pointerdown', function (e) {
      if (!e.target.classList.contains('sb-handle')) return;
      y0 = e.clientY; dy = 0; hist = [];
      m.setPointerCapture(e.pointerId);
      m.classList.add('drag');
    });
    m.addEventListener('pointermove', function (e) {
      if (y0 === null) return;
      var d = e.clientY - y0, now = performance.now();
      dy = d > 0 ? d : d * 0.15;
      hist.push({ y: e.clientY, t: now });
      while (hist.length > 1 && now - hist[0].t > 100) hist.shift();
      m.style.transform = 'translateY(' + dy + 'px)';
    });
    function up() {
      if (y0 === null) return;
      y0 = null;
      m.classList.remove('drag');
      var a = hist[0], b = hist[hist.length - 1];
      var v = a && b.t > a.t ? (b.y - a.y) / (b.t - a.t) * 1000 : 0;
      if (dy + v / 1000 * 99 > m.offsetHeight / 3) close(); else m.style.transform = '';
    }
    m.addEventListener('pointerup', up);
    m.addEventListener('pointercancel', up);
  });

  /* solid pills lean toward a mouse */
  if (motion && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.sb-acts .sb-pill').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.transition = '';
        b.style.translate = ((e.clientX - r.left - r.width / 2) * 0.18) + 'px ' + ((e.clientY - r.top - r.height / 2) * 0.3) + 'px';
      });
      b.addEventListener('pointerleave', function () {
        b.style.transition = 'translate 450ms var(--sb-spring), background-color 180ms ease';
        b.style.translate = '';
      });
    });
  }
})();

/* footer on phones: the link groups fold away until tapped */
(function () {
  var phone = matchMedia('(max-width: 700px)');
  var cols = [].slice.call(document.querySelectorAll('.sf-col'));
  cols.forEach(function (col, i) {
    var h = col.querySelector('.sf-h'), list = col.querySelector('ul');
    if (!h || !list) return;
    var b = document.createElement('button');
    b.type = 'button'; b.innerHTML = h.innerHTML; h.innerHTML = ''; h.appendChild(b);
    list.id = 'sf-list-' + i; b.setAttribute('aria-controls', list.id);
    col.classList.add('sf-acc');
    function sync() {
      if (phone.matches) { b.removeAttribute('tabindex'); b.setAttribute('aria-expanded', col.classList.contains('open')); }
      else { b.setAttribute('tabindex', '-1'); b.removeAttribute('aria-expanded'); }
    }
    b.addEventListener('click', function () { if (phone.matches) { col.classList.toggle('open'); sync(); } });
    phone.addEventListener('change', sync);
    sync();
  });
})();
