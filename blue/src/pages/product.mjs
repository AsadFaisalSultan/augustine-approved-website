import { plans } from '../plans.mjs';
import { reviewsFor } from '../reviews.mjs';
import { productTile } from '../components/product-tile.mjs';
import { accordion, action, consultUrl, crumbs, escape, icon, link, media, money, picture, shopUrl } from '../components/ui.mjs';

const classByFormat = { powder: 'supplements', topical: 'skincare', bundle: 'packs-bundles', pantry: 'human-label' };
const labelByFormat = { powder: 'Supplements', topical: 'Skincare', bundle: 'Packs & bundles', pantry: 'For people' };

function productGallery(root, product) {
  const gallery = [[product.image, product.name + ' · ' + product.variants[0].label], ...product.gallery];
  return `<div class="ast-gallery" data-gallery style="--tile-tone:${product.tone}">
    <div class="ast-gallery__hero">
      <button class="ast-gallery__zoom" type="button" data-zoom aria-label="Enlarge product image">
        <img src="${media(root, product.image)}" alt="${escape(product.name)}" data-gallery-image data-main-photo fetchpriority="high">
        <span>${icon('plus')}</span>
      </button>
    </div>
    ${gallery.length > 1 ? `<div class="ast-gallery__thumbs" aria-label="Product images">${gallery.map(([src, alt], i) =>
      `<button type="button" data-image="${media(root, src)}" data-alt="${escape(alt)}" aria-pressed="${i === 0}" aria-label="${escape(alt)}">${picture(root, src, '')}</button>`
    ).join('')}</div>` : ''}
    <p class="ast-gallery-caption" data-gallery-caption>${escape(gallery[0][1])}</p>
    <dialog class="ast-gallery-dialog" data-gallery-dialog aria-label="Enlarged product image"><button class="ast-icon-button" data-close aria-label="Close enlarged image">${icon('close')}</button><img alt="" data-zoom-image></dialog>
  </div>`;
}
function price(variant) {
  return `${variant.compare ? `<del>${money(variant.compare)}</del>` : ''}<span>${money(variant.price)}</span><small>AUD</small>`;
}
function buyBox(root, p, variant) {
  const single = p.variants.length === 1;
  return `<div class="ast-pdp__info">
    <p class="ast-eyebrow">${p.label}</p><h1>${escape(p.name)}</h1><p class="ast-pdp__summary">${escape(p.description)}</p>
    ${videos(p)}
    <ul class="ast-pdp__benefits">${p.benefits.map(benefit => `<li>${icon('check')}${escape(benefit)}</li>`).join('')}</ul>
    <form id="ast-product-buy" class="ast-buy" data-buy-product="${p.slug}">
      <div class="ast-buy__price" data-pdp-price aria-live="polite">${price(variant)}</div>
      <p class="ast-buy__unit" data-pdp-note></p>
      <fieldset class="ast-buy__sizes${single ? ' ast-buy__sizes--single' : ''}"><legend>${p.format === 'bundle' ? 'Choose a set size' : 'Size'}</legend>
        ${p.variants.map(option => `<label><input type="radio" name="variant" value="${option.id}" ${option.id === variant.id ? 'checked' : ''}${option.available ? '' : ' disabled'}><span><b>${escape(option.label)}</b><i>${money(option.price)}</i>${option.compare ? `<em>Save ${money(option.compare - option.price)}</em>` : ''}${!option.available ? '<em>Sold out</em>' : ''}</span></label>`).join('')}
      </fieldset>
      ${p.subscribe ? `<fieldset class="ast-buy__plan"><legend>Purchase option</legend>
        <label class="ast-plan"><input type="radio" name="plan" value="once" checked><span class="ast-plan__body">
          <span class="ast-plan__title"><b>One-time purchase</b><em data-plan-price="once"></em></span><small>Order when you need it. No commitment.</small></span></label>
        <div class="ast-plan-wrap"><label class="ast-plan ast-plan--sub"><input type="radio" name="plan" value="sub"><span class="ast-plan__body">
          <span class="ast-plan__title"><b>Subscribe &amp; save ${Math.round(plans.subscribe * 100)}%</b><em data-plan-price="sub"></em></span>
          <small>Delivered on repeat. Skip, swap or cancel any time.</small>
          <span class="ast-plan__freq" role="radiogroup" aria-label="Delivery frequency"><span class="ast-plan__freq-label">Deliver every</span>${plans.intervals.map((d, i) => `<label><input type="radio" name="interval" value="${d}" ${i === 0 ? 'checked' : ''}><span>${d} days</span></label>`).join('')}</span></span></label>
          <button type="button" class="ast-info-button" data-modal-open="subscribe-info" aria-label="How subscriptions work">${icon('info')}</button></div>
      </fieldset>` : ''}
      <div class="ast-buy__row"><div class="ast-quantity">
        <button type="button" data-buy-qty="-1" aria-label="Decrease quantity">${icon('minus')}</button>
        <label class="ast-sr-only" for="product-quantity">Quantity</label><input id="product-quantity" name="quantity" type="number" min="1" max="99" value="1" inputmode="numeric" required>
        <button type="button" data-buy-qty="1" aria-label="Increase quantity">${icon('plus')}</button>
      </div><button class="ast-button ast-button--primary" data-buy-submit ${variant.available ? '' : 'disabled'}>${variant.available ? 'Add to bag' : 'Sold out'} ${icon('bag')}</button></div>
    </form>
    ${p.caution ? `<p class="ast-caution">${escape(p.caution)}</p>` : ''}
    <ul class="ast-buy__assurance">
      <li>${icon('box')}<span>Free AU express shipping over $199</span></li>
      <li>${icon('lock')}<span>Secure checkout</span></li>
      <li>${icon('hex')}<span>${p.certifications ? escape(p.certifications) : 'Made in Australia'}</span></li>
    </ul>
    <p class="ast-buy__help">Not sure where to start? <a href="${consultUrl}">Book a free call with Phivo</a></p>
  </div>`;
}
// Placeholder video set for the concept preview. Swap `title`/`src` for real footage later.
const videoSet = ['Overview', 'Ingredients', 'How to feed', 'Puppies', 'Senior dogs', 'Cats', 'Storage'];
function videos(p) {
  if (p.slug !== 'augustines-superboost') return '';
  return `<button type="button" class="ast-video-link" data-modal-open="pdp-videos"><span class="ast-video-link__icon">${icon('play')}</span><span><b>Watch Phivo explain ${escape(p.name.replace('Augustine’s ', ''))}</b><small>${videoSet.length} short videos</small></span>${icon('arrow')}</button>`;
}
function videoModal(p) {
  if (p.slug !== 'augustines-superboost') return '';
  const short = escape(p.name.replace('Augustine’s ', ''));
  return `<dialog class="ast-modal ast-modal--video" id="pdp-videos" aria-labelledby="pdp-videos-title"><div class="ast-modal__frame">
    <div class="ast-modal__head"><div><p class="ast-eyebrow">Meet Phivo</p><h2 id="pdp-videos-title">${short}, explained.</h2></div><button class="ast-icon-button" data-close aria-label="Close videos">${icon('close')}</button></div>
    <div class="ast-videos" data-videos>
      <div class="ast-videos__stage"><div class="ast-video-ph" role="img" aria-label="Video placeholder"><span class="ast-video-ph__play">${icon('play')}</span><span class="ast-video-ph__note">Video coming soon</span></div>
        <p class="ast-videos__count" data-video-count>Video 1 of ${videoSet.length}</p><h3 data-video-title>${videoSet[0]}</h3></div>
      <ul class="ast-videos__list">${videoSet.map((t, i) => `<li><button type="button" data-video-select="${i}" data-title="${escape(t)}" aria-pressed="${i === 0}"><span class="ast-videos__thumb">${icon('play')}</span><span><small>0${i + 1}</small><b>${escape(t)}</b></span></button></li>`).join('')}</ul>
    </div></div></dialog>`;
}
function subscribeModal(p) {
  if (!p.subscribe) return '';
  const off = Math.round(plans.subscribe * 100);
  return `<dialog class="ast-modal ast-modal--info" id="subscribe-info" aria-labelledby="subscribe-info-title"><div class="ast-modal__frame">
    <div class="ast-modal__head"><div><p class="ast-eyebrow">Subscribe &amp; save</p><h2 id="subscribe-info-title">How subscribing works.</h2></div><button class="ast-icon-button" data-close aria-label="Close">${icon('close')}</button></div>
    <p class="ast-modal__lead">A routine is easier when it arrives on time. Pick your size and how often you need it, and we’ll send it on repeat.</p>
    <ol class="ast-steps"><li><b>Choose your rhythm</b><span>Select a size, then a delivery every ${plans.intervals.join(', ').replace(/, (\d+)$/, ' or $1')} days.</span></li>
      <li><b>Save ${off}% every delivery</b><span>Subscribers pay ${off}% less than the one-time price, every time.</span></li>
      <li><b>Stay in control</b><span>Skip, swap or cancel whenever you like. Phivo is always a call away.</span></li></ol>
    <dl class="ast-modal__faq"><div><dt>Can I change my size?</dt><dd>Yes. Swap sizes before any delivery.</dd></div><div><dt>Is there a minimum?</dt><dd>No lock-in. Cancel any time.</dd></div></dl>
    <p class="ast-modal__note">Preview only: offer details will be confirmed before launch.</p>
    <button type="button" class="ast-button ast-button--primary" data-close>Got it</button></div></dialog>`;
}
function bundleTable(p) {
  return `<div class="ast-table-wrap"><table><thead><tr><th scope="col">Product</th>${p.variants.map(v => `<th scope="col" data-size-column="${v.id}">${v.label}</th>`).join('')}</tr></thead><tbody>
    ${p.contents.map(([product, ...sizes]) => `<tr><th scope="row">${product}</th>${sizes.map((size, index) => `<td data-size-column="${p.variants[index].id}">${size}</td>`).join('')}</tr>`).join('')}
  </tbody></table></div>`;
}
function feedingTable(feeding) {
  const sizes = ['Up to 5 kg', '5–11 kg', '11–25 kg', '25–45 kg', '45 kg+'];
  const rule = feeding.rule || 'Daily minimum';
  return `<div class="ast-measure" data-measure hidden>
      <label>Animal & life stage<select data-life><option value="dog">Adult dog</option><option value="puppy">Puppy</option>${feeding.kitten ? `<option value="cat" data-amount="${feeding.cat}">Adult cat</option><option value="kitten" data-amount="${feeding.kitten}">Kitten</option>` : ''}</select></label>
      <label data-weight-label>Dog weight<select data-weight><option value="">Select weight</option>${sizes.map((size,i)=>`<option value="${i}" data-puppy="${feeding.puppy[i]}" data-dog="${feeding.dog[i]}">${size}</option>`).join('')}</select></label>
      <div class="ast-measure-result"><span>${rule}</span><output data-serving aria-live="polite">Select your dog’s weight</output></div>
    </div>
    <details class="ast-serving-table" open><summary>View the full feeding chart</summary>
    <p class="ast-feeding-label">${feeding.caption || 'Daily minimum amounts from the Australian pack. Choose the measure for your dog’s weight and life stage.'}</p>
    ${feeding.note ? `<p>${feeding.note}</p>` : ''}
    <div class="ast-table-wrap"><table>
      <thead><tr><th scope="col">Dog weight</th><th scope="col">Puppy</th><th scope="col">Adult dog</th></tr></thead>
      <tbody>${sizes.map((size, index) => `<tr><th scope="row">${size}</th><td>${feeding.puppy[index]}</td><td>${feeding.dog[index]}</td></tr>`).join('')}</tbody>
    </table></div>
    ${feeding.kitten ? `<dl class="ast-feeding-species"><div><dt>Kitten</dt><dd>${feeding.kitten}</dd></div><div><dt>Adult cat</dt><dd>${feeding.cat}</dd></div></dl>` : '<p>For cats, check the feline directions linked from the pack before feeding.</p>'}</details>`;

}

