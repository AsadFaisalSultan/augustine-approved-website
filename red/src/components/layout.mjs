import { consultUrl, escape, icon, link, picture } from './ui.mjs';

const shopLinks = [
  ['Shop all', 'all'], ['Supplements', 'supplements'], ['Skincare', 'skincare'], ['Packs & bundles', 'packs-bundles'], ['For people', 'human-label']
];
const concernLinks = [['Everyday wellness', 'everyday'], ['Skin & coat', 'skin-coat'], ['Joints & mobility', 'mobility'], ['Gut & digestion', 'digestion']];
const collectionLink = (root, [label, route]) => `<a href="${root}collections/${route}.html">${label}</a>`;
const pageLink = (root, title, path) => `<a href="${root}pages/${path}.html">${title}</a>`;

function logo(root) {
  return `<a class="ast-brand ast-brand--footer" href="${root}index.html" aria-label="Augustine Approved home"><img src="${root}assets/media/logo-hexagon.webp" alt="" width="1394" height="1292"></a>`;
}
function hexLogo(root) {
  return `<a class="ast-hexlogo" href="${root}index.html" aria-label="Augustine Approved home"><img src="${root}assets/media/logo-hexagon.webp" alt="" width="1394" height="1292"></a>`;
}
function openButton(target, label, glyph, extra = '') {
  return `<button type="button" class="ast-icon-button ast-open-${target}" data-open="${target}" aria-controls="ast-${target}" aria-expanded="false" aria-label="${label}">${icon(glyph)}${extra}</button>`;
}
function header(root) {
  return `<div class="ast-announcement" data-rotator aria-live="off">
    <a href="${root}pages/shipping-returns.html" class="is-on">Free AU express shipping on orders over $199${icon('arrow')}</a>
    <a href="${root}pages/subscribe.html">Subscribe &amp; save 10% on your daily routine${icon('arrow')}</a>
    <a href="${consultUrl}">Free dog health call with Phivo${icon('arrow')}</a></div>
  <header class="ast-header">
    <div class="ast-header__inner ast-wrap">
      ${openButton('menu', 'Open menu', 'menu')}
      ${hexLogo(root)}
      <nav class="ast-main-nav" aria-label="Main navigation">
        <details class="ast-mega" name="store-menu" data-mega><summary>Shop the range ${icon('down')}</summary>
          <div class="ast-mega__panel"><div class="ast-wrap ast-mega__grid">
            <div><p class="ast-eyebrow">Shop the range</p>${shopLinks.map(item => collectionLink(root, item)).join('')}</div>
            <div><p class="ast-eyebrow">Shop by need</p>${concernLinks.map(item => collectionLink(root, item)).join('')}</div>
            <a class="ast-menu-pick" href="${root}products/augustines-superboost.html">${picture(root, 'boost-front.webp', '')}<span><small>Daily wholefood care</small>Augustine’s SuperBoost</span>${icon('arrow')}</a>
            <a class="ast-menu-pick ast-menu-pick--photo" href="${root}products/healthy-skin-bundle.html">${picture(root, 'skin-bundle.jpg', '')}<span><small>Supplements & skincare</small>Healthy Skin Bundle</span>${icon('arrow')}</a>
          </div></div>
        </details>
        <a href="${root}pages/build-a-bundle.html">Build a bundle</a>
        <a href="${root}pages/about.html">Our story</a>
        <a class="ast-nav-v2" href="${root}pages/results.html">Results</a>
        <a class="ast-nav-v2" href="${root}pages/recipes.html">Recipes</a>
        <a href="${root}pages/blogs.html">Blogs</a>
        <details class="ast-mega" name="store-menu" data-mega><summary>Learn ${icon('down')}</summary>
          <div class="ast-mega__panel"><div class="ast-wrap ast-mega__grid ast-mega__learn">
            <div><p class="ast-eyebrow">Care & feeding</p>${pageLink(root, 'Results', 'results')}${pageLink(root, 'Recipes', 'recipes')}${pageLink(root, 'Feeding guides', 'feeding-guides')}${pageLink(root, 'Section testing', 'section-testing')}<a href="${root}products/augustines-superboost-v1.html">Product page V1</a>${pageLink(root, 'Settings', 'settings')}${pageLink(root, 'Our standards', 'standards')}${pageLink(root, 'Subscribe & save', 'subscribe')}</div>
            <div><p class="ast-eyebrow">Ask Augustine</p>${pageLink(root, 'FAQs', 'faq')}${pageLink(root, 'Contact', 'contact')}${pageLink(root, 'Stockists', 'stockists')}</div>
            <a class="ast-learn-feature" href="${root}blogs/everyday-bowl.html">${picture(root,'everyday-bowl.jpg','')}<span>A closer look at the everyday bowl ${icon('arrow')}</span></a>
          </div></div>
        </details>
      </nav>
      <div class="ast-header__actions"><a class="ast-header__consult" href="${consultUrl}">Book a free call</a>
        ${openButton('search', 'Search', 'search')}
        <a class="ast-icon-button ast-account-link" aria-label="Account" href="${root}pages/account.html">${icon('account')}</a>
        ${openButton('bag', 'Shopping bag', 'bag', '<span class="ast-cart-count" data-cart-count aria-hidden="true">0</span>')}
      </div>
    </div>
  </header>`;
}
function footer(root) {
  return `<footer class="ast-footer"><div class="ast-wrap">
    <div class="ast-footer__top"><div class="ast-footer__intro">${logo(root, true)}<p>Australian wholefood care for the dogs who share our lives.</p></div>
      <div><h2>Shop</h2>${shopLinks.map(item => collectionLink(root, item)).join('')}</div>
      <div><h2>Explore</h2>${pageLink(root, 'Our story', 'about')}${pageLink(root, 'Our standards', 'standards')}${pageLink(root, 'Subscribe & save', 'subscribe')}${pageLink(root, 'Feeding guides', 'feeding-guides')}${pageLink(root, 'Blogs', 'blogs')}${pageLink(root, 'Results', 'results')}${pageLink(root, 'Recipes', 'recipes')}${pageLink(root, 'Stockists', 'stockists')}${pageLink(root, 'Trade enquiries', 'trade')}</div>
      <div><h2>Help</h2>${pageLink(root, 'Contact', 'contact')}${pageLink(root, 'Shipping & returns', 'shipping-returns')}${pageLink(root, 'FAQs', 'faq')}${pageLink(root, 'Account', 'account')}<a href="${consultUrl}">Book a free call</a></div>
      <div class="ast-footer__newsletter"><h2>Notes from Augustine</h2><p>Feeding tips, new releases and reads from The Dog Health Guy.</p>
        <form data-newsletter><label class="ast-sr-only" for="newsletter-email">Email address</label><div class="ast-inline-field"><input id="newsletter-email" type="email" autocomplete="email" name="email" placeholder="Your email address" required><button aria-label="Sign up for the newsletter">${icon('arrow')}</button></div><p data-form-status aria-live="polite"></p></form>
      </div>
    </div>
    <div class="ast-footer__bottom"><span>© ${new Date().getFullYear()} Augustine Approved</span><span>Australia · AUD $</span><div>${pageLink(root, 'Privacy', 'privacy')}${pageLink(root, 'Terms', 'terms')}</div></div>
  </div></footer>`;
}
function dialog(type, title, contents) {
  return `<dialog class="ast-drawer ast-drawer--${type}" id="ast-${type}" aria-labelledby="ast-${type}-title"><div class="ast-drawer__frame">
    <div class="ast-drawer__head"><h2 id="ast-${type}-title">${title}</h2><button class="ast-icon-button" data-close aria-label="Close ${title.toLowerCase()}">${icon('close')}</button></div>${contents}
  </div></dialog>`;
}
function overlays(root) {
  return dialog('menu', 'Menu', `<div class="ast-mobile-menu">
    <form class="ast-mobile-menu__search" action="${root}search.html" role="search"><label class="ast-sr-only" for="menu-search">Search</label>
      <div class="ast-inline-field">${icon('search')}<input type="search" id="menu-search" name="q" placeholder="Search products, recipes, articles" autocomplete="off"></div></form>
    <nav class="ast-mobile-nav" aria-label="Mobile navigation">
      <p class="ast-eyebrow">Shop</p>
      <div class="ast-mobile-tiles">
        ${[['Supplements', 'supplements', 'boost-front.webp'], ['Skincare', 'skincare', 'superbalm-pack.jpg'], ['Packs & bundles', 'packs-bundles', 'skin-bundle.jpg'], ['For people', 'human-label', 'exchange-human.jpg']].map(([name, slug, photo]) =>
          `<a href="${root}collections/${slug}.html"><img src="${root}assets/media/${photo}" alt="" width="300" height="260"><span>${name}${icon('arrow')}</span></a>`).join('')}
      </div>
      <a class="ast-mobile-all" href="${root}collections/all.html">Shop the full range ${icon('arrow')}</a>
      <a class="ast-mobile-all" href="${root}pages/build-a-bundle.html">Build a bundle ${icon('arrow')}</a>
      <p class="ast-eyebrow">Shop by need</p>
      <div class="ast-mobile-needs">${concernLinks.map(item => collectionLink(root, item)).join('')}</div>
      <a class="ast-mobile-pick" href="${root}products/augustines-superboost.html"><img src="${root}assets/media/boost-front.webp" alt="" width="64" height="64"><span><small>Best seller</small>Augustine’s SuperBoost<em>From $44.95</em></span>${icon('arrow')}</a>
      <p class="ast-eyebrow">Learn</p>
      ${pageLink(root, 'Our story', 'about')}${pageLink(root, 'Our standards', 'standards')}${pageLink(root, 'Subscribe & save', 'subscribe')}${pageLink(root, 'Feeding guides', 'feeding-guides')}${pageLink(root, 'Blogs', 'blogs')}${pageLink(root, 'Results', 'results')}${pageLink(root, 'Recipes', 'recipes')}${pageLink(root, 'FAQs', 'faq')}${pageLink(root, 'Stockists', 'stockists')}${pageLink(root, 'Contact', 'contact')}<a href="${root}products/augustines-superboost-v1.html">Product page V1</a>${pageLink(root, 'Settings', 'settings')}
    </nav>
    <div class="ast-mobile-menu__foot">
      <ul><li>${icon('box')}Free AU shipping over $199</li><li>${icon('hex')}Certified organic</li></ul>
      <a class="ast-button ast-button--primary" href="${consultUrl}">Book a free call with Phivo ${icon('arrow')}</a>
      <a class="ast-text-link" href="${root}pages/account.html">${icon('account')} Account</a>
    </div></div>`)
  + dialog('search', 'Search', `<div class="ast-drawer__body">
    <form class="ast-search-form" action="${root}search.html" role="search">
      <label class="ast-sr-only" for="drawer-search">Search products and articles</label>
      <div class="ast-inline-field"><input type="search" id="drawer-search" name="q" placeholder="Try “SuperBoost” or “skin”" autocomplete="off" autofocus required><button aria-label="View all search results">${icon('search')}</button></div>
    </form><div class="ast-live-search" aria-live="polite" data-search-preview></div>
  </div>`)
  + dialog('bag', 'Your bag', '<div class="ast-drawer__body ast-drawer__body--bag" data-cart="drawer"></div>');
}

