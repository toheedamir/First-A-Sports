(function () {
  'use strict';

  // Soft & elegant mobile sidebar drawer
  var drawerRoot = document.getElementById('fas-drawer');
  var openBtn = document.getElementById('fas-drawer-open');
  var closeBtn = document.getElementById('fas-drawer-close');
  var backdrop = document.getElementById('fas-drawer-backdrop');

  function setDrawerOpen(open) {
    if (!drawerRoot) return;
    drawerRoot.classList.toggle('is-open', open);
    drawerRoot.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (openBtn) openBtn.addEventListener('click', function () { setDrawerOpen(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setDrawerOpen(false); });
  if (backdrop) backdrop.addEventListener('click', function () { setDrawerOpen(false); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawerRoot && drawerRoot.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });

  // Autoplay safety for About Us manufacturing video
  var aboutVideo = document.getElementById('fas-about-video');
  if (aboutVideo) {
    aboutVideo.muted = true;
    var playPromise = aboutVideo.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(function () {});
    }
  }

  // Soft scroll-in reveal animations
  var reveals = document.querySelectorAll('.fas-reveal');
  if (reveals.length && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Copy buttons on Contact page
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var val = btn.getAttribute('data-copy');
      if (!val || !navigator.clipboard) return;
      navigator.clipboard.writeText(val).then(function () {
        var orig = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = orig; }, 1800);
      }).catch(function () {});
    });
  });

  // WhatsApp Inquiry Form on Contact page
  var inquiryForm = document.getElementById('fas-inquiry-form');
  if (inquiryForm && window.fasData) {
    inquiryForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (inquiryForm.querySelector('[name="name"]') || {}).value || '';
      var contact = (inquiryForm.querySelector('[name="contact"]') || {}).value || '';
      var category = (inquiryForm.querySelector('[name="category"]') || {}).value || 'Sportswear';
      var message = (inquiryForm.querySelector('[name="message"]') || {}).value || '';

      var composed = [
        'Assalam-o-Alaikum ' + window.fasData.brandName + ',',
        'Name: ' + name.trim(),
        'Contact: ' + contact.trim(),
        'Category: ' + category,
        'Message: ' + message.trim(),
      ].join('\n');

      var status = document.getElementById('fas-inquiry-status');
      if (status) status.hidden = false;

      var link = document.createElement('a');
      link.href = window.fasData.whatsappUrl + '?text=' + encodeURIComponent(composed);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.click();
    });
  }
})();
