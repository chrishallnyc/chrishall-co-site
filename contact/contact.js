'use strict';

const form = document.querySelector('form');
const message = form.elements.message;
const submit = form.querySelector('button');
const statusLine = document.getElementById('status');

submit.disabled = false;
message.addEventListener('input', () => message.setCustomValidity(''));

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (submit.disabled || form.hasAttribute('data-sent')) return;
  const text = message.value.trim();
  if (!text) {
    message.setCustomValidity('Please enter a message.');
    message.reportValidity();
    return;
  }

  // Use the visitor’s email app until the portfolio mailbox is active.
  if (form.hasAttribute('data-email-draft')) {
    const address = document.querySelector('.address').href;
    const body = encodeURIComponent(text.replace(/\r?\n/g, '\r\n'));
    statusLine.textContent = 'Send the draft in your email app. If it didn’t open, copy your message and use the address above.';
    window.location.href = address + '?subject=Project%20inquiry&body=' + body;
    return;
  }

  submit.disabled = true;
  message.readOnly = true;
  statusLine.className = '';
  statusLine.textContent = 'Sending…';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text, website: form.elements.website.value }),
      signal: controller.signal
    });
    if (!response.ok || (await response.json()).ok !== true) throw new Error('Unconfirmed');
    form.setAttribute('data-sent', '');
    message.value = '';
    statusLine.textContent = 'Thank you. Your message has been sent.';
  } catch {
    statusLine.className = 'error';
    statusLine.textContent = 'Sending could not be confirmed. Your message is still here. Try again or use the email link above.';
    submit.disabled = false;
    message.readOnly = false;
  } finally {
    clearTimeout(timeout);
  }
});