export function layout({ root, title, description, body, kind = '' }) {
  return `<!doctype html>
<html lang="en-AU" class="ast-round ast-hero-v2">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(description)}">
  <meta name="theme-color" content="#ffffff">
  <script>try { if (localStorage.getItem('ast-corners') === 'hexagon') document.documentElement.classList.remove('ast-round'); if (localStorage.getItem('ast-hero') === 'v1') document.documentElement.classList.remove('ast-hero-v2'); if (localStorage.getItem('ast-header') === 'v2') document.documentElement.classList.add('ast-header-v2'); } catch {}</script>
  <title>${escape(title === 'Home' ? 'Augustine Approved | Wholefood care for dogs' : `${title} | Augustine Approved`)}</title>
  <link rel="icon" href="${root}assets/media/favicon-hexagon.png" type="image/png">
  <link rel="stylesheet" href="${root}assets/css/ast-root.css">
  <link rel="stylesheet" href="${root}assets/css/ast-layout.css">
  <link rel="stylesheet" href="${root}assets/css/ast-${kind === 'home' ? 'home' : 'pages'}.css">
  <link rel="stylesheet" href="${root}assets/css/ast-sections.css">
  ${kind === 'product' ? `<link rel="stylesheet" href="${root}assets/css/ast-product.css">` : ''}
  <script defer src="${root}assets/js/ast-store-data.js"></script>
  <script defer src="${root}assets/js/ast-store.js"></script>
  ${kind === 'product' ? `<script defer src="${root}assets/js/ast-product.js"></script>` : ''}
</head>
<body data-root="${root}" class="ast-page-${kind}">
  <a class="ast-skip" href="#main">Skip to content</a>
  ${header(root)}
  <main id="main" tabindex="-1">${body}</main>
  ${footer(root)}
  ${overlays(root)}
  <div class="ast-sr-only" role="status" data-announcer></div>
</body>
</html>`;
}
