// Hero background: play the first 5 seconds of each video in turn; the headline word changes with it
(function () {
  var CLIP = 5, FADE = 0.6;
  var bg = document.querySelector('.hero-bg');
  var videos = Array.prototype.slice.call(bg.querySelectorAll('.hero-video'));
  var word = document.querySelector('.hero-word');
  var current = 0, switching = false;
  // phones (upright or on their side) get the lighter 720p files
  var small = window.matchMedia('(max-width: 767px), (max-height: 500px) and (pointer: coarse)').matches;

  function load(v) {
    if (!v.getAttribute('src')) { v.preload = 'auto'; v.src = small ? v.dataset.srcSmall : v.dataset.src; v.load(); }
  }

  function show(i) {
    var next = videos[i], prev = videos[current];
    load(next);
    next.muted = true;
    if (next.readyState > 0) next.currentTime = 0;
    var started = next.play();
    function reveal() {
      videos.forEach(function (v) { v.classList.remove('is-active', 'is-prev'); });
      if (prev !== next) prev.classList.add('is-prev');
      void next.offsetWidth;
      next.classList.add('is-active');
      if (word.textContent !== next.dataset.word) {
        word.textContent = next.dataset.word;
        word.classList.remove('swap');
        void word.offsetWidth;
        word.classList.add('swap');
      }
      current = i;
      switching = false;
      load(videos[(i + 1) % videos.length]);
      if (prev !== next) setTimeout(function () {
        if (videos[current] !== prev) { prev.pause(); prev.classList.remove('is-prev'); }
      }, FADE * 1000 + 100);
    }
    if (started) started.then(reveal).catch(function (e) {
      switching = false;
      if (e.name === 'NotAllowedError') bg.classList.add('no-video');
    });
    else reveal();
  }

  function tick() {
    var v = videos[current];
    if (!switching && v.currentTime > 0) {
      var end = Math.min(CLIP, v.duration || CLIP);
      if (v.currentTime >= end - FADE || v.ended) {
        switching = true;
        show((current + 1) % videos.length);
      }
    }
    // if a switch is slow to start, never run past the 5 second clip
    if (v.currentTime >= CLIP) v.pause();
    requestAnimationFrame(tick);
  }

  show(0);
  requestAnimationFrame(tick);
})();
