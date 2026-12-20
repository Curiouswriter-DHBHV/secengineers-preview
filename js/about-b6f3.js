// Scope and FAQ rows: opening one closes the others in the same list, so the page stays short
(function () {
  [].slice.call(document.querySelectorAll('.sv-rows')).forEach(function (group) {
    var rows = [].slice.call(group.querySelectorAll('details'));
    rows.forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (!d.open) return;
        rows.forEach(function (o) { if (o !== d) o.open = false; });
      });
    });
  });
})();

// Service tab bar: click or tap opens a category list; Escape or a click outside closes it
(function () {
  var tabs = [].slice.call(document.querySelectorAll('.sv-tab'));
  if (!tabs.length) return;
  var close = function (except) {
    tabs.forEach(function (t) { if (t !== except) { t.classList.remove('open'); t.querySelector('button').setAttribute('aria-expanded', 'false'); } });
  };
  tabs.forEach(function (t) {
    var b = t.querySelector('button');
    b.addEventListener('click', function () {
      var open = !t.classList.contains('open');
      close(t);
      t.classList.toggle('open', open);
      b.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.sv-tab')) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();

// "On this page" list: mark the section in view
(function () {
  var links = [].slice.call(document.querySelectorAll('.sv-toc a'));
  if (!links.length || !('IntersectionObserver' in window)) return;
  var map = {};
  links.forEach(function (a) { var el = document.querySelector(a.getAttribute('href')); if (el) map[el.id] = a; });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) { a.classList.remove('on'); });
      map[e.target.id].classList.add('on');
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  Object.keys(map).forEach(function (id) { io.observe(document.getElementById(id)); });
})();

// Client logos: a row that drifts left on its own; drag, swipe, wheel or arrow keys move it either way
(function () {
  var list = document.querySelector('.sv-logos ul');
  if (!list) return;
  var wrap = document.createElement('div');
  wrap.className = 'sv-marquee';
  wrap.tabIndex = 0;
  wrap.setAttribute('aria-label', 'Client logos, scroll sideways');
  list.parentNode.insertBefore(wrap, list);
  wrap.appendChild(list);
  var orig = [].slice.call(list.children);
  for (var k = 0; k < 2; k++) orig.forEach(function (li) {
    var c = li.cloneNode(true);
    c.setAttribute('aria-hidden', 'true');
    c.querySelectorAll('img').forEach(function (i) { i.alt = ''; });
    list.appendChild(c);
  });
  var still = window.matchMedia('not all').matches;
  var paused = false, resumeAt = 0, pos = 0, last = 0;
  function setW() { return list.scrollWidth / 3; }
  function wrapPos() { var w = setW(); if (!w) return; if (pos < w * 0.5) pos += w; else if (pos > w * 1.5) pos -= w; else return; wrap.scrollLeft = pos; }
  function hold(ms) { resumeAt = performance.now() + (ms || 2500); }
  requestAnimationFrame(function () { wrap.scrollLeft = setW(); pos = wrap.scrollLeft; });
  function tick(t) {
    var dt = last ? Math.min(t - last, 250) : 0; last = t;
    if (!still && !paused && t > resumeAt) { pos += dt * 0.04; wrap.scrollLeft = pos; }
    wrapPos();
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  wrap.addEventListener('scroll', function () { if (Math.abs(wrap.scrollLeft - pos) > 2) pos = wrap.scrollLeft; }, { passive: true });
  wrap.addEventListener('mouseenter', function () { paused = true; });
  wrap.addEventListener('mouseleave', function () { paused = false; });
  wrap.addEventListener('wheel', function (e) {
    var d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
    if (!d) return;
    e.preventDefault(); wrap.scrollLeft += d; hold();
  }, { passive: false });
  wrap.addEventListener('touchstart', function () { hold(4000); }, { passive: true });
  var down = false, sx = 0, sl = 0;
  wrap.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'mouse') return;
    down = true; sx = e.clientX; sl = wrap.scrollLeft; wrap.classList.add('is-drag'); wrap.setPointerCapture(e.pointerId);
  });
  wrap.addEventListener('pointermove', function (e) { if (down) { wrap.scrollLeft = sl - (e.clientX - sx); hold(); } });
  function up() { down = false; wrap.classList.remove('is-drag'); hold(); }
  wrap.addEventListener('pointerup', up); wrap.addEventListener('pointercancel', up);
  wrap.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); wrap.scrollLeft += e.key === 'ArrowRight' ? 160 : -160; hold(4000); }
  });
})();

// Hero video: hold on the poster frame when the visitor asks for reduced motion
(function(){var v=document.querySelector('video.sv-hero-bg');if(!v)return;var m=matchMedia('not all');function s(){if(m.matches){v.pause();v.removeAttribute('autoplay');}else{v.play().catch(function(){});}}s();m.addEventListener('change',s);})();
