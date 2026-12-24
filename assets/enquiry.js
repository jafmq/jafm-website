/* JAFM enquiry form (Contact page and, through quote.js, the service pages; EN + AR).
   Sends to the "JAFM website form" Apps Script, which posts to the sales Google Chat space. */
(function () {
  var f = document.getElementById('qform');
  if (!f) return;
  var URL_ = 'https://script.google.com/macros/s/AKfycbwD_Gl-sv3YQXs2-TtXbjzy97QrYJOHddmwgxu4y0O6pqNOBk5j-_ysjrDECmMHUm2x/exec';
  var SITE_KEY = f.getAttribute('data-recaptcha') || '';
  var AR = (document.documentElement.lang || '').indexOf('ar') === 0;
  var T = AR ? {
    sending: 'جارٍ الإرسال…', send: 'إرسال الطلب',
    thanks: '<div class="sent"><h3>شكرًا لكم، وصلنا طلبكم.</h3><p>سيتواصل معكم فريق المبيعات قريبًا. وللأمور العاجلة، يرجى الاتصال على <a href="tel:+97444441416">+974 4444 1416</a>.</p></div>',
    fail: 'عذرًا، تعذّر إرسال الطلب. يرجى الاتصال على <a href="tel:+97444441416">+974 4444 1416</a> أو مراسلتنا على <a href="mailto:sales@jafmqatar.com">sales@jafmqatar.com</a>.'
  } : {
    sending: 'Sending…', send: 'Send enquiry',
    thanks: '<div class="sent"><h3>Thank you, we have received your enquiry.</h3><p>Our sales team will be in touch shortly. For anything urgent, please call <a href="tel:+97444441416">+974 4444 1416</a>.</p></div>',
    fail: 'Sorry, your enquiry could not be sent. Please call <a href="tel:+97444441416">+974 4444 1416</a> or email <a href="mailto:sales@jafmqatar.com">sales@jafmqatar.com</a>.'
  };
  var btn = f.querySelector('button[type=submit]'), note = f.querySelector('.note');

  var LAZY = f.hasAttribute('data-lazy'), asked = false;
  function loadCaptcha() {
    if (!SITE_KEY || asked) return;
    asked = true;
    var s = document.createElement('script');
    s.src = 'https://www.google.com/recaptcha/api.js?render=' + encodeURIComponent(SITE_KEY);
    s.async = true; document.head.appendChild(s);
  }
  /* Service pages: fetch reCAPTCHA only when somebody starts on the form, so the page stays fast. */
  if (LAZY) ['focusin', 'pointerdown'].forEach(function (n) { f.addEventListener(n, loadCaptcha); });
  else loadCaptcha();

  function attr() {
    try { var m = document.cookie.match(/(?:^|; )jafm_attr=([^;]*)/); return m ? JSON.parse(decodeURIComponent(m[1])) : {}; }
    catch (e) { return {}; }
  }

  f.addEventListener('submit', function (e) {
    e.preventDefault();
    if (f.elements.website.value) { f.innerHTML = T.thanks; return; } /* honeypot */
    if (!f.checkValidity()) { f.reportValidity(); return; }
    var a = attr();
    ['gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'landing_page', 'referrer', 'first_visit']
      .forEach(function (k) { if (f.elements[k]) f.elements[k].value = a[k] || ''; });
    f.elements.page_lang.value = AR ? 'ar' : 'en';
    f.elements.page_url.value = location.href.split('#')[0].slice(0, 300);
    btn.disabled = true; btn.textContent = T.sending;

    function send(token) {
      f.elements.captcha_token.value = token || '';
      var d = new FormData(f);
      fetch(URL_, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(d) })
        .then(function () {
          if (window.gtag) gtag('event', 'generate_lead', {
            form_name: f.getAttribute('data-form') || 'enquiry', site_type: d.get('site_type') || '', service: d.get('service') || ''
          });
          f.innerHTML = T.thanks;
        })
        .catch(function () { btn.disabled = false; btn.textContent = T.send; note.innerHTML = T.fail; });
    }
    function go(tries) {
      if (SITE_KEY && window.grecaptcha && grecaptcha.ready) {
        grecaptcha.ready(function () {
          grecaptcha.execute(SITE_KEY, { action: 'enquiry' }).then(send, function () { send(''); });
        });
      } else if (LAZY && tries > 0) { loadCaptcha(); setTimeout(function () { go(tries - 1); }, 250); } /* up to 4 seconds */
      else { send(''); }
    }
    go(16);
  });
})();
