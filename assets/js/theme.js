(() => {
  const root = document.documentElement;
  const button = document.getElementById('theme-toggle');
  const favicon = document.querySelector('link[rel="icon"]');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const darkLogo = document.querySelector('.brand-icon--dark');
  const lightLogo = document.querySelector('.brand-icon--light');

  function refresh() {
    const light = root.dataset.theme === 'light';
    if (button) {
      button.textContent = light ? 'Dark mode' : 'Light mode';
      button.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    }
    if (favicon && darkLogo && lightLogo) {
      favicon.href = light ? lightLogo.src : darkLogo.src;
      favicon.type = light ? 'image/webp' : 'image/png';
    }
    if (themeColor) themeColor.content = light ? '#ffffff' : '#151516';
  }

  if (button) button.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('philsoc-theme', next); } catch (_) {}
    refresh();
  });

  if (window.matchMedia) {
    const preference = window.matchMedia('(prefers-color-scheme: light)');
    if (preference.addEventListener) preference.addEventListener('change', (event) => {
      try { if (localStorage.getItem('philsoc-theme')) return; } catch (_) { return; }
      root.dataset.theme = event.matches ? 'light' : 'dark';
      refresh();
    });
  }

  refresh();
})();
