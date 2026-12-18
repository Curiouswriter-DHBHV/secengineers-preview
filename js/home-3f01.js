(function () {
  var s = document.getElementById('welcome');
  if (!s || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var p = s.querySelector('.ab-lead'), view = s.querySelector('.ab-view'), photo = s.querySelector('.ab-photo'), line = s.querySelector('.ab-scan'), h = s.querySelector('h2');
  var words = p.textContent.trim().split(/\s+/), ready = 0, timer = 0, runs = [];
  p.textContent = '';
  words.forEach(function (w, i) {
    var k = document.createElement('span'); k.className = 'abw'; k.style.setProperty('--i', i); k.textContent = w;
    p.appendChild(k); p.appendChild(document.createTextNode(' '));
  });
  s.classList.add('ab-go', 'ab-text', 'ab-draw');
  function stop() { clearTimeout(timer); runs.forEach(function (a) { a.cancel(); }); runs = []; }
  function pass(left) {
    if (!left || !view.animate) return;
    var o = { duration: 3200, easing: 'cubic-bezier(0.77, 0, 0.175, 1)' };
    runs = [
      photo.animate([{ clipPath: 'inset(0 0% 0 0)' }, { clipPath: 'inset(0 78% 0 0)', offset: 0.5 }, { clipPath: 'inset(0 0% 0 0)' }], o),
      line.animate([{ transform: 'translateX(0%)', opacity: 0 }, { opacity: 1, offset: 0.08 }, { transform: 'translateX(-78%)', opacity: 1, offset: 0.5 }, { opacity: 1, offset: 0.92 }, { transform: 'translateX(0%)', opacity: 0 }], o)
    ];
    timer = setTimeout(function () { pass(left - 1); }, 6000);
  }
  function watch(el, opts, fn) { new IntersectionObserver(function (l) { fn(l[l.length - 1].isIntersecting); }, opts).observe(el); }
  watch(s, { rootMargin: '0px 0px -15% 0px' }, function (on) { if (on) { s.classList.remove('ab-text'); h.classList.add('in'); } });
  watch(view, { threshold: 0.6 }, function (on) { if (on && s.classList.contains('ab-draw')) { s.classList.remove('ab-draw'); ready = Date.now() + 2600; stop(); timer = setTimeout(function () { pass(3); }, 4000); } });
  watch(s, { threshold: 0 }, function (on) { if (!on) { stop(); rest(); s.classList.add('ab-text', 'ab-draw'); h.classList.remove('in'); } });
  function rest() { s.classList.remove('ab-peek'); photo.style.clipPath = ''; line.style.transform = ''; }
  function peek(e) {
    if (s.classList.contains('ab-draw') || Date.now() < ready) return;
    stop();
    var r = view.getBoundingClientRect(), x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * 100;
    s.classList.add('ab-peek');
    photo.style.clipPath = 'inset(0 ' + (100 - x) + '% 0 0)';
    line.style.transform = 'translateX(' + (x - 100) + '%)';
  }
  function back() {
    if (!s.classList.contains('ab-peek')) return;
    s.classList.remove('ab-peek');
    photo.style.transition = 'clip-path 600ms var(--ease)'; line.style.transition = 'transform 600ms var(--ease), opacity 200ms ease 500ms';
    photo.style.clipPath = ''; line.style.transform = '';
    setTimeout(function () { photo.style.transition = ''; line.style.transition = ''; }, 750);
  }
  view.addEventListener('pointermove', peek);
  view.addEventListener('pointerdown', peek);
  ['pointerleave', 'pointerup', 'pointercancel'].forEach(function (n) { view.addEventListener(n, function (e) { if (n !== 'pointerup' || e.pointerType !== 'mouse') back(); }); });
})();
