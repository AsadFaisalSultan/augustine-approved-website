import { plans } from '../plans.mjs';
import { reviewsFor } from '../reviews.mjs';
import { pageContent } from '../product-content.mjs';
import { accordion, consultUrl, crumbs, escape, icon, link, media, money, picture, shopUrl } from '../components/ui.mjs';

const classByFormat = { powder: 'supplements', topical: 'skincare', bundle: 'packs-bundles', pantry: 'human-label' };
const labelByFormat = { powder: 'Supplements', topical: 'Skincare', bundle: 'Packs & bundles', pantry: 'For people' };
const shortName = p => p.name.replace('Augustine’s ', '');
const shortSize = variant => variant.label.replace(/ pouch/, '').replace(/(\d) (g|ml)\b/g, '$1$2');
// Net grams from a variant id such as "220g" or "2x880g".
const grams = variant => {
  const match = variant.id.match(/^(?:(\d+)x)?(\d+)g$/);
  return match ? Number(match[1] || 1) * Number(match[2]) : 0;
};
const unitPrice = variant => grams(variant) ? `${money(variant.price / grams(variant) * 100)} per 100g` : '';
const stars = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.600 9.4l6.5-.9L12 2.600Z"/></svg>'.repeat(5);

function productGallery(root, p, content) {
  const gallery = content.gallery || [[p.image, p.name], ...p.gallery];
  return `<div class="ast-pd-gallery" data-gallery>
    <button class="ast-pd-gallery__hero" type="button" data-zoom aria-label="Enlarge product image">
      <img class="${content.gallery ? 'is-cover' : ''}" src="${media(root, gallery[0][0])}" alt="${escape(gallery[0][1])}" data-gallery-image fetchpriority="high">
      <span class="ast-pd-gallery__zoom">${icon('zoom')}</span>
    </button>
    <div class="ast-pd-gallery__row">
      <div class="ast-pd-gallery__thumbs" aria-label="Product images">${gallery.map(([src, alt, cover], i) =>
        `<button type="button" data-image="${media(root, src)}" data-alt="${escape(alt)}" data-cover="${cover ? 1 : ''}" aria-pressed="${i === 0}" aria-label="${escape(alt)}">${picture(root, src, '', cover ? 'is-cover' : '')}</button>`
      ).join('')}</div>
      ${content.videos ? `<button type="button" class="ast-pd-founder" data-modal-open="pdp-videos">
        <span class="ast-pd-founder__face"><img src="${media(root, 'founder-thumb.jpg')}" alt=""><i>${icon('play')}</i></span>
        <span class="ast-pd-founder__text"><b>A closer look <br>with our founder</b><small>${content.videos.length} short videos</small></span>
      </button>` : ''}
    </div>
    <dialog class="ast-gallery-dialog" data-gallery-dialog aria-label="Enlarged product image"><button class="ast-icon-button" data-close aria-label="Close enlarged image">${icon('close')}</button><img alt="" data-zoom-image></dialog>
  </div>`;
}

