(() => {
  'use strict';

  const WHATSAPP_NUMBER = '919999999999';
  const BRAND_SHORT = 'Proteen Rich';
  const BAG_STORAGE_KEY = 'proteen_rich_bag_v1';

  const MENU_DATA = {
    'peanut-butter-toast': {
      id: 'peanut-butter-toast',
      name: 'Peanut Butter Toast',
      priceInr: 99,
      badge: 'Toasts',
      tagline: 'Banana, peanut butter & toasted whole wheat bread.',
      description: 'Toasted whole wheat bread layered with creamy peanut butter and fresh banana slices.',
      ingredients: ['Banana', 'Peanut Butter', 'Toasted Whole Wheat Bread'],
    },
    'avocado-toast': {
      id: 'avocado-toast',
      name: 'Avocado Toast',
      priceInr: 149,
      badge: 'Toasts',
      tagline: 'Toasted whole wheat bread with guacamole.',
      description: 'Crisp toasted whole wheat bread generously topped with freshly prepared guacamole.',
      ingredients: ['Toasted Whole Wheat Bread', 'Applied Guacamole'],
      imageBase: '02-avocado-protein-toast',
      alt: 'Toasted whole wheat bread topped with fresh avocado guacamole',
      width: 960,
      height: 717,
    },
    'multigrain-paneer-fusion': {
      id: 'multigrain-paneer-fusion',
      name: 'Multigrain Paneer Fusion',
      priceInr: 149,
      badge: 'Sandwiches · 22g Protein',
      tagline: 'Calories - 370 kcal | 22g protein | 32.5g carbs | 16.5g fat',
      description:
        'Capsicum, tomato, cucumber, onion, paneer, cheese slice, and inhouse bread spread on grilled multigrain bread. Served with inhouse hung curd and chipotle dip.',
      ingredients: ['Paneer & Cheese Slice', 'Multigrain Bread', 'Inhouse Bread Spread', 'Hung Curd & Chipotle Dip'],
      imageBase: '08-grilled-panini-pink-shake',
      alt: 'Grilled Multigrain Paneer Fusion sandwich served with hung curd and chipotle dip',
      width: 768,
      height: 1376,
    },
    'cheese-corn-sandwich': {
      id: 'cheese-corn-sandwich',
      name: 'Cheese Corn Sandwich',
      priceInr: 149,
      badge: 'Sandwiches',
      tagline: 'Sweetcorn, cheese slice & grilled multigrain bread.',
      description: 'Golden grilled multigrain bread packed with juicy sweetcorn and melted cheese slice.',
      ingredients: ['Sweetcorn', 'Cheese Slice', 'Grilled Multigrain Bread'],
    },
    'peanut-chaat-bowl': {
      id: 'peanut-chaat-bowl',
      name: 'Peanut Chaat Bowl',
      priceInr: 139,
      badge: 'Salad Bowls',
      tagline: 'Roasted peanuts, cucumber, onion & tomato.',
      description: 'Crunchy roasted peanuts tossed with fresh cucumber, onion, and tomato.',
      ingredients: ['Roasted Peanuts', 'Cucumber', 'Onion', 'Tomato'],
    },
    'saute-vegetables': {
      id: 'saute-vegetables',
      name: 'Saute Vegetables',
      priceInr: 269,
      badge: 'Salad Bowls',
      tagline: 'Bell peppers, olives, jalapeño & tofu.',
      description:
        'Yellow, green, and red bell peppers, olives, jalapeño, and tofu served with cherry tomato and parsley toppings.',
      ingredients: ['Tri-Color Bell Peppers', 'Tofu', 'Olives & Jalapeño', 'Cherry Tomato & Parsley'],
    },
    'green-luxe-platter': {
      id: 'green-luxe-platter',
      name: 'Green Luxe Platter',
      priceInr: 299,
      badge: 'Salad Bowls · 28g Protein',
      tagline: 'Calories - 540Kcal, P-28g, C-31g, F-32g',
      description:
        'Guacamole, paneer, and saute veggies (onion, capsicum, cucumber, sweetcorn) topped with toasted sesame seeds.',
      ingredients: ['Guacamole', 'Paneer', 'Saute Veggies', 'Sesame Seeds'],
      imageBase: '09-sesame-paneer-guac-bowl',
      alt: 'Green Luxe Platter with guacamole, paneer, saute veggies, and sesame seeds',
      width: 960,
      height: 960,
    },
    'green-pea-tikki-cheese-tacos': {
      id: 'green-pea-tikki-cheese-tacos',
      name: 'Green Pea Tikki Cheese Tacos',
      priceInr: 149,
      badge: 'Tacos · 23g Protein',
      tagline: 'Calories - 430Kcal, P-23g, C-48g, F-12g',
      description:
        'Inhouse green pea tikki, cheese slice, paneer, and fresh veggies folded in inhouse multigrain chapati with high protein dips.',
      ingredients: ['Green Pea Tikki (Inhouse)', 'Paneer & Cheese Slice', 'Multigrain Chapati', 'High Protein Dips'],
    },
    'rajma-tikki-cheese-tacos': {
      id: 'rajma-tikki-cheese-tacos',
      name: 'Rajma Tikki Cheese Tacos',
      priceInr: 199,
      badge: 'Tacos · 22g Protein',
      tagline: 'Calories - 440Kcal, P-22g, C-52g, F-12g',
      description:
        'Inhouse rajma tikki, cheese slice, paneer, and fresh veggies folded in inhouse multigrain chapati with high protein dips.',
      ingredients: ['Rajma Tikki (Inhouse)', 'Paneer & Cheese Slice', 'Multigrain Chapati', 'High Protein Dips'],
    },
    'omega-bulk-blend-m': {
      id: 'omega-bulk-blend-m',
      name: 'Omega Bulk Blend (M)',
      priceInr: 139,
      badge: 'Bulk Shakes · 38g Protein',
      tagline: 'Calories - 860Kcal, P-38g, C-92g, F-42g',
      description:
        'High protein oats, banana, fig, milk, peanut butter, pistachio, and flax & chia seeds.',
      ingredients: ['High Protein Oats', 'Banana & Fig', 'Peanut Butter & Pistachio', 'Flax & Chia Seeds'],
      imageBase: '08-grilled-panini-pink-shake',
      alt: 'Omega Bulk Blend shake',
      width: 768,
      height: 1376,
    },
    'omega-bulk-blend-l': {
      id: 'omega-bulk-blend-l',
      name: 'Omega Bulk Blend (L)',
      priceInr: 169,
      badge: 'Bulk Shakes · 38g Protein',
      tagline: 'Calories - 860Kcal, P-38g, C-92g, F-42g',
      description:
        'Large serve of high protein oats, banana, fig, milk, peanut butter, pistachio, and flax & chia seeds.',
      ingredients: ['High Protein Oats', 'Banana & Fig', 'Peanut Butter & Pistachio', 'Flax & Chia Seeds'],
      imageBase: '08-grilled-panini-pink-shake',
      alt: 'Omega Bulk Blend large shake',
      width: 768,
      height: 1376,
    },
    'power-blend-smoothie-m': {
      id: 'power-blend-smoothie-m',
      name: 'Power Blend Smoothie (M)',
      priceInr: 119,
      badge: 'Bulk Shakes · 33g Protein',
      tagline: 'Calories - 910Kcal, P-33g, C-125g, F-31g',
      description: 'Chana sattu, jaggery, walnuts, yogurt, dates, milk, and chia seeds.',
      ingredients: ['Chana Sattu', 'Jaggery & Dates', 'Walnuts & Yogurt', 'Milk & Chia Seeds'],
    },
    'power-blend-smoothie-l': {
      id: 'power-blend-smoothie-l',
      name: 'Power Blend Smoothie (L)',
      priceInr: 159,
      badge: 'Bulk Shakes · 33g Protein',
      tagline: 'Calories - 910Kcal, P-33g, C-125g, F-31g',
      description: 'Large serve of chana sattu, jaggery, walnuts, yogurt, dates, milk, and chia seeds.',
      ingredients: ['Chana Sattu', 'Jaggery & Dates', 'Walnuts & Yogurt', 'Milk & Chia Seeds'],
    },
    'pineapple-mint-cooler': {
      id: 'pineapple-mint-cooler',
      name: 'Pineapple Mint Cooler',
      priceInr: 179,
      badge: 'Smoothies · 10.5g Protein',
      tagline: 'Calories - 176 kcal | Protein 10.5 g, Carbs: 24–28g, Fat: 2 g',
      description: 'Pineapple, apple, Greek yogurt, honey, pudina leaves, black salt, and chilled water.',
      ingredients: ['Pineapple & Apple', 'Greek Yogurt', 'Honey & Pudina', 'Black Salt'],
    },
    'blue-bliss': {
      id: 'blue-bliss',
      name: 'Blue Bliss',
      priceInr: 239,
      badge: 'Smoothies · 15g Protein',
      tagline: 'Calories - 364Kcal, P-15g, C-45g, F-16g',
      description: 'High protein oats, peanut butter, Greek yogurt, organic blueberries, and chia seeds.',
      ingredients: ['High Protein Oats', 'Peanut Butter', 'Greek Yogurt', 'Organic Blueberries & Chia'],
      imageBase: '06-blueberry-crunch-bowl',
      alt: 'Blue Bliss blueberry Greek yogurt blend',
      width: 896,
      height: 1200,
    },
    'kiwi-dragon-fresh': {
      id: 'kiwi-dragon-fresh',
      name: 'Kiwi Dragon Fresh',
      priceInr: 249,
      badge: 'Smoothies · 11.5g Protein',
      tagline: 'Calories - 219 kcal, Protein 11.5 g, Carbs: 38g, Fat: 2 g',
      description: 'Dragon fruit, kiwi, apple, Greek yogurt, honey, pudina, black salt, and water.',
      ingredients: ['Dragon Fruit & Kiwi', 'Apple', 'Greek Yogurt', 'Honey & Pudina'],
    },
    'pomegranate-berry-blast': {
      id: 'pomegranate-berry-blast',
      name: 'Pomegranate Berry Blast',
      priceInr: 269,
      badge: 'Smoothies · 12g Protein',
      tagline: 'Calories - 220 kcal | Protein 12 g, Carbs: 39g, Fat: 2.5 g',
      description: 'Blueberries, pomegranate, apple, Greek yogurt, honey, pudina, black salt, and chilled water.',
      ingredients: ['Blueberries & Pomegranate', 'Apple', 'Greek Yogurt', 'Honey & Pudina'],
    },
    'paneer-bhurji': {
      id: 'paneer-bhurji',
      name: 'Paneer Bhurji',
      priceInr: 229,
      badge: 'Fit Favourites · 40g Protein',
      tagline: 'Calories - 500Kcal, P-40g, C-23g, F-26g',
      description: 'Onion, tomato, and paneer cooked in olive oil and served with whole wheat bread.',
      ingredients: ['Paneer', 'Onion & Tomato', 'Olive Oil', 'Whole Wheat Bread'],
    },
    'shirataki-noodle': {
      id: 'shirataki-noodle',
      name: 'Shirataki Noodle',
      priceInr: 349,
      badge: 'Fit Favourites · 15g Protein',
      tagline: 'Calories - 360Kcal, P-15g, C-10g, F-28g',
      description:
        'Tofu, shirataki noodles, onion, garlic, peanut butter, olive oil, iceberg lettuce, purple cabbage, and ginger.',
      ingredients: ['Shirataki Noodles', 'Tofu', 'Peanut Butter & Olive Oil', 'Iceberg & Purple Cabbage'],
    },
    'white-sauce-pasta': {
      id: 'white-sauce-pasta',
      name: 'White Sauce Pasta',
      priceInr: 209,
      badge: 'Penne Pasta · 25g Protein',
      tagline: 'Calories - 480Kcal, P-25g, C-60g, F-14g',
      description:
        'Exotic and Indian veggies, white sauce (rice flour and milk), semolina penne pasta, cheese slice, olives, and paneer.',
      ingredients: ['Semolina Penne Pasta', 'Rice Flour White Sauce', 'Paneer & Cheese Slice', 'Exotic Veggies & Olives'],
    },
    'spinach-pasta-low-fat': {
      id: 'spinach-pasta-low-fat',
      name: 'Spinach Pasta (Low Fat)',
      priceInr: 239,
      badge: 'Penne Pasta · 23g Protein',
      tagline: 'Calories - 470Kcal, P-23g, C-49g, F-9g',
      description:
        'Exotic and Indian veggies, inhouse spinach puree, semolina penne pasta, cheese slice, olives, and paneer.',
      ingredients: ['Semolina Penne Pasta', 'Inhouse Spinach Puree', 'Paneer & Cheese Slice', 'Exotic Veggies & Olives'],
    },
    'paneer-rice-bowl': {
      id: 'paneer-rice-bowl',
      name: 'Paneer Rice Bowl',
      priceInr: 229,
      badge: 'Rice Bowls · 30g Protein',
      tagline: 'Calories - 430Kcal, P-30g, C-45g, F-12g',
      description: 'Exotic and Indian veggies, white sauce (rice flour and milk), paneer, and rice.',
      ingredients: ['Paneer', 'Rice', 'Rice Flour White Sauce', 'Exotic & Indian Veggies'],
    },
    'mexican-rice-bowl': {
      id: 'mexican-rice-bowl',
      name: 'Mexican Rice Bowl',
      priceInr: 319,
      badge: '#1 Best Seller · 32g Protein',
      tagline: 'Calories - 550Kcal, P-32g, C-55g, F-18g',
      description:
        'Exotic and Indian veggies, inhouse spinach puree, rice, paneer, inhouse chipotle & high protein dips, ragi chips, and rajma/green pea tikki.',
      ingredients: ['Paneer & Rice', 'Spinach Puree & Ragi Chips', 'Rajma/Green Pea Tikki', 'Chipotle & High Protein Dips'],
      imageBase: '07-mexican-rice-bowl',
      alt: 'Mexican Rice Bowl with paneer, rice, ragi chips, and inhouse chipotle and high protein dips',
      width: 960,
      height: 717,
    },
    'hara-bhara-kebab': {
      id: 'hara-bhara-kebab',
      name: 'Hara Bhara Kebab (6pcs)',
      priceInr: 159,
      badge: 'Wholesome Specials',
      tagline: '6 pieces served with inhouse high protein dips.',
      description: 'Green chilli, spinach, potato, tofu, and cashew served with inhouse high protein dips.',
      ingredients: ['Spinach & Tofu', 'Cashew & Potato', 'Green Chilli', 'High Protein Dips'],
      imageBase: '01-hara-bhara-kebab',
      alt: 'Six green Hara Bhara Kebabs topped with roasted cashews and served with mint chutney',
      width: 960,
      height: 717,
    },
    'moong-daal-paneer-chilla': {
      id: 'moong-daal-paneer-chilla',
      name: 'Moong Daal Paneer Chilla',
      priceInr: 169,
      badge: 'Wholesome Specials · 40g Protein',
      tagline: 'Calories - 500Kcal, P-40g, C-45g, F-12g',
      description: 'Moong daal, paneer, and veggies served with curd and inhouse chipotle dip.',
      ingredients: ['Moong Daal', 'Paneer', 'Fresh Veggies', 'Curd & Chipotle Dip'],
    },
    'honey-chilli-soya-paneer': {
      id: 'honey-chilli-soya-paneer',
      name: 'Honey Chilli Soya Paneer',
      priceInr: 169,
      badge: 'Wholesome Specials · 36g Protein',
      tagline: 'Calories - 350 kcal | Protein 36g | Carbs 35g | Fat 6g',
      description:
        'A delicious combination of soya chunks and paneer-coriander gravy, served with one slice of whole wheat bread.',
      ingredients: ['Soya Chunks', 'Paneer-Coriander Gravy', 'Honey Chilli Glaze', 'Whole Wheat Bread'],
    },
    hummus: {
      id: 'hummus',
      name: 'Hummus',
      priceInr: 179,
      badge: 'Wholesome Specials',
      tagline: 'White chickpea hummus served with 2 falafel tikkis.',
      description: 'Creamy white chickpea hummus with olive oil and red paprika, served with 2 falafel tikkis.',
      ingredients: ['White Chickpea', 'Olive Oil', 'Red Paprika', '2 Falafel Tikkis'],
    },
    roll: {
      id: 'roll',
      name: 'Roll',
      priceInr: 219,
      badge: 'Wholesome Specials · 18g Protein',
      tagline: 'Calories - 489Kcal, P-18g, C-67g, F-14g',
      description:
        '2 beetroot rotis, hara kebab, falafel tikki, cheese slice, tofu, and veggies served with inhouse high protein dips.',
      ingredients: ['2 Beetroot Rotis', 'Hara Kebab & Falafel Tikki', 'Tofu & Cheese Slice', 'High Protein Dips'],
      imageBase: '10-beetroot-pink-wrap',
      alt: 'Beetroot roti roll pieces served with inhouse high protein dips',
      width: 960,
      height: 717,
    },
  };

  function loadBag() {
    try {
      const raw = localStorage.getItem(BAG_STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveBag(bag) {
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
    }
  }

  let bag = loadBag();
  let toastTimer = null;
  let activeDishId = null;

  const toastEl = document.getElementById('toast-status');
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.className = 'toast-pill';
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.textContent = '';
      toastEl.className = 'visually-hidden';
    }, 2600);
  }

  function enableBackdropDismiss(dialog) {
    if (!dialog) return;
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) {
        dialog.close();
      }
    });
  }

  function buildOrderMessage() {
    const header = `Hey ${BRAND_SHORT}! I'd like to place a direct pure-veg order:`;
    const entries = Object.entries(bag).filter(([id, qty]) => MENU_DATA[id] && qty > 0);
    const list =
      entries.length > 0
        ? entries
            .map(([id, qty]) => {
              const dish = MENU_DATA[id];
              return `• ${qty}x ${dish.name} (₹${dish.priceInr * qty})`;
            })
            .join('\n')
        : '• Inquiry about today’s menu & best sellers';

    const subtotal = entries.reduce((sum, [id, qty]) => sum + MENU_DATA[id].priceInr * qty, 0);
    const total = subtotal > 0 ? subtotal + 50 : 0;
    const totalLine = total > 0 ? `\n\nEstimated Total: ₹${total}` : '';
    const noteInput = document.getElementById('bag-note');
    const note = noteInput ? noteInput.value.trim() : '';
    const noteLine = note ? `\nNotes / Timing / Goals: ${note}` : '';
    return `${header}\n\n${list}${totalLine}${noteLine}`;
  }

  function updateBagUI() {
    const entries = Object.entries(bag).filter(([id, qty]) => MENU_DATA[id] && qty > 0);
    const totalItems = entries.reduce((sum, [, qty]) => sum + qty, 0);

    document.querySelectorAll('[data-bag-count]').forEach((el) => {
      el.textContent = String(totalItems);
    });
    document.querySelectorAll('[data-bag-sr-count]').forEach((el) => {
      el.textContent = ` (${totalItems} items in bag)`;
    });

    const container = document.getElementById('bag-items-container');
    const clearBtn = document.getElementById('bag-clear-btn');
    const whatsappLink = document.getElementById('bag-whatsapp-link');

    if (container) {
      container.innerHTML = '';
      if (entries.length === 0) {
        const emptyBox = document.createElement('div');
        emptyBox.style.cssText =
          'padding: 1.5rem; border-radius: var(--radius-md); background: rgba(9, 27, 20, 0.55); border: 1px dashed rgba(246, 243, 236, 0.25);';
        emptyBox.innerHTML =
          '<p style="font-weight: 600; margin-bottom: 0.35rem;">Your bag is currently empty.</p>' +
          '<p style="color: var(--ink-light-muted); font-size: 0.92rem;">Tap &ldquo;Add to Bag&rdquo; on any bowl, wrap, or shake, or message us directly on WhatsApp for today&rsquo;s specials or a nutrition chat.</p>';
        container.appendChild(emptyBox);
      } else {
        const listWrap = document.createElement('div');
        let subtotal = 0;

        for (const [id, qty] of entries) {
          const dish = MENU_DATA[id];
          subtotal += dish.priceInr * qty;

          const row = document.createElement('div');
          row.className = 'bag-item-row';

          const info = document.createElement('div');
          const title = document.createElement('div');
          title.style.fontWeight = '700';
          title.textContent = dish.name;
          const price = document.createElement('div');
          price.style.cssText = 'font-size: 0.82rem; color: var(--ink-light-muted);';
          price.textContent = `₹${dish.priceInr} each`;
          info.append(title, price);

          const controls = document.createElement('div');
          controls.className = 'qty-controls';

          const decBtn = document.createElement('button');
          decBtn.type = 'button';
          decBtn.className = 'qty-btn';
          decBtn.setAttribute('aria-label', `Decrease quantity of ${dish.name}`);
          decBtn.innerHTML =
            '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/></svg>';
          decBtn.addEventListener('click', () => updateBagQty(id, -1));

          const qtyText = document.createElement('span');
          qtyText.className = 'mono-tag';
          qtyText.style.cssText = 'min-width: 1.75rem; text-align: center; font-weight: 700;';
          qtyText.textContent = String(qty);

          const incBtn = document.createElement('button');
          incBtn.type = 'button';
          incBtn.className = 'qty-btn';
          incBtn.setAttribute('aria-label', `Increase quantity of ${dish.name}`);
          incBtn.innerHTML =
            '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>';
          incBtn.addEventListener('click', () => updateBagQty(id, 1));

          controls.append(decBtn, qtyText, incBtn);
          row.append(info, controls);
          listWrap.appendChild(row);
        }

        const total = subtotal > 0 ? subtotal + 50 : 0;
        const totalRow = document.createElement('div');
        totalRow.style.cssText =
          'display: flex; justify-content: space-between; align-items: center; padding-top: 0.85rem; font-weight: 700;';
        totalRow.innerHTML = `<span>Estimated Total</span><span class="mono-tag" style="font-size: 1rem; color: var(--accent-lime);">₹${total}</span>`;
        listWrap.appendChild(totalRow);

        container.appendChild(listWrap);
      }
    }

    if (clearBtn) {
      clearBtn.hidden = entries.length === 0;
    }

    if (whatsappLink) {
      whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildOrderMessage())}`;
    }
  }

  function addToBag(dishId) {
    const dish = MENU_DATA[dishId];
    if (!dish) return;
    bag[dishId] = (bag[dishId] || 0) + 1;
    saveBag(bag);
    updateBagUI();
    showToast(`Added ${dish.name} to your WhatsApp bag`);
  }

  function updateBagQty(dishId, delta) {
    const next = (bag[dishId] || 0) + delta;
    if (next <= 0) {
      delete bag[dishId];
    } else {
      bag[dishId] = next;
    }
    saveBag(bag);
    updateBagUI();
  }

  const mobileNavDialog = document.getElementById('mobile-nav-dialog');
  const openMobileNavBtn = document.getElementById('open-mobile-nav');
  enableBackdropDismiss(mobileNavDialog);
  if (openMobileNavBtn && mobileNavDialog) {
    openMobileNavBtn.addEventListener('click', () => mobileNavDialog.showModal());
    mobileNavDialog.querySelectorAll('[data-close-mobile-nav]').forEach((link) => {
      link.addEventListener('click', () => mobileNavDialog.close());
    });
  }

  const dishModal = document.getElementById('dish-modal');
  enableBackdropDismiss(dishModal);

  function openDishModal(dishId) {
    const dish = MENU_DATA[dishId];
    if (!dish || !dishModal) return;
    activeDishId = dishId;

    document.getElementById('dish-modal-badge').textContent = dish.badge || '100% Pure Veg';
    document.getElementById('dish-modal-title').textContent = dish.name;
    document.getElementById('dish-modal-price').textContent = `₹${dish.priceInr}`;
    document.getElementById('dish-modal-tagline').textContent = dish.tagline;
    document.getElementById('dish-modal-desc').textContent = dish.description;

    const mediaWrap = document.getElementById('dish-modal-media');
    if (dish.imageBase) {
      mediaWrap.hidden = false;
      mediaWrap.innerHTML = `
        <picture>
          <source type="image/avif" srcset="/images/dishes/${dish.imageBase}-480w.avif 480w, /images/dishes/${dish.imageBase}-960w.avif 960w" sizes="(max-width: 700px) 92vw, 660px" />
          <source type="image/webp" srcset="/images/dishes/${dish.imageBase}-480w.webp 480w, /images/dishes/${dish.imageBase}-960w.webp 960w" sizes="(max-width: 700px) 92vw, 660px" />
          <img src="/images/dishes/${dish.imageBase}-960w.jpg" srcset="/images/dishes/${dish.imageBase}-480w.jpg 480w, /images/dishes/${dish.imageBase}-960w.jpg 960w" sizes="(max-width: 700px) 92vw, 660px" alt="${dish.alt}" width="${dish.width}" height="${dish.height}" decoding="async" />
        </picture>
      `;
    } else {
      mediaWrap.hidden = true;
      mediaWrap.innerHTML = '';
    }

    const ingList = document.getElementById('dish-modal-ingredients');
    ingList.innerHTML = '';
    for (const ing of dish.ingredients) {
      const li = document.createElement('li');
      li.style.cssText =
        'background: rgba(246, 243, 236, 0.1); color: var(--ink-light); border: 1px solid rgba(246, 243, 236, 0.15);';
      li.textContent = ing;
      ingList.appendChild(li);
    }

    dishModal.showModal();
  }

  const dishModalAddBtn = document.getElementById('dish-modal-add');
  if (dishModalAddBtn && dishModal) {
    dishModalAddBtn.addEventListener('click', () => {
      if (activeDishId) addToBag(activeDishId);
      dishModal.close();
    });
  }

  const bagDialog = document.getElementById('bag-dialog');
  enableBackdropDismiss(bagDialog);

  document.querySelectorAll('[data-open-bag]').forEach((btn) => {
    btn.addEventListener('click', () => {
      updateBagUI();
      bagDialog?.showModal();
    });
  });

  const bagNoteInput = document.getElementById('bag-note');
  if (bagNoteInput) {
    bagNoteInput.addEventListener('input', () => {
      const whatsappLink = document.getElementById('bag-whatsapp-link');
      if (whatsappLink) {
        whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildOrderMessage())}`;
      }
    });
  }

  const bagClearBtn = document.getElementById('bag-clear-btn');
  if (bagClearBtn) {
    bagClearBtn.addEventListener('click', () => {
      bag = {};
      saveBag(bag);
      updateBagUI();
    });
  }

  const bagCopyBtn = document.getElementById('bag-copy-btn');
  const bagCopyLabel = document.getElementById('bag-copy-label');
  if (bagCopyBtn && bagCopyLabel) {
    bagCopyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(buildOrderMessage());
        bagCopyLabel.textContent = 'Order Text Copied';
        setTimeout(() => {
          bagCopyLabel.textContent = 'Copy Order Message';
        }, 2200);
      } catch {
      }
    });
  }

  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-dish]');
    if (addBtn) {
      addToBag(addBtn.getAttribute('data-add-dish'));
      return;
    }
    const inspectBtn = e.target.closest('[data-inspect-dish]');
    if (inspectBtn) {
      openDishModal(inspectBtn.getAttribute('data-inspect-dish'));
    }
  });

  const heroVideo = document.getElementById('hero-video');
  const videoToggleBtn = document.getElementById('video-toggle-btn');
  if (heroVideo && videoToggleBtn) {
    const pauseIcon = videoToggleBtn.querySelector('[data-icon-pause]');
    const playIcon = videoToggleBtn.querySelector('[data-icon-play]');
    const label = videoToggleBtn.querySelector('[data-video-label]');

    const syncVideoBtn = (paused) => {
      if (pauseIcon) pauseIcon.hidden = paused;
      if (playIcon) playIcon.hidden = !paused;
      if (label) label.textContent = paused ? 'Play video' : 'Pause video';
    };

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      heroVideo.removeAttribute('autoplay');
      heroVideo.pause();
      syncVideoBtn(true);
    }

    videoToggleBtn.addEventListener('click', () => {
      if (heroVideo.paused) {
        void heroVideo.play();
        syncVideoBtn(false);
      } else {
        heroVideo.pause();
        syncVideoBtn(true);
      }
    });
  }

  const marqueeTrack = document.getElementById('marquee-track');
  const tickerToggleBtn = document.getElementById('ticker-toggle-btn');
  if (marqueeTrack && tickerToggleBtn) {
    const pauseIcon = tickerToggleBtn.querySelector('[data-ticker-pause]');
    const playIcon = tickerToggleBtn.querySelector('[data-ticker-play]');
    let paused = false;

    tickerToggleBtn.addEventListener('click', () => {
      paused = !paused;
      marqueeTrack.classList.toggle('is-paused', paused);
      marqueeTrack.classList.toggle('is-animated', !paused);
      tickerToggleBtn.setAttribute('aria-label', paused ? 'Play ticker' : 'Pause ticker');
      if (pauseIcon) pauseIcon.hidden = paused;
      if (playIcon) playIcon.hidden = !paused;
    });
  }

  const menuGrid = document.getElementById('menu-grid');
  if (menuGrid) {
    const filterButtons = Array.from(document.querySelectorAll('[data-filter-cat]'));
    const searchInput = document.getElementById('menu-search');
    const emptyState = document.getElementById('menu-empty-state');
    const emptyTitle = document.getElementById('menu-empty-title');
    const resetBtn = document.getElementById('menu-reset-btn');
    const cards = Array.from(menuGrid.querySelectorAll('.dish-card'));

    const urlCat = new URLSearchParams(window.location.search).get('category');
    let activeCategory =
      urlCat && filterButtons.some((b) => b.getAttribute('data-filter-cat') === urlCat) ? urlCat : 'all';

    function applyMenuFilter() {
      const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
      let visibleCount = 0;

      for (const btn of filterButtons) {
        const isCurrent = btn.getAttribute('data-filter-cat') === activeCategory;
        btn.setAttribute('aria-pressed', String(isCurrent));
      }

      for (const card of cards) {
        const cat = card.getAttribute('data-category');
        const haystack = card.getAttribute('data-search') || '';
        const matchesCat = activeCategory === 'all' || cat === activeCategory;
        const matchesQuery = !query || haystack.includes(query);
        const show = matchesCat && matchesQuery;
        card.hidden = !show;
        if (show) visibleCount++;
      }

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
        if (emptyTitle && visibleCount === 0) {
          emptyTitle.textContent = query ? `No dishes match "${searchInput.value.trim()}"` : 'No dishes in this category';
        }
      }
    }

    for (const btn of filterButtons) {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-filter-cat') || 'all';
        applyMenuFilter();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', applyMenuFilter);
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeCategory = 'all';
        if (searchInput) searchInput.value = '';
        applyMenuFilter();
      });
    }

    applyMenuFilter();
  }

  const siteHeader = document.getElementById('site-header');
  if (siteHeader && !CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)')) {
    const syncScroll = () => {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    syncScroll();
    window.addEventListener('scroll', syncScroll, { passive: true });
  }

  if (
    !CSS.supports('(animation-timeline: view()) and (animation-range: entry)') &&
    window.matchMedia('(prefers-reduced-motion: no-preference)').matches
  ) {
    const targets = document.querySelectorAll('.reveal-on-scroll');
    targets.forEach((el) => {
      el.style.opacity = '0.25';
      el.style.transform = 'translateY(16px)';
      el.style.transition = 'opacity 360ms ease, transform 360ms ease';
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 },
    );

    targets.forEach((el) => observer.observe(el));
  }

  updateBagUI();
})();
