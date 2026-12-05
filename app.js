(() => {
  const root = document.documentElement;
  const button = document.getElementById('theme');
  let dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const render = () => {
    root.dataset.theme = dark ? 'dark' : 'light';
    button.setAttribute('aria-pressed', String(dark));
  };
  render();
  button.addEventListener('click', () => { dark = !dark; render(); });
})();
