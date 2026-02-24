/* =================== MAIN.JS =================== */

/* ===== Auto-Update Footer Year ===== */
document.addEventListener('DOMContentLoaded', function () {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});

/* ===== Smooth Scroll for Navbar Links ===== */
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function (e) {
    const href = this.getAttribute('href') || '';

    // If the link is an on-page hash (href="#...") -> smooth scroll
    // ignore empty hashes like '#' which are not valid selectors
    if (href.startsWith('#')) {
      if (href.length === 1) {
        // allow other click handlers (e.g., cart button with href="#") to run
        return;
      }
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
      }
      return;
    }

    // If the link is a same-page link with a hash (e.g., 'index.html#about' when on index.html), intercept and smooth-scroll
    try {
      const linkUrl = new URL(this.href, window.location.href);
        const currentPath = window.location.pathname.replace(/\\\\/g, '/').split('/').pop();
        const linkPath = linkUrl.pathname.replace(/\\\\/g, '/').split('/').pop();
      if (linkUrl.hash && linkUrl.hash !== '#' && (linkPath === currentPath || (linkPath === '' && currentPath === 'index.html'))) {
        // same page target, prevent navigation and smooth scroll
        e.preventDefault();
        const target = document.querySelector(linkUrl.hash);
        if (target) {
          window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
        }
        return;
      }
    } catch (err) {
      // if URL parsing fails, don't block navigation
    }

    // otherwise, allow the click to proceed (use default navigation), e.g., index.html#about from another page
  });
});

/* ===== Contact Form Validation ===== */
document.addEventListener('DOMContentLoaded', function () {
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    function showError(input, message) {
      let error;
      if (input.parentElement) {
        error = input.parentElement.querySelector('.error-message');
      }
      if (!error) {
        error = document.createElement('div');
        error.className = 'error-message';
        error.style.color = 'red';
        error.style.fontSize = '0.95em';
        error.style.marginTop = '4px';
        if (input.parentElement) {
          input.parentElement.appendChild(error);
        } else {
          input.insertAdjacentElement('afterend', error);
        }
      }
      error.textContent = message;
      input.classList.add('is-invalid');
    }

    function clearError(input) {
      let error;
      if (input.parentElement) {
        error = input.parentElement.querySelector('.error-message');
      }
      if (error) error.textContent = '';
      input.classList.remove('is-invalid');
    }

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const messageInput = document.getElementById('message');

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();

      let valid = true;

      if (name.length < 3) {
        showError(nameInput, "Name must be at least 3 characters.");
        valid = false;
      } else {
        clearError(nameInput);
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        showError(emailInput, "Please enter a valid email address.");
        valid = false;
      } else {
        clearError(emailInput);
      }

      if (message.length < 10) {
        showError(messageInput, "Message must be at least 10 characters long.");
        valid = false;
      } else {
        clearError(messageInput);
      }

      if (valid) {
        alert(`Thank you, ${name}! Your message has been sent.`);
        contactForm.reset();
        clearError(nameInput);
        clearError(emailInput);
        clearError(messageInput);
      }
    });
  }
});

/* ===== Navbar Shadow on Scroll ===== */
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  if (window.scrollY > 50) {
    navbar.classList.add('shadow-sm');
  } else {
    navbar.classList.remove('shadow-sm');
  }
});

/* ===== Dynamic Navbar Active Link ===== */
document.addEventListener('DOMContentLoaded', function () {
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function () {
      navLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });
});