function buyBox(p, content, variant, extra = '') {
  const rating = content.rating;
  return `<div class="ast-pd-info">
    <h1>${escape(p.name)}</h1>
    <p class="ast-pd-sub">${escape(content.subtitle || p.hook)}</p>
    ${rating ? `<a class="ast-pd-rating" href="#reviews"><span class="ast-pd-stars" aria-hidden="true">${stars}</span><b>${rating.score}</b><span>${rating.count} reviews</span></a>` : ''}
    ${content.quotes ? `<p class="ast-pd-quotes">${content.quotes.map(q => `<q>${escape(q)}</q>`).join(' ')}</p>` : ''}
    <form id="ast-product-buy" class="ast-pd-buy" data-buy-product="${p.slug}">
      <div class="ast-pd-pricerow">
        <div><div class="ast-pd-price" data-pdp-price aria-live="polite"><span>${money(variant.price)}</span><small>AUD</small></div>
          <p class="ast-pd-unit" data-pdp-unit>${unitPrice(variant)}</p></div>
        ${content.calculator ? `<button type="button" class="ast-pd-calcbtn" data-modal-open="pdp-calculator">${icon('calculator')}Help me choose a size</button>` : ''}
      </div>
      <fieldset class="ast-pd-sizes"><legend class="ast-sr-only">Size</legend>
        ${p.variants.map(option => `<label><input type="radio" name="variant" value="${option.id}" ${option.id === variant.id ? 'checked' : ''}${option.available ? '' : ' disabled'}><span>${escape(shortSize(option))}</span></label>`).join('')}
      </fieldset>
      ${p.subscribe ? `<fieldset class="ast-pd-plans"><legend class="ast-sr-only">Purchase option</legend>
        <label class="ast-pd-plan"><input type="radio" name="plan" value="once" checked><span><b>One-time purchase</b></span><em data-plan-price="once">${money(variant.price)}</em></label>
        <label class="ast-pd-plan"><input type="radio" name="plan" value="sub"><span><b>Subscribe &amp; save ${Math.round(plans.subscribe * 100)}%</b><small>Skip, swap or cancel anytime.</small></span><em data-plan-price="sub"></em></label>
        <label class="ast-pd-freq">Deliver every <select name="interval">${plans.intervals.map(d => `<option value="${d}">${d} days</option>`).join('')}</select></label>
      </fieldset>` : ''}
      <div class="ast-pd-row">
        <div class="ast-quantity">
          <button type="button" data-buy-qty="-1" aria-label="Decrease quantity">${icon('minus')}</button>
          <label class="ast-sr-only" for="product-quantity">Quantity</label><input id="product-quantity" name="quantity" type="number" min="1" max="99" value="1" inputmode="numeric" required>
          <button type="button" data-buy-qty="1" aria-label="Increase quantity">${icon('plus')}</button>
        </div>
        <button class="ast-button ast-button--primary" data-buy-submit ${variant.available ? '' : 'disabled'}>${variant.available ? `${icon('cart')}Add to cart` : 'Sold out'}</button>
      </div>
    </form>
    ${p.caution ? `<p class="ast-pd-caution">${escape(p.caution)}</p>` : ''}
    <p class="ast-pd-ship">${icon('truck')}<span><b>Free shipping</b> in Australia over $199 (AUD)</span></p>
    ${extra}
  </div>`;
}

function story(root, p, content) {
  if (!p.headline) return '';
  return `<section class="ast-wrap ast-pd-story">
    <div class="ast-pd-story__photo">${picture(root, p.scene, p.name + ' with its ingredients')}</div>
    <div class="ast-pd-story__text"><h2>${escape(p.headline)}</h2><p>${escape(p.story)}</p>
      ${content.certifications ? `<ul class="ast-pd-certs" aria-label="Certifications">${content.certifications.map(([file, alt, wide]) => `<li${wide ? ' class="is-wide"' : ''}>${picture(root, `certs/${file}.svg`, alt)}</li>`).join('')}</ul>` : ''}
    </div>
  </section>`;
}

function bundleTable(p) {
  return `<div class="ast-table-wrap"><table><thead><tr><th scope="col">Product</th>${p.variants.map(v => `<th scope="col" data-size-column="${v.id}">${v.label}</th>`).join('')}</tr></thead><tbody>
    ${p.contents.map(([product, ...sizes]) => `<tr><th scope="row">${product}</th>${sizes.map((size, index) => `<td data-size-column="${p.variants[index].id}">${size}</td>`).join('')}</tr>`).join('')}
  </tbody></table></div>`;
}
const weightBands = ['Up to 5 kg', '5–11 kg', '11–25 kg', '25–45 kg', '45 kg+'];
function feedingTable(feeding) {
  return `<div class="ast-table-wrap"><table>
      <thead><tr><th scope="col">Dog weight</th><th scope="col">Puppy</th><th scope="col">Adult dog</th></tr></thead>
      <tbody>${weightBands.map((size, i) => `<tr><th scope="row">${size}</th><td>${feeding.puppy[i]}</td><td>${feeding.dog[i]}</td></tr>`).join('')}</tbody>
    </table></div>
    ${feeding.kitten ? `<p>Kittens ${feeding.kitten} and adult cats ${feeding.cat} a day.</p>` : ''}`;
}

