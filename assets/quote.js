/* JAFM: short quote form and WhatsApp button at the top of the service pages (EN + AR).
   One shared part. Every service page holds only this line, inside the page heading:
     <div class="qslot"><script src="/assets/quote.js"></script></div>
   Change the wording, the fields or the examples here and all the pages change.
   Sending is done by enquiry.js, the same code and Apps Script as the Contact page. */
(function () {
  var here = document.currentScript, slot = here && here.parentNode;
  if (!slot || document.getElementById('qform')) return;
  var AR = (document.documentElement.lang || '').indexOf('ar') === 0;
  var WA = '97444441416';                                   /* the number the site already uses */
  var KEY = '6LcEPEsuAAAAADJ4kRHbHz0fJUVwhEa5pqUZR_4p';     /* reCAPTCHA site key, as on the Contact page */

  /* page: [service in English (sent to sales), service in Arabic, example in English, example in Arabic] */
  var S = {
    'commercial-cleaning': ['cleaning services', 'خدمات التنظيف', 'e.g. 3-floor office building in West Bay, cleaned 6 days a week', 'مثال: مبنى مكاتب من 3 طوابق في الخليج الغربي، تنظيف 6 أيام في الأسبوع'],
    'office-cleaning-doha': ['office cleaning', 'تنظيف المكاتب', 'e.g. one office floor in Al Sadd, 40 people, cleaned every evening', 'مثال: طابق مكاتب في السد، 40 موظفًا، تنظيف كل مساء'],
    'deep-cleaning-doha': ['deep cleaning', 'التنظيف العميق', 'e.g. 5-bedroom villa in Al Waab, before we move in', 'مثال: فيلا من 5 غرف نوم في الوعب قبل الانتقال إليها'],
    'carpet-upholstery-cleaning-doha': ['carpet and upholstery cleaning', 'تنظيف السجاد والمفروشات', 'e.g. 300 m² of office carpet and 40 chairs in Lusail', 'مثال: سجاد مكاتب بمساحة 300 م² و40 كرسيًا في لوسيل'],
    'post-construction-cleaning-qatar': ['post-construction cleaning', 'التنظيف بعد البناء', 'e.g. new 4-floor building in Lusail, handover next month', 'مثال: مبنى جديد من 4 طوابق في لوسيل، والتسليم الشهر القادم'],
    'glass-facade-cleaning': ['window and facade cleaning', 'تنظيف النوافذ والواجهات', 'e.g. 12-floor glass tower in West Bay, outside windows', 'مثال: برج زجاجي من 12 طابقًا في الخليج الغربي، النوافذ من الخارج'],
    'facade-cleaning-doha': ['facade cleaning', 'تنظيف الواجهات', 'e.g. 6-floor building in Al Sadd, stone and glass front', 'مثال: مبنى من 6 طوابق في السد، واجهة من الحجر والزجاج'],
    'high-rise-window-cleaning-qatar': ['high-rise window cleaning', 'تنظيف زجاج الأبراج', 'e.g. 25-floor tower in West Bay, twice a year', 'مثال: برج من 25 طابقًا في الخليج الغربي، مرتين في السنة'],
    'specialist-services': ['specialist cleaning', 'خدمات التنظيف المتخصصة', 'e.g. marble polishing in a hotel lobby in The Pearl', 'مثال: تلميع رخام بهو فندق في اللؤلؤة'],
    'water-tank-cleaning': ['water tank cleaning', 'تنظيف خزانات المياه', 'e.g. 2 roof tanks and 1 underground tank, villa in Al Wakrah', 'مثال: خزانان على السطح وخزان أرضي، فيلا في الوكرة'],
    'kitchen-exhaust-cleaning': ['kitchen exhaust cleaning', 'تنظيف شفاطات المطابخ', 'e.g. restaurant kitchen in Msheireb, 2 hoods and the duct', 'مثال: مطبخ مطعم في مشيرب، شفاطان ومجرى الهواء'],
    'marble-polishing-qatar': ['marble polishing', 'جلي الرخام وتلميعه', 'e.g. 200 m² of marble floor in a villa in Al Gharrafa', 'مثال: أرضية رخام بمساحة 200 م² في فيلا بالغرافة'],
    'hospitality': ['office support staff', 'عمال الضيافة ودعم المكاتب', 'e.g. 2 tea boys for an office in West Bay, Sunday to Thursday', 'مثال: عاملا ضيافة لمكتب في الخليج الغربي، من الأحد إلى الخميس'],
    'office-tea-boy-services-qatar': ['office tea boy services', 'خدمات الضيافة للمكاتب', 'e.g. 2 tea boys for an office in West Bay, Sunday to Thursday', 'مثال: عاملا ضيافة لمكتب في الخليج الغربي، من الأحد إلى الخميس'],
    'building-maintenance': ['building maintenance', 'صيانة المباني', 'e.g. 8-floor residential building in Al Sadd, yearly contract', 'مثال: مبنى سكني من 8 طوابق في السد، عقد سنوي'],
    'ac-maintenance-qatar': ['AC maintenance', 'صيانة المكيفات', 'e.g. 12 split units in an office in Al Sadd', 'مثال: 12 وحدة سبليت في مكتب بالسد'],
    'preventive-maintenance-qatar': ['a preventive maintenance contract', 'عقد صيانة وقائية', 'e.g. 5-floor office building in Lusail, AC, electrical and plumbing', 'مثال: مبنى مكاتب من 5 طوابق في لوسيل، تكييف وكهرباء وسباكة'],
    'index': ['facility management', 'إدارة المرافق', 'e.g. 10-floor building in Lusail, cleaning and maintenance', 'مثال: مبنى من 10 طوابق في لوسيل، تنظيف وصيانة']
  };
  var page = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '');
  var s = S[page] || S.index;

  var T = AR ? {
    title: 'اطلب عرض سعر', sub: 'زيارة موقع مجانية وعرض سعر مكتوب.',
    job: '<b>تبحث عن وظيفة؟</b> راسلنا على',
    name: 'الاسم', phone: 'رقم الهاتف', email: 'البريد الإلكتروني للعمل', msg: 'ما الذي تحتاجه؟',
    send: 'إرسال الطلب', wa: 'واتساب', waLabel: 'تواصلوا مع JAFM عبر واتساب',
    waText: 'مرحبًا، أرغب في الحصول على عرض سعر بخصوص ' + s[1] + '.',
    hp: 'اترك هذا الحقل فارغاً',
    priv: 'نستخدم بياناتكم فقط للرد على استفساركم. هذا الموقع محميّ بخدمة reCAPTCHA، وتسري عليه <a href="https://policies.google.com/privacy?hl=ar" target="_blank" rel="noopener">سياسة الخصوصية</a> و<a href="https://policies.google.com/terms?hl=ar" target="_blank" rel="noopener">بنود الخدمة</a> من Google.',
    call: 'أو اتصل بنا على <a href="tel:+97444441416"><span dir="ltr">+974 4444 1416</span></a>، من السبت إلى الخميس، 8:00 صباحًا – 5:00 مساءً',
    since: 'في قطر منذ عام 1977. حاصلون على شهادات ISO 9001 وISO 45001 وISO 14001.'
  } : {
    title: 'Get a quotation', sub: 'Free site visit and written quote.',
    job: '<b>Looking for a job?</b> Email',
    name: 'Your name', phone: 'Phone', email: 'Work email', msg: 'What do you need?',
    send: 'Send enquiry', wa: 'WhatsApp', waLabel: 'Chat with JAFM on WhatsApp',
    waText: 'Hello JAFM, I would like a quotation for ' + s[0] + '.',
    hp: 'Leave this empty',
    priv: 'We use your details only to reply to your enquiry. This site is protected by reCAPTCHA, and the Google <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Privacy Policy</a> and <a href="https://policies.google.com/terms" target="_blank" rel="noopener">Terms of Service</a> apply.',
    call: 'Or call <a href="tel:+97444441416">+974 4444 1416</a>, Saturday to Thursday, 8:00 AM – 5:00 PM',
    since: 'In Qatar since 1977. Certified to ISO 9001, ISO 45001 and ISO 14001.'
  };

  var svg = function (d) { return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; };
  var waIcon = '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.01c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.44 9.43zm8.03-17.46A11.27 11.27 0 0 0 12.05.75C5.8.75.7 5.84.7 12.1c0 2 .52 3.95 1.52 5.67L.6 23.25l5.6-1.47a11.33 11.33 0 0 0 5.84 1.6h.01c6.25 0 11.35-5.1 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02z"/></svg>';
  var hidden = ['gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'landing_page', 'referrer', 'first_visit', 'page_lang', 'page_url', 'captcha_token']
    .map(function (n) { return '<input type="hidden" name="' + n + '">'; }).join('');

  here.insertAdjacentHTML('afterend',
    '<div class="qcard" id="quote">' +
      '<p class="qtitle">' + T.title + '</p><p class="qsub">' + T.sub + '</p>' +
      '<form class="qform" id="qform" data-recaptcha="' + KEY + '" data-lazy data-form="service_page" aria-label="' + T.title + '" onsubmit="return false" novalidate>' +
        '<p class="jobline">' + T.job + ' <a href="mailto:hr@jafmqatar.com">hr@jafmqatar.com</a>.</p>' +
        '<div class="q2"><label class="qf"><span>' + T.name + '</span><input name="name" required autocomplete="name"></label>' +
        '<label class="qf"><span>' + T.phone + '</span><input name="phone" type="tel" required autocomplete="tel" dir="ltr"></label></div>' +
        '<label class="qf"><span>' + T.email + '</span><input name="email" type="email" required autocomplete="email" dir="ltr"></label>' +
        '<label class="qf"><span>' + T.msg + '</span><textarea name="message" rows="2" required placeholder="' + (AR ? s[3] : s[2]) + '"></textarea></label>' +
        '<label class="hp" aria-hidden="true">' + T.hp + '<input name="website" tabindex="-1" autocomplete="off"></label>' +
        '<input type="hidden" name="service" value="' + s[0].replace(/^a /, '').replace(/^./, function (c) { return c.toUpperCase(); }) + '">' + hidden +
        '<div class="qbtns"><button class="btn" type="submit">' + T.send + '</button>' +
        '<a class="btn qwa" href="https://wa.me/' + WA + '?text=' + encodeURIComponent(T.waText) + '" target="_blank" rel="noopener" aria-label="' + T.waLabel + '">' + waIcon + T.wa + '</a></div>' +
        '<p class="note status" role="status"></p><p class="note fine">' + T.priv + '</p>' +
      '</form></div>' +
    '<ul class="qmore"><li>' + svg('M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2') + '<span>' + T.call + '</span></li>' +
    '<li>' + svg('M5 12.5l4.5 4.5L19 7.5') + '<span>' + T.since + '</span></li></ul>');

  var e = document.createElement('script');
  e.src = '/assets/enquiry.js?v=2'; e.async = true;
  document.head.appendChild(e);

  /* The privacy and reCAPTCHA line shows once somebody starts on the form, which is also when reCAPTCHA loads. */
  var form = document.getElementById('qform');
  ['focusin', 'pointerdown'].forEach(function (n) { form.addEventListener(n, function () { form.classList.add('on'); }); });
  /* The message box grows with the text. */
  form.elements.message.addEventListener('input', function () {
    this.style.height = 'auto'; this.style.height = Math.min(this.scrollHeight, 220) + 'px';
  });

  /* The round WhatsApp button steps aside while the one in the form is on screen. */
  if (window.IntersectionObserver) new IntersectionObserver(function (x) {
    document.documentElement.classList.toggle('q-seen', x[0].isIntersecting);
  }).observe(slot.querySelector('.qwa'));

  /* "Get a quote" in the phone menu jumps to the form, so close the menu. */
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href="#quote"]'), n = document.getElementById('navt');
    if (a && n) n.checked = false;
  });
})();
