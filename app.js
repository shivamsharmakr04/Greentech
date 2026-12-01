/* ==========================================================================
   GreenTech Technologies and Service — Interactive Application Logic
   ========================================================================== */

(() => {
  'use strict';

  const OWNER_EMAIL = 'shivamsharmakr04@gmail.com';
  const OWNER_PHONE_WA = '919771050501';
  const OWNER_PHONE_DISPLAY = '+91 97710 50501';

  /* ------------------------------------------------------------------------
     1. Product Catalog Data (all using verified local assets)
     ------------------------------------------------------------------------ */
  const PRODUCTS = [
    {
      id: 'edible-cups',
      name: 'Edible Tea & Coffee Cups',
      selectValue: 'Edible Tea & Coffee Cup',
      category: 'edible',
      tag: 'EDIBLE SERVEWARE',
      shortDesc:
        'Serve masala chai, espresso, filter coffee, or tasting pours in crisp edible cups—available in spiral-ribbed, smooth matte, and waffle styles.',
      fullDesc:
        'A signature conversation-starter for cafés, caterers, and events. Customers enjoy their beverage and can eat the cup afterward, subject to ingredients, allergen guidance, and holding-time specs provided during quotation.',
      images: [
        'assets/edible-cups-1.jpeg',
        'assets/edible-cups-2.jpeg',
        'assets/edible-cups-3.jpeg',
        'assets/stacked-cups.jpeg'
      ],
      highlights: ['4+ Real Styles', 'Hot & Cold Pours', 'Stackable Bulk Packing', 'Sample Kits Available'],
      variants: ['Spiral-Ribbed Cups', 'Smooth Matte Cups', 'Waffle Classic Trio', 'Assorted Sample Pack']
    },
    {
      id: 'cold-aluminium-cup',
      name: 'Cold-Activated Aluminium Cup',
      selectValue: 'Cold-Activated Aluminium Cup',
      category: 'drinkware',
      tag: 'BEVERAGE INNOVATION',
      shortDesc:
        'Sleek brushed & matte-finish aluminium beverage cups designed for chilled drinks, café promos, and custom branded events.',
      fullDesc:
        'A modern reusable beverage concept built for chilled coffees, mocktails, and promotional launches. Ask us about colour-shift activation options, capacity sizes, finish choices, and custom brand printing.',
      images: ['assets/cold-activated-cup.jpg'],
      highlights: ['Chilled Drink Focus', 'Reusable Concept', 'Custom Branding Ready', 'Sleek Café Aesthetic'],
      variants: ['Brushed Silver Finish', 'Forest Green Matte', 'Mixed Custom Branded']
    },
    {
      id: 'biodegradable-plates',
      name: 'Biodegradable Plates',
      selectValue: 'Biodegradable Plate',
      category: 'packaging',
      tag: 'RESPONSIBLE FOOD SERVICE',
      shortDesc:
        'Sturdy natural-fiber serving plates ideal for cafés, catering counters, food stalls, takeaway meals, and corporate events.',
      fullDesc:
        'Practical everyday food-service plates crafted for warm and cold servings without flimsy bending. Reach out to confirm plate diameters, compartment styles, material specs, and carton quantities.',
      images: ['assets/biodegradable-plates.jpg'],
      highlights: ['Multiple Diameters', 'Sturdy Everyday Hold', 'Event & Café Ready', 'Bulk Carton Supply'],
      variants: ['Round Dinner Plate', 'Snack / Dessert Plate', 'Compartment Meal Tray']
    },
    {
      id: 'biodegradable-bags',
      name: 'Biodegradable Packing Bags',
      selectValue: 'Biodegradable Packing Bag',
      category: 'packaging',
      tag: 'PACKAGING SOLUTIONS',
      shortDesc:
        'Clean, reliable carry and takeaway packing bags for retail stores, bakeries, grocery delivery, and quick-service outlets.',
      fullDesc:
        'Upgrade your takeaway and retail handover experience with sizes tailored to groceries, beverage carriers, and gift boxes. Share your target dimensions, thickness, and logo print count for a fast quote.',
      images: ['assets/biodegradable-bags.jpg'],
      highlights: ['Custom Print Options', 'Kraft & Matte Styles', 'Retail & Takeaway Sizes', 'Consistent Supply'],
      variants: ['Unbleached Kraft Handle Bag', 'Matte Off-White Carry Bag', 'Custom Printed Retail Pack']
    },
    {
      id: 'website-design',
      name: 'Website Design & Development',
      selectValue: 'Website Design & Development',
      category: 'digital',
      tag: 'DIGITAL GROWTH',
      shortDesc:
        'Fast, mobile-friendly websites for cafés, restaurants, and local brands—complete with menus, photo galleries, and Gmail/WhatsApp enquiry forms.',
      fullDesc:
        'Turn local searches into footfall and orders. We build responsive business websites inspired by our live Gather & Grain and Mocha House demos, customized to your brand palette, menu, and customer flow.',
      images: ['assets/website-design.jpg'],
      highlights: ['100% Mobile Responsive', 'Menu & Gallery Sections', 'Direct Gmail/WhatsApp Forms', 'Live Demos Available'],
      variants: ['Starter Café Website', 'Product Showcase + Quote Site', 'Custom Business Website']
    },
    {
      id: 'steel-ice-cubes',
      name: 'Stainless Steel Reusable Ice Cubes',
      selectValue: 'Stainless Steel Reusable Ice Cube',
      category: 'drinkware',
      tag: 'REUSABLE ACCESSORY',
      shortDesc:
        'Polished reusable metal chilling cubes that cool specialty beverages without melting and diluting flavour.',
      fullDesc:
        'Designed for iced coffee, craft mocktails, and hospitality lounges seeking zero-dilution presentation. Confirm food-grade steel specs, core filling details, tray packaging, and care instructions with us before ordering.',
      images: ['assets/steel-ice-cubes.jpg'],
      highlights: ['Zero Drink Dilution', 'Reusable Chilling', 'Tray & Tongs Sets', 'Hospitality Gifting'],
      variants: ['6-Cube Tray + Tongs Set', 'Bulk Hospitality Pack', 'Custom Branded Gift Box']
    }
  ];

  const HERO_SLIDES = [
    {
      img: 'assets/edible-cups-3.jpeg',
      tag: 'WAFFLE EDITION',
      title: 'Waffle Edible Cup Trio',
      desc: 'Crisp multi-size serving cups for espresso, chai & tasting pours',
      productId: 'edible-cups'
    },
    {
      img: 'assets/edible-cups-1.jpeg',
      tag: 'SPIRAL-RIBBED',
      title: 'Spiral-Ribbed Tea Cups',
      desc: 'Textured grip geometry built for hot beverages & memorable service',
      productId: 'edible-cups'
    },
    {
      img: 'assets/edible-cups-2.jpeg',
      tag: 'SMOOTH MATTE',
      title: 'Smooth Matte Finish Cups',
      desc: 'Minimalist warm-tone edible cups for dessert & café counters',
      productId: 'edible-cups'
    },
    {
      img: 'assets/stacked-cups.jpeg',
      tag: 'BULK READY',
      title: 'Nestable & Easy to Store',
      desc: 'Compact vertical stacking saves counter and pantry space',
      productId: 'edible-cups'
    }
  ];

  const EDIBLE_STAGES = [
    {
      img: 'assets/edible-cups-1.jpeg',
      badge: 'Real Product Photo · Spiral-Ribbed',
      desc: 'Our spiral-ribbed edible cups pair crisp texture with sturdy pouring geometry—ideal for hot masala chai, espresso, filter coffee, and dessert tastings. Customers enjoy the beverage and the cup too, subject to ingredient & specification confirmation.'
    },
    {
      img: 'assets/edible-cups-2.jpeg',
      badge: 'Real Product Photo · Smooth Matte',
      desc: 'Prefer a clean, understated presentation? Our smooth-walled edible cups offer an artisanal stoneware-like silhouette suited for boutique coffee bars, gelato shots, and tasting flights.'
    },
    {
      img: 'assets/edible-cups-3.jpeg',
      badge: 'Real Product Photo · Waffle Trio',
      desc: 'Classic cross-hatched waffle cups available across compact tasting and regular serving capacities—delivering unmistakable crunch and visual appeal right at the table.'
    },
    {
      img: 'assets/stacked-cups.jpeg',
      badge: 'Real Product Photo · Stackable Bulk',
      desc: 'Engineered for practical café workflows: clean nesting lets your staff store dozens of cups cleanly on shelves without wasting valuable counter space.'
    }
  ];

  const WEB_SAMPLES = {
    gather: {
      tag: 'CAFÉ EXPERIENCE #1',
      title: 'Gather & Grain — Café Website',
      url: 'https://cafe-eosin-two.vercel.app/',
      desc: 'A warm, responsive café website featuring menu discovery, visual photo gallery, story sections, location details, and direct table/order enquiry calls-to-action.',
      features: [
        '✓ Mobile-first responsive layout',
        '✓ Interactive menu & gallery showcase',
        '✓ Direct WhatsApp & Gmail enquiry hooks',
        '✓ Warm editorial hospitality palette'
      ]
    },
    mocha: {
      tag: 'CAFÉ EXPERIENCE #2',
      title: 'Mocha House — Coffee Website',
      url: 'https://coffee-six-gules.vercel.app/',
      desc: 'A modern specialty coffee shop experience featuring product and roast browsing, taste discovery, photo gallery, and an owner-facing demo section.',
      features: [
        '✓ Interactive drink & roast showcase',
        '✓ Taste-note & menu filtering UX',
        '✓ Gallery & owner demo layout',
        '✓ Crisp desktop-to-mobile adaptability'
      ]
    }
  };

  /* ------------------------------------------------------------------------
     2. State & Helpers
     ------------------------------------------------------------------------ */
  let activeCategory = 'all';
  let searchQuery = '';
  let heroSlideIdx = 0;
  let heroTimer = null;
  let activeModalProduct = null;
  let selectedModalQty = '500 units';
  let activeSiteKey = 'gather';
  let lastSubmittedPayload = null;

  const basket = loadBasket();

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function loadBasket() {
    try {
      const raw = localStorage.getItem('greentech_quote_basket');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveBasket() {
    try {
      localStorage.setItem('greentech_quote_basket', JSON.stringify(basket));
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }

  function showToast(msg) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add('show'));
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => { toast.hidden = true; }, 260);
    }, 2600);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------------------
     3. Scroll Progress, Navbar State & Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  function initScrollEffects() {
    const progressEl = $('#scrollProgress');
    const navbar = $('#navbar');

    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      if (progressEl) progressEl.style.width = `${pct}%`;
      if (navbar) navbar.classList.toggle('scrolled', scrollTop > 20);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // IntersectionObserver for smooth scroll-reveal
    const revealEls = $$('.reveal');
    const revealVisibleInViewport = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      revealEls.forEach((el) => {
        if (el.classList.contains('visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh + 40) {
          el.classList.add('visible');
        }
      });
    };

    if ('IntersectionObserver' in window) {
      const revealObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              revealObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.02, rootMargin: '0px 0px -10px 0px' }
      );
      revealEls.forEach((el) => revealObs.observe(el));
      window.addEventListener('hashchange', () => setTimeout(revealVisibleInViewport, 80));
      window.addEventListener('scroll', revealVisibleInViewport, { passive: true });
      revealVisibleInViewport();
    } else {
      revealEls.forEach((el) => el.classList.add('visible'));
    }

    // Active nav section highlighting
    const navLinks = $$('.nav-links a[data-nav]');
    const sections = navLinks
      .map((a) => document.getElementById(a.dataset.nav))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      const navObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === id));
            }
          });
        },
        { rootMargin: '-38% 0px -52% 0px' }
      );
      sections.forEach((sec) => navObs.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     4. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileDrawer() {
    const toggle = $('#menuToggle');
    const drawer = $('#mobileDrawer');
    const backdrop = $('#drawerBackdrop');
    const closeBtn = $('#closeDrawerBtn');

    if (!toggle || !drawer || !backdrop) return;

    const openDrawer = () => {
      backdrop.hidden = false;
      requestAnimationFrame(() => {
        backdrop.classList.add('open');
        drawer.classList.add('open');
      });
      drawer.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    };

    const closeDrawer = () => {
      backdrop.classList.remove('open');
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      setTimeout(() => {
        if (!drawer.classList.contains('open')) backdrop.hidden = true;
      }, 300);
    };

    toggle.addEventListener('click', openDrawer);
    closeBtn?.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);
    $$('.drawer-links a, #drawerQuoteLink').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
    $('#drawerBasketBtn')?.addEventListener('click', () => {
      closeDrawer();
      setTimeout(openBasketDrawer, 180);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer();
    });
  }

  /* ------------------------------------------------------------------------
     5. Hero Interactive Showcase & 3D Pointer Tilt
     ------------------------------------------------------------------------ */
  function initHeroStage() {
    const imgEl = $('#heroPreviewImg');
    const tagEl = $('#heroSlideTag');
    const titleEl = $('#heroSlideTitle');
    const descEl = $('#heroSlideDesc');
    const thumbBtns = $$('.hero-thumb');
    const tiltCard = $('#heroTiltCard');
    const stage = $('#heroStage');

    if (!imgEl || !thumbBtns.length) return;

    let slideSwapTimer = null;
    const setHeroSlide = (idx) => {
      heroSlideIdx = (idx + HERO_SLIDES.length) % HERO_SLIDES.length;
      const slide = HERO_SLIDES[heroSlideIdx];
      clearTimeout(slideSwapTimer);
      imgEl.style.opacity = '0.35';
      slideSwapTimer = setTimeout(() => {
        imgEl.src = slide.img;
        imgEl.alt = slide.title;
        imgEl.style.opacity = '1';
      }, 130);
      if (tagEl) tagEl.textContent = slide.tag;
      if (titleEl) titleEl.textContent = slide.title;
      if (descEl) descEl.textContent = slide.desc;
      thumbBtns.forEach((btn, i) => btn.classList.toggle('active', i === heroSlideIdx));
    };

    thumbBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setHeroSlide(Number(btn.dataset.heroSlide));
        restartHeroAutoplay();
      });
    });

    const startHeroAutoplay = () => {
      clearInterval(heroTimer);
      heroTimer = setInterval(() => setHeroSlide(heroSlideIdx + 1), 4500);
    };

    const restartHeroAutoplay = () => {
      clearInterval(heroTimer);
      startHeroAutoplay();
    };

    stage?.addEventListener('mouseenter', () => clearInterval(heroTimer));
    stage?.addEventListener('mouseleave', startHeroAutoplay);
    startHeroAutoplay();

    // Subtle 3D perspective tilt on desktop pointer move
    if (tiltCard && window.matchMedia('(pointer: fine)').matches) {
      tiltCard.addEventListener('mousemove', (e) => {
        const rect = tiltCard.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        tiltCard.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
      });
      tiltCard.addEventListener('mouseleave', () => {
        tiltCard.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
      });
    }

    $('#heroQuickViewBtn')?.addEventListener('click', () => {
      const slide = HERO_SLIDES[heroSlideIdx];
      openProductModal(slide.productId);
    });
  }

  /* ------------------------------------------------------------------------
     6. Product Catalog Rendering, Filtering & Search
     ------------------------------------------------------------------------ */
  function renderProducts() {
    const grid = $('#productsGrid');
    const emptyEl = $('#emptyCatalog');
    if (!grid) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = PRODUCTS.filter((p) => {
      const matchCat = activeCategory === 'all' || p.category === activeCategory;
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q) ||
        p.variants.some((v) => v.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });

    if (!filtered.length) {
      grid.innerHTML = '';
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;

    grid.innerHTML = filtered
      .map((p) => {
        const inBasket = basket.some((item) => item.id === p.id);
        const photoPill =
          p.images.length > 1
            ? `<span class="photo-count-pill">📷 ${p.images.length} real photos</span>`
            : `<span class="photo-count-pill">${escapeHtml(p.variants.length)} options</span>`;

        return `
          <article class="product-card" data-product-id="${escapeHtml(p.id)}">
            <div class="product-media">
              <img src="${escapeHtml(p.images[0])}" alt="${escapeHtml(p.name)}" loading="lazy">
              <div class="media-overlay-actions">
                ${photoPill}
                <button type="button" class="quick-view-btn" data-quick-view="${escapeHtml(p.id)}">Quick View ↗</button>
              </div>
            </div>
            <div class="product-body">
              <span class="tag">${escapeHtml(p.tag)}</span>
              <h3>${escapeHtml(p.name)}</h3>
              <p>${escapeHtml(p.shortDesc)}</p>
              <div class="product-footer">
                <button type="button" class="btn-card-add ${inBasket ? 'in-basket' : ''}" data-add-basket="${escapeHtml(p.id)}">
                  ${inBasket ? '✓ In Quote Basket' : '+ Add to Quote'}
                </button>
                <a href="#contact" class="btn-card-enquire" data-product="${escapeHtml(p.selectValue)}">Enquire →</a>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function initCatalogControls() {
    const filterPills = $$('.filter-pill');
    const searchInput = $('#productSearch');
    const clearSearchBtn = $('#clearSearchBtn');
    const resetBtn = $('#resetCatalogBtn');
    const grid = $('#productsGrid');

    filterPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        activeCategory = pill.dataset.filter;
        filterPills.forEach((b) => {
          const active = b === pill;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderProducts();
      });
    });

    searchInput?.addEventListener('input', () => {
      searchQuery = searchInput.value;
      if (clearSearchBtn) clearSearchBtn.hidden = !searchQuery;
      renderProducts();
    });

    clearSearchBtn?.addEventListener('click', () => {
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      clearSearchBtn.hidden = true;
      renderProducts();
    });

    resetBtn?.addEventListener('click', () => {
      activeCategory = 'all';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      if (clearSearchBtn) clearSearchBtn.hidden = true;
      filterPills.forEach((b) => {
        const isAll = b.dataset.filter === 'all';
        b.classList.toggle('active', isAll);
        b.setAttribute('aria-selected', String(isAll));
      });
      renderProducts();
    });

    // Event delegation for product cards
    grid?.addEventListener('click', (e) => {
      const qvBtn = e.target.closest('[data-quick-view]');
      if (qvBtn) {
        openProductModal(qvBtn.dataset.quickView);
        return;
      }
      const addBtn = e.target.closest('[data-add-basket]');
      if (addBtn) {
        const prod = PRODUCTS.find((p) => p.id === addBtn.dataset.addBasket);
        if (prod) toggleBasketItem(prod, prod.variants[0], '500 units');
        return;
      }
      const enqLink = e.target.closest('[data-product]');
      if (enqLink) {
        preselectInterest(enqLink.dataset.product);
      }
    });

    renderProducts();
  }

  /* ------------------------------------------------------------------------
     7. Quick-View Modal & Business Card Modal
     ------------------------------------------------------------------------ */
  const hideTimers = new WeakMap();

  function cancelPendingHide(el) {
    if (!el) return;
    const t = hideTimers.get(el);
    if (t) {
      clearTimeout(t);
      hideTimers.delete(el);
    }
  }

  function scheduleHide(el, delayMs, guardClass) {
    if (!el) return;
    cancelPendingHide(el);
    const t = setTimeout(() => {
      hideTimers.delete(el);
      if (!guardClass || !el.classList.contains(guardClass)) {
        el.hidden = true;
      }
    }, delayMs);
    hideTimers.set(el, t);
  }

  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    activeModalProduct = product;

    const modal = $('#productModal');
    const cardModal = $('#cardModal');
    const basketDrawer = $('#basketDrawer');
    const backdrop = $('#modalBackdrop');
    const mainImg = $('#modalMainImg');
    const thumbsEl = $('#modalThumbs');
    const tagEl = $('#modalTag');
    const titleEl = $('#modalTitle');
    const descEl = $('#modalDesc');
    const hlEl = $('#modalHighlights');
    const varSelect = $('#modalVariant');

    if (!modal || !backdrop) return;

    [cardModal, basketDrawer].forEach((other) => {
      if (other && !other.hidden) {
        other.classList.remove('open');
        scheduleHide(other, 240, 'open');
      }
    });

    selectedModalQty = '500 units';
    $$('#modalQtyChips .qty-chip').forEach((c) => {
      c.classList.toggle('active', c.dataset.qty === selectedModalQty);
    });

    mainImg.src = product.images[0];
    mainImg.alt = product.name;
    tagEl.textContent = product.tag;
    titleEl.textContent = product.name;
    descEl.textContent = product.fullDesc;

    hlEl.innerHTML = product.highlights.map((h) => `<span>✓ ${escapeHtml(h)}</span>`).join('');
    varSelect.innerHTML = product.variants.map((v) => `<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`).join('');

    thumbsEl.innerHTML =
      product.images.length > 1
        ? product.images
            .map(
              (src, idx) =>
                `<button type="button" class="modal-thumb-btn ${idx === 0 ? 'active' : ''}" data-modal-img="${escapeHtml(src)}"><img src="${escapeHtml(src)}" alt=""></button>`
            )
            .join('')
        : '';

    cancelPendingHide(backdrop);
    cancelPendingHide(modal);
    backdrop.hidden = false;
    modal.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add('open');
      modal.classList.add('open');
    });
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    const modal = $('#productModal');
    const cardModal = $('#cardModal');
    const backdrop = $('#modalBackdrop');
    const basketDrawer = $('#basketDrawer');

    [modal, cardModal].forEach((m) => {
      if (m && !m.hidden) {
        m.classList.remove('open');
        scheduleHide(m, 240, 'open');
      }
    });
    if (basketDrawer && (basketDrawer.classList.contains('open') || !basketDrawer.hidden)) {
      basketDrawer.classList.remove('open');
      scheduleHide(basketDrawer, 300, 'open');
    }
    if (backdrop && !backdrop.hidden) {
      backdrop.classList.remove('open');
      scheduleHide(backdrop, 260, 'open');
    }
    document.body.style.overflow = '';
  }

  function initModals() {
    $('#closeModalBtn')?.addEventListener('click', closeAllModals);
    $('#closeCardModalBtn')?.addEventListener('click', closeAllModals);
    $('#modalBackdrop')?.addEventListener('click', closeAllModals);

    $('#modalThumbs')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-modal-img]');
      if (!btn) return;
      $('#modalMainImg').src = btn.dataset.modalImg;
      $$('.modal-thumb-btn').forEach((b) => b.classList.toggle('active', b === btn));
    });

    $$('#modalQtyChips .qty-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        selectedModalQty = chip.dataset.qty;
        $$('#modalQtyChips .qty-chip').forEach((c) => c.classList.toggle('active', c === chip));
      });
    });

    $('#modalAddBasketBtn')?.addEventListener('click', () => {
      if (!activeModalProduct) return;
      const variant = $('#modalVariant')?.value || activeModalProduct.variants[0];
      addToBasket(activeModalProduct, variant, selectedModalQty);
      closeAllModals();
      openBasketDrawer();
    });

    $('#modalDirectQuoteBtn')?.addEventListener('click', () => {
      if (!activeModalProduct) return;
      const variant = $('#modalVariant')?.value || activeModalProduct.variants[0];
      preselectInterest(activeModalProduct.selectValue);
      const qtyInput = $('#quantity');
      if (qtyInput && (!qtyInput.value.trim() || qtyInput.dataset.autofilled === 'true')) {
        qtyInput.value = `${selectedModalQty} (${variant})`;
        qtyInput.dataset.autofilled = 'true';
      }
      closeAllModals();
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });

    const openCardModal = () => {
      const cardModal = $('#cardModal');
      const backdrop = $('#modalBackdrop');
      if (!cardModal || !backdrop) return;
      cancelPendingHide(backdrop);
      cancelPendingHide(cardModal);
      backdrop.hidden = false;
      cardModal.hidden = false;
      requestAnimationFrame(() => {
        backdrop.classList.add('open');
        cardModal.classList.add('open');
      });
      document.body.style.overflow = 'hidden';
    };

    $('#openCardModalBtn')?.addEventListener('click', openCardModal);
    $('#previewCardImgBtn')?.addEventListener('click', openCardModal);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllModals();
    });
  }

  /* ------------------------------------------------------------------------
     8. Quote Basket Drawer
     ------------------------------------------------------------------------ */
  function addToBasket(product, variant, qtyLabel) {
    const existing = basket.find((item) => item.id === product.id);
    if (existing) {
      existing.variant = variant;
      existing.qty = qtyLabel;
      showToast(`Updated ${product.name} in Quote Basket`);
    } else {
      basket.push({
        id: product.id,
        name: product.name,
        selectValue: product.selectValue,
        image: product.images[0],
        variant,
        qty: qtyLabel
      });
      showToast(`Added ${product.name} to Quote Basket`);
    }
    saveBasket();
    syncBasketUI();
  }

  function toggleBasketItem(product, variant, qtyLabel) {
    const idx = basket.findIndex((i) => i.id === product.id);
    if (idx >= 0) {
      basket.splice(idx, 1);
      showToast(`Removed ${product.name} from Quote Basket`);
    } else {
      basket.push({
        id: product.id,
        name: product.name,
        selectValue: product.selectValue,
        image: product.images[0],
        variant,
        qty: qtyLabel
      });
      showToast(`Added ${product.name} to Quote Basket`);
    }
    saveBasket();
    syncBasketUI();
  }

  function syncBasketUI() {
    const count = basket.length;
    ['#basketCount', '#drawerBasketCount', '#mobileBasketCount'].forEach((sel) => {
      const el = $(sel);
      if (el) {
        el.textContent = String(count);
        el.classList.add('bump');
        setTimeout(() => el.classList.remove('bump'), 250);
      }
    });

    // Update product card add buttons
    renderProducts();

    // Update basket drawer list
    const container = $('#basketItemsContainer');
    if (container) {
      if (!count) {
        container.innerHTML = `<div class="basket-empty">Your Quote Basket is currently empty.<br>Click <strong>+ Add to Quote</strong> on any product card to bundle multiple items into one Gmail enquiry.</div>`;
      } else {
        container.innerHTML = basket
          .map(
            (item, idx) => `
            <div class="basket-item">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}">
              <div>
                <strong>${escapeHtml(item.name)}</strong>
                <small>${escapeHtml(item.variant)} · ${escapeHtml(item.qty)}</small>
              </div>
              <button type="button" class="basket-remove" data-remove-idx="${idx}" aria-label="Remove ${escapeHtml(item.name)}">✕</button>
            </div>
          `
          )
          .join('');
      }
    }

    // Update basket summary inside contact form
    const summaryBox = $('#formBasketSummary');
    const chipsBox = $('#fbsChips');
    const fbsCount = $('#fbsCount');
    if (summaryBox && chipsBox && fbsCount) {
      summaryBox.hidden = count === 0;
      fbsCount.textContent = String(count);
      chipsBox.innerHTML = basket
        .map((i) => `<span class="fbs-chip">${escapeHtml(i.name)} (${escapeHtml(i.qty)})</span>`)
        .join('');
    }
  }

  function openBasketDrawer() {
    const drawer = $('#basketDrawer');
    const backdrop = $('#modalBackdrop');
    if (!drawer || !backdrop) return;
    cancelPendingHide(backdrop);
    cancelPendingHide(drawer);
    backdrop.hidden = false;
    drawer.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add('open');
      drawer.classList.add('open');
    });
    document.body.style.overflow = 'hidden';
  }

  function initBasketDrawer() {
    $('#openBasketBtn')?.addEventListener('click', openBasketDrawer);
    $('#mobileBasketBtn')?.addEventListener('click', openBasketDrawer);
    $('#closeBasketBtn')?.addEventListener('click', closeAllModals);

    $('#basketItemsContainer')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-remove-idx]');
      if (!btn) return;
      basket.splice(Number(btn.dataset.removeIdx), 1);
      saveBasket();
      syncBasketUI();
    });

    $('#clearBasketBtn')?.addEventListener('click', () => {
      basket.length = 0;
      saveBasket();
      syncBasketUI();
      showToast('Quote Basket cleared');
    });

    $('#proceedToGmailBtn')?.addEventListener('click', () => {
      if (basket.length === 1) {
        preselectInterest(basket[0].selectValue);
      } else if (basket.length > 1) {
        preselectInterest('Multiple products');
      } else {
        showToast('Basket is empty — choose a product in the form below');
      }
      closeAllModals();
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      $('#name')?.focus();
    });

    $('#editBasketFromForm')?.addEventListener('click', openBasketDrawer);

    syncBasketUI();
  }

  /* ------------------------------------------------------------------------
     9. Edible Cups Multi-Finish Showcase
     ------------------------------------------------------------------------ */
  function initEdibleShowcase() {
    const stageImg = $('#edibleStageImg');
    const stageBadge = $('#edibleStageBadge');
    const stageDesc = $('#edibleStageDesc');
    const thumbs = $$('.sc-thumb');

    if (!stageImg || !thumbs.length) return;

    let edibleSwapTimer = null;
    thumbs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.sc);
        const data = EDIBLE_STAGES[idx];
        if (!data) return;

        clearTimeout(edibleSwapTimer);
        stageImg.style.opacity = '0.35';
        edibleSwapTimer = setTimeout(() => {
          stageImg.src = data.img;
          stageImg.style.opacity = '1';
        }, 120);
        if (stageBadge) stageBadge.textContent = data.badge;
        if (stageDesc) stageDesc.textContent = data.desc;
        thumbs.forEach((t) => t.classList.toggle('active', t === btn));
      });
    });

    $('#edibleAddQuoteBtn')?.addEventListener('click', () => {
      const edible = PRODUCTS.find((p) => p.id === 'edible-cups');
      if (edible) addToBasket(edible, 'Assorted Edible Cups', '500 units');
    });

    $$('[data-product]').forEach((el) => {
      el.addEventListener('click', () => preselectInterest(el.dataset.product));
    });
  }

  /* ------------------------------------------------------------------------
     10. Eco-Impact & Plastic-Savings Calculator
     ------------------------------------------------------------------------ */
  function initImpactCalculator() {
    const dailyInput = $('#dailyVolume');
    const daysInput = $('#monthlyDays');
    const dailyOut = $('#dailyVolumeOut');
    const daysOut = $('#monthlyDaysOut');
    const monthlyStat = $('#monthlyItemsStat');
    const yearlyStat = $('#yearlyItemsStat');
    const packStat = $('#packEstStat');
    const meterFill = $('#impactMeterFill');
    const tierLabel = $('#impactTierLabel');
    const presetBtns = $$('.preset-chip');
    const checkInputs = $$('.check-pill input');

    if (!dailyInput || !daysInput) return;

    const updateCalc = () => {
      const daily = Number(dailyInput.value);
      const days = Number(daysInput.value);
      const monthly = daily * days;
      const yearly = monthly * 12;
      const cartons = Math.max(1, Math.round(yearly / 600));

      if (dailyOut) dailyOut.textContent = `${daily.toLocaleString('en-IN')} items / day`;
      if (daysOut) daysOut.textContent = `${days} days`;
      if (monthlyStat) monthlyStat.textContent = monthly.toLocaleString('en-IN');
      if (yearlyStat) yearlyStat.textContent = yearly.toLocaleString('en-IN');
      if (packStat) packStat.textContent = `~${cartons.toLocaleString('en-IN')}`;

      const pct = Math.min(100, Math.max(12, Math.round((yearly / 600000) * 100)));
      if (meterFill) meterFill.style.width = `${pct}%`;

      if (tierLabel) {
        if (yearly >= 250000) tierLabel.textContent = 'Enterprise Scale Impact';
        else if (yearly >= 80000) tierLabel.textContent = 'High-Volume Hospitality';
        else tierLabel.textContent = 'Boutique Eco Partner';
      }
    };

    dailyInput.addEventListener('input', () => {
      presetBtns.forEach((b) => b.classList.remove('active'));
      updateCalc();
    });

    daysInput.addEventListener('input', () => {
      presetBtns.forEach((b) => b.classList.remove('active'));
      updateCalc();
    });

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        dailyInput.value = btn.dataset.daily;
        daysInput.value = btn.dataset.days;
        presetBtns.forEach((b) => b.classList.toggle('active', b === btn));
        updateCalc();
      });
    });

    $('#applyImpactToQuoteBtn')?.addEventListener('click', () => {
      const daily = Number(dailyInput.value);
      const days = Number(daysInput.value);
      const monthly = daily * days;
      const checked = checkInputs.filter((c) => c.checked).map((c) => c.value);

      if (checked.length === 1) preselectInterest(checked[0]);
      else preselectInterest('Multiple products');

      const qtyField = $('#quantity');
      if (qtyField) {
        qtyField.value = `~${monthly.toLocaleString('en-IN')} items / month (${daily}/day)`;
        qtyField.dataset.autofilled = 'true';
      }

      const msgField = $('#message');
      if (msgField && (!msgField.value.trim() || msgField.dataset.autofilled === 'true')) {
        const list = checked.length ? checked.join(', ') : 'Sustainable serveware';
        msgField.value = `Looking to replace approx. ${monthly.toLocaleString('en-IN')} single-use items/month (${daily}/day × ${days} days). Interested in: ${list}. Please share specs, samples, and bulk quotation.`;
        msgField.dataset.autofilled = 'true';
        msgField.classList.remove('invalid');
        const msgErr = $('#err-message');
        if (msgErr) msgErr.textContent = '';
      }

      showToast('Impact estimate applied to Gmail quote form');
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });

    updateCalc();
  }

  /* ------------------------------------------------------------------------
     11. Website Design Studio & Device Previewer
     ------------------------------------------------------------------------ */
  function initWebStudio() {
    const siteTabs = $$('.site-tab');
    const deviceBtns = $$('.device-btn');
    const deviceFrame = $('#deviceFrame');
    const iframe = $('#webPreviewIframe');
    const fallback = $('#iframeFallback');
    const urlDisplay = $('#previewUrlDisplay');
    const openLink = $('#previewOpenLink');
    const studioTag = $('#studioSiteTag');
    const studioTitle = $('#studioSiteTitle');
    const studioDesc = $('#studioSiteDesc');
    const studioFeatures = $('#studioSiteFeatures');
    const studioLiveBtn = $('#studioLiveBtn');
    const fallbackTitle = $('#fallbackTitle');
    const fallbackDesc = $('#fallbackDesc');
    const fallbackOpenBtn = $('#fallbackOpenBtn');

    if (!deviceFrame || !iframe) return;

    const loadSite = (key) => {
      activeSiteKey = key;
      const site = WEB_SAMPLES[key];
      if (!site) return;

      const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
      if (fallback) fallback.hidden = !offline;
      if (!offline) iframe.src = site.url;
      if (urlDisplay) urlDisplay.textContent = site.url;
      if (openLink) openLink.href = site.url;
      if (studioTag) studioTag.textContent = site.tag;
      if (studioTitle) studioTitle.textContent = site.title;
      if (studioDesc) studioDesc.textContent = site.desc;
      if (studioLiveBtn) studioLiveBtn.href = site.url;
      if (fallbackTitle) fallbackTitle.textContent = site.title;
      if (fallbackDesc) fallbackDesc.textContent = site.desc;
      if (fallbackOpenBtn) fallbackOpenBtn.href = site.url;
      if (studioFeatures) {
        studioFeatures.innerHTML = site.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('');
      }
    };

    iframe.addEventListener('error', () => {
      if (fallback) fallback.hidden = false;
    });

    window.addEventListener('offline', () => {
      if (fallback) fallback.hidden = false;
    });
    window.addEventListener('online', () => {
      if (fallback) fallback.hidden = true;
      loadSite(activeSiteKey);
    });

    if (typeof navigator !== 'undefined' && navigator.onLine === false && fallback) {
      fallback.hidden = false;
    }

    siteTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        siteTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        loadSite(tab.dataset.site);
      });
    });

    deviceBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        deviceBtns.forEach((b) => b.classList.toggle('active', b === btn));
        deviceFrame.classList.remove('desktop', 'tablet', 'mobile');
        deviceFrame.classList.add(btn.dataset.device);
      });
    });

    $('#requestWebBtn')?.addEventListener('click', () => {
      const site = WEB_SAMPLES[activeSiteKey];
      preselectInterest('Website Design & Development');
      const msg = $('#message');
      if (msg && site) {
        msg.value = `Interested in a custom website similar to "${site.title}" (${site.url}) for my business. Please share timeline and pricing details.`;
        msg.dataset.autofilled = 'true';
        msg.classList.remove('invalid');
        const msgErr = $('#err-message');
        if (msgErr) msgErr.textContent = '';
      }
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     12. FAQ Accordion, Clipboard Copy & vCard (.vcf) Contact Download
     ------------------------------------------------------------------------ */
  function initFaqAndUtilities() {
    $$('.faq-q').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const answer = item?.querySelector('.faq-a');
        if (!item || !answer) return;

        const isOpen = item.classList.contains('open');
        // Close others cleanly
        $$('.faq-item.open').forEach((other) => {
          if (other !== item) {
            other.classList.remove('open');
            other.querySelector('.faq-q')?.setAttribute('aria-expanded', 'false');
            const oa = other.querySelector('.faq-a');
            if (oa) oa.style.maxHeight = null;
          }
        });

        item.classList.toggle('open', !isOpen);
        btn.setAttribute('aria-expanded', String(!isOpen));
        answer.style.maxHeight = !isOpen ? `${answer.scrollHeight}px` : null;
      });
    });

    // Copy phone/email chips
    $$('.copy-chip').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const val = btn.dataset.copy;
        try {
          await navigator.clipboard.writeText(val);
          const orig = btn.textContent;
          btn.textContent = 'Copied!';
          showToast(`Copied ${val}`);
          setTimeout(() => { btn.textContent = orig; }, 1600);
        } catch {
          showToast(val);
        }
      });
    });

    // Download vCard (.vcf) for Shivam Kumar
    const downloadVcard = () => {
      const vcf = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        'N:Kumar;Shivam;;;',
        'FN:Shivam Kumar - GreenTech Technologies and Service',
        'ORG:GreenTech Technologies and Service',
        'TITLE:Founder & Proprietor',
        `TEL;TYPE=CELL,VOICE:${OWNER_PHONE_DISPLAY}`,
        `EMAIL;TYPE=PREF,INTERNET:${OWNER_EMAIL}`,
        'ADR;TYPE=WORK:;;Dehradun;Uttarakhand;;248197;India',
        'NOTE:Edible cups, biodegradable food-service products, reusable accessories & business websites.',
        'END:VCARD'
      ].join('\r\n');

      const blob = new Blob([vcf], { type: 'text/vcard;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Shivam-Kumar-GreenTech.vcf';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('Saved Shivam Kumar contact card (.vcf)');
    };

    $('#downloadVcardBtn')?.addEventListener('click', downloadVcard);
    $('#modalDownloadVcardBtn')?.addEventListener('click', downloadVcard);
  }

  /* ------------------------------------------------------------------------
     13. Contact Form & Reliable Gmail Delivery (+ Fallbacks)
     ------------------------------------------------------------------------ */
  function preselectInterest(value) {
    const select = $('#interest');
    if (!select) return;
    const match = Array.from(select.options).find((o) => o.value === value || o.textContent === value);
    if (match) {
      select.value = match.value;
      select.classList.remove('invalid');
      const err = $('#err-interest');
      if (err) err.textContent = '';
    }
  }

  function buildFormattedSummary(data) {
    const basketText = basket.length
      ? basket.map((i, idx) => `${idx + 1}. ${i.name} — ${i.variant} (${i.qty})`).join('\n')
      : 'None added (see Primary Product)';

    return [
      `Hello Shivam (GreenTech),`,
      ``,
      `New Business Enquiry [Ref: ${data.refId}]`,
      `----------------------------------------`,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone / WhatsApp: ${data.phone}`,
      `Business / Café: ${data.business || 'Not specified'}`,
      `Primary Interest: ${data.interest}`,
      `Estimated Quantity / Scope: ${data.quantity || 'Not specified'}`,
      `Preferred Reply Method: ${data.replyChannel}`,
      ``,
      `Quote Basket Items:`,
      basketText,
      ``,
      `Message:`,
      data.message
    ].join('\n');
  }

  function buildGmailComposeUrl(data) {
    const subject = `[GreenTech Enquiry ${data.refId}] ${data.interest} — ${data.name}`;
    const body = buildFormattedSummary(data);
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(OWNER_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function buildMailtoUrl(data) {
    const subject = `[GreenTech Enquiry ${data.refId}] ${data.interest} — ${data.name}`;
    const body = buildFormattedSummary(data);
    return `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function buildWhatsappUrl(data) {
    return `https://wa.me/${OWNER_PHONE_WA}?text=${encodeURIComponent(buildFormattedSummary(data))}`;
  }

  function collectFormData() {
    const getVal = (id) => ($(id)?.value || '').trim();
    const channelEl = $('input[name="replyChannel"]:checked');
    const refId = `GT-${Math.floor(1000 + Math.random() * 9000)}`;
    return {
      refId,
      name: getVal('#name'),
      email: getVal('#email'),
      phone: getVal('#phone'),
      business: getVal('#business'),
      interest: getVal('#interest'),
      quantity: getVal('#quantity'),
      replyChannel: channelEl ? channelEl.value : 'Gmail / Email',
      message: getVal('#message')
    };
  }

  function validateForm(data) {
    let valid = true;
    const setErr = (id, msg) => {
      const input = $(`#${id}`);
      const err = $(`#err-${id}`);
      if (input) input.classList.toggle('invalid', Boolean(msg));
      if (err) err.textContent = msg || '';
      if (msg) valid = false;
    };

    setErr('name', data.name.length < 2 ? 'Please enter your full name.' : '');
    setErr(
      'email',
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)
        ? 'Please enter a valid email address so we can reply in Gmail.'
        : ''
    );
    setErr(
      'phone',
      data.phone.replace(/\D/g, '').length < 8 ? 'Please enter a valid mobile or WhatsApp number.' : ''
    );
    setErr('interest', !data.interest ? 'Please select a product or service.' : '');
    setErr('message', data.message.length < 5 ? 'Please tell us briefly what you need.' : '');

    return valid;
  }

  function showFormFallbackStatus(data, reasonText) {
    const statusBox = $('#formStatus');
    if (!statusBox) return;
    const gmailUrl = buildGmailComposeUrl(data);
    const mailtoUrl = buildMailtoUrl(data);
    const waUrl = buildWhatsappUrl(data);

    statusBox.className = 'form-status warn';
    statusBox.hidden = false;
    statusBox.innerHTML = `
      <strong>Almost there!</strong> ${escapeHtml(reasonText)}
      <div class="fallback-actions">
        <a href="${escapeHtml(gmailUrl)}" target="_blank" rel="noopener" class="btn btn-primary">Open Pre-Filled in Gmail ↗</a>
        <a href="${escapeHtml(mailtoUrl)}" class="btn btn-soft">Open Email App ↗</a>
        <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener" class="btn btn-soft">Send via WhatsApp ↗</a>
        <button type="button" class="btn btn-soft" id="copyFallbackMsgBtn">Copy Enquiry Text</button>
      </div>
    `;

    $('#copyFallbackMsgBtn')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(buildFormattedSummary(data));
        showToast('Enquiry copied to clipboard');
      } catch {
        showToast('Please use the Gmail button above');
      }
    });
  }

  function submitHiddenRelayForm(payload) {
    const hiddenForm = $('#gtHiddenEmailForm');
    if (!hiddenForm) return false;
    hiddenForm.innerHTML = '';
    Object.entries(payload).forEach(([key, val]) => {
      const inp = document.createElement('input');
      inp.type = 'hidden';
      inp.name = key;
      inp.value = String(val ?? '');
      hiddenForm.appendChild(inp);
    });
    hiddenForm.submit();
    return true;
  }

  function showSuccessConfirmation(data, emailPillText, emailWarn, waOpened) {
    const form = $('#enquiryForm');
    const successCard = $('#submitSuccessCard');
    const emailPill = $('#emailDeliveryPill');
    const waPill = $('#waDeliveryPill');
    const successText = $('#successMsgText');

    if (form) form.hidden = true;
    if (!successCard) return;

    successCard.hidden = false;
    $('#successRefId').textContent = data.refId;
    $('#openGmailComposeAfter').href = buildGmailComposeUrl(data);

    if (successText) {
      successText.innerHTML = `Your enquiry (${escapeHtml(data.refId)}) has been processed for <strong>${escapeHtml(OWNER_EMAIL)}</strong>${waOpened ? ` and opened in <strong>WhatsApp (${escapeHtml(OWNER_PHONE_DISPLAY)})</strong>` : ''}.`;
    }

    if (emailPill) {
      emailPill.textContent = emailPillText;
      emailPill.className = emailWarn ? 'dpill warn' : 'dpill';
    }
    if (waPill) {
      waPill.textContent = waOpened ? '💬 WhatsApp: Opened' : '💬 WhatsApp: Ready below';
      waPill.className = 'dpill';
    }
  }

  function initContactForm() {
    const form = $('#enquiryForm');
    const submitBtn = $('#submitGmailBtn');
    const btnLabel = submitBtn?.querySelector('.btn-label');
    const btnSpinner = submitBtn?.querySelector('.btn-spinner');
    const statusBox = $('#formStatus');
    const successCard = $('#submitSuccessCard');
    const alsoWaCheckbox = $('#alsoOpenWhatsapp');

    if (!form) return;

    const syncSubmitBtnText = () => {
      if (!btnLabel) return;
      btnLabel.textContent = alsoWaCheckbox?.checked
        ? 'Send to Email & WhatsApp ↗'
        : 'Send Message to Gmail';
    };

    alsoWaCheckbox?.addEventListener('change', syncSubmitBtnText);
    syncSubmitBtnText();

    // Clear invalid highlight on typing/selection and mark manual edits
    ['name', 'email', 'phone', 'interest', 'message'].forEach((id) => {
      const el = $(`#${id}`);
      if (!el) return;
      const clearFieldState = () => {
        el.classList.remove('invalid');
        const err = $(`#err-${id}`);
        if (err) err.textContent = '';
        if (id === 'message') delete el.dataset.autofilled;
      };
      el.addEventListener('input', clearFieldState);
      if (el.tagName === 'SELECT') el.addEventListener('change', clearFieldState);
    });
    $('#quantity')?.addEventListener('input', (e) => {
      delete e.currentTarget.dataset.autofilled;
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (statusBox) statusBox.hidden = true;

      const data = collectFormData();
      if (!validateForm(data)) {
        const firstInvalid = form.querySelector('.invalid');
        firstInvalid?.focus();
        showToast('Please check the highlighted form fields');
        return;
      }

      lastSubmittedPayload = data;
      const shouldOpenWa = Boolean(alsoWaCheckbox?.checked);

      // CRITICAL: Open WhatsApp synchronously in the click/submit gesture so popup blockers do not block it
      let waOpened = false;
      if (shouldOpenWa) {
        const waWin = window.open(buildWhatsappUrl(data), '_blank', 'noopener');
        waOpened = Boolean(waWin);
      }

      const basketSummary = basket.length
        ? basket.map((i) => `${i.name} [${i.variant} - ${i.qty}]`).join(' | ')
        : 'None';

      const payload = {
        _subject: `[GreenTech Enquiry ${data.refId}] ${data.interest} — ${data.name}`,
        _replyto: data.email,
        _template: 'table',
        _captcha: 'false',
        Reference_ID: data.refId,
        Name: data.name,
        Customer_Email: data.email,
        Phone_WhatsApp: data.phone,
        Business_Name: data.business || 'Not specified',
        Primary_Interest: data.interest,
        Estimated_Quantity: data.quantity || 'Not specified',
        Preferred_Reply: data.replyChannel,
        Quote_Basket_Items: basketSummary,
        Message: data.message
      };

      // If opened directly via local file://, submit hidden HTML relay form + show confirmation with 1-click Gmail backup
      if (window.location.protocol === 'file:') {
        submitHiddenRelayForm(payload);
        showSuccessConfirmation(
          data,
          '✉️ Email: Sent via form relay (use Gmail button below if local offline)',
          false,
          waOpened
        );
        showToast(`Enquiry ${data.refId} submitted!`);
        return;
      }

      // Loading state
      if (submitBtn) submitBtn.disabled = true;
      if (btnLabel) btnLabel.textContent = 'Sending to Email...';
      if (btnSpinner) btnSpinner.hidden = false;

      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const fetchTimer = controller ? setTimeout(() => controller.abort(), 8000) : null;

      try {
        const res = await fetch(`https://formsubmit.co/ajax/${OWNER_EMAIL}`, {
          method: 'POST',
          keepalive: true,
          signal: controller?.signal,
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(payload)
        });

        const json = await res.json().catch(() => ({}));

        if (res.ok && (json.success === 'true' || json.success === true)) {
          showSuccessConfirmation(data, '✉️ Email: Delivered to Gmail', false, waOpened);
          showToast(`Enquiry ${data.refId} sent to ${OWNER_EMAIL}!`);
        } else {
          // Trigger standard HTML POST relay (also triggers FormSubmit one-time activation email)
          submitHiddenRelayForm(payload);
          showSuccessConfirmation(
            data,
            '✉️ Email: Relay posted (check Gmail for activation on 1st test)',
            true,
            waOpened
          );
          showToast(`Enquiry ${data.refId} submitted!`);
        }
      } catch {
        submitHiddenRelayForm(payload);
        showFormFallbackStatus(
          data,
          `WhatsApp was ${waOpened ? 'opened' : 'prepared'}. Network prevented background email confirmation—click "Open Pre-Filled in Gmail" to guarantee instant delivery to ${OWNER_EMAIL}.`
        );
      } finally {
        if (fetchTimer) clearTimeout(fetchTimer);
        if (submitBtn) submitBtn.disabled = false;
        syncSubmitBtnText();
        if (btnSpinner) btnSpinner.hidden = true;
      }
    });

    // Alternative WhatsApp-only button
    $('#sendWhatsappAltBtn')?.addEventListener('click', () => {
      const data = collectFormData();
      if (!validateForm(data)) {
        form.querySelector('.invalid')?.focus();
        showToast('Please fill the required details first');
        return;
      }
      lastSubmittedPayload = data;
      window.open(buildWhatsappUrl(data), '_blank', 'noopener');
    });

    $('#alsoWhatsappAfter')?.addEventListener('click', () => {
      if (lastSubmittedPayload) {
        window.open(buildWhatsappUrl(lastSubmittedPayload), '_blank', 'noopener');
      }
    });

    $('#newEnquiryBtn')?.addEventListener('click', () => {
      form.reset();
      ['name', 'email', 'phone', 'interest', 'message'].forEach((id) => {
        $(`#${id}`)?.classList.remove('invalid');
        const err = $(`#err-${id}`);
        if (err) err.textContent = '';
      });
      if ($('#quantity')) delete $('#quantity').dataset.autofilled;
      if ($('#message')) delete $('#message').dataset.autofilled;
      if (alsoWaCheckbox) alsoWaCheckbox.checked = true;
      syncSubmitBtnText();
      form.hidden = false;
      if (successCard) successCard.hidden = true;
      if (statusBox) statusBox.hidden = true;
    });
  }

  /* ------------------------------------------------------------------------
     14. Boot Application
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = $('#currentYear');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initScrollEffects();
    initMobileDrawer();
    initHeroStage();
    initCatalogControls();
    initModals();
    initBasketDrawer();
    initEdibleShowcase();
    initImpactCalculator();
    initWebStudio();
    initFaqAndUtilities();
    initContactForm();
  });
})();
