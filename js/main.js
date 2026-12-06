(function () {
  'use strict';
  var translations = window.I18N;
  var buttons = document.querySelectorAll('[data-lang]');
  var links = Array.from(document.querySelectorAll('nav a'));
  var sections = Array.from(document.querySelectorAll('main section'));
  var photo = document.getElementById('photo');
  var fallback = document.getElementById('fallback');
  function photoError() { photo.hidden = true; fallback.hidden = false; fallback.setAttribute('aria-hidden', 'false'); }
  photo.addEventListener('error', photoError);
  if (photo.complete && photo.naturalWidth === 0) photoError();
  function setLanguage(lang) {
    if (!translations || !Object.prototype.hasOwnProperty.call(translations, lang)) lang = 'en';
    if (!translations) return;
    function value(key) { return translations[lang][key] || translations.en[key]; }
    var y = window.scrollY;
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var v = value(el.dataset.i18n); if (v) el.textContent = v; });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) { var pair = el.dataset.i18nAttr.split(':'); var v = value(pair[1]); if (v) el.setAttribute(pair[0], v); });
    document.title = value('title'); document.documentElement.lang = lang;
    buttons.forEach(function (button) { button.setAttribute('aria-pressed', String(button.dataset.lang === lang)); });
    try { localStorage.setItem('portfolio-language', lang); } catch (_) { /* Storage is optional. */ }
    window.scrollTo(0, y);
  }
  buttons.forEach(function (button) { button.addEventListener('click', function () { setLanguage(button.dataset.lang); }); });
  var initial = 'en'; try { initial = localStorage.getItem('portfolio-language') || 'en'; } catch (_) { /* Use English. */ }
  setLanguage(initial);
  function highlight() {
    var threshold = document.querySelector('nav').getBoundingClientRect().bottom + 30;
    var active = sections[0];
    sections.forEach(function (section) { if (section.getBoundingClientRect().top <= threshold) active = section; });
    if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) active = sections[sections.length - 1];
    links.forEach(function (link) { if (link.hash === '#' + active.id) link.setAttribute('aria-current','true'); else link.removeAttribute('aria-current'); });
  }
  if ('IntersectionObserver' in window) { var observer = new IntersectionObserver(highlight, {rootMargin:'-70px 0px -45% 0px'}); sections.forEach(function (section) { observer.observe(section); }); }
  window.addEventListener('scroll', highlight, {passive:true}); window.addEventListener('resize', highlight); highlight();
}());
