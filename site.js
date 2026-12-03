// Pinnacle Realty, Brokerage: single-page site behaviour

(function () {
  // Mobile menu
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('siteNav');

  function setMenu(open) {
    if (!menuBtn || !nav) return;
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.textContent = open ? 'Close' : 'Menu';
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      setMenu(!nav.classList.contains('open'));
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenu(false);
      });
    });
  }

  // "Read full bio" toggles
  document.querySelectorAll('.bio-toggle').forEach(function (btn) {
    var target = document.getElementById(btn.getAttribute('aria-controls'));
    if (!target) return;
    btn.addEventListener('click', function () {
      var open = target.hasAttribute('hidden');
      target.toggleAttribute('hidden', !open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Show less' : 'Read full bio';
    });
  });

  // Questions: one answer open at a time
  var questions = Array.prototype.slice.call(document.querySelectorAll('.faq-q'));

  function setQuestion(btn, open) {
    var answer = document.getElementById(btn.getAttribute('aria-controls'));
    var sign = btn.querySelector('.faq-sign');
    if (!answer) return;
    answer.toggleAttribute('hidden', !open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (sign) sign.textContent = open ? '−' : '+';
  }

  questions.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var willOpen = btn.getAttribute('aria-expanded') !== 'true';
      questions.forEach(function (other) {
        setQuestion(other, false);
      });
      setQuestion(btn, willOpen);
    });
  });

  // Copyright year
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  // Hide the success note again when the form is reset
  var form = document.getElementById('contactInquiryForm');
  var success = document.getElementById('contactSuccessState');
  if (form && success) {
    form.addEventListener('input', function () {
      success.classList.remove('is-visible');
    });
  }
})();
