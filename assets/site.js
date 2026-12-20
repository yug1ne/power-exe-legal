/* One non-sensitive preference. Explicit localized URLs are never overridden. */
(() => {
  const supported = new Set(['en', 'ru', 'uk', 'de', 'es']);
  const key = 'powerexe.legal.language';
  document.querySelectorAll('a[data-language]').forEach(link => {
    link.addEventListener('click', () => {
      const language = link.dataset.language;
      if (supported.has(language)) {
        try { localStorage.setItem(key, language); } catch { /* Documents remain usable without storage. */ }
      }
    });
  });
  // Resolve the root from a bundled asset, not the domain root: also works under a Pages project path.
  const script = document.querySelector('script[src$="assets/site.js"]');
  if (!script) return;
  const base = new URL('../', script.src);
  const current = location.pathname.replace(/index\.html$/, '');
  if (current !== base.pathname) return;
  try {
    const preferred = localStorage.getItem(key);
    if (supported.has(preferred)) location.replace(new URL(`${preferred}/`, base));
  } catch { /* Storage is optional; English static content is already present. */ }
})();
