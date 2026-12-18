import { escape, icon, media, money } from '../components/ui.mjs';

const routines = [
  ['skin-coat', 'Skin & coat', 'A routine for healthy-looking skin, paws and coat from the inside and out.', ['augustines-superboost', 'faiths-cleanse-detox', 'augustines-superbalm']],
  ['mobility', 'Joints & mobility', 'Wholefood support for an active life, at every age.', ['augustines-superboost', 'little-universe', 'turmeric-powder']],
  ['digestion', 'Gut & digestion', 'Start with the gut. A healthy coat often starts there.', ['faiths-cleanse-detox', 'the-exchange', 'raw-coconut-oil']],
  ['everyday', 'Everyday wellness', 'Prevention begins with what goes into the bowl each day.', ['augustines-superboost', 'raw-coconut-oil', 'lecithin-powder']]
];

const tabIcons = {
  'skin-coat': '<ellipse cx="5.2" cy="10.2" rx="2.1" ry="2.8" transform="rotate(-20 5.2 10.2)"/><ellipse cx="9.3" cy="5.8" rx="2.1" ry="2.9"/><ellipse cx="14.7" cy="5.8" rx="2.1" ry="2.9"/><ellipse cx="18.8" cy="10.2" rx="2.1" ry="2.8" transform="rotate(20 18.8 10.2)"/><path d="M12 10.5c-2.9 0-6 3.6-6 6.4 0 1.9 1.4 2.8 2.9 2.8 1.1 0 2-.5 3.1-.5s2 .5 3.1.5c1.5 0 2.9-.9 2.9-2.8 0-2.8-3.1-6.4-6-6.4Z"/>',
  mobility: '<g transform="rotate(-45 12 12)"><rect x="6" y="9.8" width="12" height="4.4" rx="1"/><circle cx="5.2" cy="9.2" r="2.6"/><circle cx="5.2" cy="14.8" r="2.6"/><circle cx="18.8" cy="9.2" r="2.6"/><circle cx="18.8" cy="14.8" r="2.6"/></g>',
  digestion: '<path d="M3 11.5h18a9 9 0 0 1-18 0Z"/><rect x="2" y="9.4" width="20" height="2.4" rx="1.2"/><circle cx="8.5" cy="6.4" r="1.7"/><circle cx="12.4" cy="4.8" r="1.7"/><circle cx="16" cy="6.6" r="1.7"/>',
  everyday: '<path d="M12 21s-8.5-5.1-8.5-11A4.8 4.8 0 0 1 12 7.1 4.8 4.8 0 0 1 20.5 10c0 5.9-8.5 11-8.5 11Z"/>'
};
const solid = id => `<svg class="ast-finder__tabicon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${tabIcons[id]}</svg>`;

export function finder(root, products) {
  const by = new Map(products.map(p => [p.slug, p]));
  return `<section class="ast-finder" aria-labelledby="finder-title"><div class="ast-wrap">
    <div class="ast-finder__head"><div><p class="ast-eyebrow">Build their routine</p><h2 id="finder-title">What would you like to support?</h2></div>
      <p>Choose a focus and we’ll show a routine to start with. Every product works on its own too.</p></div>
    <div class="ast-finder__tabs" role="tablist" aria-label="Focus">${routines.map(([id, label], i) => `<button type="button" role="tab" id="tab-${id}" aria-controls="panel-${id}" aria-selected="${i === 0}" data-finder-tab="${id}">${solid(id)}<span>${label}</span></button>`).join('')}</div>
    ${routines.map(([id, label, text, slugs], i) => {
      const items = slugs.map(s => by.get(s));
      const total = items.reduce((n, p) => n + p.variants[0].price, 0);
      const pick = p => `${p.slug}:${p.variants[0].id}:1`;
      return `<div class="ast-finder__panel" role="tabpanel" id="panel-${id}" aria-labelledby="tab-${id}" ${i ? 'hidden' : ''}>
        <div class="ast-finder__intro"><h3>${label}</h3><p>${text}</p>
          <p class="ast-finder__total"><span>Routine total</span><strong data-routine-total>${money(total)}</strong></p>
          <div class="ast-finder__actions"><button type="button" class="ast-button ast-button--primary" data-add-routine="${items.map(pick).join(',')}">Add routine to bag ${icon('bag')}</button>
          <a class="ast-text-link" href="${root}collections/${id}.html">Shop all ${label.toLowerCase()} ${icon('arrow')}</a></div></div>
        <ol class="ast-finder__items">${items.map((p, n) => {
          const v = p.variants;
          const size = v.length > 1
            ? `<label class="ast-finder__size"><span class="ast-sr-only">Size for ${escape(p.name)}</span><select data-routine-size>${v.map(o => `<option value="${escape(o.id)}" data-price="${o.price}">${escape(o.label)}</option>`).join('')}</select>${icon('down')}</label>`
            : `<span class="ast-finder__size ast-finder__size--single" data-price="${v[0].price}">${escape(v[0].label)}</span>`;
          return `<li data-routine-item data-slug="${p.slug}" data-variant="${escape(v[0].id)}" data-price="${v[0].price}" data-qty="1">
            <span class="ast-finder__num">0${n + 1}</span>
            <a class="ast-finder__thumb" href="${root}products/${p.slug}.html" tabindex="-1" aria-hidden="true"><img src="${media(root, p.image)}" alt="" loading="lazy"></a>
            <div class="ast-finder__body"><a class="ast-finder__product" href="${root}products/${p.slug}.html"><b>${escape(p.name)}</b><small>${escape(p.hook)}</small></a>
              <div class="ast-finder__controls">${size}
                <div class="ast-quantity ast-quantity--compact" role="group" aria-label="Quantity of ${escape(p.name)}"><button type="button" data-routine-step="-1" aria-label="Decrease quantity">${icon('minus')}</button><output aria-live="polite">1</output><button type="button" data-routine-step="1" aria-label="Increase quantity">${icon('plus')}</button></div></div></div>
            <em data-routine-line>${money(v[0].price)}</em></li>`;
        }).join('')}</ol></div>`;
    }).join('')}
  </div></section>`;
}
