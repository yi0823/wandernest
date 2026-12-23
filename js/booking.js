/* ==========================================================================
   BOOKING PAGE SCRIPT — 成员C
   依赖 js/packages-data.js（TOUR_PACKAGES, PROMO_CODES）和 js/main.js（validateForm）
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const destinationSelect = document.querySelector('#destination');
  const packageDetails = document.querySelector('#package-details');
  const guestsInput = document.querySelector('#guests');
  const promoInput = document.querySelector('#promo-code');
  const promoBtn = document.querySelector('#promo-apply');
  const promoMsg = document.querySelector('#promo-message');
  const form = document.querySelector('#bookingForm');

  renderHistory();
  document.querySelector('#clear-history').addEventListener('click', () => {
    localStorage.removeItem('wanderNestBookingHistory');
    renderHistory();
  });

  let selectedPackage = null;
  let appliedDiscount = 0;

  // ---- 1. 用目的地列表填充下拉框 ----
  TOUR_PACKAGES.forEach((pkg) => {
    const opt = document.createElement('option');
    opt.value = pkg.id;
    opt.textContent = pkg.destination;
    destinationSelect.appendChild(opt);
  });

  // ---- 2. 选择目的地 -> 显示该套餐详情卡 ----
  destinationSelect.addEventListener('change', () => {
    selectedPackage = TOUR_PACKAGES.find((p) => p.id === destinationSelect.value) || null;
    renderPackageDetails();
    updateSummary();
  });

  function renderPackageDetails() {
    if (!selectedPackage) {
      packageDetails.innerHTML = `<p class="muted">Select a destination to see the tour package included.</p>`;
      return;
    }
    packageDetails.innerHTML = `
      <div class="package-selected">
        <div class="package-selected__head">
          <h3>${selectedPackage.name}</h3>
          <span class="mono price-tag">$${selectedPackage.price}<span class="muted"> / pax</span></span>
        </div>
        <p class="muted">${selectedPackage.destination} · ${selectedPackage.duration}</p>
        <ul>
          ${selectedPackage.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  // ---- 3. 促销码 ----
  promoBtn.addEventListener('click', () => {
    const code = promoInput.value.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      appliedDiscount = PROMO_CODES[code];
      promoMsg.textContent = `Promo "${code}" applied — ${appliedDiscount * 100}% off!`;
      promoMsg.className = 'form-hint success';
    } else {
      appliedDiscount = 0;
      promoMsg.textContent = code ? 'Invalid promo code.' : 'Enter a promo code above.';
      promoMsg.className = 'form-hint error';
    }
    updateSummary();
  });

  // ---- 4. 价格计算 + 预订摘要 ----
  guestsInput.addEventListener('input', updateSummary);

  function updateSummary() {
    const guests = Math.max(1, parseInt(guestsInput.value, 10) || 1);
    const unitPrice = selectedPackage ? selectedPackage.price : 0;
    const subtotal = unitPrice * guests;
    const discountAmt = subtotal * appliedDiscount;
    const total = subtotal - discountAmt;

    document.querySelector('#summary-package').textContent = selectedPackage ? selectedPackage.name : '—';
    document.querySelector('#summary-destination').textContent = selectedPackage ? selectedPackage.destination : '—';
    document.querySelector('#summary-guests').textContent = guests;
    document.querySelector('#summary-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.querySelector('#summary-discount').textContent = discountAmt > 0 ? `-$${discountAmt.toFixed(2)}` : '$0.00';
    document.querySelector('#summary-total').textContent = `$${total.toFixed(2)}`;
  }

  updateSummary();

  // ---- 5. 提交表单 -> 校验 -> 存入 localStorage -> 跳转付款页 ----
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const ok = validateForm(form, {
      destination: { required: true, message: 'Please choose a destination' },
      date: { required: true, message: 'Please select a travel date' },
      guests: { required: true, min: 1 },
      fullname: { required: true, message: 'Please enter your full name' },
      email: { required: true, pattern: PATTERNS.email, message: 'Enter a valid email address' },
      phone: { required: true, pattern: PATTERNS.phone, message: 'Enter a valid phone number' },
    });

    if (!selectedPackage) {
      destinationSelect.closest('.form-field').classList.add('invalid');
      return;
    }

    if (!ok) return;

    const guests = Math.max(1, parseInt(guestsInput.value, 10) || 1);
    const subtotal = selectedPackage.price * guests;
    const discountAmt = subtotal * appliedDiscount;
    const total = subtotal - discountAmt;

    const bookingData = {
      package: selectedPackage,
      date: form.date.value,
      guests,
      customer: {
        name: form.fullname.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
      },
      subtotal,
      discount: discountAmt,
      total,
      promoApplied: appliedDiscount > 0,
    };

    localStorage.setItem('wanderNestBooking', JSON.stringify(bookingData));
    window.location.href = 'payment.html';
  });
});

/* ---- Booking History (populated by payment.js after a successful payment) ---- */
function renderHistory() {
  const body = document.querySelector('#history-body');
  const emptyMsg = document.querySelector('#history-empty');
  const table = document.querySelector('#history-table');
  const history = JSON.parse(localStorage.getItem('wanderNestBookingHistory') || '[]');

  if (history.length === 0) {
    table.hidden = true;
    emptyMsg.hidden = false;
    return;
  }
  table.hidden = false;
  emptyMsg.hidden = true;

  const methodLabels = { card: 'Card', duitnow: 'DuitNow', alipay: 'Alipay', paypal: 'PayPal' };

  body.innerHTML = history
    .slice()
    .reverse()
    .map((b) => `
      <tr>
        <td class="mono">${b.ref}</td>
        <td>${b.destination}</td>
        <td>${b.packageName}</td>
        <td class="mono">${b.date}</td>
        <td>${b.guests}</td>
        <td class="mono">$${b.total.toFixed(2)}</td>
        <td>${methodLabels[b.method] || 'Card'}</td>
        <td><span class="status-pill">Confirmed</span></td>
      </tr>
    `)
    .join('');
}
