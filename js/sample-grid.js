(function () {
  var items = JSON.parse(document.getElementById('sm-data').textContent), label = document.body.getAttribute('data-label');
  var list = document.getElementById('sm-list'), more = document.getElementById('sm-more'), shown = 0, STEP = 12;
  function add() {
    var end = Math.min(items.length, shown + STEP);
    for (; shown < end; shown++) {
      var li = document.createElement('li'), b = document.createElement('button'), im = document.createElement('img');
      b.type = 'button'; b.setAttribute('aria-label', 'View ' + label + ' sheet ' + (shown + 1) + ' full size'); b.dataset.i = shown;
      im.src = items[shown]; im.alt = label + ' sheet ' + (shown + 1); im.loading = 'lazy'; im.decoding = 'async';
      b.appendChild(im); li.appendChild(b); list.appendChild(li);
    }
    more.hidden = shown >= items.length;
  }
  if (!items.length) { list.outerHTML = '<p class="sm-count">Sample sheets for this category are being added.</p>'; more.hidden = true; return; }
  add();
  more.querySelector('button').addEventListener('click', add);
  var lb = document.getElementById('sm-lb'), pic = lb.querySelector('img'), cnt = lb.querySelector('.sm-lb-c'), cur = 0, from = null;
  function show(n) { cur = (n + items.length) % items.length; pic.src = items[cur]; pic.alt = label + ' sheet ' + (cur + 1); cnt.textContent = (cur + 1) + ' of ' + items.length; }
  list.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; from = b; show(+b.dataset.i); lb.showModal(); });
  lb.querySelector('.sm-x').addEventListener('click', function () { lb.close(); });
  lb.querySelector('.sm-p').addEventListener('click', function () { show(cur - 1); });
  lb.querySelector('.sm-n').addEventListener('click', function () { show(cur + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('sm-lb-in')) lb.close(); });
  lb.addEventListener('close', function () { if (from) from.focus(); });
  lb.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
})();
