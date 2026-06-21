(function () {
  'use strict';

  // ---- Mobile menu ----
  var toggle = document.getElementById('navToggle');
  var mobile = document.getElementById('navMobile');
  if (toggle && mobile) {
    toggle.addEventListener('click', function () {
      var open = mobile.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mobile.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobile.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---- FAQ accordion ----
  document.querySelectorAll('.faq-q').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.closest('.faq-item');
      var ans = item.querySelector('.faq-a');
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (o) {
        o.classList.remove('open');
        o.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        ans.style.maxHeight = ans.scrollHeight + 'px';
      }
    });
  });

  // ---- Fleet filters ----
  var filterPills = document.querySelectorAll('.filter-pill[data-filter]');
  var cards = document.querySelectorAll('.car-card[data-category]');
  if (filterPills.length) {
    filterPills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        var f = pill.getAttribute('data-filter');
        filterPills.forEach(function (p) { p.classList.remove('is-active'); });
        pill.classList.add('is-active');
        cards.forEach(function (card) {
          var cats = card.getAttribute('data-category');
          var show = f === 'all' || (cats && cats.split(' ').indexOf(f) !== -1);
          card.style.display = show ? '' : 'none';
        });
      });
    });
  }

  // ---- Scroll reveal ----
  function markRevealIn(el) {
    el.classList.add('in');
  }

  function revealInView() {
    document.querySelectorAll('.reveal:not(.in)').forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        markRevealIn(el);
      }
    });
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          markRevealIn(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
    revealInView();
    window.addEventListener('load', revealInView);
    window.addEventListener('scroll', revealInView, { passive: true });
  } else {
    document.querySelectorAll('.reveal').forEach(markRevealIn);
  }

  // ---- Contact form -> WhatsApp ----
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (form.name && form.name.value || '').trim();
      var phone = (form.phone && form.phone.value || '').trim();
      var email = (form.email && form.email.value || '').trim();
      var service = (form.service && form.service.value || '').trim();
      var message = (form.message && form.message.value || '').trim();
      var text = 'Hello Piyush Car Rental Nashik,%0A%0A';
      text += 'Name: ' + encodeURIComponent(name || '-') + '%0A';
      text += 'Phone: ' + encodeURIComponent(phone || '-') + '%0A';
      if (email) text += 'Email: ' + encodeURIComponent(email) + '%0A';
      text += 'Service Required: ' + encodeURIComponent(service || '-') + '%0A';
      text += 'Message: ' + encodeURIComponent(message || '-');
      window.open('https://wa.me/918080213127?text=' + text, '_blank');
    });
  }
})();
