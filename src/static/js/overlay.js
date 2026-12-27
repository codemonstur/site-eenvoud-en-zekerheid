// Show the OBi vs NIB figure in a dismissible overlay over the current page.
(function () {
  const trigger = document.querySelector('.nib-overlay-open');
  const overlay = document.getElementById('nib-overlay');
  const closeButton = overlay && overlay.querySelector('.overlay__close');
  if (!trigger || !overlay) return;

  let isOpen = false;
  let lastTrigger = null;

  function hide() {
    if (!isOpen) return;
    isOpen = false;
    overlay.hidden = true;
    document.body.classList.remove('overlay-open');
    if (lastTrigger) lastTrigger.focus();
  }

  function close() {
    if (history.state && history.state.nibOverlay) {
      history.back(); // triggers popstate -> hide()
    } else {
      hide();
    }
  }

  function open(event) {
    event.preventDefault();
    lastTrigger = trigger;
    overlay.hidden = false;
    document.body.classList.add('overlay-open');
    isOpen = true;
    history.pushState({ nibOverlay: true }, '', '#nib-overlay');
    if (closeButton) closeButton.focus();
  }

  trigger.addEventListener('click', open);
  overlay.querySelectorAll('[data-close-overlay]').forEach((el) => {
    el.addEventListener('click', close);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen) close();
  });
  window.addEventListener('popstate', hide); // browser "back" closes the overlay
})();
