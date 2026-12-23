/* ==========================================================================
   PAYMENT PAGE SCRIPT — 成员C
   依赖 js/main.js（validateForm, PATTERNS）
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const raw = localStorage.getItem('wanderNestBooking');
  const emptyState = document.querySelector('#empty-state');
  const paymentLayout = document.querySelector('#payment-content');

  if (!raw) {
    emptyState.hidden = false;
    paymentLayout.hidden = true;
    return;
  }

  const booking = JSON.parse(raw);
  renderSummary(booking);

  const form = document.querySelector('#paymentForm');
  const cardFields = document.querySelector('#card-fields');
  const ewalletPanel = document.querySelector('#ewallet-panel');
  const ewalletMessage = document.querySelector('#ewallet-message');
  const methodRadios = document.querySelectorAll('input[name="paymentMethod"]');

  const EWALLET_LABELS = {
    duitnow: "Scan the DuitNow QR with your banking app to pay.",
    alipay: "Scan the Alipay QR code in the Alipay app to pay.",
    paypal: "You'll be redirected to PayPal to log in and confirm payment.",
  };

  function toggleMethodFields() {
    const method = form.paymentMethod.value;
    const isCard = method === 'card';
    cardFields.hidden = !isCard;
    ewalletPanel.hidden = isCard;
    if (!isCard) ewalletMessage.textContent = EWALLET_LABELS[method] || '';
  }
  methodRadios.forEach((r) => r.addEventListener('change', toggleMethodFields));
  toggleMethodFields();

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const method = form.paymentMethod.value;
    const rules = {
      billingAddress: { required: true, message: 'Enter your billing address' },
      city: { required: true, message: 'Enter your city' },
      postal: { required: true, message: 'Enter your postal code' },
      country: { required: true, message: 'Enter your country' },
    };
    if (method === 'card') {
      Object.assign(rules, {
        cardName: { required: true, message: 'Enter the name on card' },
        cardNumber: { required: true, pattern: PATTERNS.cardNumber, message: 'Enter a valid 13–19 digit card number' },
        expiry: { required: true, pattern: /^(0[1-9]|1[0-2])\/\d{2}$/, message: 'Use MM/YY format' },
        cvv: { required: true, pattern: PATTERNS.cvv, message: 'Enter a valid CVV' },
      });
    }

    const ok = validateForm(form, rules);
    if (!ok) return;

    showConfirmation(booking, method);
    localStorage.removeItem('wanderNestBooking');
  });
});

function renderSummary(booking) {
  document.querySelector('#pay-package').textContent = booking.package.name;
  document.querySelector('#pay-destination').textContent = booking.package.destination;
  document.querySelector('#pay-date').textContent = booking.date;
  document.querySelector('#pay-guests').textContent = booking.guests;
  document.querySelector('#pay-customer-name').textContent = booking.customer.name;
  document.querySelector('#pay-customer-email').textContent = booking.customer.email;
  document.querySelector('#pay-customer-phone').textContent = booking.customer.phone;
  document.querySelector('#pay-subtotal').textContent = `$${booking.subtotal.toFixed(2)}`;
  document.querySelector('#pay-discount').textContent = booking.discount > 0 ? `-$${booking.discount.toFixed(2)}` : '$0.00';
  document.querySelector('#pay-total').textContent = `$${booking.total.toFixed(2)}`;
}

function showConfirmation(booking, method) {
  const ref = 'WL-' + Math.random().toString(36).slice(2, 8).toUpperCase();

  // 存入历史记录，供 booking.html 的 Booking History 表格读取
  const history = JSON.parse(localStorage.getItem('wanderNestBookingHistory') || '[]');
  history.push({
    ref,
    destination: booking.package.destination,
    packageName: booking.package.name,
    date: booking.date,
    guests: booking.guests,
    total: booking.total,
    method,
  });
  localStorage.setItem('wanderNestBookingHistory', JSON.stringify(history));

  const methodLabel = { card: 'Card', duitnow: 'DuitNow', alipay: 'Alipay', paypal: 'PayPal' }[method] || 'Card';
  document.querySelector('#payment-content').innerHTML = `
    <div class="confirmation card">
      <div class="confirmation__icon" aria-hidden="true">&#10003;</div>
      <h1>Payment Confirmed</h1>
      <p>Thanks, ${booking.customer.name.split(' ')[0]}! Your trip to ${booking.package.destination} is booked.</p>
      <p class="mono">Booking Reference: ${ref}</p>
      <p class="mono">Paid via ${methodLabel}: $${booking.total.toFixed(2)}</p>
      <div class="confirmation__actions">
        <a href="booking.html" class="btn btn-secondary">View Booking History</a>
        <a href="../index.html" class="btn btn-primary">Back to Home</a>
      </div>
    </div>
  `;
}
