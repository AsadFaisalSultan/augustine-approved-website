import { accordion, action, consultUrl, crumbs, escape, icon, link, media, money, picture } from '../components/ui.mjs';
import { productTile } from '../components/product-tile.mjs';
import { plans } from '../plans.mjs';
import { newsletterBand } from './editorial.mjs';

const hero = (eyebrow, title, text, image, root) => `<section class="ast-wrap ast-info-hero"><div><p class="ast-eyebrow">${eyebrow}</p><h1>${title}</h1><p>${text}</p></div>${picture(root, image, '', '', true)}</section>`;

export function standardsPage(root) {
  const seals = [['seal-organic.png', 'Certified organic', 'The first company in the world to produce and market certified organic, human-grade products for dogs. Certification applies to individual formulas, and each product page says which.'],
    ['seal-made.png', 'Made in Australia', 'Made by hand, daily, in our Australian certified organic facility from the best local and imported ingredients.'],
    ['seal-keto.png', 'Keto friendly', 'Human and animal label products are keto friendly, which supports a healthy, lean body weight.'],
    ['seal-vegan.png', 'Vegan friendly', 'Cruelty free and low risk of contaminants. The wholefoods do the work.']];
  const out = ['Additives', 'Chemicals', 'Colourings', 'Dairy', 'Fillers', 'Flavourings', 'Grains', 'Gluten', 'GMOs', 'Irradiation', 'Meat or animal by-products', 'MSG', 'Preservatives', 'Synthetics', 'Salts', 'Sweeteners'];
  return `${crumbs(root, [['Our standards']])}
  ${hero('Our standards', 'What goes in the bowl, and what never does.', 'Most brands target a problem. We focus on prevention, which starts with what goes into the bowl every day. Here is how we hold ourselves to that.', 'faith-scene.jpg', root)}
  <section class="ast-wrap ast-seals">${seals.map(([img, name, text]) => `<article><img src="${root}assets/media/${img}" alt="" width="72" height="72" loading="lazy"><h2>${name}</h2><p>${text}</p></article>`).join('')}</section>
  <section class="ast-leaveout"><div class="ast-wrap"><div><p class="ast-eyebrow">What Augustine doesn’t approve</p><h2>The list of things we leave out.</h2></div><ul>${out.map(i => `<li>${i}</li>`).join('')}</ul></div></section>
  <section class="ast-wrap ast-process"><div><p class="ast-eyebrow">How it is made</p><h2>Small batches, made by hand.</h2></div>
    <ol><li><b>Sourced</b>Wholefood ingredients chosen for the job, from local and imported growers, with certification where it exists.</li>
    <li><b>Made</b>Blended by hand, daily, in our certified organic Australian facility. No fillers needed.</li>
    <li><b>Labelled</b>Every pack carries its certifications, ingredient list and feeding chart. If we can’t certify an ingredient, we say so.</li></ol></section>
  <section class="ast-wrap ast-info-cta"><div><h2>Have a question about an ingredient?</h2><p>Phivo is happy to talk it through, including sourcing and what each formula is for.</p></div>${action('Book a free call', consultUrl)}</section>
  ${newsletterBand(root)}`;
}

export function subscribePage(root, products) {
  const sb = products.find(p => p.slug === 'augustines-superboost');
  const base = sb.variants[0].price;
  const rows = [1, 2, 3, 4].map(n => {
    const full = base * n, once = Math.round(full * (1 - plans.packs[n])), sub = Math.round(once * (1 - plans.subscribe));
    return `<tr><th scope="row">${n === 1 ? 'Single' : `Pack of ${n}`}</th><td>${money(full)}</td><td>${money(once)}</td><td><strong>${money(sub)}</strong></td></tr>`;
  }).join('');
  return `${crumbs(root, [['Subscribe & save']])}
  ${hero('Subscribe & save', 'A routine is easier when it arrives on time.', `Daily care works because it’s daily. Subscribe to your core products, save ${Math.round(plans.subscribe * 100)}% on every delivery, and never run out of the tub.`, 'everyday-bowl.jpg', root)}
  <section class="ast-wrap ast-subscribe-info"><div><p class="ast-eyebrow">How it works</p><h2>Set it once. Change it any time.</h2></div>
    <ol><li><b>Choose</b>Pick a product and size, then “Subscribe &amp; save”. Deliveries every ${plans.intervals.join(', ')} days.</li><li><b>Save ${Math.round(plans.subscribe * 100)}%</b>Subscription pricing applies to every delivery, and stacks with pack savings.</li><li><b>Stay in control</b>Skip, swap or cancel any time. Phivo is always a call away.</li></ol></section>
  <section class="ast-wrap ast-savings"><div><p class="ast-eyebrow">An example</p><h2>${escape(sb.name)}, ${escape(sb.variants[0].label)}.</h2><p>Stock up on packs and subscribe for the lowest price per tub. Preview pricing only: final offers are still being confirmed.</p></div>
    <div class="ast-table-wrap"><table><thead><tr><th scope="col">Option</th><th scope="col">Regular</th><th scope="col">Pack saving</th><th scope="col">With subscription</th></tr></thead><tbody>${rows}</tbody></table></div></section>
  <section class="ast-wrap ast-section"><div class="ast-section__head"><h2>Start with a core product.</h2>${link('Shop all', root + 'collections/all.html')}</div>
    <div class="ast-product-grid">${products.filter(p => p.featured && p.subscribe).slice(0, 4).map(p => productTile(root, p)).join('')}</div></section>
  <section class="ast-wrap ast-info-cta"><div><h2>Questions about subscribing?</h2><p>Frequency, swapping products, pausing for a trip. Ask and we’ll sort it out.</p></div>${action('Ask Phivo', root + 'pages/contact.html')}</section>`;
}

export function guidesPage(root, products) {
  const withChart = products.filter(p => p.feeding || p.guideImage);
  return `${crumbs(root, [['Feeding guides']])}
  ${hero('Feeding guides', 'How much, and how to mix it.', 'The questions we hear most: what’s in it, how much do I give, and how do I mix it into their food? Find the chart for your dog (and your cat) here.', 'feeding-superboost.jpg', root)}
  <section class="ast-wrap ast-guide-steps"><ol><li><b>1 · Measure</b>Choose the daily amount for your dog’s weight and life stage from the chart. Use the Augustine Approved spoon where one is included.</li>
    <li><b>2 · Mix</b>Stir through the meal with a little water or coconut oil, kibble, canned, raw or home cooked.</li>
    <li><b>3 · Every day</b>Consistency matters more than quantity. Build up gradually and check with a professional if your dog has a health condition.</li></ol></section>
  <section class="ast-wrap ast-section"><div class="ast-section__head"><h2>Choose your product.</h2></div>
    <div class="ast-guide-list">${withChart.map(p => `<a href="${root}products/${p.slug}.html#directions">${picture(root, p.image, '')}<span><b>${escape(p.name)}</b><small>${p.feeding?.cat ? 'Dogs and cats' : 'Dogs'} · weight chart</small></span>${icon('arrow')}</a>`).join('')}</div></section>
  <section class="ast-wrap ast-info-cta"><div><h2>Cooking at home?</h2><p>Augustine’s SuperFood recipes are free, for puppies and adult dogs.</p></div>${action('See the recipes', root + 'pages/recipes.html')}</section>`;
}
