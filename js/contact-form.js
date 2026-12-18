(function () {
  var f = document.getElementById('ct-form'); if (!f) return;
  var sum = document.getElementById('ct-sum');
  var req = [].slice.call(f.querySelectorAll('[required]'));
  function ok(el) { return el.type === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()) : el.value.trim() !== ''; }
  function mark(el) { el.setAttribute('aria-invalid', ok(el) ? 'false' : 'true'); }
  req.forEach(function (el) { el.addEventListener('blur', function () { if (el.value !== '' || el.getAttribute('aria-invalid')) mark(el); }); el.addEventListener('input', function () { if (el.getAttribute('aria-invalid') === 'true') mark(el); }); });
  f.addEventListener('submit', function (e) {
    var bad = req.filter(function (el) { mark(el); return !ok(el); });
    if (!bad.length) { sum.classList.remove('on'); return; }
    e.preventDefault();
    sum.textContent = bad.length === 1 ? 'One field needs attention.' : bad.length + ' fields need attention.';
    sum.classList.add('on'); bad[0].focus();
  });
})();
