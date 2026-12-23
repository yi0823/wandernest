/* ==========================================================================
   GLOBAL SCRIPT — 所有页面共用
   1) 移动端导航菜单开关
   2) 通用表单校验工具（Booking / Contact / Login / Registration / Payment 都可以直接调用）
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavToggle();
});

/* ---- 1. 移动端导航菜单 ---- */
function initNavToggle() {
  const toggle = document.querySelector('.nav__toggle');
  const links = document.querySelector('.nav__links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
}

/* ---- 2. 通用表单校验工具 ---- */

const PATTERNS = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^[0-9+\-\s]{7,15}$/,
  cardNumber: /^\d{13,19}$/,
  cvv: /^\d{3,4}$/,
};

function validateForm(formEl, rules) {
  let isValid = true;

  Object.entries(rules).forEach(([fieldName, rule]) => {
    const input = formEl.querySelector(`[name="${fieldName}"]`);
    if (!input) return;

    const wrapper = input.closest('.form-field') || input.parentElement;
    const errorEl = wrapper.querySelector('.form-error');
    const value = input.value.trim();
    let fieldValid = true;
    let message = rule.message || '此项为必填';

    if (rule.required && !value) fieldValid = false;
    if (fieldValid && rule.pattern && value && !rule.pattern.test(value)) {
      fieldValid = false;
    }
    if (fieldValid && rule.min !== undefined && Number(value) < rule.min) {
      fieldValid = false;
      message = `最小值为 ${rule.min}`;
    }

    wrapper.classList.toggle('invalid', !fieldValid);
    if (errorEl) errorEl.textContent = message;
    if (!fieldValid) isValid = false;
  });

  return isValid;
}
