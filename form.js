/* ── js/form.js ── Contact form handling ── */
(function () {
  const form       = document.getElementById('contactForm');
  const submitBtn  = document.getElementById('submitBtn');
  const statusEl   = document.getElementById('formStatus');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const message = form.message.value.trim();

    /* Basic validation */
    if (!name || !email || !message) {
      showStatus('Please fill in all required fields.', 'error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showStatus('Please enter a valid email address.', 'error');
      return;
    }

    /* Simulate send (replace with your real endpoint or Formspree/EmailJS) */
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Sending…</span> <i class="fas fa-circle-notch fa-spin"></i>';

    try {
      /*
       * TO ENABLE REAL SENDS:
       * Option A — Formspree: replace fetch URL with https://formspree.io/f/YOUR_ID
       * Option B — EmailJS:  call emailjs.send(...) here
       * Option C — Your own API endpoint
       *
       * For now we simulate a 1.2s network call:
       */
      await new Promise((res) => setTimeout(res, 1200));

      showStatus('✓ Message sent! I\'ll get back to you soon.', 'success');
      form.reset();
    } catch (err) {
      showStatus('Something went wrong. Please try again.', 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<span>Send Message</span> <i class="fas fa-paper-plane"></i>';
    }
  });

  function showStatus(msg, type) {
    statusEl.textContent = msg;
    statusEl.className   = `form-status ${type}`;
    setTimeout(() => {
      statusEl.textContent = '';
      statusEl.className   = 'form-status';
    }, 5000);
  }
})();
