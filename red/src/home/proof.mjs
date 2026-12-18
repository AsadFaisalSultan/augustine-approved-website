import { escape, icon, link, media, money } from '../components/ui.mjs';
import { photos, featured, storyFor } from '../results-data.mjs';

const featuredProduct = slug => slug || 'healthy-skin-bundle';

function dialog(root, list, product) {
  const from = Math.min(...product.variants.map(v => v.price));
  const first = product.variants.find(v => v.available) || product.variants[0];
  return `<dialog class="ast-proof-dialog" data-proof-dialog aria-label="Before and after story">
    <button type="button" class="ast-proof-dialog__close ast-icon-button" data-proof-close aria-label="Close">${icon('close')}</button>
    <div class="ast-proof-dialog__body">
      <figure class="ast-proof-dialog__photo"><img alt="" data-proof-image></figure>
      <div class="ast-proof-dialog__story">
        <p class="ast-eyebrow" data-proof-tag></p><h3 data-proof-caption></h3><p class="ast-proof-dialog__text" data-proof-story></p>
        <a class="ast-proof-product" href="${root}products/${product.slug}.html"><img src="${media(root, product.image)}" alt="" loading="lazy"><span><small>The routine they used</small><b>${escape(product.name)}</b><em>From ${money(from)}</em></span>${icon('arrow')}</a>
        <div class="ast-proof-dialog__cta"><button type="button" class="ast-button ast-button--primary" data-add="${product.slug}" data-variant="${escape(first.id)}">Add to bag ${icon('bag')}</button></div>
        <div class="ast-proof-dialog__nav"><button type="button" data-proof-step="-1" aria-label="Previous photo">${icon('arrow')}</button><span data-proof-count></span><button type="button" data-proof-step="1" aria-label="Next photo">${icon('arrow')}</button></div>
      </div>
    </div>
  </dialog>
  <script type="application/json" data-proof-data>${JSON.stringify(list.map(p => ({ src: media(root, p.file), caption: p.caption, tag: p.tag, story: storyFor(p) })))}</script>`;
}

const tile = (root, p, i, eager) => `<li${p.wide ? ' class="is-wide"' : ''}><button type="button" data-proof-open="${i}" aria-label="Open the story: ${escape(p.caption)}, ${escape(p.tag)}">
  <img src="${media(root, p.file)}" alt="Before and after: ${escape(p.caption)}, ${escape(p.tag)}" width="${p.w}" height="${p.h}" loading="${eager ? 'eager' : 'lazy'}" decoding="async">
  <span class="ast-proof__cap"><b>${escape(p.caption)}</b><small>${escape(p.tag)}</small></span></button></li>`;

// Compact home strip: one swipeable row, then a card that leads to the full Results page.
export function proofStrip(root, products) {
  const product = products.find(p => p.slug === featuredProduct());
  return `<section class="ast-proof-strip" aria-labelledby="proof-title" data-proof><div class="ast-wrap">
    <div class="ast-proof-strip__head"><div><p class="ast-eyebrow">Before &amp; after</p><h2 id="proof-title">Real dogs. Real results.</h2></div>
      <div class="ast-proof-strip__tools">${link(`See all ${photos.length} results`, root + 'pages/results.html')}
        <div class="ast-proof-strip__arrows"><button type="button" data-strip-step="-1" aria-label="Scroll back">${icon('arrow')}</button><button type="button" data-strip-step="1" aria-label="Scroll forward">${icon('arrow')}</button></div></div></div>
    <ul class="ast-proof-strip__row" data-strip tabindex="0" aria-label="Before and after photos">${featured.map((p, i) => tile(root, p, i, i < 5)).join('')}
      <li class="ast-proof-strip__more"><a href="${root}pages/results.html"><span>${icon('arrow')}</span><b>See all ${photos.length} results</b><small>Every photo from our community</small></a></li></ul>
    <p class="ast-proof__fine">Individual results vary and are not a substitute for veterinary advice.</p>
  </div>${dialog(root, featured, product)}</section>`;
}

// Full gallery page content.
export function resultsGallery(root, products) {
  const product = products.find(p => p.slug === featuredProduct());
  return `<section class="ast-section ast-results-page" data-proof><div class="ast-wrap">
    <div class="ast-proof__head"><div><p class="ast-eyebrow">Before &amp; after</p><h1>Real dogs. Real results.</h1></div>
      <div class="ast-proof__lead"><p>${photos.length} before and after photos from the Augustine Approved community. Tap any photo for the story and the routine behind it.</p>${link('Shop the Healthy Skin Bundle', root + 'products/healthy-skin-bundle.html')}</div></div>
    <ul class="ast-proof__masonry">${photos.map((p, i) => tile(root, p, i, i < 6)).join('')}</ul>
    <p class="ast-proof__fine">Individual results vary and are not a substitute for veterinary advice.</p>
  </div>${dialog(root, photos, product)}</section>`;
}
