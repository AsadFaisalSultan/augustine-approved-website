import { escape, icon, media, money } from '../components/ui.mjs';

// Box photos from the live store.
const cdn = 'https://cdn.shopify.com/s/files/1/0576/3422/6255/';
const picks = [
  ['starter-pack', 'Daily foundations', 'files/StarterPack.jpg?v=1732056217'],
  ['healthy-skin-bundle', 'Skin & coat', 'files/Healthy_Skin_Bundle__98268.1702248252.1280.1280.jpg?v=1702337281'],
  ['vitality-pack', 'Vitality & mobility', 'products/Vitality_Pack__12804.1702248189.1280.1280.jpg?v=1702337441'],
  ['cleanse-detox-pack', 'Gut & cleanse', 'products/Cleanse_Detox_Pack__01936.1702248212.1280.1280.jpg?v=1702337439'],
  ['augustines-super-pack', 'A simple start', 'products/SuperPack_Pack__99471.1702248282.1280.1280.jpg?v=1702337201'],
  ['augustines-superfood-starter-kit', 'Homemade food', 'products/SuperFood_Starter_Kit_-_Original__75811.1702248319.1280.1280.jpg?v=1702337166']
];

const icons = {
  'starter-pack': '<path d="M12 21s-8.5-5.1-8.5-11A4.8 4.8 0 0 1 12 7.1 4.8 4.8 0 0 1 20.5 10c0 5.900-8.500 11-8.500 11Z"/>',
  'healthy-skin-bundle': '<path d="M12 2.500S5 10.200 5 14.800a7 7 0 0 0 14 0C19 10.200 12 2.500 12 2.500Z"/>',
  'vitality-pack': '<g transform="rotate(-45 12 12)"><rect x="6" y="9.800" width="12" height="4.400" rx="1"/><circle cx="5.200" cy="9.200" r="2.600"/><circle cx="5.200" cy="14.800" r="2.600"/><circle cx="18.800" cy="9.200" r="2.600"/><circle cx="18.800" cy="14.800" r="2.600"/></g>',
  'cleanse-detox-pack': '<path d="M3 11.500h18a9 9 0 0 1-18 0Z"/><rect x="2" y="9.400" width="20" height="2.400" rx="1.200"/><circle cx="8.500" cy="6.400" r="1.700"/><circle cx="12.400" cy="4.800" r="1.700"/><circle cx="16" cy="6.600" r="1.700"/>',
  'augustines-super-pack': '<path d="M11 21v-7.500C6.500 13.800 3.500 11 3.500 6c4.800 0 7.600 2.400 8.300 6 .700-4.600 3.800-7.500 8.700-7.500 0 5.400-3.200 8.800-7.500 9V21h-2Z"/>',
  'augustines-superfood-starter-kit': '<path d="M12 3 2.500 11H5v9.500h5.200V15h3.600v5.500H19V11h2.500L12 3Z"/>'
};
const solid = slug => `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${icons[slug]}</svg>`;

const tidy = text => String(text).replace(/(\d) (g|ml)\b/g, '$1$2');

export function bundleSets(products) {
  const by = new Map(products.map(p => [p.slug, p]));
  return picks.map(([slug, goal, photo]) => ({ ...by.get(slug), goal, photo: cdn + photo }));
}

export function bundles(root, products, { page = false } = {}) {
  const by = new Map(products.map(p => [p.slug, p]));
  const byName = new Map(products.filter(p => p.audience !== 'people').map(p => [p.name, p]));
  const sets = bundleSets(products);

  const panel = (p, i) => {
    const first = p.variants[0];
    return `<div class="ast-kit" role="tabpanel" id="kit-${p.slug}" aria-labelledby="kit-tab-${p.slug}" data-kit${i ? ' hidden' : ''}>
      <a class="ast-kit__photo" href="${root}products/${p.slug}.html" tabindex="-1" aria-hidden="true"><img src="${p.photo}" alt="" loading="lazy"></a>
      <div class="ast-kit__detail">
        <h3><a href="${root}products/${p.slug}.html">${escape(p.name)}</a></h3>
        <p class="ast-kit__hook">${escape(p.hook)}</p>
        ${p.variants.length > 1 ? `<div class="ast-kit__sizes" role="group" aria-label="Set size">${p.variants.map((v, n) => `<button type="button" data-kit-size="${v.id}" data-price="${money(v.price)}" data-compare="${v.compare ? money(v.compare) : ''}" data-save="${v.compare ? money(v.compare - v.price) : ''}" aria-pressed="${n === 0}">${escape(v.label)}</button>`).join('')}</div>` : ''}
        <ul class="ast-kit__contents" aria-label="In the box">${p.contents.map(([name, ...amounts]) => {
          const item = byName.get(name);
          return `<li><span class="ast-kit__thumb">${item ? `<img src="${media(root, item.image)}" alt="" loading="lazy">` : ''}</span><span>${escape(name)}</span><span data-kit-amounts="${escape(amounts.map(tidy).join('|'))}">${escape(tidy(amounts[0]))}</span></li>`;
        }).join('')}</ul>
        <p class="ast-kit__price" aria-live="polite"><strong data-kit-price>${money(first.price)}</strong>${first.compare ? `<del data-kit-compare>${money(first.compare)}</del><span>You save <b data-kit-save>${money(first.compare - first.price)}</b></span>` : ''}</p>
        <button type="button" class="ast-button ast-button--primary ast-kit__add" data-add="${p.slug}" data-variant="${first.id}">${icon('cart')}Add to cart</button>
      </div>
    </div>`;
  };

  return `<section class="ast-section ast-wrap ast-kits${page ? ' ast-kits--page' : ''}" id="builder" aria-label="Bundle builder">
    ${page ? '' : '<div class="ast-kits__head"><h2>Start with a bundle.</h2><p>Choose what you’d like to support, then the set size.</p></div>'}
    <div class="ast-kits__goals" role="tablist" aria-label="What would you like to support?">${sets.map((p, i) => `<button type="button" role="tab" id="kit-tab-${p.slug}" aria-controls="kit-${p.slug}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}" data-kit-tab="kit-${p.slug}">${solid(p.slug)}<span>${escape(p.goal)}</span></button>`).join('')}</div>
    ${sets.map(panel).join('')}
  </section>`;
}
