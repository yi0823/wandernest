/* ==========================================================================
   REGISTRATION PAGE SCRIPT
   ==========================================================================
    -Runs the standard validateForm() checks (from main.js) on name/email
    -this doesn't support them out of the box:
    -password must be at least 8 characters
    -saves the new "account" in localStorage, 
    and shows a success message, and redirects to the Login page
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ---- The elements we need from register.html ----
  const form = document.querySelector('#registerForm');
  const successMsg = document.querySelector('#register-success');
  const passwordInput = document.querySelector('#reg-password');
  const confirmInput = document.querySelector('#reg-confirm-password');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // ---- Standard checks: are name/email/password/confirm filled in? ----
    let ok = validateForm(form, {
      fullname: { required: true, message: 'Please enter your full name' },
      email: { required: true, pattern: PATTERNS.email, message: 'Enter a valid email address' },
      password: { required: true, message: 'Password must be at least 8 characters' },
      confirmPassword: { required: true, message: 'Passwords do not match' },
    });

    // ---- Extra check #1: password length ----
    const passwordWrapper = passwordInput.closest('.form-field');
    if (passwordInput.value && passwordInput.value.length < 8) {
      passwordWrapper.classList.add('invalid');
      passwordWrapper.querySelector('.form-error').textContent = 'Password must be at least 8 characters';
      ok = false;
    }

    // ---- Extra check #2: do the two password fields match? ----
    const confirmWrapper = confirmInput.closest('.form-field');
    if (confirmInput.value && confirmInput.value !== passwordInput.value) {
      confirmWrapper.classList.add('invalid');
      confirmWrapper.querySelector('.form-error').textContent = 'Passwords do not match';
      ok = false;
    }

    // If ANY check failed (from validateForm or our two extra ones), stop.
    if (!ok) return;

    const users = JSON.parse(localStorage.getItem('wanderNestUsers') || '[]');
    users.push({
      name: form.fullname.value.trim(),
      email: form.email.value.trim(),
      joinedAt: new Date().toISOString(),
    });
    localStorage.setItem('wanderNestUsers', JSON.stringify(users));
    // JSON.stringify turns the JavaScript array/object into a plain text
    // string, because localStorage can only store text 

    successMsg.hidden = false;
    form.querySelector('button[type="submit"]').disabled = true;

    setTimeout(() => {
      window.location.href = 'login.html';
    }, 1200);
  });
});
