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

  // Chat widget (same Zapier chatbot as the previous site)
  function createChatbot() {
    if (document.querySelector('zapier-interfaces-chatbot-embed')) return;

    var src = 'https://interfaces.zapier.com/assets/web-components/zapier-interfaces/zapier-interfaces.esm.js';
    if (!document.querySelector('script[src="' + src + '"]')) {
      var script = document.createElement('script');
      script.async = true;
      script.type = 'module';
      script.src = src;
      document.body.appendChild(script);
    }

    var chatbot = document.createElement('zapier-interfaces-chatbot-embed');
    chatbot.setAttribute('is-popup', 'true');
    chatbot.setAttribute('chatbot-id', 'cmpd2aie9007nvaf2gco8orac');
    document.body.appendChild(chatbot);

    if (!document.getElementById('contactInquiryForm')) return;

    var greeting = document.createElement('button');
    greeting.type = 'button';
    greeting.className = 'chatbot-greeting';
    greeting.textContent = "Welcome to Pinnacle Realty, I'm here to help you with all things real estate. How can I assist you today?";
    document.body.appendChild(greeting);

    function hideGreeting() {
      greeting.classList.add('is-hidden');
      window.setTimeout(function () {
        greeting.remove();
      }, 260);
    }

    chatbot.addEventListener('click', hideGreeting, { once: true });
    greeting.addEventListener('click', function () {
      hideGreeting();
      chatbot.click();
    });
  }

  createChatbot();
})();
