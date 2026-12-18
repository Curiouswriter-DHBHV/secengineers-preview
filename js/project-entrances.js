// Project page: scroll entrances
(function () {
  var rv = [].slice.call(document.querySelectorAll('[data-rv]'));
  var show = function (el) { el.classList.add('in'); };
  if (!('IntersectionObserver' in window)) { rv.forEach(show); }
  else {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    rv.forEach(function (el) { io.observe(el); });
    setTimeout(function () { rv.forEach(show); }, 6000);
  }
})();
