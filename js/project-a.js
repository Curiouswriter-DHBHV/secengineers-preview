/* Project page: the hero photograph and the step line follow the reader's scroll, both ways */
(function () {
  var r = document.querySelector('.pa'); if (!r) return;
  var hero = r.querySelector('.r-hero'), st = r.querySelector('.r-steps'), q = false, wait = [].slice.call(r.querySelectorAll('[data-rv]')), lim = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; };
  function run() {
    q = false; var H = innerHeight;
    if (scrollY < hero.offsetHeight + 100) hero.style.setProperty('--h', (innerWidth > 1080 ? lim(scrollY / hero.offsetHeight) : 0).toFixed(4));
    hero.classList.toggle('off', scrollY > hero.offsetHeight);
    wait = wait.filter(function (e) { if (e.getBoundingClientRect().top > H * 0.9) return true; e.classList.add('in'); });
    if (st) st.style.setProperty('--s', lim((H * 0.92 - st.getBoundingClientRect().top) / (H * 0.5)).toFixed(4));
  }
  addEventListener('scroll', function () { if (!q) { q = true; requestAnimationFrame(run); } }, { passive: true });
  addEventListener('resize', run); run();
})();
