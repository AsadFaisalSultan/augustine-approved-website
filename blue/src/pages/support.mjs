import { accordion, action, consultUrl, crumbs, email, escape, icon, link, shopUrl } from '../components/ui.mjs';

export const supportTitles = {
  faq: 'Frequently asked questions', contact: 'Contact', 'shipping-returns': 'Shipping & returns',
  stockists: 'Stockists', account: 'Your account', trade: 'Wholesale & distribution', privacy: 'Privacy', terms: 'Terms'
};

const contactLinks = `<a href="mailto:${email}">${email}</a><a href="tel:+61402213300">+61 402 213 300</a>`;
function contactForm(trade) {
  return `<form class="ast-contact-form" data-contact-form data-subject="${trade ? 'Trade enquiry' : 'Augustine Approved enquiry'}">
    <label>${trade ? 'Contact name' : 'Name'}<input name="name" autocomplete="name" required></label>
    <label>Email<input name="email" type="email" autocomplete="email" required></label>
    ${trade ? '<label>Business name<input name="business" autocomplete="organization" required></label><label>Trade type<select name="trade"><option>Wholesale</option><option>Distribution</option></select></label>' : '<label>How can we help?<select name="topic"><option>Product question</option><option>Order or shipping</option><option>Returns</option><option>Something else</option></select></label>'}
    <label class="ast-contact-form__message">Message<textarea name="message" rows="5" required></textarea></label>
    <button class="ast-button ast-button--primary">Open email draft ${icon('arrow')}</button>
    <p class="ast-form-note" aria-live="polite" data-form-status>Opens your email app with your message ready to send.</p>
  </form>`;
}

const stockists = [
  { state: 'NSW', name: 'Scratch And Sniff', address: '206 River Street, Ballina NSW 2478', phone: '0438 063 552' },
  { state: 'NSW', name: 'The Curious Dog and Raw Health 4 Dogs', address: 'Unit 1, 17 Machinery Drive, Tweed Heads South NSW 2486', phone: '0417 703 834' },
  { state: 'NSW', name: '77 Paws', address: 'Unit 84, 14 Loyalty Road, North Rocks NSW 2151', phone: '0405 604 058' },
  { state: 'QLD', name: 'Chew Chomp & Chill', address: '191 Baroona Road, Paddington QLD 4064', phone: '0410 468 446' },
  { state: 'QLD', name: 'Greenpet', address: '244 Verrierdale Road, Verrierdale QLD 4562', phone: '07 5449 1453' },
  { state: 'QLD', name: 'Inner Wolf Canine Nutrition', address: '10/13 Newspaper Place, Maroochydore QLD 4558', phone: '0424 066 435' },
  { state: 'SA', name: 'Cheeky Dog Salon', address: '56A O G Road, Klemzig SA 5087', phone: '0415 079 494' },
  { state: 'SA', name: 'Pet Deli', address: '1/788 Marion Road, Marion SA 5043', phone: '08 8351 1183' },
  { state: 'VIC', name: 'All 4 Pets', address: '62 Lower Heidelberg Road, Ivanhoe VIC 3079', phone: '03 9499 2279' },
  { state: 'VIC', name: 'B + T Pets', address: '251 Hampton Street, Hampton VIC 3188', phone: '0422 727 652' },
  { state: 'VIC', name: 'The Paw Principality', address: '60 Errol Street, North Melbourne VIC 3051', phone: '1300 225 202' }
];

