(() => {
  'use strict';

  const { products, editorial, shipping, plans } = window.AST_STORE;
  const root = document.body.dataset.root;
  const all = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const get = (selector, scope = document) => scope.querySelector(selector);
  const bagKey = 'augustine-approved-bag-v1';
  const bySlug = new Map(products.map(product => [product.slug, product]));
  const money = cents => new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(cents / 100);
  const esc = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
  const shapes = {
    cart: '<path d="M3 4h2.4l2.2 11h10.6l2-8H6.2"/><circle cx="9.5" cy="19.3" r="1.4"/><circle cx="17" cy="19.3" r="1.4"/>',
    arrow: '<path d="M3 12h17m-6-6 6 6-6 6"/>', plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>', bag: '<path d="M4.6 8.5h14.8l1.1 12H3.5l1.1-12ZM8.5 10V6a3.5 3.5 0 1 1 7 0v4"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>', check: '<path d="m5 12 4 4L19 6"/>',
    box: '<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5v-9Zm0 0L12 12l8.5-4.5M12 12v9m-4.5-16 9 4.5"/>',
    gift: '<rect x="3.5" y="8.5" width="17" height="4" rx="1"/><path d="M5 12.5V20h14v-7.5M12 8.5V20M12 8.5C10 8.5 7.5 7.8 7.5 6a2 2 0 0 1 3.4-1.4c.8.8 1.1 2.4 1.1 3.9ZM12 8.5c2 0 4.5-.7 4.5-2.5a2 2 0 0 0-3.4-1.4c-.8.8-1.1 2.4-1.1 3.9Z"/>',
    search: '<circle cx="10.7" cy="10.7" r="6.3"/><path d="m15.2 15.2 4.5 4.5"/>'
  };
  const icon = name => `<svg class="ast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name]}</svg>`;
  const productUrl = slug => `${root}products/${slug}.html`;
  const mediaUrl = file => /^https?:/.test(file) ? file : `${root}assets/media/${file}`;
  const formatPrice = v => `${v.compare ? `<del>${money(v.compare)}</del>` : ''}<span>${money(v.price)}</span><small>AUD</small>`;
  const maxQuantity = 99;
  const cleanQuantity = quantity => Math.min(maxQuantity, Math.max(0, Math.trunc(Number(quantity) || 0)));
  // Variant ids may carry modifiers: "70g~x3~s30" = 70 g, pack of 3, subscription every 30 days.
  const variants = (slug, id) => {
    const [base, ...mods] = String(id).split('~');
    const found = bySlug.get(slug)?.variants.find(variant => variant.id === base);
    if (!found || !mods.length) return found;
    const packs = Number(mods.find(m => m[0] === 'x')?.slice(1)) || 1;
    const every = Number(mods.find(m => m[0] === 's')?.slice(1)) || 0;
    const full = found.price * packs;
    const price = Math.round(full * (1 - (plans.packs[packs] || 0)) * (every ? 1 - plans.subscribe : 1));
    return { ...found, id, baseId: base, packs, every, price, compare: price < full ? full : found.compare && packs === 1 ? found.compare * 1 : null,
      label: `${found.label}${packs > 1 ? ` · Pack of ${packs}` : ''}${every ? ` · Subscribe, every ${every} days` : ''}` };
  };
  const action = (title, url, variant = 'primary') => `<a class="ast-button ast-button--${variant}" href="${url}">${title}${icon('arrow')}</a>`;

  function readBag() {
    try {
      const saved = JSON.parse(localStorage.getItem(bagKey) || '[]');
      if (!Array.isArray(saved)) return [];
      return saved.filter(line => line && variants(line.slug, line.variant)?.available && cleanQuantity(line.quantity))
        .map(line => ({ slug: line.slug, variant: line.variant, quantity: cleanQuantity(line.quantity) }));
    } catch {
      return [];
    }
  }

  const announce = message => { get('[data-announcer]').textContent = message; };
  let bag = readBag();
  let deliveryZone = 'au';

  function setBag(next) {
    bag = next;
    try {
      localStorage.setItem(bagKey, JSON.stringify(bag));
    } catch {
      announce('Your bag is available for this page only.');
    }
    renderBag();
  }
  function updateLine(slug, variant, difference) {
    if (!variants(slug, variant)?.available) return;
    const old = bag.find(line => line.slug === slug && line.variant === variant);
    const quantity = cleanQuantity((old?.quantity || 0) + difference);
    if (old) {
      setBag(bag.map(line => line === old ? { ...line, quantity } : line).filter(line => line.quantity));
    } else if (quantity) {
      setBag([...bag, { slug, variant, quantity }]);
    }
  }
  window.addEventListener('storage', event => {
    if (event.key === bagKey || event.key === null) {
      bag = readBag();
      renderBag();
    }
  });

  document.addEventListener('change', event => {
    const select = event.target.closest('[data-upsell-size]');
    if (!select) return;
    const card = select.closest('.ast-upsell');
    get('[data-add]', card).dataset.variant = select.value;
    get('[data-upsell-price]', card).textContent = money(Number(select.selectedOptions[0].dataset.price));
  });
  function rowLink(item, heading, subtitle, href) {
    return `<a class="ast-search-result" href="${href}"><img loading="lazy" src="${mediaUrl(item.image)}" alt=""><span>${esc(heading)}<small>${esc(subtitle)}</small></span>${icon('arrow')}</a>`;
  }
  let addedSuggestion = null;
  function recommendation() {
    if (bag.some(line => bySlug.get(line.slug).format === 'bundle')) return '';
    const inBag = new Set(bag.map(line => line.slug));
    const added = addedSuggestion && inBag.has(addedSuggestion);
    const product = added ? bySlug.get(addedSuggestion) : products.find(p =>
      p.featured && !inBag.has(p.slug) && bag.some(line =>
        bySlug.get(line.slug).groups.some(group => p.groups.includes(group))));
    if (!product) return '';
    const option = product.variants.find(v => v.available);
    if (!option) return '';
    const options = product.variants.filter(v => v.available);
    const first = options[0];
    const sizes = options.length > 1
      ? `<label class="ast-upsell__size"><span class="ast-sr-only">Size</span><select data-upsell-size>${options.map(v => `<option value="${esc(v.id)}" data-price="${v.price}">${esc(v.label)} · ${money(v.price)}</option>`).join('')}</select>${icon('down')}</label>`
      : `<span class="ast-upsell__size ast-upsell__size--single">${esc(first.label)}</span>`;
    const cta = added ? '<span class="ast-cart-added ast-upsell__done" tabindex="-1" data-added-feedback>Added to your bag ✓</span>'
      : `<button class="ast-upsell__add" type="button" data-suggest data-add="${product.slug}" data-variant="${esc(first.id)}">Add <span data-upsell-price>${money(first.price)}</span> ${icon('plus')}</button>`;
    return `<aside class="ast-upsell" aria-label="Pair it with"><p class="ast-eyebrow">Pair it with</p>
      <div class="ast-upsell__card"><img src="${mediaUrl(first.image || product.image)}" alt="" loading="lazy">
        <div><b>${esc(product.name)}</b><small>${esc(product.hook)}</small>${added ? '' : sizes}</div>
        <div class="ast-upsell__buy">${cta}</div></div></aside>`;
  }
  function bagLine(line, editable) {
    const product = bySlug.get(line.slug);
    const variant = variants(line.slug, line.variant);
    const key = `${line.slug}:${line.variant}`;
    return `<article class="ast-cart-line">
      <a href="${productUrl(line.slug)}" aria-label="View ${esc(product.name)}"><img src="${mediaUrl(variant.image || product.image)}" alt="" loading="lazy"></a>
      <div><a class="ast-cart-line__product" href="${productUrl(line.slug)}">${esc(product.name)}</a>
      <p class="ast-cart-line__size">${esc(variant.label)}${editable ? '' : ` · Qty ${line.quantity}`}</p>
      ${editable ? `<div class="ast-cart-line__controls"><div class="ast-quantity">
        <button type="button" data-line="${key}" data-delta="-1" aria-label="Decrease quantity for ${esc(product.name)}">${icon('minus')}</button>
        <output aria-label="Quantity">${line.quantity}</output>
        <button type="button" data-line="${key}" data-delta="1" aria-label="Increase quantity for ${esc(product.name)}" ${line.quantity >= maxQuantity ? 'disabled' : ''}>${icon('plus')}</button>
      </div><button class="ast-cart-remove" type="button" data-line="${key}" data-delta="remove" aria-label="Remove ${esc(product.name)}">Remove</button></div>` : ''}
      </div><p class="ast-cart-line__subtotal">${money(line.quantity * variant.price)}</p>
    </article>`;
  }
  function offerRow(iconName, title, terms, subtotal, goal, doneText) {
    const done = subtotal >= goal;
    return `<div class="ast-offer${done ? ' is-done' : ''}"><span class="ast-offer__icon">${icon(done ? 'check' : iconName)}</span>
      <div><p class="ast-offer__title"><b>${title}</b><small>${terms}</small></p>
      <progress value="${Math.min(subtotal, goal)}" max="${goal}" aria-label="Progress: ${title}"></progress>
      <p class="ast-offer__status">${done ? doneText : `${money(goal - subtotal)} to go`}</p></div></div>`;
  }
  function shippingMessage(subtotal) {
    const gift = shipping.gift, giftProduct = gift && bySlug.get(gift.slug);
    return `<div class="ast-offers"><p class="ast-eyebrow">Your offers</p>
      ${offerRow('box', 'Free AU express shipping', `on orders over ${money(shipping.auFreeAbove)}`, subtotal, shipping.auFreeAbove + 1, 'Unlocked. Free express shipping applies.')}
      ${giftProduct ? offerRow('gift', `Free ${esc(giftProduct.name)}`, `with orders over ${money(gift.threshold)}`, subtotal, gift.threshold, 'Unlocked. It’s in your bag below.') : ''}</div>`;
  }
  function giftLine(subtotal) {
    const gift = shipping.gift, product = gift && bySlug.get(gift.slug);
    if (!product || subtotal < gift.threshold) return '';
    const variant = variants(gift.slug, gift.variant);
    return `<article class="ast-cart-line ast-cart-line--gift"><span><img src="${mediaUrl(variant.image || product.image)}" alt="" loading="lazy"></span>
      <div><p class="ast-cart-line__product">${esc(product.name)}</p><p class="ast-cart-line__size">${esc(variant.label)} · <span class="ast-gift-tag">${icon('gift')} Free gift</span></p></div>
      <p class="ast-cart-line__subtotal"><del>${money(variant.price)}</del> Free</p></article>`;
  }
  function emptyBag(drawer) {
    const collections = [['Wholefood supplements','supplements','boost-front.webp'], ['Skincare','skincare','superbalm-pack.jpg'], ['Packs & bundles','packs-bundles','skin-bundle.jpg']];
    return `<div class="ast-empty-bag"><div class="ast-empty-bag__intro"><h2>Your bag is empty.</h2><p>Find a little something for their daily routine.</p>${action('Shop all products', root + 'collections/all.html')}</div>
      <nav class="ast-empty-bag__collections" aria-label="Suggested collections"><h3>Explore collections</h3>${collections.map(([name, slug, photo]) =>
        rowLink({image: photo}, name, '', root + 'collections/' + slug + '.html')).join('')}</nav>
      ${drawer ? '<button type="button" class="ast-text-link" data-close>Continue browsing</button>' : ''}</div>`;

  }
  function bagSummary(subtotal, drawer) {
    return `<div class="ast-cart-summary">
      <div class="ast-cart-summary__total"><span>Subtotal</span><span>${money(subtotal)} AUD</span></div>
      <p>Shipping calculated in the order preview.</p>
      ${action('Review order', root + 'checkout.html')}
      ${drawer ? `<a class="ast-text-link" href="${root}cart.html">View bag</a>`
        : `<a class="ast-text-link" href="${root}collections/all.html">Continue shopping</a>`}
    </div>`;
  }
  function orderPreview(subtotal, lines) {
    const isAU = deliveryZone === 'au';
    const qualifies = subtotal > (isAU ? shipping.auFreeAbove : shipping.internationalFreeAbove);
    const delivery = qualifies ? 0 : isAU ? shipping.auRate : null;
    return `<div class="ast-bag-page"><div class="ast-cart-lines">${lines}</div><div class="ast-cart-summary ast-preview-summary">
      <h2>Order summary</h2><label for="delivery-zone">Delivery destination</label>
      <select id="delivery-zone" data-delivery-zone><option value="au"${isAU ? ' selected' : ''}>Australia</option><option value="intl"${isAU ? '' : ' selected'}>International</option></select>
      <dl><div><dt>Subtotal</dt><dd>${money(subtotal)}</dd></div><div><dt>${isAU ? 'Express delivery' : 'Standard delivery'}</dt>
      <dd>${delivery === null ? 'Quoted at checkout' : delivery === 0 ? 'Free' : money(delivery)}</dd></div>
      <div><dt>Estimated total</dt><dd>${delivery === null ? `${money(subtotal)} + delivery` : money(subtotal + delivery)} AUD</dd></div></dl>
      ${action('Back to bag', root + 'cart.html', 'secondary')}
      <a class="ast-text-link" href="https://augustineapproved.com.au/collections">Shop the live store</a>
    </div></div>`;
  }
  function renderBag() {
    const subtotal = bag.reduce((sum, line) => sum + line.quantity * variants(line.slug, line.variant).price, 0);
    const count = bag.reduce((sum, line) => sum + line.quantity, 0);
    all('[data-cart-count]').forEach(node => { node.textContent = count > 99 ? '99+' : count; });
    get('.ast-open-bag').setAttribute('aria-label', `Shopping bag, ${count} ${count === 1 ? 'item' : 'items'}`);
    all('[data-cart]').forEach(node => {
      const mode = node.dataset.cart;
      const drawer = mode === 'drawer';
      const scrollTop = drawer ? get('.ast-bag-scroll', node)?.scrollTop || 0 : 0;
      if (!count) {
        addedSuggestion = null;
        node.innerHTML = emptyBag(drawer);
        return;
      }
      const lines = bag.map(line => bagLine(line, mode !== 'preview')).join('') + giftLine(subtotal);
      if (mode === 'preview') {
        node.innerHTML = orderPreview(subtotal, lines);
      } else {
        const listing = `<div class="ast-cart-lines">${lines}</div>${recommendation()}`;
        const summary = bagSummary(subtotal, drawer);
        node.innerHTML = drawer ? `<div class="ast-bag-scroll">${shippingMessage(subtotal)}${listing}</div>${summary}`
          : `<div class="ast-bag-page"><div>${listing}</div><aside>${shippingMessage(subtotal)}${summary}</aside></div>`;
      }
      const scroller = drawer && get('.ast-bag-scroll', node);
      if (scroller) scroller.scrollTop = scrollTop;
    });
  }

  let opener;
  function openDrawer(name, trigger) {
    const target = get(`#ast-${name}`);
    if (target.open) return;
    all('dialog[open]').forEach(dialog => dialog.close());
    all('[data-mega][open]').forEach(details => { details.open = false; });
    opener = trigger || get(`[data-open="${name}"]`);
    target.showModal();
    get(`[data-open="${name}"]`).setAttribute('aria-expanded', 'true');
    if (name === 'search') get('#drawer-search').focus();
  }
  all('dialog').forEach(dialog => {
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX >= rect.right || event.clientY < rect.top || event.clientY >= rect.bottom) dialog.close();
    });
    if (dialog.classList.contains('ast-drawer')) {
      dialog.addEventListener('close', () => {
        const trigger = get(`[data-open="${dialog.id.slice(4)}"]`);
        trigger.setAttribute('aria-expanded', 'false');
        if (!get('dialog[open]')) {
          const focusTarget = opener?.isConnected && opener.getClientRects().length ? opener : trigger;
          focusTarget.focus({ preventScroll: true });
        }
      });
    }
  });

  document.addEventListener('click', event => {
    const open = event.target.closest('[data-open]');
    const close = event.target.closest('[data-close]');
    const add = event.target.closest('[data-add]');
    const change = event.target.closest('[data-line]');
    const together = event.target.closest('[data-together-add]');
    if (together) {
      all('[data-together-item]:checked').forEach(box => { const [slug, id] = box.dataset.togetherItem.split(':'); updateLine(slug, id, 1); });
      openDrawer('bag', together);
      announce('Selected items added to your bag.');
    }
    const routine = event.target.closest('[data-add-routine]');
    if (routine) {
      routine.dataset.addRoutine.split(',').forEach(pair => { const [slug, id, qty] = pair.split(':'); updateLine(slug, id, Number(qty) || 1); });
      openDrawer('bag', routine);
      announce('Routine added to your bag.');
    }
    if (open) openDrawer(open.dataset.open, open);
    if (close) close.closest('dialog')?.close();
    if (add) {
      const { add: slug, variant } = add.dataset;
      const cart = add.closest('[data-cart]');
      addedSuggestion = add.hasAttribute('data-suggest') ? slug : null;
      updateLine(slug, variant, 1);
      if (add.hasAttribute('data-suggest')) {
        const shown = slug;
        setTimeout(() => { if (addedSuggestion === shown) { addedSuggestion = null; renderBag(); } }, 2200);
      }
      if (cart) {
        const feedback = get('[data-added-feedback]', cart);
        feedback?.focus({ preventScroll: true });
        feedback?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
      } else {
        openDrawer('bag', add);
      }
      announce(`${bySlug.get(slug).name} added to your bag.`);
    }
    if (change) {
      const { line, delta } = change.dataset;
      const [slug, variant] = line.split(':');
      const location = change.closest('[data-cart]');
      updateLine(slug, variant, delta === 'remove' ? -maxQuantity : Number(delta));
      const replacement = get(`[data-line="${line}"][data-delta="${delta}"]:not(:disabled)`, location)
        || get(`[data-line="${line}"]:not(:disabled)`, location)
        || get('a, button', location);
      replacement?.focus({ preventScroll: true });
      announce('Your bag was updated.');
    }
    all('[data-mega][open]').filter(details => !details.contains(event.target)).forEach(details => { details.open = false; });
  });
  all('[data-mega]').forEach(menu => {
    const summary = get('summary', menu);
    let hoverTimer;
    let openedOnHover = false;
    menu.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse' || menu.open) return;
      hoverTimer = setTimeout(() => {
        if (document.activeElement?.closest('[data-mega][open]') && !menu.contains(document.activeElement)) return;
        menu.open = true;
        openedOnHover = true;
      }, 180);
    });
    menu.addEventListener('pointerleave', () => {
      clearTimeout(hoverTimer);
      if (openedOnHover && !menu.contains(document.activeElement)) menu.open = false;
    });
    summary.addEventListener('click', event => {
      clearTimeout(hoverTimer);
      if (openedOnHover && menu.open && event.detail) event.preventDefault();
      openedOnHover = false;
    });
    menu.addEventListener('focusout', event => {
      if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
    });
    menu.addEventListener('toggle', () => { if (!menu.open) openedOnHover = false; });
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const dialog = get('dialog[open]');
    if (dialog) {
      event.preventDefault();
      dialog.close();
      return;
    }
    const menu = get('[data-mega][open]');
    if (menu) {
      menu.open = false;
      get('summary', menu).focus();
    }
  });
  document.addEventListener('change', event => {
    if (!event.target.matches('[data-delivery-zone]')) return;
    deliveryZone = event.target.value;
    renderBag();
    get('[data-delivery-zone]').focus({ preventScroll: true });
  });

  all('[data-measure]').forEach(panel => {
    const life = get('[data-life]', panel);
    const weight = get('[data-weight]', panel);
    const refresh = () => {
      const fixedAmount = life.selectedOptions[0].dataset.amount;
      get('[data-weight-label]', panel).hidden = Boolean(fixedAmount);
      get('[data-serving]', panel).textContent = fixedAmount || weight.selectedOptions[0].dataset[life.value] || 'Select your dog’s weight';
    };
    panel.addEventListener('change', refresh);
    panel.nextElementSibling.open = false;
    panel.hidden = false;
    refresh();
  });
  const openGuide = () => {
    const section = document.getElementById(location.hash.slice(1));
    section?.querySelector('details')?.setAttribute('open', '');
  };
  window.addEventListener('hashchange', openGuide);
  openGuide();
  all('.ast-pdp-index a').forEach(anchor => anchor.addEventListener('click', () => {
    document.getElementById(anchor.hash.slice(1))?.querySelector('details')?.setAttribute('open', '');
  }));

  // Modals: open any <dialog> named by data-modal-open; backdrop click closes it.
  all('[data-modal-open]').forEach(trigger => trigger.addEventListener('click', () => document.getElementById(trigger.dataset.modalOpen)?.showModal()));
  all('dialog.ast-modal').forEach(dialog => dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); }));
  all('[data-videos]').forEach(box => {
    const title = get('[data-video-title]', box), count = get('[data-video-count]', box), buttons = all('[data-video-select]', box);
    buttons.forEach((button, i) => button.addEventListener('click', () => {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      title.textContent = button.dataset.title;
      count.textContent = `Video ${i + 1} of ${buttons.length}`;
    }));
  });

  const buy = get('[data-buy-product]');
  if (buy) {
    const p = bySlug.get(buy.dataset.buyProduct);
    const chosenVariant = () => {
      const packs = buy.elements.pack?.value || '1';
      const sub = buy.elements.plan?.value === 'sub';
      const mods = `${packs !== '1' ? `~x${packs}` : ''}${sub ? `~s${buy.elements.interval.value}` : ''}`;
      return variants(p.slug, buy.elements.variant.value + mods);
    };
    const quantity = buy.elements.quantity;
    const sticky = get('[data-sticky-buy]');
    const stickyButton = get('[data-sticky-submit]');
    const stickyPrice = get('[data-sticky-price]');
    const update = () => {
      const v = chosenVariant();
      get('[data-pdp-price]').innerHTML = formatPrice(v);
      const button = get('[data-buy-submit]', buy);
      button.innerHTML = v.available ? `${icon('cart')}Add to cart` : 'Sold out';
      button.disabled = stickyButton.disabled = !v.available;
      stickyButton.textContent = v.available ? 'Add to cart' : 'Sold out';
      const size = buy.elements.variant.value;
      const [, packs, net] = size.match(/^(?:(\d+)x)?(\d+)g$/) || [];
      const unit = get('[data-pdp-unit]', buy);
      if (unit) unit.textContent = net ? `${money(v.price / ((Number(packs) || 1) * Number(net)) * 100)} per 100g` : '';
      const stickySize = get('[data-sticky-size]');
      if (stickySize) stickySize.textContent = buy.elements.variant.value && get('input[name="variant"]:checked + span', buy).textContent;
      stickyPrice.textContent = money(v.price);
      all('[data-size-column]').forEach(cell => cell.classList.toggle('ast-table-active', cell.dataset.sizeColumn === (v.baseId || v.id)));
      const note = get('[data-pdp-note]', buy);
      if (note) {
        const units = (v.packs || 1);
        const bits = [];
        if (v.every) bits.push(`Delivered every ${v.every} days · skip or cancel any time`);
        if (units > 1) bits.push(`${units} units · ${money(Math.round(v.price / units))} each`);
        note.textContent = bits.join(' · ');
      }
      buy.classList.toggle('is-sub', buy.elements.plan?.value === 'sub');
      all('[data-plan-price]', buy).forEach(el => {
        const quote = variants(p.slug, buy.elements.variant.value + (el.dataset.planPrice === 'sub' ? `~s${buy.elements.interval.value}` : ''));
        el.textContent = quote ? money(quote.price) : '';
      });
    };
    all('[data-buy-qty]', buy).forEach(button => button.addEventListener('click', () => {
      quantity.value = Math.max(1, cleanQuantity(Number(quantity.value) + Number(button.dataset.buyQty)));
    }));
    buy.addEventListener('change', event => {
      if (event.target.name === 'interval' && buy.elements.plan) buy.elements.plan.value = 'sub';
      update();
      const image = chosenVariant()?.image;
      if (event.target.name === 'variant' && image && !String(image).includes('~')) {
        all('[data-image]').find(button => button.dataset.image === mediaUrl(image))?.click();
      }
    });
    buy.addEventListener('submit', event => {
      event.preventDefault();
      const v = chosenVariant();
      if (!v?.available) return;
      updateLine(p.slug, v.id, Math.max(1, cleanQuantity(quantity.value)));
      openDrawer('bag', event.submitter);
      announce(`${p.name} added to your bag.`);
    });
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(([entry]) => {
        sticky.hidden = entry.isIntersecting || entry.boundingClientRect.bottom > innerHeight;
      });
      observer.observe(buy);
    }
    update();
  }

  const gallery = get('[data-gallery]');
  if (gallery) {
    const primary = get('[data-gallery-image]', gallery);
    const lightbox = get('[data-gallery-dialog]', gallery);
    const zoomImage = get('[data-zoom-image]', lightbox);
    all('[data-image]', gallery).forEach(button => {
      button.addEventListener('click', () => {
        primary.src = button.dataset.image;
        primary.alt = button.dataset.alt;
        primary.classList.toggle('is-cover', Boolean(button.dataset.cover));
        all('[data-image]', gallery).forEach(thumb => thumb.setAttribute('aria-pressed', String(thumb === button)));
      });
    });
    get('[data-zoom]', gallery).addEventListener('click', () => {
      zoomImage.src = primary.src;
      zoomImage.alt = primary.alt;
      lightbox.showModal();
    });
  }

  const productGrid = get('[data-collection-grid]');
  if (productGrid) {
    const tiles = all('[data-product]', productGrid);
    const sort = get('[data-sort]');
    const stock = get('[data-stock-only]');
    const layout = get('[data-collection-layout]');
    const toggle = get('[data-filters-toggle]');
    const scrim = get('.ast-filter-scrim', layout);
    const mobile = matchMedia('(max-width: 900px)');
    const setOpen = open => {
      layout.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      get('[data-toggle-label]').textContent = open ? 'Hide filters' : 'Show filters';
      scrim.hidden = !(open && mobile.matches);
      if (mobile.matches) document.body.classList.toggle('ast-filters-locked', open);
    };
    setOpen(!mobile.matches);
    toggle.addEventListener('click', () => setOpen(!layout.classList.contains('is-open')));
    all('[data-filters-close]').forEach(button => button.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && mobile.matches && layout.classList.contains('is-open')) setOpen(false); });
    mobile.addEventListener('change', () => { document.body.classList.remove('ast-filters-locked'); setOpen(!mobile.matches); });
    const order = {
      featured: () => 0,
      low: (a, b) => a.dataset.price - b.dataset.price,
      high: (a, b) => b.dataset.price - a.dataset.price,
      name: (a, b) => a.dataset.name.localeCompare(b.dataset.name)
    };
    const checked = name => all(`[data-filter="${name}"]:checked`).map(input => input.value);
    const filter = () => {
      const needs = checked('need'), types = checked('type');
      const audience = get('[data-audience]:checked')?.value || '';
      const priceValue = get('[data-price]:checked')?.value || '';
      const [min, max] = (priceValue || '0-999999').split('-').map(Number);
      let shown = 0;
      [...tiles].sort(order[sort.value] || order.featured).forEach(tile => {
        const groups = tile.dataset.groups.split(' ');
        const price = Number(tile.dataset.price);
        const ok = (!needs.length || needs.some(n => groups.includes(n))) && (!types.length || types.some(t => groups.includes(t)))
          && (!audience || tile.dataset.audience === audience) && price >= min && price < max
          && !(stock.checked && tile.dataset.available !== 'true');
        tile.hidden = !ok;
        if (ok) shown += 1;
        productGrid.append(tile);
      });
      const active = all('[data-filters] input').filter(i => i.checked && (i.type === 'checkbox' || i.value !== ''));
      const badge = get('[data-filter-badge]');
      badge.textContent = active.length; badge.hidden = !active.length;
      get('[data-active-filters]').innerHTML = active.map((input, n) => `<button type="button" class="ast-active__chip" data-active-remove="${n}">${esc(input.dataset.label)}${icon('close')}</button>`).join('');
      all('[data-active-remove]').forEach(chip => chip.addEventListener('click', () => {
        const input = active[Number(chip.dataset.activeRemove)];
        if (input.type === 'radio') get(`[name="${input.name}"][value=""]`).checked = true; else input.checked = false;
        filter();
      }));
      const label = `${shown} ${shown === 1 ? 'product' : 'products'}`;
      get('[data-product-count]').textContent = label;
      all('[data-product-count-inline]').forEach(n => { n.textContent = shown; });
      get('[data-collection-empty]').hidden = shown !== 0;
    };
    all('[data-filters] input, [data-sort]').forEach(control => control.addEventListener('change', filter));
    all('[data-clear-filter]').forEach(button => button.addEventListener('click', () => {
      all('[data-filters] input[type=checkbox]').forEach(input => { input.checked = false; });
      all('[data-filters] input[type=radio][value=""]').forEach(input => { input.checked = true; });
      sort.value = 'featured';
      filter();
    }));
    filter();
  }
  document.addEventListener('click', event => {
    const pill = event.target.closest('[data-tile-variant]');
    if (!pill) return;
    const tile = pill.closest('[data-product]');
    all('[data-tile-variant]', tile).forEach(button => button.setAttribute('aria-pressed', String(button === pill)));
    get('[data-tile-price]', tile).textContent = money(Number(pill.dataset.price));
    get('[data-add]', tile).dataset.variant = pill.dataset.tileVariant;
    const save = get('[data-tile-save]', tile);
    if (!save) return;
    const compare = Number(pill.dataset.compare), price = Number(pill.dataset.price);
    save.hidden = !(compare > price);
    if (compare > price) save.textContent = `Save ${money(compare - price)}`;
  });
  const stockist = get('[data-stockist-filter]');
  if (stockist) {
    stockist.addEventListener('change', () => all('[data-stockist]').forEach(store => {
      store.hidden = stockist.value !== '' && store.dataset.stockist !== stockist.value;
    }));
  }

  const normalize = value => value.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  // Plain-language terms customers use, mapped to words in the catalogue.
  const synonyms = {
    itch: 'skin', itchy: 'skin', scratching: 'skin', hotspot: 'skin', hotspots: 'skin', allergy: 'skin', allergies: 'skin', coat: 'skin', paw: 'skincare', paws: 'skincare', snout: 'skincare', nose: 'skincare', wound: 'superheal', wounds: 'superheal',
    joint: 'mobility', joints: 'mobility', hips: 'mobility', hip: 'mobility', arthritis: 'mobility', stiff: 'mobility', old: 'mobility', senior: 'mobility',
    tummy: 'digestion', stomach: 'digestion', gut: 'digestion', poo: 'digestion', diarrhoea: 'digestion', smell: 'odour', smelly: 'odour', odor: 'odour',
    detox: 'cleanse', cleanse: 'detox', mushroom: 'universe', mushrooms: 'universe', zeolite: 'exchange', seaweed: 'wakame', kelp: 'wakame', bath: 'superbath', shampoo: 'superbath',
    cat: 'cats', kitten: 'cats', vitamin: 'supplements', supplement: 'supplements', organic: 'organic', pack: 'bundles', bundle: 'bundles', kit: 'bundles', human: 'people', turmeric: 'curcumin', puppy: 'puppy'
  };
  const collectionsData = window.AST_STORE.collections || [];
  const searchIndex = [
    ...products.map(p => ({ ...p, kind: 'product', title: p.name, url: productUrl(p.slug),
      subtitle: p.hook, tokens: normalize([p.name, p.hook, p.description, p.label, p.category, p.audience === 'people' ? 'people human' : 'dogs dog canine', ...p.groups].join(' ')) })),
    ...collectionsData.filter(c => c.slug !== 'all').map(c => ({ kind: 'collection', title: c.title, subtitle: c.description, url: `${root}collections/${c.slug}.html`, image: c.image, tokens: normalize(c.title + ' ' + c.description + ' ' + c.slug) })),
    ...editorial.map(entry => ({ ...entry, kind: entry.directory === 'recipes' ? 'recipe' : 'article', url: `${root}${entry.directory}/${entry.slug}.html`,
      subtitle: entry.category, tokens: normalize([entry.title, entry.category, entry.lede].join(' ')) }))
  ];
  const kinds = { product: 'Products', collection: 'Collections', article: 'Blogs', recipe: 'Recipes' };
  function queryResults(query) {
    const normalized = normalize(query);
    if (!normalized) return [];
    const words = normalized.split(' ');
    const hit = (entry, word) => entry.tokens.includes(word) || (synonyms[word] && entry.tokens.includes(synonyms[word])) || (word.length > 3 && entry.tokens.includes(word.replace(/s$/, '')));
    return searchIndex.filter(entry => words.every(word => hit(entry, word))).map(entry => {
      const title = normalize(entry.title);
      const score = (title.includes(normalized) ? 10 : 0) + words.filter(w => title.includes(w)).length * 3 + (entry.kind === 'product' ? 2 : 0) + (entry.featured ? 1 : 0);
      return { entry, score };
    }).sort((a, b) => b.score - a.score).map(item => item.entry);
  }
  const mark = (text, q) => {
    const safe = esc(text);
    const words = normalize(q).split(' ').filter(w => w.length > 1);
    return words.length ? safe.replace(new RegExp(`(${words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'ig'), '<mark>$1</mark>') : safe;
  };
  const fromPrice = p => `${p.variants.length > 1 ? 'From ' : ''}${money(Math.min(...p.variants.filter(v => v.available).map(v => v.price)))}`;
  function resultRow(item, q) {
    const price = item.kind === 'product' ? `<em>${fromPrice(item)}</em>` : `<em>${kinds[item.kind].replace(/s$/, '')}</em>`;
    return `<a class="ast-search-result" href="${item.url}"><img loading="lazy" src="${mediaUrl(item.image || 'walnut-mark.webp')}" alt=""><span>${mark(item.title, q)}<small>${esc(item.subtitle || '')}</small></span>${price}</a>`;
  }
  const bestsellers = () => products.filter(p => p.featured).slice(0, 4);
  const popularTerms = ['Joints', 'Skin', 'Digestion', 'SuperBoost', 'Zeolite', 'Paws', 'Packs'];
  const recentKey = 'augustine-approved-recent-searches';
  const recent = () => { try { return JSON.parse(localStorage.getItem(recentKey) || '[]'); } catch { return []; } };
  const remember = q => { const t = q.trim(); if (t.length < 3) return; try { localStorage.setItem(recentKey, JSON.stringify([t, ...recent().filter(r => r !== t)].slice(0, 5))); } catch { /* storage unavailable */ } };
  const chips = list => `<div class="ast-search-chips">${list.map(t => `<button type="button" data-search-term="${esc(t)}">${esc(t)}</button>`).join('')}</div>`;
  const bestsellerList = () => `<p class="ast-eyebrow">Bestsellers</p><div class="ast-search-best">${bestsellers().map(p => `<div class="ast-search-product"><a href="${productUrl(p.slug)}"><img loading="lazy" src="${mediaUrl(p.image)}" alt=""><span>${esc(p.name)}<small>${fromPrice(p)}</small></span></a>
      ${p.variants.length === 1 ? `<button type="button" data-add="${p.slug}" data-variant="${p.variants[0].id}" aria-label="Add ${esc(p.name)} to bag">${icon('plus')}</button>` : ''}</div>`).join('')}</div>`;
  const browse = () => `<p class="ast-eyebrow">Browse</p><div class="ast-search-browse">${[['Supplements', 'supplements'], ['Skincare', 'skincare'], ['Packs & bundles', 'packs-bundles'], ['For people', 'human-label']].map(([n, s]) => `<a href="${root}collections/${s}.html">${n}${icon('arrow')}</a>`).join('')}</div>`;
  function emptySearch() {
    const r = recent();
    return `${r.length ? `<p class="ast-eyebrow">Recent</p>${chips(r)}` : ''}<p class="ast-eyebrow">Popular searches</p>${chips(popularTerms)}${bestsellerList()}${browse()}`;
  }
  function searchMarkup(q, preview) {
    if (!q.trim()) return preview ? emptySearch() : `<p class="ast-eyebrow">Popular searches</p>${chips(popularTerms)}${bestsellerList()}`;
    const matches = queryResults(q);
    if (!matches.length) return `<p class="ast-search-none">No results for “${esc(q)}”. Try a product name, a concern like “joints” or “skin”, or browse the range.</p>${chips(popularTerms)}${bestsellerList()}${action('Shop all products', root + 'collections/all.html', 'secondary')}`;
    const groups = Object.keys(kinds).map(kind => [kind, matches.filter(m => m.kind === kind)]).filter(([, list]) => list.length);
    const limit = preview ? 4 : 99;
    return `<p class="ast-eyebrow">${matches.length} ${matches.length === 1 ? 'result' : 'results'}${preview ? '' : ` for “${esc(q)}”`}</p>
      ${groups.map(([kind, list]) => `<section class="ast-search-group"><h3>${kinds[kind]}</h3>${list.slice(0, limit).map(item => resultRow(item, q)).join('')}</section>`).join('')}
      ${preview ? `<a class="ast-text-link" href="${root}search.html?q=${encodeURIComponent(q)}">View all results ${icon('arrow')}</a>` : ''}`;
  }
  const drawerSearch = get('#drawer-search');
  const preview = get('[data-search-preview]');
  const pageSearch = get('#page-search');
  const searchPage = get('[data-search-page]');
  const runDrawer = () => { preview.innerHTML = searchMarkup(drawerSearch.value, true); };
  drawerSearch.addEventListener('input', runDrawer);
  drawerSearch.form.addEventListener('submit', () => remember(drawerSearch.value));
  runDrawer();
  document.addEventListener('click', event => {
    const term = event.target.closest('[data-search-term]');
    if (!term) return;
    const input = pageSearch && pageSearch.offsetParent ? pageSearch : drawerSearch;
    input.value = term.dataset.searchTerm;
    input.dispatchEvent(new Event('input'));
    input.focus();
  });
  get('#ast-search')?.addEventListener('close', () => { drawerSearch.value = ''; runDrawer(); });
  if (pageSearch) {
    const render = () => { searchPage.innerHTML = searchMarkup(pageSearch.value, false); };
    pageSearch.value = new URLSearchParams(location.search).get('q') || '';
    pageSearch.addEventListener('input', render);
    remember(pageSearch.value);
    render();
  }

  all('[data-contact-form]').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const body = Array.from(data, ([key, value]) => `${key[0].toUpperCase() + key.slice(1)}: ${value}`).join('\r\n');
    get('[data-form-status]', form).textContent = 'Your email draft is ready to open. You can also email info@augustineapproved.com directly.';
    location.href = `mailto:info@augustineapproved.com?subject=${encodeURIComponent(form.dataset.subject)}&body=${encodeURIComponent(body)}`;
  }));
  all('[data-newsletter]').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault();
    get('[data-form-status]', event.target).textContent = 'Newsletter signup will be available when this store goes live.';
  }));
  const topicToggle = (buttons, attr, apply) => buttons.forEach(button => button.addEventListener('click', () => {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    apply(button.dataset[attr]);
  }));
  topicToggle(all('[data-editorial-topic]'), 'editorialTopic', topic => all('[data-editorial-grid] > article').forEach(card => { card.hidden = topic && card.dataset.category !== topic; }));
  const faqSearch = get('[data-faq-search]');
  if (faqSearch) {
    let topic = '';
    const run = () => {
      const q = faqSearch.value.trim().toLowerCase();
      let any = 0;
      all('[data-faq-group]').forEach(group => {
        let shown = 0;
        all('.ast-accordion', group).forEach(item => {
          const match = (!q || item.textContent.toLowerCase().includes(q));
          item.hidden = !match; if (match) shown += 1;
        });
        group.hidden = (topic && group.dataset.faqGroup !== topic) || !shown;
        if (!group.hidden) any += 1;
      });
      get('[data-faq-none]').hidden = any > 0;
    };
    faqSearch.addEventListener('input', run);
    topicToggle(all('[data-faq-topic]'), 'faqTopic', value => { topic = value; run(); });
  }
  all('[data-print]').forEach(button => button.addEventListener('click', () => window.print()));
  renderBag();
})();

/* Subtle scroll reveal: opt-in via JS so content is never hidden without it. */
(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const targets = document.querySelectorAll('.ast-section__head, .ast-product-grid:not([data-collection-grid]) > *, .ast-story-grid > *, .ast-needs__inner, .ast-founder > *, .ast-feature > *, .ast-standards');
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  targets.forEach((el, i) => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('ast-reveal');
    el.style.setProperty('--ast-reveal-delay', `${(i % 4) * 70}ms`);
    io.observe(el);
  });
})();

(() => {
  const all = (s, r = document) => [...r.querySelectorAll(s)];
  // Announcement rotator
  const rot = document.querySelector('[data-rotator]');
  if (rot && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const items = [...rot.children]; let i = 0, paused = false;
    rot.addEventListener('mouseenter', () => { paused = true; });
    rot.addEventListener('mouseleave', () => { paused = false; });
    setInterval(() => { if (paused) return; items[i].classList.remove('is-on'); i = (i + 1) % items.length; items[i].classList.add('is-on'); }, 5000);
  }
  // Proof gallery: story lightbox + strip arrows
  all('[data-proof]').forEach(section => {
    const dialog = section.querySelector('[data-proof-dialog]'), photos = JSON.parse(section.querySelector('[data-proof-data]').textContent);
    const q = sel => dialog.querySelector(sel), img = q('[data-proof-image]');
    let current = 0;
    const show = i => {
      current = (i + photos.length) % photos.length;
      const p = photos[current];
      img.src = p.src; img.alt = `Before and after: ${p.caption}, ${p.tag}`;
      q('[data-proof-caption]').textContent = p.caption; q('[data-proof-tag]').textContent = p.tag;
      q('[data-proof-story]').textContent = p.story; q('[data-proof-count]').textContent = `${current + 1} / ${photos.length}`;
    };
    all('[data-proof-open]', section).forEach(button => button.addEventListener('click', () => { show(Number(button.dataset.proofOpen)); dialog.showModal(); }));
    all('[data-proof-step]', dialog).forEach(button => button.addEventListener('click', () => show(current + Number(button.dataset.proofStep))));
    q('[data-proof-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('keydown', event => { if (event.key === 'ArrowRight') show(current + 1); if (event.key === 'ArrowLeft') show(current - 1); });
    const strip = section.querySelector('[data-strip]');
    if (strip) all('[data-strip-step]', section).forEach(button => button.addEventListener('click', () => strip.scrollBy({ left: Number(button.dataset.stripStep) * strip.clientWidth * .8, behavior: 'smooth' })));
  });
  // Home before/after: compare slider + story picker
  all('[data-results]').forEach(section => {
    const ba = section.querySelector('[data-ba]'), range = ba.querySelector('.ast-ba__range');
    const cases = JSON.parse(section.querySelector('[data-cases]').textContent);
    const buttons = all('[data-case-select]', section);
    const set = value => ba.style.setProperty('--pos', `${value}%`);
    range.addEventListener('input', () => set(range.value));
    const swap = (layer, file, label, cls) => {
      const old = layer.querySelector('.ast-ba__img'); let node;
      if (file) { node = document.createElement('img'); node.src = file; node.alt = `${label} photo`; node.draggable = false; node.className = `ast-ba__img ${cls}`; }
      else { node = document.createElement('div'); node.className = `ast-ba__img ast-ba__ph ${cls}`; node.setAttribute('aria-hidden', 'true'); node.innerHTML = `${old.querySelector?.('svg')?.outerHTML || ''}<span>${label} photo</span>`; }
      old.replaceWith(node);
    };
    buttons.forEach((button, i) => button.addEventListener('click', () => {
      const c = cases[i];
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      swap(ba.querySelector('.ast-ba__layer--before'), c.before, 'Before', 'ast-ba__before');
      swap(ba.querySelector('.ast-ba__layer:not(.ast-ba__layer--before)'), c.after, 'After', 'ast-ba__after');
      section.querySelector('[data-case-routine]').textContent = c.routine;
      section.querySelector('[data-case-title]').textContent = c.concern;
      section.querySelector('[data-case-note]').textContent = c.note;
      section.querySelector('[data-case-link]').href = c.href;
      range.value = 50; set(50);
    }));
    if (cases.every(c => c.before && c.after)) section.querySelector('[data-ba-placeholder-note]')?.remove();
  });
  // Home finder: per-item size + quantity, live total
  all('.ast-finder__panel').forEach(panel => {
    const maxQty = 99;
    const items = [...panel.querySelectorAll('[data-routine-item]')];
    const aud = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' });
    const refresh = () => {
      let total = 0;
      const picks = items.map(li => {
        const qty = Number(li.dataset.qty), price = Number(li.dataset.price);
        total += qty * price;
        li.querySelector('[data-routine-line]').textContent = aud.format(qty * price / 100);
        li.querySelector('output').textContent = qty;
        li.querySelector('[data-routine-step="-1"]').disabled = qty <= 1;
        li.querySelector('[data-routine-step="1"]').disabled = qty >= maxQty;
        return `${li.dataset.slug}:${li.dataset.variant}:${qty}`;
      });
      panel.querySelector('[data-routine-total]').textContent = aud.format(total / 100);
      panel.querySelector('[data-add-routine]').dataset.addRoutine = picks.join(',');
    };
    panel.addEventListener('click', event => {
      const step = event.target.closest('[data-routine-step]');
      if (!step) return;
      const li = step.closest('[data-routine-item]');
      li.dataset.qty = Math.min(maxQty, Math.max(1, Number(li.dataset.qty) + Number(step.dataset.routineStep)));
      refresh();
    });
    panel.addEventListener('change', event => {
      const select = event.target.closest('[data-routine-size]');
      if (!select) return;
      const li = select.closest('[data-routine-item]');
      li.dataset.variant = select.value;
      li.dataset.price = select.selectedOptions[0].dataset.price;
      refresh();
    });
  });
  // Home finder tabs
  const tabs = all('[data-finder-tab]');
  tabs.forEach(tab => tab.addEventListener('click', () => {
    tabs.forEach(t => { t.setAttribute('aria-selected', String(t === tab)); document.getElementById(`panel-${t.dataset.finderTab}`).hidden = t !== tab; });
  }));
  tabs.forEach((tab, n) => tab.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = tabs[(n + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; next.click(); next.focus();
  }));
})();

document.addEventListener('change', event => {
  const box = event.target.closest('[data-together-item]');
  if (!box) return;
  const wrap = box.closest('[data-together]');
  const total = [...wrap.querySelectorAll('[data-together-item]:checked')].reduce((n, b) => n + Number(b.dataset.price), 0);
  wrap.querySelector('[data-together-total]').textContent = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(total / 100);
});

(() => { const h = document.querySelector('.ast-header'); if (!h) return; const on = () => h.classList.toggle('is-scrolled', scrollY > 8); addEventListener('scroll', on, { passive: true }); on(); })();

// Home page: category tabs filter the product shelf in place.
(() => {
  const tabs = [...document.querySelectorAll('[data-shelf]')];
  const show = tab => {
    tabs.forEach(other => {
      const on = other === tab;
      other.setAttribute('aria-selected', String(on));
      other.tabIndex = on ? 0 : -1;
      document.getElementById(`shelf-${other.dataset.shelf}`).hidden = !on;
      document.querySelector(`[data-shelf-link="${other.dataset.shelf}"]`).hidden = !on;
    });
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(tab));
    tab.addEventListener('keydown', event => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      const next = tabs[(i + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      show(next); next.focus();
    });
  });
})();

// Home page bundles: choose a goal, then a set size.
(() => {
  const tabs = [...document.querySelectorAll('[data-kit-tab]')];
  const show = tab => tabs.forEach(other => {
    const on = other === tab;
    other.setAttribute('aria-selected', String(on));
    other.tabIndex = on ? 0 : -1;
    document.getElementById(other.dataset.kitTab).hidden = !on;
  });
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(tab));
    tab.addEventListener('keydown', event => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      const next = tabs[(i + step + tabs.length) % tabs.length];
      show(next); next.focus();
    });
  });
  document.querySelectorAll('[data-kit-jump]').forEach(button => button.addEventListener('click', () => {
    const tab = document.querySelector(`[data-kit-tab="${button.dataset.kitJump}"]`);
    if (!tab) return;
    tab.click();
    document.getElementById('builder').scrollIntoView();
    tab.focus({ preventScroll: true });
  }));
  document.querySelectorAll('[data-kit]').forEach(kit => {
    const sizes = [...kit.querySelectorAll('[data-kit-size]')];
    sizes.forEach((button, index) => button.addEventListener('click', () => {
      sizes.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
      kit.querySelectorAll('[data-kit-amounts]').forEach(cell => { cell.textContent = cell.dataset.kitAmounts.split('|')[index]; });
      kit.querySelector('[data-kit-price]').textContent = button.dataset.price;
      const compare = kit.querySelector('[data-kit-compare]');
      if (compare) {
        compare.textContent = button.dataset.compare;
        kit.querySelector('[data-kit-save]').textContent = button.dataset.save;
      }
      kit.querySelector('[data-add]').dataset.variant = button.dataset.kitSize;
    }));
  });
})();

// Settings: hexagon or round corners, remembered on this device.
(() => {
  const toggle = document.querySelector('[data-corners]');
  if (!toggle) return;
  toggle.checked = document.documentElement.classList.contains('ast-round');
  toggle.addEventListener('change', () => {
    document.documentElement.classList.toggle('ast-round', toggle.checked);
    try { localStorage.setItem('ast-corners', toggle.checked ? 'round' : 'hexagon'); } catch {}
  });
})();

// Settings: home hero version, remembered on this device.
(() => {
  const toggle = document.querySelector('[data-hero-version]');
  if (!toggle) return;
  toggle.checked = document.documentElement.classList.contains('ast-hero-v2');
  toggle.addEventListener('change', () => {
    document.documentElement.classList.toggle('ast-hero-v2', toggle.checked);
    try { localStorage.setItem('ast-hero', toggle.checked ? 'v2' : 'v1'); } catch {}
  });
})();

// Settings: header version, remembered on this device.
(() => {
  const toggle = document.querySelector('[data-header-version]');
  if (!toggle) return;
  toggle.checked = document.documentElement.classList.contains('ast-header-v2');
  toggle.addEventListener('change', () => {
    document.documentElement.classList.toggle('ast-header-v2', toggle.checked);
    try { localStorage.setItem('ast-header', toggle.checked ? 'v2' : 'v1'); } catch {}
  });
})();