/* =================== CART: localStorage based =================== */
(function () {
  const STORAGE_KEY = 'sweetcrust_cart';

  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }

  function addToCart(item) {
    const cart = getCart();
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
      existing.qty += item.qty;
    } else {
      cart.push(item);
    }
    saveCart(cart);
  }

  function formatPrice(price) {
    return Number(price).toFixed(2);
  }

  // Update navbar cart count badge (if present)
  function updateNavCartCount() {
    try {
      const countEl = document.getElementById('navCartCount');
      if (!countEl) return;
      const cart = getCart();
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    // read previous numeric value from data-last to avoid parsing clamped text
    const prev = parseInt(countEl.getAttribute('data-last') || '0', 10) || 0;
    // Clamp visual display: show exact count up to 99, then '99+' beyond that
    const display = totalQty > 99 ? '99+' : String(totalQty);
    countEl.textContent = display;
    // persist numeric value for future comparisons and accessibility
    countEl.setAttribute('data-last', String(totalQty));
      countEl.classList.toggle('d-none', totalQty === 0);
      // bump animation when count changes (increase or decrease)
      if (totalQty !== prev) {
        countEl.classList.remove('nav-badge-bump');
        // trigger reflow to restart animation
        // eslint-disable-next-line no-unused-expressions
        void countEl.offsetWidth;
        countEl.classList.add('nav-badge-bump');
      }

      // Announce cart changes to screen readers via live region
      try {
        const live = document.getElementById('navCartLive');
        if (live) { 
          if (totalQty === 0) live.textContent = 'Cart is empty';
          else if (totalQty === 1) live.textContent = '1 item in cart';
          else live.textContent = `${totalQty} items in cart`;
        }
      } catch (e) {}
    } catch (e) {
      // ignore
    }
  }

  // Render mini cart into modal area
  function renderMiniCart() {
    const miniContainer = document.getElementById('miniCartContents');
    if (!miniContainer) return;
    const cart = getCart();
    if (!cart || cart.length === 0) {
      miniContainer.innerHTML = '<div class="text-center">Your cart is empty.</div>';
      return;
    }
    let html = '<ul class="list-group">';
    cart.forEach(item => {
      const imgHtml = item.img ? `<img src="${item.img}" class="mini-cart-thumb" alt="${item.name}">` : '';
      html += `<li class="list-group-item d-flex justify-content-between align-items-center" data-id="${item.id}">
        <div class="d-flex align-items-center">
          ${imgHtml}
          <div>
            <div class="fw-bold">${item.name}</div>
            <div class="small text-muted">${item.qty} × $${formatPrice(item.price)}</div>
          </div>
        </div>
        <div class="d-flex align-items-center gap-2">
          <div class="fw-bold">$${formatPrice(item.qty * item.price)}</div>
          <button class="btn btn-sm btn-outline-danger mini-remove-btn">Remove</button>
        </div>
      </li>`;
    });
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    html += `</ul><div class="mt-3 d-flex justify-content-between align-items-center"><div class="fw-bold">Subtotal</div><div class="fw-bold">$${formatPrice(total)}</div></div>`;
    miniContainer.innerHTML = html;

    // attach remove handlers in mini modal
    miniContainer.querySelectorAll('.mini-remove-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        const li = this.closest('li');
        const id = li && li.dataset.id;
        if (!id) return;
        removeItem(id);
        updateNavCartCount();
        renderMiniCart();
      });
    });
  }

  // Render cart UI — defined in IIFE scope so other handlers can call it
  function renderCart() {
    const cartContainer = document.getElementById('cartContents');
    const cartActions = document.getElementById('cartActions');
    const emptyCart = document.getElementById('emptyCart');
    if (!cartContainer) return; // nothing to render on this page

    const cart = getCart();
    if (!cart || cart.length === 0) {
      cartContainer.innerHTML = '';
      if (cartActions) cartActions.classList.add('d-none');
      if (emptyCart) emptyCart.classList.remove('d-none');
      return;
    }

    if (cartActions) cartActions.classList.remove('d-none');
    if (emptyCart) emptyCart.classList.add('d-none');

    let html = '<div class="table-responsive"><table class="table align-middle"><thead><tr><th>Item</th><th>Price</th><th>Qty</th><th>Total</th><th></th></tr></thead><tbody>';
    cart.forEach(item => {
      const imgHtml = item.img ? `<img src="${item.img}" class="mini-cart-thumb" alt="${item.name}">` : '';
      html += `<tr data-id="${item.id}">
        <td class="align-middle d-flex align-items-center">${imgHtml}<div>${item.name}</div></td>
        <td class="align-middle">$${formatPrice(item.price)}</td>
        <td class="align-middle">
          <div class="d-flex align-items-center">
            <button class="btn btn-sm btn-outline-secondary me-2 qty-decrease">-</button>
            <span class="mx-2 qty-value">${item.qty}</span>
            <button class="btn btn-sm btn-outline-secondary ms-2 qty-increase">+</button>
          </div>
        </td>
        <td class="align-middle">$${formatPrice(item.price * item.qty)}</td>
        <td class="align-middle"><button class="btn btn-sm btn-danger remove-item">Remove</button></td>
      </tr>`;
    });
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    html += `</tbody></table></div>
      <div class="d-flex justify-content-end"><div class="me-3 fw-bold">Subtotal: $${formatPrice(total)}</div></div>`;
    cartContainer.innerHTML = html;

    // attach qty handlers
    cartContainer.querySelectorAll('.qty-increase').forEach(btn => {
      btn.addEventListener('click', function () {
        const tr = this.closest('tr');
        const id = tr.dataset.id;
        updateQty(id, +1);
      });
    });
    cartContainer.querySelectorAll('.qty-decrease').forEach(btn => {
      btn.addEventListener('click', function () {
        const tr = this.closest('tr');
        const id = tr.dataset.id;
        updateQty(id, -1);
      });
    });
    cartContainer.querySelectorAll('.remove-item').forEach(btn => {
      btn.addEventListener('click', function () {
        const tr = this.closest('tr');
        const id = tr.dataset.id;
        removeItem(id);
      });
    });
  }

  function updateQty(id, delta) {
    const cart = getCart();
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty = Math.max(0, item.qty + delta);
    if (item.qty === 0) {
      const idx = cart.findIndex(i => i.id === id);
      cart.splice(idx, 1);
    }
    saveCart(cart);
    renderCart();
    updateNavCartCount();
  }

  function removeItem(id) {
    let cart = getCart();
    cart = cart.filter(i => i.id !== id);
    saveCart(cart);
    renderCart();
    updateNavCartCount();
  }

  // Attach add-to-cart listeners site-wide
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', function () {
      const id = this.dataset.id;
      const name = this.dataset.name;
      const price = parseFloat(this.dataset.price) || 0;
      const img = this.dataset.img || '';
      const item = { id, name, price, qty: 1 };
      if (img) item.img = img;
      addToCart(item);

      // If we're already on the card-menu page and cart section exists, update in-place
      const isOnCardMenu = window.location.pathname.split('/').pop().toLowerCase() === 'card-menu.html' || window.location.href.includes('card-menu.html');
      const cartContainer = document.getElementById('cartContents');
      if (isOnCardMenu && cartContainer) {
        // show the cart section and scroll to it
        try { location.hash = '#cart'; } catch (e) {}
        renderCart();
        // animate fly-to-cart from product image to nav badge
        try {
          const prodImg = this.closest('.card') ? this.closest('.card').querySelector('img') : null;
          const navBtn = document.getElementById('navCartBtn');
          if (prodImg && navBtn) {
            const fly = prodImg.cloneNode(true);
            fly.classList.add('fly-img');
            document.body.appendChild(fly);
            const imgRect = prodImg.getBoundingClientRect();
            fly.style.left = `${imgRect.left}px`;
            fly.style.top = `${imgRect.top}px`;
            fly.style.opacity = '1';
            // compute target position (nav badge center)
            const targetRect = navBtn.getBoundingClientRect();
            const tx = targetRect.left + targetRect.width / 2 - imgRect.width / 2;
            const ty = targetRect.top + targetRect.height / 2 - imgRect.height / 2;
            // force reflow
            // eslint-disable-next-line no-unused-expressions
            void fly.offsetWidth;
            fly.style.transform = `translate(${tx - imgRect.left}px, ${ty - imgRect.top}px) scale(0.3)`;
            fly.style.opacity = '0.8';
            setTimeout(() => { fly.style.opacity = '0'; }, 600);
            setTimeout(() => { fly.remove(); }, 900);
          }
        } catch (e) {}

        updateNavCartCount();
        renderMiniCart();
        // show toast notification with item name
        try {
          const toastEl = document.getElementById('cartToast');
          if (toastEl) {
            const toastBody = toastEl.querySelector('.toast-body');
            if (toastBody) toastBody.textContent = `${name} added to cart — check cart below.`;
            const bsToast = new bootstrap.Toast(toastEl, { delay: 2200 });
            bsToast.show();
          }
        } catch (e) {
          // ignore if bootstrap not available
        }
      } else {
        // go to cart page/section
        window.location.href = 'card-menu.html#cart';
      }
    });
  });

  // If cart section present on page, render it and add handlers
  document.addEventListener('DOMContentLoaded', function () {
    // initial render if cart exists on this page
    renderCart();
    updateNavCartCount();

    // wire nav cart click -> open mini modal
    const navCartBtn = document.getElementById('navCartBtn');
    if (navCartBtn) {
      navCartBtn.addEventListener('click', function (e) {
        e.preventDefault();
        renderMiniCart();
        const miniModalEl = document.getElementById('miniCartModal');
        if (miniModalEl && window.bootstrap && bootstrap.Modal) {
          const modal = new bootstrap.Modal(miniModalEl);
          modal.show();
        } else {
          // fallback: scroll to cart section
          try { location.href = 'card-menu.html#cart'; } catch (e) {}
        }
      });
    }

    // mini modal checkout button uses same behavior as cart checkout
    const miniCheckoutBtn = document.getElementById('miniCheckoutBtn');
    if (miniCheckoutBtn) {
      miniCheckoutBtn.addEventListener('click', function () {
        const checkoutBtn = document.getElementById('checkoutPay');
        if (checkoutBtn) checkoutBtn.click();
      });
    }

    const deliveryInput = document.getElementById('deliveryLocation');
    const customerEmail = document.getElementById('customerEmail');
    const checkoutBtn = document.getElementById('checkoutPay');
    const continueBtn = document.getElementById('continueShopping');
    const clearBtn = document.getElementById('clearCart');

    // Continue shopping -> go to menu
    if (continueBtn) {
      continueBtn.addEventListener('click', function () {
        window.location.href = 'card-menu.html';
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        if (confirm('Clear cart?')) {
          saveCart([]);
          renderCart();
          updateNavCartCount();
        }
      });
    }

    // Paystack demo checkout
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', function () {
        const email = (customerEmail && customerEmail.value) ? customerEmail.value : 'customer@example.com';
        const delivery = (deliveryInput && deliveryInput.value) ? deliveryInput.value : '';
        const cart = getCart();
        if (!cart || cart.length === 0) {
          alert('Cart is empty.');
          return;
        }
        // Demo: compute total in kobo (treating $ as unit, convert to kobo)
        const totalUSD = cart.reduce((s, i) => s + i.price * i.qty, 0);
        const amountKobo = Math.round(totalUSD * 100); // Paystack expects kobo when currency NGN; this is demo
        if (amountKobo <= 0) {
          alert('Cart total must be greater than 0 before checkout.');
          return;
        }

        // Use Paystack inline (demo key) - replace with your public key when ready
        const handler = window.PaystackPop ? window.PaystackPop.setup({
          key: 'pk_test_97b60a33863f228dd78a0eb9be713137fc22d6d7', // DEMO KEY: replace with live key
          email: email,
          amount: amountKobo,
          currency: 'NGN', // demo uses NGN
          metadata: {
            custom_fields: [
              { display_name: "Delivery Location", variable_name: "delivery_location", value: delivery }
            ]
          },
          callback: function (response) {
            // payment success
            localStorage.removeItem(STORAGE_KEY);
            try { updateNavCartCount(); } catch (e) {}
            // show notification then redirect to home
            alert('Payment successful. Delivery will be done in ~30 minutes.');
            window.location.href = 'index.html';
          },
          onClose: function () {
            alert('Payment window closed.');
          }
        }) : null;

        if (handler) {
          handler.openIframe();
        } else {
          // Fallback demo: simulate payment success
          alert('Paystack not available — simulating payment. Delivery will be done in ~30 minutes.');
          localStorage.removeItem(STORAGE_KEY);
          try { updateNavCartCount(); } catch (e) {}
          window.location.href = 'index.html';
        }
      });
    }
  });
})();

