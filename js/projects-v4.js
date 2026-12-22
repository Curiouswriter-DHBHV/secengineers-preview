(function () {
  // opening: a facade of upright panels. Each panel pivots on its own spring, and its hidden side carries the next photo.
  (function () {
    var box = document.querySelector('.v4-fac'), face = box.firstElementChild;
    var links = [].slice.call(document.querySelectorAll('.v4-ix a')), n = links.length;
    var src = links.map(function (a) { return a.getAttribute('data-img'); });
    var S = [], W = 0, H = 0, sw = 0, raf = 0, last = 0;
    var cur = 0, step = 0, org = -1, at = -1, auto = 0, seen = true, held = 0, HOLD = 3000;
    // when nothing moves, one whole photo lies over the panels, so no joints show
    var flat = document.createElement('span'); flat.className = 'v4-flat'; box.appendChild(flat);
    function rest() { if (step === 0 && begun) { flat.style.backgroundImage = 'url("' + src[cur] + '")'; flat.classList.add('on'); } }
    function build() {
      W = box.clientWidth; H = box.clientHeight;
      var N = W < 460 ? 8 : 12, i, s, el;
      if (S.length !== N) {
        S.forEach(function (o) { o.el.remove(); }); S = [];
        for (i = 0; i < N; i++) {
          el = document.createElement('span'); el.className = 'v4-s';
          el.innerHTML = '<i></i><i></i>'; face.appendChild(el);
          S.push({ el: el, f: el.children, img: [-1, -1], a: 0, v: 0, t: 0, lean: 0, due: 0, job: null });
        }
        if (raf || last) S.forEach(function (o) { paint(o, 0, cur); });
      }
      sw = W / N;
      var k = Math.max(W / 560, H / 680), bw = 560 * k, bh = 680 * k;
      flat.style.backgroundSize = bw.toFixed(1) + 'px ' + bh.toFixed(1) + 'px';
      flat.style.backgroundPosition = ((W - bw) / 2).toFixed(1) + 'px ' + ((H - bh) / 2).toFixed(1) + 'px';
      for (i = 0; i < N; i++) {
        s = S[i]; var x0 = Math.round(i * sw); s.el.style.left = x0 + 'px'; s.el.style.width = Math.round((i + 1) * sw) - x0 + (i < N - 1 ? 1 : 0) + 'px';
        [0, 1].forEach(function (q) {
          s.f[q].style.backgroundSize = bw.toFixed(1) + 'px ' + bh.toFixed(1) + 'px';
          s.f[q].style.backgroundPosition = ((W - bw) / 2 - x0).toFixed(1) + 'px ' + ((H - bh) / 2).toFixed(1) + 'px';
        });
      }
    }
    function paint(s, q, j) { if (s.img[q] !== j) { s.img[q] = j; s.f[q].style.backgroundImage = 'url("' + src[j] + '")'; } }
    // turn one panel to project j, starting from wherever it is now
    function turn(s, j, dir) {
      var m = Math.round(s.a), q = Math.abs(m) % 2;
      if (s.img[q] === j) { s.t = m; return; }
      s.t = m + dir; paint(s, 1 - q, j);
    }
    function tick(now) {
      var dt = Math.min(0.032, (now - last) / 1000) || 0.016, busy = false; last = now;
      S.forEach(function (s) {
        if (s.job && now >= s.due) { turn(s, s.job[0], s.job[1]); s.job = null; }
        var goal = s.t + s.lean, k = 8.5;
        for (var h = 0; h < 2; h++) { s.v += (k * k * (goal - s.a) - 2 * k * s.v) * dt / 2; s.a += s.v * dt / 2; }
        if (s.job || Math.abs(goal - s.a) > 0.005 || Math.abs(s.v) > 0.05) busy = true; else { s.a = goal; s.v = 0; }
        s.el.style.transform = 'rotateY(' + (s.a * 180).toFixed(2) + 'deg)';
        var o = (1 - 0.6 * Math.abs(Math.sin(s.a * Math.PI))).toFixed(3);
        s.f[0].style.opacity = o; s.f[1].style.opacity = o;
      });
      raf = busy ? requestAnimationFrame(tick) : 0;
      if (!busy) rest();
    }
    function wake() { flat.classList.remove('on'); if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
    function name(j) { links.forEach(function (a, i) { a.classList.toggle('on', i === j); }); face.href = links[j].href; }
    // a new project every three seconds; the open row's line fills up as the clock. Pointing at the photo or a name holds it.
    var list = document.querySelector('.v4-ix');
    function clock() {
      clearTimeout(auto); list.classList.remove('run');
      if (held || drag || !seen || !begun || document.hidden) return;
      void list.offsetWidth; list.classList.add('run');
      auto = setTimeout(function () { wave((cur + 1) % n, 1, 0, 34); clock(); }, HOLD);
    }
    function hold(on) { held = on ? 1 : 0; clock(); }
    // turn the whole facade as a wave that starts at panel "from"
    function wave(j, dir, from, gap) {
      var now = performance.now();
      S.forEach(function (s, i) { s.lean = 0; s.job = [j, dir]; s.due = now + Math.abs(i - from) * gap; });
      cur = j; step = 0; name(j); wake();
    }
    // dragging: every panel passed turns, and turns back on the way back
    function sweep(x) {
      var c = Math.max(0, Math.min(S.length - 1, Math.floor(x / sw)));
      if (org === -2) org = x < sw ? -1 : x > W - sw ? S.length : c;
      if (c !== at) {
        at = c; step = c - org;
        var d = step < 0 ? -1 : 1, j = (cur + d + n) % n;
        S.forEach(function (s, i) {
          s.job = null;
          var hit = step > 0 ? i > org && i <= c : i < org && i >= c;
          if (hit) turn(s, j, d); else turn(s, cur, -d);
          var e = i - c; s.lean = hit ? 0 : 0.09 * d * Math.exp(-e * e / 2.5);
        });
        name(Math.abs(step) >= S.length / 3 ? j : cur); wake();
      }
    }
    function settle(part) {
      var d = step < 0 ? -1 : 1, go = step && Math.abs(step) >= S.length * part;
      if (at > -1) wave(go ? (cur + d + n) % n : cur, go ? d : -d, at, 28);
      org = at;
    }
    var tx = 0, drag = false, moved = false;
    function px(e) { return e.clientX - box.getBoundingClientRect().left; }
    box.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hold(true); });
    box.addEventListener('pointerdown', function (e) { moved = false; if (e.button) return; drag = true; tx = e.clientX; clock(); });
    box.addEventListener('pointermove', function (e) {
      if (drag && !moved && Math.abs(e.clientX - tx) > 10) { moved = true; org = Math.floor((tx - box.getBoundingClientRect().left) / sw); at = -1; }
      if (drag && moved) sweep(px(e));
    });
    function end() { if (!drag) return; drag = false; if (moved) settle(1 / 5); clock(); }
    box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);
    box.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { end(); hold(false); } });
    face.addEventListener('click', function (e) { if (moved) e.preventDefault(); });
    links.forEach(function (a, i) {
      function go() { if (i !== cur) wave(i, i > cur ? 1 : -1, 0, 34); hold(true); }
      a.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') go(); });
      a.addEventListener('focus', function () { if (a.matches(':focus-visible')) go(); });
      a.addEventListener('blur', function () { hold(false); });
    });
    list.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') hold(false); });
    document.addEventListener('visibilitychange', clock);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; clock(); }, { threshold: 0.05 }).observe(box.parentNode);
    build(); face.classList.add('go');
    if ('ResizeObserver' in window) new ResizeObserver(build).observe(box); else window.addEventListener('resize', build);
    // first the bare panels turn to the first project, then the clock starts
    var first = new Image(), begun = false;
    function begin() {
      if (begun) return; begun = true;
      wave(cur, 1, 0, 70);
      src.slice(1).forEach(function (u) { new Image().src = u; });
      clock();
    }
    first.onload = first.onerror = begin; first.src = src[0]; setTimeout(begin, 1500);
  })();
  var grid = document.querySelector('.v4-grid'), cards = [].slice.call(grid.children);
  var btns = [].slice.call(document.querySelectorAll('.v4-filter button'));
  var rows = [[5, 4, 3], [3, 5, 4], [4, 3, 5]];
  // give each row of three its widths; a short last row still fills to the right edge
  function lay() {
    var v = cards.filter(function (c) { return !c.hidden; }), r = 0;
    for (var i = 0; i < v.length; i += 3, r++) {
      var left = v.length - i, w = left >= 3 ? rows[r % 3] : left === 2 ? [7, 5] : [6];
      for (var k = 0; k < w.length; k++) { v[i + k].style.setProperty('--s', w[k]); v[i + k].style.setProperty('--c', k); }
    }
  }
  function show(f) {
    cards.forEach(function (c) { c.hidden = !!f && c.getAttribute('data-g') !== f; if (f) c.classList.add('in', 'done'); });
    btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-f') === f)); });
    lay();
  }
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-f');
      if (document.startViewTransition) document.startViewTransition(function () { show(f); }); else show(f);
    });
  });
  cards.forEach(function (c, i) { c.style.viewTransitionName = 'v4c' + i; });
  lay();
  // photos uncover from a different side each, as the service tiles do on the home page
  var from = ['inset(0 100% 0 0)', 'inset(0 0 100% 0)', 'inset(0 0 0 100%)', 'inset(100% 0 0 0)', 'inset(50% 50% 50% 50%)'];
  cards.forEach(function (c, i) { c.style.setProperty('--ci', from[i % 5]); });
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('v4-io');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
      setTimeout(function () { e.target.classList.add('done'); }, 1400);
    });
  }, { rootMargin: '0px 0px -12% 0px' });
  cards.forEach(function (c) { io.observe(c); });
  // the method heading rises word by word, its line draws, its steps follow in turn
  var how = document.querySelector('.v4-how'), h2 = how.querySelector('h2');
  h2.innerHTML = h2.textContent.trim().split(/\s+/).map(function (w, i) { return '<span class="v4-hw"><span style="--i:' + i + '">' + w + '</span></span>'; }).join(' ');
  [h2, how.querySelector('ol')].forEach(function (el) { io.observe(el); });
})();
