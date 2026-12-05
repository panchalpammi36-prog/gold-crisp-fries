(() => {
  const FRAME_COUNT = 165;
  const FRAME_DIR = 'animation frame';

  const canvas = document.getElementById('frame-canvas');
  const ctx = canvas.getContext('2d', { alpha: false });
  const frameCounterEl = document.getElementById('frame-counter');
  const progressBarEl = document.getElementById('scroll-progress-bar');

  const preloaderEl = document.getElementById('preloader');
  const preloaderBarEl = document.getElementById('preloader-bar');
  const preloaderTextEl = document.getElementById('preloader-text');
  const toastEl = document.getElementById('toast');

  const images = new Array(FRAME_COUNT);
  let loadedCount = 0;
  let targetFrame = 0;
  let currentFrame = 0;
  let lastDrawnIndex = -1;
  let toastTimer = null;

  function frameSrc(index) {
    const padded = String(index + 1).padStart(3, '0');
    return `${FRAME_DIR}/ezgif-frame-${padded}.jpg`;
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    lastDrawnIndex = -1;
    drawFrame(Math.round(currentFrame));
  }

  function drawFrame(index) {
    const clamped = Math.max(0, Math.min(FRAME_COUNT - 1, index));
    const img = images[clamped];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, vw, vh);

    // Full-screen cover scaling so animation fills entire background
    const scale = Math.max(vw / img.naturalWidth, vh / img.naturalHeight);
    const drawW = img.naturalWidth * scale;
    const drawH = img.naturalHeight * scale;
    const x = (vw - drawW) * 0.5;
    const y = (vh - drawH) * 0.5;

    ctx.drawImage(img, x, y, drawW, drawH);

    if (frameCounterEl) {
      frameCounterEl.textContent = `FRAME ${String(clamped + 1).padStart(3, '0')} / ${FRAME_COUNT}`;
    }
  }

  function getGlobalScrollProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollable <= 0) return 0;
    return Math.max(0, Math.min(1, window.scrollY / scrollable));
  }

  function onScroll() {
    const progress = getGlobalScrollProgress();
    targetFrame = progress * (FRAME_COUNT - 1);
    if (progressBarEl) {
      progressBarEl.style.width = `${progress * 100}%`;
    }
  }

  function tick() {
    currentFrame += (targetFrame - currentFrame) * 0.16;
    if (Math.abs(targetFrame - currentFrame) < 0.05) {
      currentFrame = targetFrame;
    }

    const frameIndex = Math.round(currentFrame);
    if (frameIndex !== lastDrawnIndex) {
      drawFrame(frameIndex);
      lastDrawnIndex = frameIndex;
    }

    requestAnimationFrame(tick);
  }

  function finishPreload() {
    resizeCanvas();
    onScroll();
    requestAnimationFrame(tick);
    setTimeout(() => {
      preloaderEl.classList.add('is-hidden');
    }, 220);
  }

  function preloadFrames() {
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.decoding = 'async';
      img.src = frameSrc(i);

      const handleSettled = () => {
        loadedCount += 1;
        const pct = Math.round((loadedCount / FRAME_COUNT) * 100);
        if (preloaderBarEl) preloaderBarEl.style.width = `${pct}%`;
        if (preloaderTextEl) preloaderTextEl.textContent = `Preparing animation... ${pct}%`;

        if (loadedCount === 1) {
          resizeCanvas();
        }
        if (loadedCount === FRAME_COUNT) {
          finishPreload();
        }
      };

      img.addEventListener('load', handleSettled, { once: true });
      img.addEventListener('error', handleSettled, { once: true });
      images[i] = img;
    }
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2500);
  }

  // Interactive Glassmorphism Food UI
  const searchInput = document.getElementById('search-input');
  const catPills = Array.from(document.querySelectorAll('.cat-pill'));
  const foodCards = Array.from(document.querySelectorAll('.food-card'));
  const resetFilterBtn = document.getElementById('reset-filter');

  let activeCategory = 'all';

  function filterMenu() {
    const query = (searchInput?.value || '').trim().toLowerCase();
    foodCards.forEach((card) => {
      const cat = card.dataset.category || '';
      const name = (card.dataset.name || '').toLowerCase();
      const matchesCat = activeCategory === 'all' || cat === activeCategory;
      const matchesQuery = !query || name.includes(query);
      card.classList.toggle('is-hidden', !(matchesCat && matchesQuery));
    });
  }

  catPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      catPills.forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      activeCategory = pill.dataset.category || 'all';
      filterMenu();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', filterMenu);
  }

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener('click', () => {
      activeCategory = 'all';
      if (searchInput) searchInput.value = '';
      catPills.forEach((p) => p.classList.toggle('is-active', p.dataset.category === 'all'));
      filterMenu();
    });
  }

  // Favorites
  document.querySelectorAll('.fav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const liked = btn.classList.toggle('is-liked');
      btn.textContent = liked ? '♥' : '♡';
    });
  });

  // Customize Panel & Cart
  const customTitleEl = document.getElementById('custom-title');
  const customDescEl = document.getElementById('custom-desc');
  const customUnitPriceEl = document.getElementById('custom-unit-price');
  const customTotalEl = document.getElementById('custom-total');
  const sizePills = Array.from(document.querySelectorAll('.size-pill'));
  const addonToggles = Array.from(document.querySelectorAll('.addon-toggle'));
  const qtyMinusBtn = document.getElementById('qty-minus');
  const qtyPlusBtn = document.getElementById('qty-plus');
  const qtyValueEl = document.getElementById('qty-value');
  const addToCartBtn = document.getElementById('add-to-cart-btn');
  const cartCountEl = document.getElementById('cart-count');
  const cartPillBtn = document.getElementById('cart-pill');
  const dockCartBtn = document.getElementById('dock-cart-btn');

  let basePrice = 5.49;
  let sizeAdd = 0;
  let qty = 1;
  let cartCount = parseInt(localStorage.getItem('gold_crisp_cart_count') || '0', 10) || 0;
  if (cartCountEl) cartCountEl.textContent = String(cartCount);

  function updateCustomPrice() {
    let addonSum = 0;
    addonToggles.forEach((toggle) => {
      if (toggle.checked) {
        addonSum += parseFloat(toggle.dataset.addonPrice || '0');
      }
    });
    const unit = basePrice + sizeAdd + addonSum;
    const total = unit * qty;
    if (customUnitPriceEl) customUnitPriceEl.textContent = `$ ${unit.toFixed(2)}`;
    if (customTotalEl) customTotalEl.textContent = `$ ${total.toFixed(2)}`;
  }

  sizePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      sizePills.forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      sizeAdd = parseFloat(pill.dataset.sizeAdd || '0');
      updateCustomPrice();
    });
  });

  addonToggles.forEach((toggle) => {
    toggle.addEventListener('change', updateCustomPrice);
  });

  if (qtyMinusBtn) {
    qtyMinusBtn.addEventListener('click', () => {
      if (qty > 1) {
        qty -= 1;
        qtyValueEl.textContent = String(qty);
        updateCustomPrice();
      }
    });
  }

  if (qtyPlusBtn) {
    qtyPlusBtn.addEventListener('click', () => {
      qty += 1;
      qtyValueEl.textContent = String(qty);
      updateCustomPrice();
    });
  }

  // Clicking "+" on any menu card loads it into Customize & adds 1 to cart
  foodCards.forEach((card) => {
    const addBtn = card.querySelector('.add-circle');
    if (!addBtn) return;
    addBtn.addEventListener('click', () => {
      const name = card.dataset.name || 'Golden Fries';
      const price = parseFloat(card.dataset.price || '4.49');
      const desc = card.querySelector('.food-card__desc')?.textContent || '';

      basePrice = price;
      if (customTitleEl) customTitleEl.textContent = name;
      if (customDescEl) customDescEl.textContent = desc;
      updateCustomPrice();

      cartCount += 1;
      if (cartCountEl) cartCountEl.textContent = String(cartCount);
      showToast(`Added ${name} to cart!`);
    });
  });

  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
      cartCount += qty;
      localStorage.setItem('gold_crisp_cart_count', String(cartCount));
      if (cartCountEl) cartCountEl.textContent = String(cartCount);
      const itemName = customTitleEl?.textContent || 'Custom Fries';
      showToast(`Added ${qty}x ${itemName} to your cart!`);
    });
  }

  [cartPillBtn, dockCartBtn].forEach((btn) => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      showToast(cartCount > 0 ? `You have ${cartCount} item(s) in your cart.` : 'Your cart is empty — add some crispy fries!');
    });
  });

  window.addEventListener('resize', resizeCanvas, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });

  updateCustomPrice();
  preloadFrames();
})();
