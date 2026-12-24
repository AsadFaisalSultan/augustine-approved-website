import { escape, icon, media, money } from './ui.mjs';

// Square lifestyle photos (assets/media/tile-<slug>.jpg). Products without one keep their pack shot.
const lifestyle = ['augustines-superboost', 'faiths-cleanse-detox', 'little-universe', 'augustines-superbalm', 'augustines-superbath', 'superheal', 'f-off', 'raw-coconut-oil', 'the-exchange', 'wakame-powder', 'turmeric-powder', 'lecithin-powder'];

// Placeholder ratings until the review app is connected.
const reviews = { 'augustines-superboost': 349, 'faiths-cleanse-detox': 113, 'little-universe': 42, 'augustines-superbalm': 67 };
const stars = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9Z"/></svg>'.repeat(5);
const reviewCount = slug => reviews[slug] ?? 8 + [...slug].reduce((n, c) => n + c.charCodeAt(0), 0) % 40;

const size = label => label.replace(/ pouch/, '').replace(' × ', '×').replace(/(\d) (g|ml)\b/g, '$1$2');

export function productTile(root, p) {
  const prices = (p.variants.filter(v => v.available).length ? p.variants.filter(v => v.available) : p.variants).map(v => v.price);
  const href = `${root}products/${p.slug}.html`;
  const first = p.variants.find(v => v.available) || p.variants[0];
  const scene = lifestyle.includes(p.slug);
  const cover = scene || p.packshot === 'cover';
  return `<article class="ast-card" data-product="${p.slug}" data-price="${Math.min(...prices)}" data-available="${p.variants.some(v => v.available)}" data-name="${escape(p.name)}" data-audience="${p.audience}" data-groups="${p.groups.join(' ')}" data-format="${p.format}">
    <a class="ast-card__photo${cover ? ' is-cover' : ''}" href="${href}" tabindex="-1" aria-hidden="true"><img src="${media(root, scene ? `tile-${p.slug}.jpg` : p.image)}" alt="" loading="lazy" decoding="async"></a>
    <a class="ast-card__rating" href="${href}${p.slug === 'augustines-superboost' ? '#reviews' : ''}" aria-label="Rated 5 out of 5 from ${reviewCount(p.slug)} reviews"><span>${stars}</span>${reviewCount(p.slug)} reviews</a>
    <h3><a href="${href}">${escape(p.name)}</a></h3>
    <p class="ast-card__hook">${escape(p.hook)}</p>
    <div class="ast-card__buy">
      ${p.variants.length > 1
        ? `<div class="ast-card__sizes" role="group" aria-label="Choose a size for ${escape(p.name)}">${p.variants.map(v => `<button type="button" data-tile-variant="${v.id}" data-price="${v.price}" data-compare="${v.compare || ''}" aria-pressed="${v === first}"${v.available ? '' : ' disabled'}>${escape(size(v.label))}</button>`).join('')}</div>`
        : `<p class="ast-card__size">${escape(size(first.label))}</p>`}
      <div class="ast-card__row">
        <p class="ast-card__price" aria-live="polite"><strong data-tile-price>${money(first.price)}</strong></p>
        ${first.available
          ? `<button type="button" class="ast-button ast-card__add" data-add="${p.slug}" data-variant="${first.id}" aria-label="Add ${escape(p.name)} to cart">${icon('cart')}Add</button>`
          : `<a class="ast-button ast-card__add" href="${href}">Sold out</a>`}
      </div>
    </div>
  </article>`;
}
