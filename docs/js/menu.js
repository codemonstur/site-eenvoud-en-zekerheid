// Toggle dropdown submenus on click/tap (hover and keyboard focus work via CSS).
(function () {
  const items = document.querySelectorAll('.site-header .nav-item.has-submenu');

  function closeAll(except) {
    items.forEach((item) => {
      if (item === except) return;
      item.classList.remove('is-open');
      const toggle = item.querySelector('.submenu-toggle');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    });
  }

  items.forEach((item) => {
    const toggle = item.querySelector('.submenu-toggle');
    if (!toggle) return;
    toggle.addEventListener('click', (event) => {
      event.preventDefault();
      const shouldOpen = !item.classList.contains('is-open');
      closeAll(item);
      item.classList.toggle('is-open', shouldOpen);
      toggle.setAttribute('aria-expanded', String(shouldOpen));
    });
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.site-header .nav-item')) closeAll();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeAll();
  });

  // Open links to external sources in a new tab.
  document.querySelectorAll('a[href^="http://"], a[href^="https://"]').forEach((link) => {
    if (new URL(link.href).host === window.location.host) return;
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
  });
})();