function productDetails(root, p) {
  const liveUrl = `${shopUrl}/products/${p.liveSlug || p.slug}`;
  const sourceLabel = p.format === 'topical' ? 'See label directions' : 'Check the current product label';
  const sourceLink = `<a href="${liveUrl}">${sourceLabel}</a>`;
  const species = p.feeding ? feedingTable(p.feeding) : p.format === 'powder' ? `<dl class="ast-feeding-species"><div><dt>Dogs</dt><dd>${p.guideImage ? 'Check the chart below for your dog’s size and life stage.' : 'Use the current label to choose the serving for your dog.'}</dd></div><div><dt>Cats</dt><dd>${p.guideImage ? 'Use the cat instructions on the chart where listed.' : 'Check the current label or contact Augustine Approved for feline guidance.'}</dd></div></dl>` : '';
  const chart = p.guideImage ? `<p class="ast-original-chart"><a href="${root}assets/media/${p.guideImage}" target="_blank" rel="noopener">Open the brand’s illustrated mixing guide ${icon('external')}</a></p>` : '';
  const analysis = p.analysis ? `<dl class="ast-analysis">${p.analysis.map(([key, value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`).join('')}</dl>` : '';
  const directions = p.format === 'topical' ? 'How to apply' : p.format === 'pantry' ? 'How to use' : 'Feeding guide';
  return `<nav class="ast-pdp-index ast-wrap" aria-label="Product information">
    ${p.headline ? '<a href="#formula">Overview</a>' : ''}<a href="#product-details">${p.contents ? 'Inside the box' : 'Ingredients'}</a><a href="#directions">${directions}</a>${analysis ? '<a href="#nutrition">Nutrition</a>' : ''}${reviewsFor(p.slug).length ? '<a href="#reviews">Reviews</a>' : ''}${p.faqs ? '<a href="#questions">Product FAQs</a>' : ''}
  </nav>
  ${p.headline ? `<section class="ast-formula ast-wrap" id="formula"><div class="ast-formula-photo">${picture(root, p.scene, p.name + ' with its ingredients')}</div><div><p class="ast-eyebrow">The formula</p><h2>${escape(p.headline)}</h2><p>${escape(p.story)}</p></div></section>` : ''}
  <section class="ast-wrap ast-pdp-details" id="product-details"><div class="ast-pdp-details__head"><p class="ast-eyebrow">Product guide</p><h2>${p.contents ? 'Inside the box.' : 'Know what’s inside.'}</h2><p>${sourceLink}</p></div>
    <div>
      ${p.contents ? accordion('What’s in the box', bundleTable(p), true) : accordion('Ingredients', `<p>${escape(p.ingredients)}</p>`, true)}
      <div id="directions">${accordion(directions, `<p>${escape(p.guide)}</p>${p.caution ? `<p><strong>${p.caution}</strong></p>` : ''}${species}${chart}`, true)}</div>
      ${analysis || p.nutrition ? `<div id="nutrition">${accordion('Guaranteed analysis', analysis || picture(root,p.nutrition,'Nutrition panel for '+p.name))}</div>` : ''}
      ${p.storage ? accordion('Storage & shelf life', `<p>${p.storage}</p>`) : ''}
      ${p.recipe ? accordion('Cook with SuperBoost', `<p>Choose the recipe for your dog’s life stage.</p><div class="ast-link-row">${link('Adult recipe',root+'recipes/superfood-adult.html')}${link('Puppy recipe',root+'recipes/superfood-puppy.html')}</div>`) : ''}
      ${p.faqs ? `<div id="questions">${accordion('Product FAQs', p.faqs.map(([q,a]) => `<h3>${q}</h3><p>${a}</p>`).join(''))}</div>` : ''}
      ${accordion('Shipping & returns', `<p>Australian express shipping is $15, with free express shipping on orders over $199 AUD. See <a href="${root}pages/shipping-returns.html">shipping & returns</a> for delivery and order enquiries.</p>`)}
    </div>
  </section>`;

}



const together = {
  'augustines-superboost': ['raw-coconut-oil', 'faiths-cleanse-detox'], 'faiths-cleanse-detox': ['the-exchange', 'raw-coconut-oil'], 'little-universe': ['augustines-superboost', 'turmeric-powder'],
  'augustines-superbalm': ['augustines-superbath', 'augustines-superboost'], 'augustines-superbath': ['augustines-superbalm', 'augustines-superboost'], 'the-exchange': ['faiths-cleanse-detox', 'raw-coconut-oil'],
  'turmeric-powder': ['raw-coconut-oil', 'lecithin-powder'], 'raw-coconut-oil': ['turmeric-powder', 'augustines-superboost'], 'lecithin-powder': ['turmeric-powder', 'raw-coconut-oil'], 'wakame-powder': ['augustines-superboost', 'raw-coconut-oil']
};
function boughtTogether(root, p, products, variant) {
  const picks = (together[p.slug] || []).map(slug => products.find(x => x.slug === slug)).filter(Boolean);
  if (p.format === 'bundle' || p.audience !== 'dogs' || !picks.length) return '';
  const items = [p, ...picks];
  const total = items.reduce((n, item) => n + item.variants[0].price, 0);
  return `<section class="ast-wrap ast-together" data-together><div class="ast-together__head"><p class="ast-eyebrow">Better together</p><h2>Often added with this.</h2></div>
    <ul class="ast-together__list">${items.map((item, i) => `<li><label><input type="checkbox" data-together-item="${item.slug}:${item.variants[0].id}" data-price="${item.variants[0].price}" checked ${i === 0 ? 'disabled' : ''}>
      <img src="${media(root, item.image)}" alt=""><span><b>${i === 0 ? 'This item: ' : ''}${escape(item.name)}</b><small>${escape(item.variants[0].label)} · ${money(item.variants[0].price)}</small></span></label></li>`).join('')}</ul>
    <div class="ast-together__buy"><p><span>Total</span><strong data-together-total>${money(total)}</strong></p><button type="button" class="ast-button ast-button--primary" data-together-add>Add selected to bag ${icon('bag')}</button></div></section>`;
}

const formatName = { powder: 'Powder', topical: 'Topical care', bundle: 'Set', pantry: 'Pantry staple' };
function glance(p) {
  const rows = [['Format', p.format === 'powder' && /oil/i.test(p.name) ? 'Oil' : formatName[p.format]], ['For', p.audience === 'people' ? 'People' : p.feeding?.cat ? 'Dogs & cats' : 'Dogs'],
    ['Certification', p.certifications || 'Made in Australia'], [p.variants.length > 1 ? 'Sizes' : 'Size', p.variants.length > 1 ? `${p.variants.length} options` : p.variants[0].label]];
  return `<dl class="ast-glance ast-wrap">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${escape(v)}</dd></div>`).join('')}</dl>`;
}
function leaveOut() {
  const items = ['Additives', 'Fillers', 'Flavourings', 'Preservatives', 'Colourings', 'Synthetics', 'GMOs', 'Irradiation', 'Gluten', 'MSG', 'Sweeteners'];
  return `<section class="ast-leaveout"><div class="ast-wrap"><div><p class="ast-eyebrow">What Augustine doesn’t approve</p><h2>What we leave out matters as much.</h2></div>
    <ul>${items.map(i => `<li>${i}</li>`).join('')}</ul></div></section>`;
}
function howItWorks(p) {
  if (!p.subscribe) return '';
  return `<section class="ast-wrap ast-subscribe-info"><div><p class="ast-eyebrow">Subscribe &amp; save</p><h2>A routine is easier when it arrives on time.</h2></div>
    <ol><li><b>Choose</b>Pick your size and how often you need it, from every ${plans.intervals[0]} to ${plans.intervals.at(-1)} days.</li>
    <li><b>Save ${Math.round(plans.subscribe * 100)}%</b>Subscribers save on every delivery, and packs of 2 to 4 save more.</li>
    <li><b>Stay flexible</b>Skip, swap or cancel any time. Phivo is always a call away.</li></ol></section>`;
}
function productReviews(root, p) {
  const list = reviewsFor(p.slug);
  if (!list.length) return '';
  const star = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.5 8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5L12 2.5Z"/></svg>'.repeat(5);
  return `<section class="ast-wrap ast-pdp-reviews" id="reviews"><div class="ast-pdp-reviews__head"><p class="ast-eyebrow">Customer reviews</p><h2>From dogs’ people.</h2></div>
    <div class="ast-pdp-reviews__list">${list.map(r => `<figure><span class="ast-stars" role="img" aria-label="5 out of 5 stars">${star}</span><h3>${escape(r.title)}</h3><blockquote>${escape(r.text)}</blockquote><figcaption>${escape(r.name)} · ${escape(r.dog)}</figcaption></figure>`).join('')}</div>
    <p class="ast-reviews__note">Sample reviews for the design preview.</p></section>`;
}

