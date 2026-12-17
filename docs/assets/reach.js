'use strict';

// Public Formspree form ID only. Recipient settings belong in Formspree, not here.
const formId = '';

for (const form of document.querySelectorAll('[data-reach-form]')) {
  const fields = form.querySelector('fieldset');
  const button = form.querySelector('[type="submit"]');
  const status = form.querySelector('[role="status"]');
  if (!/^[a-z0-9]+$/i.test(formId)) continue;

  form.action = `https://formspree.io/f/${formId}`;
  const offline = form.querySelector('[data-reach-offline]');
  if (offline) offline.hidden = true;
  fields.disabled = false;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    const data = new FormData(form);
    button.disabled = true;
    status.textContent = 'Sending your message…';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      if (!response.ok) throw new Error('Submission rejected');
      form.reset();
      status.textContent = 'Thanks — your message was submitted.';
    } catch {
      status.textContent = offline
        ? 'We couldn’t confirm that your message was submitted. Please try again or email us directly.'
        : 'We couldn’t confirm that your message was submitted. Please try again.';
    } finally {
      button.disabled = false;
    }
  });
}
