// Submit the contact form to Web3Forms without leaving the page.
(function () {
  const form = document.querySelector('form.contact');
  if (!form) return;

  const statusEl = form.querySelector('.contact-status');
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    if (statusEl) {
      statusEl.textContent = 'Bezig met verzenden…';
      statusEl.classList.remove('is-success', 'is-error');
    }
    if (submitBtn) submitBtn.disabled = true;

    try {
      const data = Object.fromEntries(new FormData(form));
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      });
      const result = await response.json();

      if (response.ok && result.success) {
        form.reset();
        if (statusEl) {
          statusEl.textContent = 'Bedankt! Uw bericht is verzonden.';
          statusEl.classList.add('is-success');
        }
      } else {
        if (statusEl) {
          statusEl.textContent = result.message || 'Er ging iets mis bij het verzenden.';
          statusEl.classList.add('is-error');
        }
      }
    } catch (error) {
      if (statusEl) {
        statusEl.textContent = 'Er ging iets mis bij het verzenden. Probeer het later opnieuw.';
        statusEl.classList.add('is-error');
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
})();
