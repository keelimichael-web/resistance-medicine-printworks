(() => {
  const root = document.documentElement;
  const button = document.getElementById('theme');
  try {
    const theme = localStorage.getItem('printworks-theme');
    if (theme === 'light' || theme === 'dark') root.dataset.theme = theme;
  } catch {}
  button?.addEventListener('click', () => {
    const light = root.dataset.theme ? root.dataset.theme === 'light' : matchMedia('(prefers-color-scheme: light)').matches;
    root.dataset.theme = light ? 'dark' : 'light';
    try { localStorage.setItem('printworks-theme', root.dataset.theme); } catch {}
  });
  document.querySelectorAll('.site-nav a').forEach(link => {
    if (new URL(link.href).pathname.replace(/index\.html$/, '') === location.pathname.replace(/index\.html$/, '')) link.setAttribute('aria-current', 'page');
  });
})();
