(function () {
  'use strict';

  // Current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Navbar scroll effect
  const nav = document.getElementById('nav');
  if (nav) {
    function updateNavScroll() {
      if (window.scrollY > 20) {
        nav.classList.add('is-scrolled');
      } else {
        nav.classList.remove('is-scrolled');
      }
    }
    window.addEventListener('scroll', updateNavScroll, { passive: true });
    updateNavScroll();
  }

  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navToggle.classList.toggle('is-open');
      navLinks.classList.toggle('is-open');
      document.body.style.overflow = navLinks.classList.contains('is-open') ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.classList.remove('is-open');
        navLinks.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  // Scroll-in animations with Intersection Observer
  const animatedEls = document.querySelectorAll('.animate-on-scroll');
  const hero = document.querySelector('.hero');

  function reveal(el) {
    el.classList.add('is-visible');
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute('data-delay');
          const ms = delay ? parseInt(delay, 10) * 120 : 0;
          if (ms > 0) {
            setTimeout(function () {
              reveal(entry.target);
            }, ms);
          } else {
            reveal(entry.target);
          }
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  animatedEls.forEach(function (el) {
    if (hero && hero.contains(el)) {
      var delay = el.getAttribute('data-delay');
      var ms = delay ? parseInt(delay, 10) * 150 : 0;
      setTimeout(function () {
        reveal(el);
      }, 300 + ms);
    } else {
      observer.observe(el);
    }
  });

  // Typing effect for hero name
  const typedNameEl = document.getElementById('typed-name');
  if (typedNameEl) {
    var text = typedNameEl.textContent.trim();
    typedNameEl.textContent = '';
    var i = 0;
    var typingSpeed = 80;
    var startDelay = 600;

    function typeChar() {
      if (i < text.length) {
        typedNameEl.textContent += text.charAt(i);
        i++;
        setTimeout(typeChar, typingSpeed);
      } else {
        var cursor = document.querySelector('.cursor-blink');
        if (cursor) cursor.style.marginLeft = '4px';
      }
    }
    setTimeout(typeChar, startDelay);
  }

  // Button ripple effect
  document.querySelectorAll('.btn-ripple').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var rect = btn.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      var ripple = document.createElement('span');
      ripple.classList.add('ripple');
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.style.width = ripple.style.height = '20px';
      ripple.style.marginLeft = '-10px';
      ripple.style.marginTop = '-10px';
      ripple.style.position = 'absolute';
      btn.appendChild(ripple);
      setTimeout(function () {
        ripple.remove();
      }, 600);
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href === '#') return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Highlight nav link based on scroll position
  var sections = document.querySelectorAll('section[id]');

  function highlightNav() {
    var scrollY = window.pageYOffset;
    if (!navLinks) return;

    sections.forEach(function (section) {
      var id = section.getAttribute('id');
      var top = section.offsetTop - 80;
      var height = section.offsetHeight;

      if (scrollY >= top && scrollY < top + height) {
        navLinks.querySelectorAll('a').forEach(function (link) {
          link.classList.remove('is-active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('is-active');
          }
        });
      }
    });
  }

  if (navLinks && sections.length) {
    window.addEventListener('scroll', highlightNav, { passive: true });
    highlightNav();
  }

  // Tilt effect on project cards
  var cards = document.querySelectorAll('[data-tilt]');
  cards.forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width;
      var y = (e.clientY - rect.top) / rect.height;
      var tiltX = (y - 0.5) * 8;
      var tiltY = (x - 0.5) * -8;
      card.style.transform = 'perspective(600px) rotateX(' + tiltX + 'deg) rotateY(' + tiltY + 'deg) translateY(-4px)';
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });

  // Parallax on background gradient
  var bgGradient = document.querySelector('.bg-gradient');
  if (bgGradient) {
    window.addEventListener('scroll', function () {
      var y = window.scrollY * 0.2;
      bgGradient.style.transform = 'translate3d(0, ' + y * 0.3 + 'px, 0)';
    }, { passive: true });
  }
})();
