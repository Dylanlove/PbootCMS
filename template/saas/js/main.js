/* SaaS Template Main Scripts */
(function () {
  'use strict';

  // === DOM Ready ===
  document.addEventListener('DOMContentLoaded', function () {

    // --- Header scroll effect ---
    var header = document.querySelector('.site-header');
    if (header) {
      var scrollHandler = function () {
        if (window.scrollY > 10) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      };
      window.addEventListener('scroll', scrollHandler, { passive: true });
      scrollHandler();
    }

    // --- Mobile nav toggle ---
    var navToggle = document.querySelector('.nav-toggle');
    var navLinks = document.querySelector('.nav-links');
    if (navToggle && navLinks) {
      navToggle.addEventListener('click', function () {
        navLinks.classList.toggle('open');
        var spans = navToggle.querySelectorAll('span');
        if (navLinks.classList.contains('open')) {
          spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
          spans[1].style.opacity = '0';
          spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
        } else {
          spans[0].style.transform = '';
          spans[1].style.opacity = '';
          spans[2].style.transform = '';
        }
      });

      // Close nav when clicking links
      navLinks.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          navLinks.classList.remove('open');
          var spans = navToggle.querySelectorAll('span');
          spans[0].style.transform = '';
          spans[1].style.opacity = '';
          spans[2].style.transform = '';
        });
      });
    }

    // --- Scroll reveal animation ---
    var fadeEls = document.querySelectorAll('.fade-in:not(.visible)');
    var revealOnScroll = function () {
      fadeEls.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
          el.classList.add('visible');
        }
      });
    };
    if (fadeEls.length > 0) {
      window.addEventListener('scroll', revealOnScroll, { passive: true });
      revealOnScroll();
    }

    // --- Accordion ---
    document.querySelectorAll('.accordion-item').forEach(function (item) {
      var header = item.querySelector('.accordion-header');
      if (header) {
        header.addEventListener('click', function () {
          var isOpen = item.classList.contains('open');
          // Close all siblings
          var parent = item.parentElement;
          if (parent) {
            parent.querySelectorAll('.accordion-item.open').forEach(function (sibling) {
              if (sibling !== item) sibling.classList.remove('open');
            });
          }
          if (isOpen) {
            item.classList.remove('open');
          } else {
            item.classList.add('open');
          }
        });
      }
    });

    // --- Pricing toggle ---
    var pricingToggle = document.querySelector('.pricing-toggle');
    if (pricingToggle) {
      var monthlyBtn = pricingToggle.querySelector('[data-period="monthly"]');
      var yearlyBtn = pricingToggle.querySelector('[data-period="yearly"]');
      var prices = document.querySelectorAll('[data-price-monthly]');

      function updatePrices(period) {
        prices.forEach(function (el) {
          var val = period === 'monthly' ? el.getAttribute('data-price-monthly') : el.getAttribute('data-price-yearly');
          if (val) el.textContent = val;
        });
        if (period === 'monthly') {
          monthlyBtn.classList.add('active');
          yearlyBtn.classList.remove('active');
        } else {
          yearlyBtn.classList.add('active');
          monthlyBtn.classList.remove('active');
        }
      }

      if (monthlyBtn) monthlyBtn.addEventListener('click', function () { updatePrices('monthly'); });
      if (yearlyBtn) yearlyBtn.addEventListener('click', function () { updatePrices('yearly'); });
    }

    // --- Scroll to top ---
    var scrollTopBtn = document.querySelector('.scroll-top');
    if (scrollTopBtn) {
      scrollTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // --- Counter animation ---
    var counters = document.querySelectorAll('.stat-number[data-count]');
    var countersAnimated = false;

    function animateCounters() {
      if (countersAnimated) return;
      counters.forEach(function (counter) {
        var rect = counter.getBoundingClientRect();
        if (rect.top < window.innerHeight - 60) {
          var target = parseInt(counter.getAttribute('data-count'), 10);
          var duration = 2000;
          var start = 0;
          var startTime = null;

          function step(timestamp) {
            if (!startTime) startTime = timestamp;
            var progress = Math.min((timestamp - startTime) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
            var current = Math.floor(eased * target);
            counter.textContent = current.toLocaleString();
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              counter.textContent = target.toLocaleString();
            }
          }
          requestAnimationFrame(step);
          countersAnimated = true;
        }
      });
    }

    if (counters.length > 0) {
      window.addEventListener('scroll', animateCounters, { passive: true });
      animateCounters();
    }

  });

})();