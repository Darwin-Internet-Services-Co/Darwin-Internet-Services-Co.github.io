// Light and dark mode. Follows the device until the visitor uses the switch.
(function () {
  const root = document.documentElement;
  const button = document.querySelector('.theme-toggle');
  const device = matchMedia('(prefers-color-scheme: dark)');

  function show(theme) {
    root.dataset.theme = theme;
    button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }

  function saved() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }

  show(root.dataset.theme);
  button.hidden = false;

  button.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    show(theme);
    try { localStorage.setItem('theme', theme); } catch (e) {}
  });

  device.addEventListener('change', () => {
    if (!saved()) show(device.matches ? 'dark' : 'light');
  });
})();