function accordionList(root, p, content) {
  const directions = p.format === 'topical' ? 'How to apply' : p.format === 'pantry' ? 'How to use' : 'Feeding guide';
  const ingredients = content.ingredients
    ? `<p>Tap an ingredient to see what it is.</p><ul class="ast-pd-ingredients">${content.ingredients.map(([name], i) => `<li><button type="button" data-ingredient="${i}">${escape(name)}${icon('plus')}</button></li>`).join('')}</ul>`
    : `<p>${escape(p.ingredients || '')}</p>`;
  const analysis = p.analysis ? `<dl class="ast-analysis">${p.analysis.map(([key, value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`).join('')}</dl>` : '';
  const feeding = `<p>${escape(p.guide)}</p>${p.feeding ? feedingTable(p.feeding) : ''}
    ${content.calculator ? `<p><button type="button" class="ast-pd-textbtn" data-modal-open="pdp-calculator">${icon('calculator')}Work out your dog’s amount</button></p>` : ''}
    ${p.guideImage ? `<p><a href="${root}assets/media/${p.guideImage}" target="_blank" rel="noopener">Open the illustrated mixing guide</a></p>` : `<p><a href="${shopUrl}/products/${p.liveSlug || p.slug}">Check the current product label</a></p>`}`;
  const items = [
    p.contents ? accordion('What’s in the box', bundleTable(p), true) : accordion('Ingredients', ingredients, true),
    accordion(directions, feeding),
    analysis || p.nutrition ? accordion('Guaranteed analysis', analysis || picture(root, p.nutrition, 'Nutrition panel for ' + p.name)) : '',
    p.storage ? accordion('Storage & shelf life', `<p>${p.storage}</p>`) : '',
    p.recipe ? accordion(`Cook with ${shortName(p)}`, `<p>Choose the recipe for your dog’s life stage.</p><div class="ast-link-row">${link('Adult recipe', root + 'recipes/superfood-adult.html')}${link('Puppy recipe', root + 'recipes/superfood-puppy.html')}</div>`) : '',
    p.faqs ? accordion('Product FAQs', p.faqs.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join('')) : '',
    accordion('Shipping & returns', `<p>Australian express shipping is $15, with free express shipping on orders over $199 AUD. See <a href="${root}pages/shipping-returns.html">shipping & returns</a> for delivery and order enquiries.</p>`)
  ].join('').replaceAll('<details class="ast-accordion"', '<details name="pd-info" class="ast-accordion"');
  return `<div class="ast-pd-accordions">${items}</div>`;
}

const askPhoto = root => picture(root, 'ask-phivo.jpg', 'Phivo, founder of Augustine Approved, with his dog');
const askText = p => `<p>A question about ${escape(shortName(p))} or your dog? Ask him directly.</p>`;
const askButton = `<button type="button" class="ast-pd-ask__button" data-modal-open="pdp-ask">${icon('mic')}Ask now</button>`;
const askCall = `<p class="ast-pd-ask__call">Prefer a consult? <a href="${consultUrl}">Book a free call</a></p>`;

// Version 1: Ask Phivo card beside the accordions.
function details(root, p, content) {
  return `<section class="ast-wrap ast-pd-details">
    <aside class="ast-pd-ask">${askPhoto(root)}<div><h2>Ask Phivo</h2>${askText(p)}${askButton}${askCall}</div></aside>
    ${accordionList(root, p, content)}
  </section>`;
}

// Version 2: Ask Phivo as its own horizontal band.
function askBand(root, p) {
  return `<section class="ast-wrap ast-pd-talk"><div>
    ${askPhoto(root)}
    <div class="ast-pd-talk__text"><h2>Ask Phivo</h2>${askText(p)}</div>
    <div class="ast-pd-talk__actions">${askButton}${askCall}</div>
  </div></section>`;
}

const together = {
  'augustines-superboost': ['raw-coconut-oil', 'faiths-cleanse-detox'], 'faiths-cleanse-detox': ['the-exchange', 'raw-coconut-oil'], 'little-universe': ['augustines-superboost', 'turmeric-powder'],
  'augustines-superbalm': ['augustines-superbath', 'augustines-superboost'], 'augustines-superbath': ['augustines-superbalm', 'augustines-superboost'], 'the-exchange': ['faiths-cleanse-detox', 'raw-coconut-oil'],
  'turmeric-powder': ['raw-coconut-oil', 'lecithin-powder'], 'raw-coconut-oil': ['turmeric-powder', 'augustines-superboost'], 'lecithin-powder': ['turmeric-powder', 'raw-coconut-oil'], 'wakame-powder': ['augustines-superboost', 'raw-coconut-oil']
};
function pairs(root, p, content, products) {
  const picks = (together[p.slug] || []).map(slug => products.find(x => x.slug === slug)).filter(Boolean);
  if (p.format === 'bundle' || !picks.length) return '';
  return `<section class="ast-pd-pairs"><h2>Pairs well with</h2>
    <ul>${picks.map(item => {
      const first = item.variants.find(v => v.available) || item.variants[0];
      const note = content.pairNotes?.[item.slug];
      return `<li data-pair>
        <a class="ast-pd-pairs__image" href="${root}products/${item.slug}.html" tabindex="-1" aria-hidden="true"><img class="${item.packshot === 'cover' ? 'is-cover' : ''}" src="${media(root, item.image)}" alt="" loading="lazy"></a>
        <div><h3><a href="${root}products/${item.slug}.html">${escape(item.name)}</a></h3>${note ? `<p>${escape(note)}</p>` : ''}
          <div class="ast-pd-pairs__buy">${item.variants.length > 1
            ? `<select data-pair-size aria-label="Size of ${escape(item.name)}">${item.variants.map(v => `<option value="${v.id}" data-price="${money(v.price)}"${v.id === first.id ? ' selected' : ''}${v.available ? '' : ' disabled'}>${escape(shortSize(v))}</option>`).join('')}</select>`
            : `<span>${escape(shortSize(first))}</span>`}<b data-pair-price>${money(first.price)}</b></div></div>
        <button type="button" class="ast-pd-pairs__add" data-add="${item.slug}" data-variant="${first.id}" aria-label="Add ${escape(item.name)} to cart">${icon('plus')}Add</button>
      </li>`;
    }).join('')}</ul></section>`;
}

function reviewSection(root, p, content) {
  const list = [...reviewsFor(p.slug), ...(content.extraReviews || [])];
  if (!list.length) return '';
  const photos = content.reviewPhotos || [];
  return `<section class="ast-wrap ast-pd-reviews" id="reviews" data-reviews aria-label="Customer reviews">
    ${list.map((r, i) => {
      const photo = photos[i % photos.length];
      return `<figure data-review${i ? ' hidden' : ''}>
        ${photo ? `<div class="ast-pd-reviews__photo">${picture(root, photo, '')}</div>` : ''}
        <div class="ast-pd-reviews__text"><span class="ast-pd-stars" role="img" aria-label="5 out of 5 stars">${stars}</span>
          <blockquote>“${escape(r.text)}”</blockquote>
          <figcaption><b>${escape(r.dog)}</b> · ${escape(p.name)}</figcaption></div>
      </figure>`;
    }).join('')}
    <div class="ast-pd-reviews__nav">
      <button type="button" data-review-step="-1" aria-label="Previous review">${icon('arrow')}</button>
      <button type="button" data-review-step="1" aria-label="Next review">${icon('arrow')}</button>
      <button type="button" class="ast-pd-textbtn" data-modal-open="pdp-reviews">Read all reviews</button>
      <small>Sample reviews for the design preview.</small>
    </div>
  </section>
  <dialog class="ast-modal" id="pdp-reviews" aria-labelledby="pdp-reviews-title"><div class="ast-modal__frame">
    ${modalHead('pdp-reviews-title', 'Reviews')}
    ${list.map(r => `<div class="ast-pd-review-row"><span class="ast-pd-stars" role="img" aria-label="5 out of 5 stars">${stars}</span><h3>${escape(r.title)}</h3><p>${escape(r.text)}</p><small>${escape(r.dog)}</small></div>`).join('')}
    <p class="ast-modal__note">Sample reviews for the design preview.</p>
  </div></dialog>`;
}

const modalHead = (id, title) => `<div class="ast-modal__head"><h2 id="${id}">${title}</h2><button class="ast-icon-button" type="button" data-close aria-label="Close">${icon('close')}</button></div>`;

// Placeholder video set for the concept preview. Swap the titles for real footage later.
function videoModal(p, content) {
  const set = content.videos;
  if (!set) return '';
  return `<dialog class="ast-modal ast-modal--video" id="pdp-videos" aria-labelledby="pdp-videos-title"><div class="ast-modal__frame">
    ${modalHead('pdp-videos-title', `${escape(shortName(p))}, explained.`)}
    <div class="ast-videos" data-videos>
      <div class="ast-videos__stage"><div class="ast-video-ph" role="img" aria-label="Video placeholder"><span class="ast-video-ph__play">${icon('play')}</span><span class="ast-video-ph__note">Video coming soon</span></div>
        <p class="ast-videos__count" data-video-count>Video 1 of ${set.length}</p><h3 data-video-title>${set[0]}</h3></div>
      <ul class="ast-videos__list">${set.map((t, i) => `<li><button type="button" data-video-select="${i}" data-title="${escape(t)}" aria-pressed="${i === 0}"><span class="ast-videos__thumb">${icon('play')}</span><span><small>0${i + 1}</small><b>${escape(t)}</b></span></button></li>`).join('')}</ul>
    </div></div></dialog>`;
}

function ingredientDrawer(content) {
  if (!content.ingredients) return '';
  return `<dialog class="ast-pd-drawer" id="pdp-ingredient" aria-labelledby="pdp-ingredient-name">
    <div class="ast-pd-drawer__head"><span data-ingredient-count></span><button class="ast-icon-button" type="button" data-close aria-label="Close">${icon('close')}</button></div>
    <div class="ast-pd-drawer__body">${content.ingredients.map(([name, what, about], i) => `<article data-ingredient-panel="${i}" hidden><h2>${escape(name)}</h2><p class="ast-pd-drawer__what">${escape(what)}</p><p>${escape(about)}</p></article>`).join('')}
      <p class="ast-modal__note">Draft descriptions for review.</p></div>
    <div class="ast-pd-drawer__nav"><button type="button" data-ingredient-step="-1">${icon('arrow')}Previous</button><button type="button" data-ingredient-step="1">Next${icon('arrow')}</button></div>
  </dialog>`;
}

function calculatorModal(p, content) {
  if (!content.calculator || !p.feeding) return '';
  const data = {
    tsp: content.calculator.gramsPerTsp, feeding: p.feeding,
    sizes: p.variants.map(v => ({ id: v.id, label: shortSize(v), grams: grams(v), price: v.price, packs: Number(v.id.match(/^(\d+)x/)?.[1] || 1) }))
  };
  const pet = `<div class="ast-pd-pet" data-pet>
      <label>Pet<select data-pet-life><option value="dog">Adult dog</option><option value="puppy">Puppy</option>${p.feeding.cat ? '<option value="cat">Adult cat</option><option value="kitten">Kitten</option>' : ''}</select></label>
      <label data-pet-weight-label>Weight<select data-pet-weight><option value="">Choose</option>${weightBands.map((w, i) => `<option value="${i}">${w}</option>`).join('')}</select></label>
      <button type="button" class="ast-icon-button" data-pet-remove aria-label="Remove this pet" hidden>${icon('close')}</button>
    </div>`;
  return `<dialog class="ast-modal" id="pdp-calculator" aria-labelledby="pdp-calculator-title"><div class="ast-modal__frame" data-calculator="${escape(JSON.stringify(data))}">
    ${modalHead('pdp-calculator-title', 'Find your size.')}
    <div class="ast-pd-pets" data-pets>${pet}</div>
    <button type="button" class="ast-pd-textbtn" data-pet-add>${icon('plus')}Add another pet</button>
    <div class="ast-pd-result" data-result aria-live="polite"><p>Choose a weight to see how long each size lasts.</p></div>
    <p class="ast-modal__note">Estimate based on the daily minimum in the feeding guide, at ${content.calculator.gramsPerTsp}g per level teaspoon.</p>
  </div></dialog>`;
}

function askModal(p) {
  return `<dialog class="ast-modal" id="pdp-ask" aria-labelledby="pdp-ask-title"><form class="ast-modal__frame" data-ask>
    ${modalHead('pdp-ask-title', 'Ask Phivo')}
    <p class="ast-modal__lead">Type your question about ${escape(shortName(p))}, or record up to 60 seconds.</p>
    <label class="ast-pd-field">Your question<textarea name="question" rows="4"></textarea></label>
    <div class="ast-pd-record"><button type="button" class="ast-pd-textbtn" data-record>${icon('mic')}<span>Record a voice note</span></button><audio controls hidden data-record-audio></audio><button type="button" class="ast-pd-textbtn" data-record-delete hidden>Delete</button></div>
    <label class="ast-pd-field">Email for the reply<input type="email" name="email" required autocomplete="email"></label>
    <button class="ast-button ast-pd-ask__button">Send question</button>
    <p class="ast-modal__note" data-ask-status aria-live="polite">Preview only: nothing is sent yet.</p>
  </form></dialog>`;
}

export function productPage(root, p, products, { v2 = false } = {}) {
  const variant = p.variants.find(v => v.available) || p.variants[0];
  const content = pageContent[p.slug] || {};
  return `${crumbs(root, [[labelByFormat[p.format], `collections/${classByFormat[p.format]}.html`], [escape(p.name)]])}
    <div class="ast-wrap ast-pd${v2 ? ' ast-pd--v2' : ''}">
      ${productGallery(root, p, content)}
      ${buyBox(p, content, variant, v2 ? accordionList(root, p, content) : '')}
    </div>
    ${story(root, p, content)}
    ${v2 ? '' : details(root, p, content)}
    <div class="ast-wrap">${pairs(root, p, content, products)}</div>
    ${v2 ? askBand(root, p) : ''}
    ${reviewSection(root, p, content)}
    ${videoModal(p, content)}${ingredientDrawer(content)}${calculatorModal(p, content)}${askModal(p)}
    <div class="ast-sticky-buy" data-sticky-buy hidden><span class="ast-sticky-buy__name">${escape(p.name)}</span><span data-sticky-size>${escape(shortSize(variant))}</span><span data-sticky-price>${money(variant.price)}</span><button class="ast-button ast-button--primary" type="submit" form="ast-product-buy" data-sticky-submit ${variant.available ? '' : 'disabled'}>${variant.available ? 'Add to cart' : 'Sold out'}</button></div>`;
}
