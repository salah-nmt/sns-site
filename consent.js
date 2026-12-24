// Meta pixel for S&S Marketing (dataset "S&S Marketing website", 3855330494623551).
// Nothing loads until the visitor accepts. The choice is kept in localStorage.
(() => {
  const PIXEL_ID = '3855330494623551';
  const KEY = 'sns-consent';
  const NL = document.documentElement.lang === 'nl';
  let choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}

  const load = () => {
    if (window.fbq) return;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');
    if (/^\/(call|gesprek)/.test(location.pathname)) fbq('track', 'ViewContent', { content_name: 'Strategy call booking page' });
  };

  // A WhatsApp or email click counts as Contact (only if the pixel is on).
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || !window.fbq) return;
    const h = a.getAttribute('href');
    if (h.indexOf('wa.me/') > -1) fbq('track', 'Contact', { content_name: 'WhatsApp' });
    else if (h.indexOf('mailto:') === 0) fbq('track', 'Contact', { content_name: 'Email' });
    else if (/^\/(call|gesprek)\/?$/.test(a.pathname || '') && !/^\/(call|gesprek)/.test(location.pathname)) fbq('trackCustom', 'BookCallClick');
  }, true);

  const save = v => { try { localStorage.setItem(KEY, v); } catch (e) {} };

  if (choice === 'yes') { load(); return; }
  if (choice === 'no') return;

  const css = document.createElement('style');
  css.textContent =
    '.consent{position:fixed;left:20px;bottom:20px;z-index:55;max-width:430px;background:#10181b;color:#f1ede3;' +
    'border:1px solid rgba(241,237,227,.16);border-radius:6px;padding:16px 18px;box-shadow:0 18px 40px -14px rgba(0,0,0,.6);' +
    'font:15px/1.45 "Archivo",ui-sans-serif,sans-serif}' +
    '.consent p{margin:0 0 12px}.consent a{color:#f0a63a}' +
    '.consent__btns{display:flex;gap:8px;justify-content:flex-end}' +
    '.consent button{font:600 14px "Archivo",ui-sans-serif,sans-serif;border-radius:6px;padding:9px 14px;cursor:pointer;' +
    'border:1px solid rgba(241,237,227,.3);background:transparent;color:#f1ede3}' +
    '.consent .consent__yes{background:#f0a63a;border-color:#f0a63a;color:#10181b}' +
    '@media (max-width:720px){.consent{left:10px;right:10px;bottom:10px;max-width:none;padding-right:78px}}';
  document.head.appendChild(css);

  const bar = document.createElement('div');
  bar.className = 'consent';
  bar.setAttribute('role', 'dialog');
  bar.setAttribute('aria-label', NL ? 'Toestemming voor meten' : 'Measurement consent');
  bar.innerHTML =
    (NL
      ? '<p>Mogen we met een Meta-pixel meten welke advertentie je hier bracht? Hij draait alleen als je ja zegt. <a href="/privacy/">Privacy</a></p>'
      : '<p>We use a Meta pixel to see which of our ads bring people here. It only runs if you say yes. <a href="/en/privacy/">Privacy</a></p>') +
    '<div class="consent__btns"><button type="button" data-c="no">' + (NL ? 'Liever niet' : 'No thanks') + '</button>' +
    '<button type="button" data-c="yes" class="consent__yes">' + (NL ? 'Ja, prima' : 'Accept') + '</button></div>';
  bar.addEventListener('click', e => {
    const c = e.target.getAttribute && e.target.getAttribute('data-c');
    if (!c) return;
    save(c);
    bar.remove();
    if (c === 'yes') load();
  });
  const add = () => document.body.appendChild(bar);
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
})();
