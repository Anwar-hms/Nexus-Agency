/* ============================================
   NEXUS AGENCY — QUOTE FORM JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const form    = document.getElementById('quoteForm');
  const success = document.getElementById('quoteSuccess');
  const btn     = document.getElementById('quoteBtn');
  if (!form) return;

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

  ['quoteName','quoteEmail','quoteService','quoteBudget','quoteDesc'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => clearErr(id));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    ['quoteName','quoteEmail','quoteService','quoteBudget','quoteDesc'].forEach(id => clearErr(id));

    const name    = document.getElementById('quoteName')?.value.trim();
    const email   = document.getElementById('quoteEmail')?.value.trim();
    const service = document.getElementById('quoteService')?.value;
    const budget  = document.getElementById('quoteBudget')?.value;
    const desc    = document.getElementById('quoteDesc')?.value.trim();

    if (!name || name.length < 2)               { showErr('quoteName',    'Enter your name.'); valid = false; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
                                                 { showErr('quoteEmail',   'Enter a valid email.'); valid = false; }
    if (!service)                                { showErr('quoteService',  'Select a service.'); valid = false; }
    if (!budget)                                 { showErr('quoteBudget',   'Select your budget.'); valid = false; }
    if (!desc || desc.length < 10)               { showErr('quoteDesc',    'Please describe your project.'); valid = false; }
    if (!valid) return;

    btn.disabled = true;
    btn.textContent = 'Submitting…';

    setTimeout(() => {
      form.style.display = 'none';
      if (success) success.style.display = 'block';
    }, 900);
  });
});
