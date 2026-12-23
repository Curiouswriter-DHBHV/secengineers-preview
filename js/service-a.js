/* Service page, Apple design pass: scroll-tied hero, photograph and step line (always at the reader's position, both ways), and one settle per group */
(function () {
  var r = document.querySelector('.sa'); if (!r) return;
  var hero = r.querySelector('.sv-hero'), wide = r.querySelector('.sv-wide'), steps = r.querySelector('.sv-steps');
  if (window.CSS && CSS.supports('transition-timing-function', 'linear(0, 1)')) {
    var p = [], k = 9.5; for (var i = 0; i <= 32; i++) { var t = i / 32; p.push(i === 32 ? 1 : +(1 - (1 + k * t) * Math.exp(-k * t)).toFixed(4)); }
    r.style.setProperty('--spring', 'linear(' + p.join(',') + ')');
  }
  function lim(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  var q = false;
  function run() {
    q = false; var H = innerHeight;
    var y = lim(scrollY / hero.offsetHeight); if (scrollY < hero.offsetHeight + 100) hero.style.setProperty('--h', y.toFixed(4));
    if (wide) { var a = wide.getBoundingClientRect(); if (a.top < H + 200 && a.bottom > -200) wide.style.setProperty('--w', lim((H - a.top) / (H * 0.72)).toFixed(4)); }
    if (steps) { var b = steps.getBoundingClientRect(); steps.style.setProperty('--s', lim((H * 0.92 - b.top) / (H * 0.5)).toFixed(4)); }
  }
  addEventListener('scroll', function () { if (!q) { q = true; requestAnimationFrame(run); } }, { passive: true });
  addEventListener('resize', run); run();
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('sa-io');
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.g.forEach(function (x) { x.classList.add('in'); }); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -10% 0px' });
  function group(box, list) { if (!box || !list.length) return; box.g = list; list.forEach(function (x, i) { x.classList.add('sa-r'); x.style.setProperty('--n', Math.min(i, 5)); if (x.querySelector('img')) x.classList.add('sa-p'); }); io.observe(box); }
  var all = function (s, c) { return [].slice.call((c || r).querySelectorAll(s)); };
  all('.sv-hd').forEach(function (h) { group(h, [].slice.call(h.children)); });
  all('.sv-art > h2, .sv-art > h3, .sv-art > figure').forEach(function (x) { group(x, [x]); });
  all('.sv-pj, .sv-cards, .sv-steps, .sv-aud').forEach(function (u) { group(u, [].slice.call(u.children)); });
})();
