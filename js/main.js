/* ============================================
   SEC Global Engineering LLC - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- Mobile Nav Toggle ---- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      navMenu.classList.toggle('active');
      this.classList.toggle('active');
    });
  }

  /* ---- Mobile Dropdown Toggle ---- */
  document.querySelectorAll('.has-dropdown > a').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (window.innerWidth <= 1024 && e.target.closest('i')) {
        e.preventDefault();
        e.stopPropagation();
        const dropdown = this.nextElementSibling;
        if (dropdown) dropdown.classList.toggle('show');
      }
    });
  });
  

  /* ---- Close menu on link click (mobile) ---- */
  document.querySelectorAll('.nav-menu a:not(.has-dropdown > a)').forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.innerWidth <= 1024) {
        navMenu.classList.remove('active');
        if (navToggle) navToggle.classList.remove('active');
      }
    });
  });

  /* ---- Sticky Header ---- */
  const header = document.querySelector('.header');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  /* ---- Hero Owl Carousel ---- */
  if (typeof jQuery !== 'undefined' && jQuery.fn.owlCarousel) {
    // $('.hero-slider').owlCarousel({
    //   items: 1,
    //   loop: true,
    //   autoplay: true,
    //   autoplayTimeout: 5000,
    //   autoplayHoverPause: true,
    //   dots: true,
    //   nav: false,
    //   animateOut: 'fadeOut',
    //   animateIn: 'fadeIn',
    //   smartSpeed: 800,
    // });


    var homeslider = jQuery('#owl-homeslider');
    homeslider.owlCarousel({
      animateOut: 'fadeOut',
      items: 1,
      margin: 0,
      stagePadding: 0,
      smartSpeed: 450,
      nav: false,
      navText: ["<i class='fa  fa-chevron-left'></i>", "<i class='fa  fa-chevron-right'></i>"],
      autoplay: true,
      autoplayTimeout: 6000,
      loop: true,
      lazyLoad: true,
      dots: false,
      callbacks: true

    });
    homeslider.on('changed.owl.carousel', function (event) {
      jQuery("#pre-div").hide();
    });

    /* ---- Services Owl Carousel ---- */
    $('.services-slider').owlCarousel({
      loop: true,
      margin: 25,
      dots: false,
      nav: false,
      autoplay: true,
      autoplayTimeout: 4000,
      autoplayHoverPause: true,
      smartSpeed: 600,
      responsive: {
        0: { items: 1 },
        576: { items: 2 },
        992: { items: 3 },
        1200: { items: 4 },
      },
    });

    /* ---- Projects Owl Carousel ---- */
    $('.projects-slider').owlCarousel({
      loop: true,
      margin: 25,
      dots: true,
      nav: false,
      autoplay: true,
      autoplayTimeout: 4500,
      autoplayHoverPause: true,
      smartSpeed: 600,
      responsive: {
        0: { items: 1 },
        576: { items: 2 },
        992: { items: 3 },
        1200: { items: 4 },
      },
    });
  }

  /* ============================================
     COUNTER ANIMATION
     ============================================ */
  const counters = document.querySelectorAll('.counter-number');
  let countersAnimated = false;

  function animateCounters() {
    counters.forEach(function (counter) {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      const suffix = counter.getAttribute('data-suffix') || '';
      const duration = 2000;
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);

        counter.textContent = current.toLocaleString() + suffix;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target.toLocaleString() + suffix;
        }
      }

      requestAnimationFrame(updateCounter);
    });
  }

  /* ---- Intersection Observer for Counters ---- */
  const counterSection = document.querySelector('.counter-section');
  if (counterSection) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !countersAnimated) {
            countersAnimated = true;
            animateCounters();
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(counterSection);
  }

  /* ---- Scroll Animations ---- */
  const animateElements = document.querySelectorAll('.animate-on-scroll');
  if (animateElements.length > 0) {
    const scrollObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            scrollObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    animateElements.forEach(function (el) {
      scrollObserver.observe(el);
    });
  }

  /* ============================================
     FAQ ACCORDION
     ============================================ */
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const faqItem = this.parentElement;
      const isActive = faqItem.classList.contains('active');
      
      // Close all
      document.querySelectorAll('.faq-item').forEach(function (item) {
        item.classList.remove('active');
        item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      // Toggle current
      if (!isActive) {
        faqItem.classList.add('active');
        this.setAttribute('aria-expanded', 'true');
      }
    });
  });

});
