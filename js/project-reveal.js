// Project page: reveal on scroll, and the chapter bars follow the note in view
(function () {
  var rv = [].slice.call(document.querySelectorAll('[data-rv]'));
  var show = function (el) { el.classList.add('in'); };
  if (!('IntersectionObserver' in window)) { rv.forEach(show); }
  else {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    rv.forEach(function (el) { io.observe(el); });
    setTimeout(function () { rv.forEach(show); }, 6000);
  }
  var box = document.querySelector('.r-sticky'), notes = [].slice.call(document.querySelectorAll('.r-note'));
  if (box && notes.length && 'IntersectionObserver' in window) {
    var no = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) box.setAttribute('data-on', String(notes.indexOf(e.target) + 1)); }); }, { rootMargin: '-45% 0px -45% 0px' });
    notes.forEach(function (n) { no.observe(n); });
  }
})();
