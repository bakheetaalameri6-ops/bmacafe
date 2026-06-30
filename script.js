// ============================================
// BAKHEETA COFFEE SHOP — Main JavaScript
// Navigation, Menu, Cart, Animations, PWA
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // --- Product Data ---
  const products = [
    // Hot Drinks
    { id: 1,  name: 'Espresso',        emoji: '☕', price: 12, category: 'hot',  desc: 'Bold and intense single shot of pure coffee essence.',           tag: '' },
    { id: 2,  name: 'Double Espresso',  emoji: '☕', price: 16, category: 'hot',  desc: 'Double the intensity, double the energy. Rich crema on top.',     tag: '' },
    { id: 3,  name: 'Cappuccino',       emoji: '☕', price: 18, category: 'hot',  desc: 'Perfect balance of espresso, steamed milk, and velvety foam.',    tag: 'Popular' },
    { id: 4,  name: 'Caffè Latte',      emoji: '🥛', price: 20, category: 'hot',  desc: 'Smooth espresso with creamy steamed milk and light foam.',        tag: '' },
    { id: 5,  name: 'Arabic Coffee',    emoji: '🫖', price: 15, category: 'hot',  desc: 'Traditional gahwa with cardamom and saffron. Served with dates.', tag: 'Signature' },
    { id: 6,  name: 'Turkish Coffee',   emoji: '☕', price: 14, category: 'hot',  desc: 'Finely ground, slowly brewed, rich and aromatic.',                tag: '' },
    { id: 7,  name: 'Hot Chocolate',    emoji: '🍫', price: 18, category: 'hot',  desc: 'Rich Belgian chocolate melted into steamed milk. Pure comfort.',  tag: '' },
    { id: 8,  name: 'Chai Latte',       emoji: '🍵', price: 18, category: 'hot',  desc: 'Spiced black tea with warm milk and a hint of vanilla.',          tag: '' },

    // Cold Drinks
    { id: 9,  name: 'Iced Latte',       emoji: '🧊', price: 22, category: 'cold', desc: 'Chilled espresso with cold milk over ice. Refreshing and smooth.', tag: 'Popular' },
    { id: 10, name: 'Iced Americano',   emoji: '🧊', price: 20, category: 'cold', desc: 'Espresso and cold water over ice. Clean and crisp.',               tag: '' },
    { id: 11, name: 'Caramel Frappuccino', emoji: '🥤', price: 25, category: 'cold', desc: 'Blended coffee with caramel, milk, and whipped cream.',         tag: 'Best Seller' },
    { id: 12, name: 'Cold Brew',        emoji: '🧊', price: 22, category: 'cold', desc: 'Steeped 18 hours for ultra-smooth, low-acid perfection.',           tag: '' },
    { id: 13, name: 'Iced Mocha',       emoji: '🍫', price: 24, category: 'cold', desc: 'Chocolate, espresso, and cold milk. Dessert in a cup.',             tag: '' },
    { id: 14, name: 'Mango Smoothie',   emoji: '🥭', price: 22, category: 'cold', desc: 'Fresh mango blended with yogurt and a touch of honey.',            tag: '' },

    // Food & Pastries
    { id: 15, name: 'Butter Croissant', emoji: '🥐', price: 14, category: 'food', desc: 'Flaky, golden, buttery — baked fresh every morning.',              tag: '' },
    { id: 16, name: 'Chocolate Muffin', emoji: '🧁', price: 12, category: 'food', desc: 'Rich double-chocolate muffin with a gooey center.',                tag: '' },
    { id: 17, name: 'Avocado Toast',    emoji: '🥑', price: 28, category: 'food', desc: 'Smashed avocado on sourdough with chili flakes and feta.',          tag: 'Healthy' },
    { id: 18, name: 'Club Sandwich',    emoji: '🥪', price: 32, category: 'food', desc: 'Triple-layer with grilled chicken, bacon, lettuce, and tomato.',    tag: '' },
    { id: 19, name: 'Cheesecake',       emoji: '🍰', price: 22, category: 'food', desc: 'New York-style creamy cheesecake with berry compote.',              tag: 'Popular' },
    { id: 20, name: 'Açaí Bowl',        emoji: '🫐', price: 30, category: 'food', desc: 'Blended açaí topped with granola, banana, and coconut flakes.',     tag: 'Healthy' },
  ];

  // --- Cart State ---
  let cart = [];

  // --- DOM Elements ---
  const sections         = document.querySelectorAll('.section');
  const navLinks         = document.querySelectorAll('.nav-links a');
  const bottomItems      = document.querySelectorAll('.bottom-nav-item:not(.cart-nav-item)');
  const menuGrid         = document.getElementById('menuGrid');
  const menuTabs         = document.querySelectorAll('.menu-tab');
  const contactForm      = document.getElementById('contactForm');
  const topNav           = document.getElementById('topNav');
  const toastEl          = document.getElementById('toast');

  // Cart DOM Elements
  const cartOverlay      = document.getElementById('cartOverlay');
  const cartDrawer       = document.getElementById('cartDrawer');
  const cartClose        = document.getElementById('cartClose');
  const cartToggleTop    = document.getElementById('cartToggleTop');
  const cartToggleBottom = document.getElementById('cartToggleBottom');
  const cartItemsEl      = document.getElementById('cartItems');
  const cartEmptyEl      = document.getElementById('cartEmpty');
  const cartFooterEl     = document.getElementById('cartFooter');
  const cartSummaryEl    = document.getElementById('cartSummary');
  const cartBadgeTop     = document.getElementById('cartBadgeTop');
  const cartBadgeBottom  = document.getElementById('cartBadgeBottom');
  const cartPromoStrip   = document.getElementById('cartPromoStrip');
  const cartCheckoutBtn  = document.getElementById('cartCheckoutBtn');

  // --- Navigation (SPA Style) ---
  function navigateTo(page) {
    // Update sections
    sections.forEach(s => s.classList.remove('active'));
    const target = document.getElementById(page);
    if (target) {
      target.classList.add('active');
    }

    // Update top nav links
    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.page === page);
    });

    // Update bottom nav
    bottomItems.forEach(item => {
      item.classList.toggle('active', item.dataset.page === page);
    });

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Re-trigger card animations if menu
    if (page === 'menu') {
      reAnimateCards();
    }
  }

  // Navigation Event Listeners
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(link.dataset.page);
    });
  });

  bottomItems.forEach(item => {
    item.addEventListener('click', () => {
      navigateTo(item.dataset.page);
    });
  });

  // Handle elements with data-navigate (including dynamically rendered buttons)
  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-navigate]');
    if (target) {
      closeCart();
      navigateTo(target.dataset.navigate);
    }
  });

  // --- Cart Drawer Toggles ---
  function openCart() {
    cartOverlay.classList.add('active');
    cartDrawer.classList.add('active');
    updateCartUI();
  }

  // Close the cart drawer
  function closeCart() {
    cartOverlay.classList.remove('active');
    cartDrawer.classList.remove('active');
  }

  cartToggleTop.addEventListener('click', openCart);
  if (cartToggleBottom) {
    cartToggleBottom.addEventListener('click', openCart);
  }
  cartClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  // --- Cart Logic (Buy 2 Get 1 Free) ---
  function calculateTotals() {
    // Flatten the cart items
    let flatItems = [];
    cart.forEach(item => {
      for (let i = 0; i < item.quantity; i++) {
        flatItems.push({
          id: item.product.id,
          name: item.product.name,
          price: item.product.price,
          emoji: item.product.emoji
        });
      }
    });

    // Sort by price descending (most expensive first)
    flatItems.sort((a, b) => b.price - a.price);

    let subtotal = 0;
    let discount = 0;

    // Apply "Buy 2 Get 1 Free" — every 3rd item is free (the cheapest ones)
    flatItems.forEach((item, index) => {
      subtotal += item.price;
      if ((index + 1) % 3 === 0) {
        discount += item.price;
        item.isFree = true;
      } else {
        item.isFree = false;
      }
    });

    const total = subtotal - discount;

    return {
      subtotal,
      discount,
      total,
      flatItems
    };
  }

  function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.product.id === productId);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ product, quantity: 1 });
    }

    updateCartUI();
    showToast(`Added ${product.name} to cart! 🛒`);
  }

  function updateQuantity(productId, amount) {
    const item = cart.find(item => item.product.id === productId);
    if (!item) return;

    item.quantity += amount;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      updateCartUI();
    }
  }

  function removeFromCart(productId) {
    const item = cart.find(item => item.product.id === productId);
    cart = cart.filter(item => item.product.id !== productId);
    updateCartUI();
    if (item) {
      showToast(`Removed ${item.product.name} from cart`);
    }
  }

  function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    // Update badges
    cartBadgeTop.textContent = totalCount;
    cartBadgeBottom.textContent = totalCount;
    cartBadgeTop.classList.toggle('hide', totalCount === 0);
    cartBadgeBottom.classList.toggle('hide', totalCount === 0);

    if (cart.length === 0) {
      cartItemsEl.style.display = 'none';
      cartFooterEl.style.display = 'none';
      cartPromoStrip.style.display = 'none';
      cartEmptyEl.style.display = 'flex';
      return;
    }

    cartItemsEl.style.display = 'flex';
    cartFooterEl.style.display = 'block';
    cartPromoStrip.style.display = 'flex';
    cartEmptyEl.style.display = 'none';

    // Calculate totals and promos
    const totals = calculateTotals();

    // Map which individual items are free
    const freeCountsByProduct = {};
    totals.flatItems.forEach(flatItem => {
      if (flatItem.isFree) {
        freeCountsByProduct[flatItem.id] = (freeCountsByProduct[flatItem.id] || 0) + 1;
      }
    });

    // Render items
    cartItemsEl.innerHTML = cart.map(item => {
      const p = item.product;
      const q = item.quantity;
      const freeQty = freeCountsByProduct[p.id] || 0;
      const paidQty = q - freeQty;
      
      const itemSubtotal = paidQty * p.price;
      const originalSubtotal = q * p.price;

      let priceHTML = '';
      if (freeQty > 0) {
        priceHTML = `
          <span class="original-price">${originalSubtotal} AED</span>
          <span>${itemSubtotal} AED</span>
          <span class="free-tag">(${freeQty} Free)</span>
        `;
      } else {
        priceHTML = `<span>${originalSubtotal} AED</span>`;
      }

      return `
        <div class="cart-item">
          <div class="cart-item-emoji">${p.emoji}</div>
          <div class="cart-item-info">
            <h4 class="cart-item-name">${p.name}</h4>
            <div class="cart-item-price">${priceHTML}</div>
          </div>
          <div class="cart-item-actions">
            <div class="qty-selector">
              <button class="qty-btn dec-btn" data-product-id="${p.id}">−</button>
              <span class="qty-val">${q}</span>
              <button class="qty-btn inc-btn" data-product-id="${p.id}">+</button>
            </div>
            <button class="cart-item-remove" data-product-id="${p.id}">Remove</button>
          </div>
        </div>
      `;
    }).join('');

    // Summary rendering
    cartSummaryEl.innerHTML = `
      <div class="summary-row">
        <span>Subtotal</span>
        <span>${totals.subtotal} AED</span>
      </div>
      ${totals.discount > 0 ? `
        <div class="summary-row discount">
          <span>Discount (Buy 2 Get 1 Free)</span>
          <span>-${totals.discount} AED</span>
        </div>
      ` : ''}
      <div class="summary-row total">
        <span>Total</span>
        <span>${totals.total} AED</span>
      </div>
    `;

    // Re-bind click event listeners
    cartItemsEl.querySelectorAll('.inc-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        updateQuantity(parseInt(btn.dataset.productId), 1);
      });
    });

    cartItemsEl.querySelectorAll('.dec-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        updateQuantity(parseInt(btn.dataset.productId), -1);
      });
    });

    cartItemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        removeFromCart(parseInt(btn.dataset.productId));
      });
    });
  }

  // Checkout action
  cartCheckoutBtn.addEventListener('click', () => {
    showToast('Thank you! ☕ Order received. Redirecting to checkout...');
    setTimeout(() => {
      cart = [];
      updateCartUI();
      closeCart();
      showToast('Order successful! 🎉 Enjoy your coffee!');
    }, 2000);
  });

  // --- Menu Rendering ---
  function renderProducts(category = 'all') {
    const filtered = category === 'all'
      ? products
      : products.filter(p => p.category === category);

    menuGrid.innerHTML = filtered.map((product, i) => `
      <div class="product-card" style="animation-delay: ${i * 0.05}s">
        <div class="product-card-top">
          <span class="product-emoji">${product.emoji}</span>
          <span class="product-price">${product.price}<span class="currency"> AED</span></span>
        </div>
        <h4 class="product-name">${product.name}</h4>
        <p class="product-desc">${product.desc}</p>
        <div class="product-footer">
          ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ''}
          <button class="add-to-cart-btn" data-product-id="${product.id}">Add to Cart 🛒</button>
        </div>
      </div>
    `).join('');
  }

  // Initial render
  renderProducts('all');

  // Event delegation for "Add to Cart" in menu grid
  menuGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.add-to-cart-btn');
    if (btn) {
      const productId = parseInt(btn.dataset.productId);
      addToCart(productId);
    }
  });

  // Tab filtering
  menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      menuTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderProducts(tab.dataset.category);
    });
  });

  // Re-animate cards (for navigation)
  function reAnimateCards() {
    const cards = menuGrid.querySelectorAll('.product-card');
    cards.forEach((card, i) => {
      card.style.animation = 'none';
      card.offsetHeight; // force reflow
      card.style.animation = `cardReveal 0.5s ease-out ${i * 0.05}s forwards`;
    });
  }

  // --- Top Nav Scroll Effect ---
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    topNav.classList.toggle('scrolled', scrollY > 30);
    lastScroll = scrollY;
  }, { passive: true });

  // --- Contact Form ---
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Message sent! ☕ We\'ll get back to you soon.');
    contactForm.reset();
  });

  // --- Toast Notification ---
  function showToast(message, duration = 3000) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    setTimeout(() => {
      toastEl.classList.remove('show');
    }, duration);
  }

  // --- PWA: Service Worker Registration ---
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js')
        .then((reg) => {
          console.log('[PWA] Service Worker registered:', reg.scope);
        })
        .catch((err) => {
          console.log('[PWA] Service Worker registration failed:', err);
        });
    });
  }

  // --- PWA: Install Prompt ---
  let deferredPrompt = null;
  const installBanner = document.getElementById('installBanner');
  const installBtn    = document.getElementById('installBtn');
  const installClose  = document.getElementById('installClose');

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    // Show install banner after a short delay
    setTimeout(() => {
      installBanner.classList.add('show');
    }, 3000);
  });

  installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      showToast('Welcome to Bakheeta! ☕🎉');
    }
    deferredPrompt = null;
    installBanner.classList.remove('show');
  });

  installClose.addEventListener('click', () => {
    installBanner.classList.remove('show');
  });

  // Detect if already installed
  window.addEventListener('appinstalled', () => {
    installBanner.classList.remove('show');
    deferredPrompt = null;
    showToast('Bakheeta installed! ☕');
  });

  // --- Keyboard Navigation (Accessibility) ---
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      installBanner.classList.remove('show');
      closeCart();
    }
  });

  // --- Console Branding ---
  console.log(
    '%c☕ Bakheeta Coffee %c Premium Coffee in Abu Dhabi',
    'background: #C8956D; color: #1A0F0A; padding: 6px 12px; border-radius: 4px 0 0 4px; font-weight: bold; font-size: 14px;',
    'background: #2C1A0E; color: #F5E6D3; padding: 6px 12px; border-radius: 0 4px 4px 0; font-size: 14px;'
  );
});