function stockistPage() {
  return `<label class="ast-stockist-filter">Filter by state <select data-stockist-filter><option value="">All states</option>${['NSW', 'QLD', 'SA', 'VIC'].map(state => `<option>${state}</option>`).join('')}</select></label>
    <div class="ast-stockist-list">${stockists.map(store => `<article data-stockist="${store.state}"><div><h2>${store.name}</h2><p><a class="ast-map-link" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(store.name + ' ' + store.address)}">${store.address}</a></p></div><a href="tel:${store.phone.replaceAll(' ', '')}">${store.phone}</a></article>`).join('')}</div>
    <div class="ast-link-row">${link('Full stockist directory', shopUrl + '/pages/stockists')}</div>`;
}
function faq(root) {
  const groups = [
    ['Getting started', [
      ['Where should I start?', `<p>For everyday wholefood support, explore <a href="${root}products/augustines-superboost.html">Augustine’s SuperBoost</a>. For a skin and coat routine, take a look at the <a href="${root}products/healthy-skin-bundle.html">Healthy Skin Bundle</a>. Not sure? <a href="${consultUrl}">Book a free call with Phivo</a>.</p>`],
      ['What are the packs for?', `<p>Packs combine our foundational products in Small, Medium and Large sets, and cost less than buying each product separately. See <a href="${root}collections/packs-bundles.html">Packs &amp; bundles</a>.</p>`],
      ['Can I subscribe and save?', '<p>Yes. Choose “Subscribe &amp; save” on a product page, pick how often you want it, and skip, swap or cancel at any time. Subscription pricing shown in this preview is a placeholder until offers are confirmed.</p>']
    ]],
    ['Feeding & use', [
      ['How do I feed a powder supplement?', '<p>Check the product’s feeding guide for the amount and mixing directions. Product pages include a weight-based chart where available. Stir the measured powder right through the meal, with a little water or coconut oil.</p>'],
      ['Can my cat have these products?', '<p>Yes. Each product page includes a feline amount in its feeding guide where the formula is suitable. Directions vary by formula, so check the guide or contact us.</p>'],
      ['Can I use it with kibble, canned or raw food?', '<p>Yes. The powders are made to be added to the food you already feed.</p>']
    ]],
    ['Quality & standards', [
      ['Are the products certified organic?', '<p>Certifications apply to individual formulas. SuperBoost and Little Universe carry organic certification. Faith’s combines organic and wild-harvested botanicals. See each product page for details.</p>'],
      ['Where are products made?', '<p>SuperBoost is made in Australia. Little Universe is packed in Australia using mushrooms from China. Check the pack panels on each product page for origin and certifications.</p>'],
      ['What does Augustine not approve?', '<p>Additives, chemicals, colourings, dairy, fillers, flavourings, grains, gluten, GMOs, irradiation, meat or animal by-products, MSG, preservatives, synthetics, salts and sweeteners.</p>']
    ]],
    ['Orders & delivery', [
      ['What does delivery cost?', `<p>Australian express shipping is $15 AUD and is free on orders over $199 AUD. See <a href="${root}pages/shipping-returns.html">delivery and returns</a> for international orders.</p>`],
      ['How can I talk to someone about my order?', `<p>Email <a href="mailto:${email}">${email}</a> with your order number or use the <a href="${root}pages/contact.html">contact page</a>.</p>`],
      ['Do you offer wholesale?', `<p>Yes. Retailers and distributors can <a href="${root}pages/trade.html">enquire about trade pricing</a>.</p>`]
    ]]
  ];
  return `<div class="ast-faq-tools"><label class="ast-sr-only" for="faq-search">Search questions</label><div class="ast-inline-field">${icon('search')}<input id="faq-search" type="search" placeholder="Search questions" data-faq-search autocomplete="off"></div>
    <div class="ast-chips" role="group" aria-label="Topics"><button type="button" class="ast-chip-button" data-faq-topic="" aria-pressed="true">All</button>${groups.map(([name]) => `<button type="button" class="ast-chip-button" data-faq-topic="${name}" aria-pressed="false">${name}</button>`).join('')}</div></div>
    ${groups.map(([name, items]) => `<section class="ast-faq-group" data-faq-group="${name}"><h2>${name}</h2>${items.map(([question, answer]) => accordion(question, answer)).join('')}</section>`).join('')}
    <p class="ast-faq-none" data-faq-none hidden>No questions match. <a href="${root}pages/contact.html">Ask us directly</a>.</p>`;
}
function careBand(root) {
  return `<aside class="ast-care-band"><div class="ast-wrap">
    <div><h2>Talk to the person who made it.</h2><p>Phivo takes the time to speak with customers about their dogs. It’s free and there’s no pressure.</p></div>
    <div class="ast-care-band__actions">${action('Book a free call', consultUrl, 'light')}<a class="ast-text-link" href="mailto:${email}">${email}</a></div>
    <ul><li>${icon('box')}Free AU express shipping over $199</li><li>${icon('hex')}Certified organic · Made in Australia</li><li>${icon('lock')}Secure checkout</li></ul>
  </div></aside>`;
}

function supportBody(root, name) {
  switch (name) {
    case 'faq':
      return `<div class="ast-help-content ast-faq">${faq(root)}</div>`;
    case 'contact':
    case 'trade': {
      const trade = name === 'trade';
      return `<div class="ast-contact">
        <aside><h2>${trade ? 'Talk to our team' : 'Get in touch'}</h2><div class="ast-contact__links">${contactLinks}</div>
          <p>Monday to Friday, 9 am–5 pm Melbourne time.</p>
          ${trade ? `<p>Tell us about your business, location and the range you’re interested in.</p>${link('Existing customer account', root + 'pages/account.html')}` : link('Book a free call with Phivo', consultUrl)}
        </aside>${contactForm(trade)}
      </div>`;
    }
    case 'shipping-returns':
      return `<div class="ast-delivery"><h2>Delivery at a glance</h2><div class="ast-table-wrap"><table><thead><tr><th>Destination</th><th>Delivery</th><th>Free shipping</th></tr></thead><tbody><tr><th>Australia</th><td>$15 express</td><td>Over $199 AUD</td></tr><tr><th>International</th><td>By destination</td><td>Standard over $249 AUD</td></tr></tbody></table></div>
        ${accordion('Returning an item', '<p>Contact Augustine Approved with your order number before returning anything. The team will confirm the next steps and return postage arrangements.</p>', true)}
        ${accordion('An issue with your delivery?', `<p>Have your order number and delivery address handy when you <a href="${root}pages/contact.html">contact the team</a>.</p>`)}
        <div class="ast-link-row">${link('Full shipping & returns policy',shopUrl+'/pages/shipping-returns')}</div></div>`;
    case 'stockists':
      return stockistPage();
    case 'account':
      return `<div class="ast-prose"><p>Sign in to the Augustine Approved live store for your existing orders and account details.</p><div class="ast-link-row">${action('Open customer account', shopUrl + '/account')}${link('Trade enquiries', root + 'pages/trade.html')}</div></div>`;
    case 'privacy':
      return `<div class="ast-prose"><h2>Shopping preview</h2><p>The preview stores your bag in this browser so you can keep shopping between pages. Remove its items from your bag or clear this site’s browser storage to reset it. The contact form prepares an email in your own mail app.</p><h2>Live store privacy</h2><p>For information on how Augustine Approved processes information on its live store, see the brand’s current privacy policy.</p>${link('Read the privacy policy', shopUrl + '/policies/privacy-policy')}</div>`;
    case 'terms':
      return `<div class="ast-prose"><p>This website is a shopping preview. For current product availability, pricing and transaction terms, visit the live Augustine Approved store.</p><div class="ast-link-row">${link('Visit the live store', shopUrl)}${link('Shipping and returns policy', shopUrl + '/pages/shipping-returns')}</div></div>`;
  }
}

const introductions = {
  faq: 'Answers about the range, feeding guides and orders.',
  contact: 'Questions about the range, your order or where to start? We’re here to help.',
  stockists: 'Find selected Augustine Approved retailers. Call ahead to check stock.',
  trade: 'Enquire about stocking or distributing Augustine Approved.',
  'shipping-returns': 'Check delivery costs or get help with an order.',
  account: 'Find your orders and manage your customer details.'
};

export function supportPage(root, name) {
  const title = supportTitles[name];
  const photos = { faq:'everyday-bowl.jpg', contact:'phivo.jpg', trade:'journal-diet.jpg', stockists:'boost-front.webp', 'shipping-returns':'skin-bundle.jpg', account:'hero-boxer.jpg', privacy:'walnut-mark.webp', terms:'walnut-mark.webp' };
  const topics = ['faq','shipping-returns','contact','stockists','trade','account'];
  return `${crumbs(root, [[title]])}<section class="ast-wrap ast-support ast-help-page">
    <header class="ast-help-banner"><div><p class="ast-eyebrow">Customer care</p><h1>${escape(title)}</h1>${introductions[name] ? `<p>${introductions[name]}</p>` : ''}</div><img src="${root}assets/media/${photos[name]}" alt=""></header>
    <div class="ast-help-layout"><nav aria-label="Customer care"><h2>How can we help?</h2>${topics.map(slug => `<a href="${slug}.html" ${slug === name ? 'aria-current="page"' : ''}>${supportTitles[slug]}${icon('arrow')}</a>`).join('')}</nav><div class="ast-help-main">${supportBody(root, name)}</div></div>
  </section>${careBand(root)}`;
}

export function searchPage(root) {
  return `${crumbs(root, [['Search']])}<section class="ast-wrap ast-support">
    <div class="ast-heading"><h1>Search</h1></div><form action="search.html" role="search" class="ast-search-form ast-search-page-form">
      <label class="ast-sr-only" for="page-search">Search products and articles</label>
      <div class="ast-inline-field"><input type="search" id="page-search" name="q" placeholder="Search products and articles" required><button aria-label="Search">${icon('search')}</button></div>
    </form><div data-search-page aria-live="polite"></div>
  </section>`;
}

export function cartPage(root, preview = false) {
  const title = preview ? 'Order preview' : 'Your bag';
  return `${crumbs(root, preview ? [['Your bag', 'cart.html'], [title]] : [[title]])}<section class="ast-wrap ast-support">
    <div class="ast-heading"><h1>${title}</h1>${preview ? '<p>Review your bag and estimate delivery. This preview does not take payment or create an order.</p>' : ''}</div>
    <div data-cart="${preview ? 'preview' : 'page'}"><noscript>Enable JavaScript to view and update your bag.</noscript></div>
  </section>`;
}