export function productPage(root, p, products) {
  const variant = p.variants.find(v => v.available) || p.variants[0];
  const related = products.filter(item => item.slug !== p.slug && (item.groups.includes(classByFormat[p.format]) || item.groups.some(group => p.groups.includes(group)))).slice(0, 4);
  return `${crumbs(root, [[labelByFormat[p.format], `collections/${classByFormat[p.format]}.html`], [escape(p.name)]])}
    <div class="ast-wrap ast-pdp">
      ${productGallery(root, p)}
      ${buyBox(root, p, variant)}
    </div>
    ${glance(p)}
    ${boughtTogether(root, p, products, variant)}
    ${productDetails(root, p)}
    ${p.audience === 'dogs' ? leaveOut() : ''}
    ${productReviews(root, p)}
    ${howItWorks(p)}
    ${subscribeModal(p)}${videoModal(p)}
    ${related.length ? `<section class="ast-wrap ast-section ast-related"><div class="ast-section__head"><h2>Build their routine.</h2>${link('Shop the range', root + 'collections/all.html')}</div><div class="ast-product-grid">${related.map(product => productTile(root, product)).join('')}</div></section>` : ''}
    <aside class="ast-pdp-consult"><div class="ast-wrap"><div><h2>Questions about this product?</h2><p>Talk with Phivo about how to use it.</p></div>${action('Book a free call', consultUrl, 'light')}</div></aside>
    <div class="ast-sticky-buy" data-sticky-buy hidden><span class="ast-sticky-buy__name">${escape(p.name)}</span><span data-sticky-price>${money(variant.price)}</span><button class="ast-button ast-button--primary" type="submit" form="ast-product-buy" data-sticky-submit ${variant.available ? '' : 'disabled'}>${variant.available ? 'Add to bag' : 'Sold out'}</button></div>`;
}
