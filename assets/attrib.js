/* JAFM: remembers how a visitor first reached the site (first-party cookie, 90 days).
   Read by the enquiry form on the Contact page and sent with the enquiry. */
(function () {
  try {
    var K = ['gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
    var q = new URLSearchParams(location.search);
    var m = document.cookie.match(/(?:^|; )jafm_attr=([^;]*)/);
    var a = {};
    if (m) { try { a = JSON.parse(decodeURIComponent(m[1])) || {}; } catch (e) { a = {}; } }
    var hit = K.some(function (k) { return q.get(k); });
    var ref = document.referrer || '';
    if (ref) { try { if (new URL(ref).hostname === location.hostname) ref = ''; } catch (e) { ref = ''; } }
    if (hit) { K.forEach(function (k) { a[k] = (q.get(k) || '').slice(0, 200); }); }
    if (hit || !a.landing_page) {
      a.landing_page = (location.pathname + location.search).slice(0, 300);
      a.referrer = ref.slice(0, 300);
    }
    if (!a.first_visit) a.first_visit = new Date().toISOString().slice(0, 10);
    document.cookie = 'jafm_attr=' + encodeURIComponent(JSON.stringify(a)) +
      ';max-age=' + (90 * 86400) + ';path=/;SameSite=Lax' + (location.protocol === 'https:' ? ';Secure' : '');
  } catch (e) { /* never break the page */ }
})();
