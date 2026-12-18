// closing video: loads and plays only when it is on screen
(function () {
  var v = document.querySelector('.film-foot .bg-video');
  if (!v) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var small = matchMedia('(max-width: 767px), (max-height: 500px) and (pointer: coarse)').matches;
  function load() { if (!v.getAttribute('src')) { v.muted = true; v.preload = 'auto'; v.src = (small ? v.dataset.srcSmall : v.dataset.src) + (still ? '#t=1' : ''); v.load(); } }
  if (!window.IntersectionObserver) { load(); return; }
  new IntersectionObserver(function (list) {
    if (list[0].isIntersecting) { load(); if (!still) { var p = v.play(); if (p) p.catch(function () {}); } } else v.pause();
  }, { rootMargin: '200px 0px' }).observe(v.parentNode);
})();
