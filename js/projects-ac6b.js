(function () {
  var root = document.documentElement;
  var world = document.getElementById('world');
  if (!world) return;
  var stage = world.querySelector('.pj-stage');
  var chs = [].slice.call(stage.querySelectorAll('.pj-ch'));
  var C = chs.length;
  var intro = chs[0];
  var inMain = intro.querySelector('.pj-in');
  var cols = [].slice.call(intro.querySelectorAll('.pj-col'));
  var apEl = stage.querySelector('.pj-ap'), apIn = apEl.querySelector('.pj-ap-in');
  var down = stage.querySelector('.pj-down');
  var rows = chs.map(function (c, i) {
    return i <= 1 ? null : { pic: c.querySelector('.pj-pic'), img: c.querySelector('img'), name: c.querySelector('.pj-name'), meta: c.querySelector('.pj-meta'), link: c.querySelector('.pj-link') };
  });
  var btns = [].slice.call(stage.querySelectorAll('.pj-rail button'));
  var cg = stage.querySelector('.pj-cg'), cn = stage.querySelector('.pj-cn');
  var mq = window.matchMedia('(min-width: 900px) and (min-height: 480px)');
  var on = false, vh = 0, dwell = 0, target = 0, pos = 0, vel = 0, raf = 0, last = 0, cur = -1;
  var K = Math.pow(2 * Math.PI / 0.5, 2), D = 2 * Math.sqrt(K);

  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function measure() {
    vh = window.innerHeight; dwell = vh * 0.85;
    world.style.height = ((C - 1) * dwell + vh) + 'px';
    read(); if (!raf) { pos = target; render(); }
  }
  function read() {
    var r = world.getBoundingClientRect();
    var p = clamp(-r.top / Math.max(1, r.height - vh), 0, 1);
    target = p * (C - 1);
  }
  function kick() { read(); if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  function tick(now) {
    var dt = Math.min(0.033, (now - last) / 1000); last = now;
    var a = K * (target - pos) - D * vel;
    vel += a * dt; pos += vel * dt;
    render();
    if (Math.abs(target - pos) < 0.0004 && Math.abs(vel) < 0.0008) { pos = target; vel = 0; render(); raf = 0; return; }
    raf = requestAnimationFrame(tick);
  }
  function render() {
    var H = vh;
    for (var i = 0; i < C; i++) {
      var t = i - pos, el = chs[i];
      var gone = Math.abs(t) >= 1.02;
      el.style.visibility = gone && !el.contains(document.activeElement) ? 'hidden' : '';
      if (gone) continue;
      if (i === 0) {
        var o0 = clamp(1 + t * 1.9, 0, 1);
        inMain.style.transform = 'translate3d(0,' + (t * H * 0.34).toFixed(1) + 'px,0)';
        inMain.style.opacity = o0.toFixed(3);
        for (var c = 0; c < cols.length; c++) {
          cols[c].style.transform = 'translate3d(0,' + (t * H * (0.5 + c * 0.22)).toFixed(1) + 'px,0)';
        }
        intro.style.opacity = clamp(1 + t * 1.5, 0, 1).toFixed(3);
        continue;
      }
      if (i === 1) {
        apEl.style.opacity = (t > 0 ? clamp(1 - t * 1.6, 0, 1) : clamp(1 + t * 1.9, 0, 1)).toFixed(3);
        apIn.style.transform = 'translate3d(0,' + (t * H * (t > 0 ? 0.3 : 0.34)).toFixed(1) + 'px,0)';
        continue;
      }
      var R = rows[i], up = t > 0, a = Math.abs(t);
      if (up) {
        R.pic.style.transform = 'translate3d(0,' + (t * H * 0.16).toFixed(1) + 'px,0)';
        R.pic.style.clipPath = 'inset(' + (clamp(t, 0, 1) * 100).toFixed(2) + '% 0 0 0)';
        R.pic.style.opacity = '1';
        R.img.style.transform = 'scale(' + (1 + clamp(t, 0, 1) * 0.22).toFixed(4) + ')';
        R.name.style.transform = 'translate3d(0,' + (t * H * 0.26).toFixed(1) + 'px,0)';
        R.name.style.opacity = clamp(1 - t * 1.55, 0, 1).toFixed(3);
        R.meta.style.transform = 'translate3d(0,' + (t * H * 0.38).toFixed(1) + 'px,0)';
        R.meta.style.opacity = clamp(1 - t * 2.1, 0, 1).toFixed(3);
      } else {
        R.pic.style.transform = 'translate3d(0,' + (t * H * 0.20).toFixed(1) + 'px,0)';
        R.pic.style.clipPath = 'none';
        R.pic.style.opacity = clamp(1 - a * 1.25, 0, 1).toFixed(3);
        R.img.style.transform = 'scale(' + (1 + a * 0.06).toFixed(4) + ')';
        R.name.style.transform = 'translate3d(0,' + (t * H * 0.34).toFixed(1) + 'px,0)';
        R.name.style.opacity = clamp(1 - a * 1.7, 0, 1).toFixed(3);
        R.meta.style.transform = 'translate3d(0,' + (t * H * 0.46).toFixed(1) + 'px,0)';
        R.meta.style.opacity = clamp(1 - a * 2.4, 0, 1).toFixed(3);
      }
    }
    var n = Math.round(pos);
    if (n !== cur) {
      cur = n; stage.classList.toggle('dk', n === 1);
      chs.forEach(function (c, i) { c.classList.toggle('cur', i === n); });
      btns.forEach(function (b, i) { if (i === n) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      cg.textContent = n <= 1 ? '' : chs[n].getAttribute('data-group');
      cn.textContent = n <= 1 ? '' : (n - 1 < 10 ? '0' + (n - 1) : n - 1) + ' / 11';
    }
  }
  function toI(i, smooth) {
    var top = world.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + i * dwell, behavior: smooth ? 'smooth' : 'auto' });
  }
  function setMode() {
    if (mq.matches === on) { if (on) measure(); return; }
    on = mq.matches;
    root.classList.toggle('pj-pin', on);
    if (on) { measure(); }
    else {
      world.style.height = ''; intro.style.opacity = ''; apEl.style.opacity = ''; apIn.style.cssText = '';
      chs.forEach(function (c) { c.style.visibility = ''; c.classList.remove('cur'); });
      inMain.style.cssText = ''; cols.forEach(function (c) { c.style.cssText = ''; });
      rows.forEach(function (R) { if (R) { R.pic.style.cssText = ''; R.img.style.cssText = ''; R.name.style.cssText = ''; R.meta.style.cssText = ''; } });
      cur = -1; reveal();
    }
  }
  var io;
  function reveal() {
    if (io || !('IntersectionObserver' in window) || window.matchMedia('not all').matches) return;
    root.classList.add('pj-io');
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px' });
    chs.forEach(function (c, i) { if (i) io.observe(c); });
  }
  window.addEventListener('scroll', function () { if (on) kick(); }, { passive: true });
  window.addEventListener('resize', setMode);
  if (mq.addEventListener) mq.addEventListener('change', setMode);
  btns.forEach(function (b) { b.addEventListener('click', function () { toI(+b.getAttribute('data-i'), true); }); });
  chs.forEach(function (c, i) {
    var lk = c.querySelector('.pj-link'); if (i <= 1 || !lk) return;
    lk.addEventListener('focus', function () { if (on) { c.style.visibility = ''; toI(i, false); } });
  });
  if (down) down.addEventListener('click', function () {
    var f = document.querySelector('.pj-sep') || document.getElementById('contact'); if (!f) return;
    window.scrollTo({ top: f.getBoundingClientRect().top + window.scrollY, behavior: 'instant' });
    read(); pos = target; vel = 0; render();
  });
  window.addEventListener('load', function () { if (on) measure(); });
  setMode(); if (!on) reveal();
})();
