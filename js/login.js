/* ==========================================================================
   LOGIN PAGE SCRIPT
   ==========================================================================
    Checks the email and password fields are filled in correctly
    (using the validateForm() helper that lives in main.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ---- elements we need from login.html ----
  const form = document.querySelector('#loginForm');
  const successMsg = document.querySelector('#login-success');
  const forgotLink = document.querySelector('#forgot-link');
  const forgotMsg = document.querySelector('#forgot-message');


  // "Forgot password?" — just reveals a note, since there's no real backend
  forgotLink.addEventListener('click', (e) => {
    e.preventDefault();
    forgotMsg.hidden = false;
  });


  // Handle the actual login form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const ok = validateForm(form, {
      email: { required: true, pattern: PATTERNS.email, message: 'Enter a valid email address' },
      password: { required: true, message: 'Please enter your password' },
    });
    if (!ok) return;

    localStorage.setItem('wanderNestUser', JSON.stringify({
      email: form.email.value.trim(),
      loggedInAt: new Date().toISOString(),
    }));

    // Show the "Logged in — redirecting..." message and disable the
    // button so it can't be clicked twice while we wait to redirect.
    successMsg.hidden = false;
    form.querySelector('button[type="submit"]').disabled = true;

    setTimeout(() => {
      window.location.href = '../index.html';
    }, 1200);
  });
});
