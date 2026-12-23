/* ==========================================================================
   TOUR PACKAGES PAGE SCRIPT
   ==========================================================================
    -Reads the list of packages from packages-data.js (the TOUR_PACKAGES array)
    -it has a one small round-pill "tab" button per package (with a thumbnail) 
    so thatWhen you click a tab, it shows that package's full details below
    -The "Book This Package" button sends you to booking.html with the
      package's id attached to the URL, so booking.html can auto-select it

   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const tabsEl = document.querySelector('#package-tabs');
  const detailEl = document.querySelector('#package-detail');

  // ---- Optional: support opening a specific package via the URL ----
  const params = new URLSearchParams(window.location.search);
  const requested = params.get('destination');

  // "activeId" tracks which package is currently being shown.
  let activeId = TOUR_PACKAGES.some((p) => p.id === requested) ? requested : TOUR_PACKAGES[0].id;

  // ---- 1.  The detail panel for whichever package is "active" ----
  function renderTabs() {
    tabsEl.innerHTML = TOUR_PACKAGES.map((pkg) => `
      <button
        type="button"
        class="package-tab"
        role="tab"
        id="tab-${pkg.id}"
        aria-selected="${pkg.id === activeId}"
        data-id="${pkg.id}">
        <img src="${pkg.image}" alt="" class="package-tab-thumb">
        ${pkg.destination}
      </button>
    `).join('');

    tabsEl.querySelectorAll('.package-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.id;    
        renderTabs();
        renderDetail();
      });
    });
  }

  // ---- 2.  The detail panel for whichever package is "active" ----
  function renderDetail() {

    // Look through TOUR_PACKAGES and find the one object whose id matches activeId. 
    const pkg = TOUR_PACKAGES.find((p) => p.id === activeId);
    if (!pkg) return;

    // Build the whole detail card as one HTML string using the package's data. 
    detailEl.innerHTML = `
      <img src="${pkg.image}" alt="${pkg.destination}" class="package-detail-panel__image">

      <div class="package-detail-panel__head">
        <div>
          <p class="eyebrow">${pkg.destination}</p>
          <h2>${pkg.name}</h2>
          <p class="muted">${pkg.duration}</p>
        </div>
      </div>

      <ul>
        ${pkg.highlights.map((h) => `<li>${h}</li>`).join('')}
      </ul>

      <div class="package-footer-row">
        <div class="package-price-list">
          <span class="mono price-tag">$${pkg.price}</span>
          <span class="muted">/ pax</span>
        </div>
        <a href="booking.html?destination=${pkg.id}" class="btn btn-primary">Book This Package</a>
      </div>
    `;
    // That last link is the "handoff" to the Booking page: it adds
    // ?destination=<id> to the URL. booking.js (on the booking page)
    // reads that same URL parameter and pre-selects the matching
    // destination in the dropdown automatically.
  }

  renderTabs();
  renderDetail();
});
