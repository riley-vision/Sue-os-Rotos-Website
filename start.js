// Runs before the page is drawn: picks light or dark, and sends
// first-time visitors whose browser is in Spanish to the Spanish page.
(function () {
  var root = document.documentElement;
  var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = get('theme') || (dark ? 'dark' : 'light');
  root.classList.add('js');
  var browser = (navigator.languages && navigator.languages[0]) || navigator.language || '';
  if (root.lang === 'en' && !get('lang') && /^es\b/i.test(browser)) {
    location.replace('es/' + location.search + location.hash);
  }
})();
