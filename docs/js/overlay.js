// Open document/image overlays in a dismissible dialog over the current page.
(function () {
  const overlays = Array.from(document.querySelectorAll('.overlay'));
  if (!overlays.length) return;

  let activeOverlay = null;
  let lastTrigger = null;

  function hideActive(restoreFocus = true) {
    if (!activeOverlay) return;
    activeOverlay.hidden = true;
    activeOverlay = null;
    document.body.classList.remove('overlay-open');
    if (restoreFocus && lastTrigger) lastTrigger.focus();
  }

  function close() {
    if (history.state && history.state.overlayId) {
      history.back(); // triggers popstate -> hideActive()
    } else {
      hideActive();
    }
  }

  function open(overlay, trigger) {
    if (activeOverlay && activeOverlay !== overlay) hideActive(false);
    lastTrigger = trigger;
    activeOverlay = overlay;
    overlay.hidden = false;
    document.body.classList.add('overlay-open');
    history.pushState({ overlayId: overlay.id }, '', '#' + overlay.id);
    const closeButton = overlay.querySelector('.overlay__close');
    if (closeButton) closeButton.focus();
  }

  overlays.forEach((overlay) => {
    overlay.querySelectorAll('[data-close-overlay]').forEach((el) => {
      el.addEventListener('click', close);
    });
  });

  document.querySelectorAll('[data-overlay]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      const overlay = document.getElementById(trigger.dataset.overlay);
      if (!overlay) return; // keep normal link navigation as fallback
      event.preventDefault();
      open(overlay, trigger);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && activeOverlay) close();
  });

  window.addEventListener('popstate', () => hideActive()); // browser "back" closes the overlay
})();
