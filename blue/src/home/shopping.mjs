import { action, icon, link, picture } from '../components/ui.mjs';
import { productTile } from '../components/product-tile.mjs';

export function bestsellers(root, products) {
  return `<section class="ast-section ast-wrap" aria-labelledby="bestsellers">
    <div class="ast-section__head"><div><p class="ast-eyebrow">Wholefood supplements & skincare</p><h2 id="bestsellers">The daily essentials.</h2></div>${link('Shop all products', root + 'collections/all.html')}</div>
    <div class="ast-product-grid">${products.filter(p => p.featured).map(product => productTile(root, product)).join('')}</div>
  </section>`;
}
export function needs(root) {
  const needs = [
    ['Everyday wellness', 'Wholefood foundations for the daily bowl.', 'everyday'],
    ['Skin & coat', 'From the supplements you feed to the balm you apply.', 'skin-coat'],
    ['Joints & mobility', 'Daily support for a life in motion.', 'mobility'],
    ['Gut & digestion', 'Help build a routine around their digestion.', 'digestion']
  ];
  return `<section class="ast-needs" id="shop-by-need">
    <div class="ast-wrap ast-needs__grid">
      <div class="ast-needs__intro">${picture(root, 'everyday-bowl.jpg', 'A prepared bowl with a spoon of wholefood powder')}<p class="ast-eyebrow">Shop by need</p><h2>What would you like to support?</h2><p>Start with what matters for your dog today. We’ll show you where it fits in their routine.</p></div>
      <div class="ast-needs__links">${needs.map(([title, text, slug]) => `<a href="${root}collections/${slug}.html"><span><strong>${title}</strong><small>${text}</small></span>${icon('arrow')}</a>`).join('')}</div>
    </div>
  </section>`;
}
export function featureBundle(root) {
  return `<section class="ast-section ast-wrap ast-feature" aria-labelledby="bundle-title">
    <a class="ast-feature__image" href="${root}products/healthy-skin-bundle.html" aria-label="View the Healthy Skin Bundle">${picture(root, 'skin-bundle.jpg', '')}</a>
    <div class="ast-feature__copy"><p class="ast-eyebrow">The Healthy Skin Bundle</p><h2 id="bundle-title">Make skin care a daily habit.</h2><p>Start with a set that brings together wholefood supplements and topical care for your dog’s everyday routine.</p>${action('Explore the bundle', root + 'products/healthy-skin-bundle.html')}</div>
  </section>`;
}