/* ===== WhatsApp FAB: show during #menu, stop being sticky on #contact ===== */
(function () {
  // create FAB element
  const fab = document.createElement('a');
  fab.href = 'https://wa.me/2349058009420'; // replace with your number (in international format without +)
  fab.target = '_blank';
  fab.rel = 'noopener noreferrer';
  fab.className = 'whatsapp-fab';
  fab.setAttribute('role', 'button');
  fab.setAttribute('aria-label', 'Contact us on WhatsApp');
  fab.setAttribute('tabindex', '0');
  fab.innerHTML = '<i class="bi bi-whatsapp"></i>';

  // tooltip container (Bootstrap tooltip will read title)
  fab.title = 'Need help? Contact us on WhatsApp';

  document.body.appendChild(fab);

  // initialize Bootstrap tooltip if available
  let bsTooltip = null;
  try {
    if (window.bootstrap && bootstrap.Tooltip) {
      bsTooltip = new bootstrap.Tooltip(fab, { title: fab.title, trigger: 'hover focus', placement: 'left', customClass: 'whatsapp-fab-tooltip' });
    }
  } catch (e) {}

  // observe menu and contact sections
  const menuSection = document.getElementById('menu');
  const contactSection = document.getElementById('contact');

  // helper to show/hide
  function setFabFixed() {
    // ensure fixed positioning and visual state
    fab.classList.remove('absolute');
    fab.style.position = 'fixed';
    fab.style.bottom = '18px';
    fab.style.top = '';
    fab.style.right = '18px';
    fab.classList.add('visible');
  }
  function hideFab() {
    fab.classList.remove('visible');
    fab.classList.remove('absolute');
  }

  function refreshFabPosition() {
    // noop for fixed-mode; kept for compatibility
  }

  if (!menuSection) {
    // If no menu section on the page, show FAB only on card-menu.html
    if (window.location.pathname.split('/').pop().toLowerCase() === 'card-menu.html') setFabFixed();
    return;
  }

  // IntersectionObserver to show FAB when menu visible and switch to absolute when contact visible
  const io = new IntersectionObserver((entries) => {
    // we'll track states
    let menuVisible = false;
    let contactVisible = false;
    entries.forEach(entry => {
      if (entry.target.id === 'menu') {
        menuVisible = entry.isIntersecting || menuVisible;
      }
      if (entry.target.id === 'contact') {
        contactVisible = entry.isIntersecting || contactVisible;
      }
    });

    // Show FAB while either menu or contact is visible (stay visible until end of contact)
    if (menuVisible || contactVisible) {
      setFabFixed();
    } else {
      hideFab();
    }
  }, { root: null, threshold: 0.15 });

  if (menuSection) io.observe(menuSection);
  if (contactSection) io.observe(contactSection);

  // fallback: if IntersectionObserver not supported, show fab on card-menu page
  if (!('IntersectionObserver' in window)) {
    if (window.location.pathname.split('/').pop().toLowerCase() === 'card-menu.html') setFabFixed();
  }

  // keep positioned correctly if user resizes or scrolls while in absolute mode
  window.addEventListener('scroll', refreshFabPosition);
  window.addEventListener('resize', refreshFabPosition);

  // Keyboard support for FAB: Enter/Space activates link; Escape hides tooltip if present
  fab.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      window.open(fab.href, '_blank', 'noopener');
    }
    if (e.key === 'Escape') {
      try { if (bsTooltip) bsTooltip.hide(); } catch (err) {}
    }
  });

  // Ensure Bootstrap toasts and modals have ARIA attributes if present
  document.addEventListener('DOMContentLoaded', () => {
    try {
      const toastEl = document.getElementById('cartToast');
      if (toastEl) {
        toastEl.setAttribute('role', 'status');
        toastEl.setAttribute('aria-live', 'polite');
        toastEl.setAttribute('aria-atomic', 'true');
      }
      const miniModalEl = document.getElementById('miniCartModal');
      if (miniModalEl) {
        miniModalEl.setAttribute('aria-hidden', 'true');
      }
    } catch (e) {}
  });
})();
