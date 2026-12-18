(function () {
  var s = document.getElementById('service-groups');
  if (!s) return;
  var list = s.querySelector('[role="tablist"]'), tabs = [].slice.call(list.querySelectorAll('[role="tab"]')), bar = list.querySelector('.sg-bar');
  var panels = tabs.map(function (b) { var p = document.getElementById(b.getAttribute('aria-controls')); p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', b.id); return p; });
  function show(n, move) {
    s.classList.toggle('sg-move', move);
    tabs.forEach(function (b, i) { var on = i === n; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; panels[i].hidden = !on; });
    bar.style.transform = 'translateX(' + n * 100 + '%)';
  }
  s.classList.add('sg-on'); list.hidden = false; show(0, false);
  tabs.forEach(function (b, i) {
    b.addEventListener('click', function (e) { if (b.getAttribute('aria-selected') !== 'true') show(i, e.detail > 0); });
    b.addEventListener('keydown', function (e) {
      var to = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
      if (to === null) return;
      e.preventDefault(); to = (to + tabs.length) % tabs.length; show(to, false); tabs[to].focus();
    });
  });
  if ('IntersectionObserver' in window && s.getBoundingClientRect().top > innerHeight) {
    var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { s.classList.add('sg-move'); io.disconnect(); } }, { rootMargin: '0px 0px -20% 0px' });
    io.observe(s);
  }
})();
