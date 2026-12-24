import { link } from '../components/ui.mjs';
import { productTile } from '../components/product-tile.mjs';

const limit = 8;

// [key, tab name, which products, link label, link]
const tabs = [
  ['featured', 'Featured', p => p.featured, 'Shop all products', 'collections/all.html'],
  ['supplements', 'Supplements', p => p.groups.includes('supplements'), 'Shop all supplements', 'collections/supplements.html'],
  ['skincare', 'Skincare', p => p.groups.includes('skincare'), 'Shop all skincare', 'collections/skincare.html'],
  ['packs', 'Packs & bundles', p => p.groups.includes('packs-bundles'), 'Shop all packs', 'collections/packs-bundles.html'],
  ['cats', 'Cat friendly', p => Boolean(p.feeding?.cat), 'Shop all products', 'collections/all.html'],
  ['people', 'Human label', p => p.groups.includes('human-label'), 'Shop all human label', 'collections/human-label.html']
];

export function essentials(root, products) {
  return `<section class="ast-section ast-wrap ast-essentials" aria-labelledby="bestsellers">
    <div class="ast-section__head"><div><p class="ast-eyebrow">Wholefood supplements & skincare</p><h2 id="bestsellers">The daily essentials.</h2></div>
      ${tabs.map(([key, , , label, href], i) => `<span data-shelf-link="${key}"${i ? ' hidden' : ''}>${link(label, root + href)}</span>`).join('')}</div>
    <div class="ast-shelf-tabs" role="tablist" aria-label="Product categories">${tabs.map(([key, name], i) => `<button type="button" role="tab" id="shelf-tab-${key}" aria-controls="shelf-${key}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}" data-shelf="${key}">${name}</button>`).join('')}</div>
    ${tabs.map(([key, , match], i) => `<div class="ast-shelf" role="tabpanel" id="shelf-${key}" aria-labelledby="shelf-tab-${key}"${i ? ' hidden' : ''}>${products.filter(match).slice(0, limit).map(p => productTile(root, p)).join('')}</div>`).join('')}
  </section>`;
}
