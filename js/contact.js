/* ============================================
   NEXUS AGENCY — CONTACT JS
   Full form validation + submit simulation
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const form    = document.getElementById('contactForm');
  const btn     = document.getElementById('contactBtn');
  const success = document.getElementById('contactSuccess');
  if (!form) return;

  const fields = {
    contactName:    { minLen: 2,  msg: 'Please enter your full name.' },
    contactEmail:   { regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, msg: 'Enter a valid email address.' },
    contactService: { required: true, msg: 'Please select a service.' },
    contactMessage: { minLen: 10, msg: 'Message must be at least 10 characters.' },
  };

  Object.keys(fields).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => clearErr(id));
  });

  function showErr(id, msg) {
    const el  = document.getElementById(id);
    const err = document.getElementById(id + 'Err');
    if (el)  el.classList.add('error');
    if (err) { err.textContent = msg; err.classList.add('show'); }
  }
  function clearErr(id) {
    const el  = document.getElementById(id);
    const err = document.getElementById(id + 'Err');
    if (el)  el.classList.remove('error');
    if (err) err.classList.remove('show');
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    Object.keys(fields).forEach(id => clearErr(id));

    const vals = {};
    Object.keys(fields).forEach(id => {
      vals[id] = (document.getElementById(id)?.value || '').trim();
    });

    if (!vals.contactName || vals.contactName.length < 2) {
      showErr('contactName', fields.contactName.msg); valid = false;
    }
    if (!vals.contactEmail || !fields.contactEmail.regex.test(vals.contactEmail)) {
      showErr('contactEmail', fields.contactEmail.msg); valid = false;
    }
    if (!vals.contactService) {
      showErr('contactService', fields.contactService.msg); valid = false;
    }
    if (!vals.contactMessage || vals.contactMessage.length < 10) {
      showErr('contactMessage', fields.contactMessage.msg); valid = false;
    }
    if (!valid) return;

    btn.disabled = true;
    btn.textContent = 'Sending…';

    setTimeout(() => {
      if (success) { success.classList.add('show'); success.scrollIntoView({ behavior:'smooth', block:'nearest' }); }
      form.reset();
      btn.disabled = false;
      btn.textContent = 'Send Message';
      setTimeout(() => { if (success) success.classList.remove('show'); }, 6000);
    }, 1000);
  });
});
