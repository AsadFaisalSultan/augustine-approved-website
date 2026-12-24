// Product page interactions: swipe, ingredient drawer, size calculator, reviews, questions.
(() => {
  const all = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const get = (selector, scope = document) => scope.querySelector(selector);
  const money = cents => new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(cents / 100);

  // Accordions: one open at a time (for browsers without <details name>).
  const panels = all('details[name="pd-info"]');
  panels.forEach(panel => panel.addEventListener('toggle', () => {
    if (panel.open) panels.forEach(other => { if (other !== panel) other.open = false; });
  }));

  // Swipe between gallery photos on touch screens.
  const hero = get('.ast-pd-gallery__hero');
  if (hero) {
    let startX = null, swiped = false;
    hero.addEventListener('touchstart', e => { startX = e.touches[0].clientX; swiped = false; }, { passive: true });
    hero.addEventListener('touchend', e => {
      const move = e.changedTouches[0].clientX - startX;
      if (Math.abs(move) < 40) return;
      swiped = true;
      const thumbs = all('[data-image]');
      const now = thumbs.findIndex(t => t.getAttribute('aria-pressed') === 'true');
      thumbs[(now + (move < 0 ? 1 : thumbs.length - 1)) % thumbs.length].click();
    });
    hero.addEventListener('click', e => { if (swiped) { e.stopImmediatePropagation(); swiped = false; } }, true);
  }

  // Ingredient drawer.
  const drawer = get('#pdp-ingredient');
  if (drawer) {
    const items = all('[data-ingredient-panel]', drawer);
    let current = 0;
    const show = index => {
      current = (index + items.length) % items.length;
      items.forEach((item, i) => { item.hidden = i !== current; });
      get('[data-ingredient-count]', drawer).textContent = `Ingredient ${current + 1} of ${items.length}`;
      get('.ast-pd-drawer__body', drawer).scrollTop = 0;
    };
    all('[data-ingredient]').forEach(button => button.addEventListener('click', () => { show(Number(button.dataset.ingredient)); drawer.showModal(); }));
    all('[data-ingredient-step]', drawer).forEach(button => button.addEventListener('click', () => show(current + Number(button.dataset.ingredientStep))));
    drawer.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') show(current + 1);
      if (e.key === 'ArrowLeft') show(current - 1);
    });
  }

  // Size calculator.
  const calc = get('[data-calculator]');
  if (calc) {
    const data = JSON.parse(calc.dataset.calculator);
    const list = get('[data-pets]', calc), result = get('[data-result]', calc);
    const blank = get('[data-pet]', list).cloneNode(true);
    const fraction = { '¼': .25, '½': .5, '¾': .75, '⅛': .125 };
    // "1½ tsp", "2 tsp–1 tbsp" -> teaspoons. Ranges use the midpoint.
    const teaspoons = text => {
      const parts = text.split('–');
      const unitAtEnd = text.trim().split(' ').pop();
      const values = parts.map(part => {
        const number = [...part.split(' ')[0]].reduce((n, c) => n + (fraction[c] ?? 0), parseFloat(part) || 0);
        const unit = part.includes('tbsp') ? 'tbsp' : part.includes('tsp') ? 'tsp' : unitAtEnd;
        return number * (unit === 'tbsp' ? 3 : 1);
      });
      return values.reduce((a, b) => a + b, 0) / values.length;
    };
    const run = () => {
      const pets = all('[data-pet]', list);
      let daily = 0, missing = false;
      pets.forEach(pet => {
        const life = get('[data-pet-life]', pet).value, weight = get('[data-pet-weight]', pet).value;
        const cat = life === 'cat' || life === 'kitten';
        get('[data-pet-weight-label]', pet).style.visibility = cat ? 'hidden' : '';
        get('[data-pet-remove]', pet).hidden = pets.length === 1;
        const amount = cat ? data.feeding[life] : weight === '' ? '' : data.feeding[life][Number(weight)];
        if (amount) daily += teaspoons(amount) * data.tsp; else missing = true;
      });
      if (missing) { result.innerHTML = '<p>Choose a weight to see how long each size lasts.</p>'; return; }
      // Recommend the largest size where each tub or pouch is finished within three months of opening.
      const fits = data.sizes.filter(size => size.grams / size.packs / daily <= 90);
      const best = (fits.pop() || data.sizes[0]).id;
      result.innerHTML = `<p>About <b>${daily.toFixed(1)}g a day</b>.</p><ul>${data.sizes.map(size => {
        const days = size.grams / daily;
        return `<li><button type="button" data-use-size="${size.id}" class="${size.id === best ? 'is-best' : ''}"><b>${size.label}${size.id === best ? ' · Suggested' : ''}</b><span>${money(size.price)}</span><small>Lasts about ${Math.floor(days)} days</small><span><small>${money(size.price / days)} a day</small></span></button></li>`;
      }).join('')}</ul>`;
    };
    calc.addEventListener('change', run);
    calc.addEventListener('click', e => {
      if (e.target.closest('[data-pet-add]')) { list.append(blank.cloneNode(true)); run(); }
      const remove = e.target.closest('[data-pet-remove]');
      if (remove) { remove.closest('[data-pet]').remove(); run(); }
      const use = e.target.closest('[data-use-size]');
      if (use) {
        const radio = get(`#ast-product-buy input[name="variant"][value="${use.dataset.useSize}"]`);
        radio.checked = true;
        radio.dispatchEvent(new Event('change', { bubbles: true }));
        calc.closest('dialog').close();
      }
    });
    run();
  }

  // Pairs well with: size changes the price and what gets added.
  all('[data-pair-size]').forEach(select => select.addEventListener('change', () => {
    const row = select.closest('[data-pair]');
    get('[data-pair-price]', row).textContent = select.selectedOptions[0].dataset.price;
    get('[data-add]', row).dataset.variant = select.value;
  }));

  // Reviews.
  const reviews = all('[data-review]');
  let shown = 0;
  all('[data-review-step]').forEach(button => button.addEventListener('click', () => {
    reviews[shown].hidden = true;
    shown = (shown + Number(button.dataset.reviewStep) + reviews.length) % reviews.length;
    reviews[shown].hidden = false;
  }));

  // Ask Phivo: the voice note stays in the browser until a real inbox is connected.
  const ask = get('[data-ask]');
  if (ask) {
    const button = get('[data-record]', ask), label = get('span', button), audio = get('[data-record-audio]', ask);
    const remove = get('[data-record-delete]', ask), status = get('[data-ask-status]', ask);
    let recorder, timer;
    const stop = () => { clearTimeout(timer); if (recorder?.state === 'recording') recorder.stop(); };
    button.addEventListener('click', async () => {
      if (recorder?.state === 'recording') return stop();
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const chunks = [];
        recorder = new MediaRecorder(stream);
        recorder.ondataavailable = e => chunks.push(e.data);
        recorder.onstop = () => {
          stream.getTracks().forEach(track => track.stop());
          audio.src = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType }));
          audio.hidden = remove.hidden = false;
          label.textContent = 'Record again';
        };
        recorder.start();
        label.textContent = 'Stop recording';
        timer = setTimeout(stop, 60000);
      } catch {
        status.textContent = 'We couldn’t use the microphone. You can type your question instead.';
      }
    });
    remove.addEventListener('click', () => { audio.removeAttribute('src'); audio.hidden = remove.hidden = true; label.textContent = 'Record a voice note'; });
    ask.closest('dialog').addEventListener('close', stop);
    ask.addEventListener('submit', e => {
      e.preventDefault();
      status.textContent = ask.elements.question.value.trim() || audio.src
        ? 'Looks good. This preview doesn’t send messages yet.'
        : 'Add a question or a voice note first.';
    });
  }
})();
