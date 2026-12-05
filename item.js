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
    }, 180);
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
        if (preloaderTextEl) preloaderTextEl.textContent = `Loading background animation... ${pct}%`;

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

  // Populate Item Details + More Like This
  const items = window.MENU_ITEMS || [];
  const params = new URLSearchParams(window.location.search);
  const itemId = params.get('id');
  const item = items.find((entry) => entry.id === itemId) || items[0];

  const cartCountEl = document.getElementById('cart-count');
  let cartCount = parseInt(localStorage.getItem('gold_crisp_cart_count') || '0', 10) || 0;
  if (cartCountEl) cartCountEl.textContent = String(cartCount);

  if (item) {
    document.title = `${item.name} — Gold & Crisp`;

    const badgeEl = document.getElementById('detail-badge');
    badgeEl.textContent = item.badge;
    badgeEl.className = `badge ${item.badgeClass}`;

    document.getElementById('detail-prep').textContent = `⏱ ${item.prepTime}`;
    document.getElementById('detail-cal').textContent = `🔥 ${item.calories}`;
    document.getElementById('detail-title').textContent = item.name;
    document.getElementById('detail-rating').innerHTML = `★ ${item.rating} <span>(${item.reviews} reviews)</span>`;
    document.getElementById('detail-full-desc').textContent = item.fullDesc;

    const visualEl = document.getElementById('detail-visual');
    if (item.image) {
      visualEl.innerHTML = `<img src="${item.image}" alt="${item.name}" class="detail-visual__img" />`;
    } else {
      visualEl.innerHTML = `<span class="detail-visual__emoji">${item.emoji}</span>`;
    }

    const highlightsEl = document.getElementById('detail-highlights');
    highlightsEl.innerHTML = item.highlights
      .map((tag) => `<span class="highlight-chip">✓ ${tag}</span>`)
      .join('');

    const addonsEl = document.getElementById('detail-addons');
    addonsEl.innerHTML = item.addons
      .map(
        (addon) => `
          <label class="toggle-row">
            <span>${addon.label}${addon.price > 0 ? ` (+$${addon.price.toFixed(2)})` : ''}</span>
            <input type="checkbox" class="addon-toggle" data-addon-price="${addon.price}" ${addon.checked ? 'checked' : ''} />
            <span class="switch"></span>
          </label>
        `
      )
      .join('');

    let sizeAdd = 0;
    let qty = 1;

    const unitPriceEl = document.getElementById('detail-unit-price');
    const totalEl = document.getElementById('detail-total');
    const qtyValueEl = document.getElementById('qty-value');
    const sizePills = Array.from(document.querySelectorAll('.size-pill'));
    const addonToggles = Array.from(addonsEl.querySelectorAll('.addon-toggle'));

    function updatePrice() {
      let addonSum = 0;
      addonToggles.forEach((toggle) => {
        if (toggle.checked) {
          addonSum += parseFloat(toggle.dataset.addonPrice || '0');
        }
      });
      const unit = item.price + sizeAdd + addonSum;
      const total = unit * qty;
      unitPriceEl.textContent = `$ ${unit.toFixed(2)}`;
      totalEl.textContent = `$ ${total.toFixed(2)}`;
    }

    sizePills.forEach((pill) => {
      pill.addEventListener('click', () => {
        sizePills.forEach((p) => p.classList.remove('is-active'));
        pill.classList.add('is-active');
        sizeAdd = parseFloat(pill.dataset.sizeAdd || '0');
        updatePrice();
      });
    });

    addonToggles.forEach((toggle) => {
      toggle.addEventListener('change', updatePrice);
    });

    document.getElementById('qty-minus').addEventListener('click', () => {
      if (qty > 1) {
        qty -= 1;
        qtyValueEl.textContent = String(qty);
        updatePrice();
      }
    });

    document.getElementById('qty-plus').addEventListener('click', () => {
      qty += 1;
      qtyValueEl.textContent = String(qty);
      updatePrice();
    });

    document.getElementById('add-to-cart-btn').addEventListener('click', () => {
      cartCount += qty;
      localStorage.setItem('gold_crisp_cart_count', String(cartCount));
      if (cartCountEl) cartCountEl.textContent = String(cartCount);
      showToast(`Added ${qty}x ${item.name} to your cart!`);
    });

    updatePrice();

    // Render all other dishes in "More Like This"
    const relatedGrid = document.getElementById('related-grid');
    const otherItems = items.filter((entry) => entry.id !== item.id);
    relatedGrid.innerHTML = otherItems
      .map((other, idx) => {
        const delayClass = idx % 3 === 0 ? '' : idx % 3 === 1 ? 'float-delay-1' : 'float-delay-2';
        const visualMarkup = other.image
          ? `<div class="food-card__media float-item ${delayClass}"><img src="${other.image}" alt="${other.name}" loading="lazy" /></div>`
          : `<div class="food-card__art float-item ${delayClass}">${other.emoji}</div>`;

        return `
          <article class="food-card glass-card">
            <div class="food-card__top">
              <span class="badge ${other.badgeClass}">${other.badge}</span>
              <span class="meta-rating">★ ${other.rating}</span>
            </div>
            ${visualMarkup}
            <h3>${other.name}</h3>
            <p class="food-card__desc">${other.shortDesc}</p>
            <div class="food-card__bottom">
              <span class="price">$ ${other.price.toFixed(2)}</span>
              <a href="item.html?id=${other.id}" class="add-circle add-circle--link" aria-label="View details for ${other.name}">+</a>
            </div>
          </article>
        `;
      })
      .join('');
  }

  [document.getElementById('cart-pill'), document.getElementById('dock-cart-btn')].forEach((btn) => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      showToast(cartCount > 0 ? `You have ${cartCount} item(s) in your cart.` : 'Your cart is empty — add some crispy food!');
    });
  });

  window.addEventListener('resize', resizeCanvas, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });

  preloadFrames();
})();
