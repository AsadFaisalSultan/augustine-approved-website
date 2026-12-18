import { action, crumbs, escape, icon, picture } from '../components/ui.mjs';
import { productTile } from '../components/product-tile.mjs';

const needs = [['everyday', 'Everyday'], ['skin-coat', 'Skin & coat'], ['mobility', 'Joints & mobility'], ['digestion', 'Gut & digestion']];
const types = [['supplements', 'Supplements'], ['skincare', 'Skincare'], ['packs-bundles', 'Packs & bundles'], ['human-label', 'For people']];
const opt = (type, attrs, label, count) =>
  `<label class="ast-opt"><input type="${type}" ${attrs} data-label="${label}"><span class="ast-opt__mark"></span><span class="ast-opt__label">${label}</span>${count === '' ? '' : `<small>${count}</small>`}</label>`;
const group = (title, body, open = true) =>
  `<details class="ast-fgroup"${open ? ' open' : ''}><summary>${title}${icon('down')}</summary><div class="ast-fgroup__body">${body}</div></details>`;
const prices = [['', 'Any price'], ['0-3000', 'Under $30'], ['3000-6000', '$30 – $60'], ['6000-12000', '$60 – $120'], ['12000-999999', 'Over $120']];

export function collectionPage(root, collection, products, collections) {
  const { slug, title, description } = collection;
  const items = products.filter(p => slug === 'all' || p.groups.includes(slug));
  const slots = collections.slice(0, 5).concat(collections.slice(5).filter(c => c.slug === slug));
  const count = test => items.filter(test).length;
  const offered = list => list.filter(([value]) => count(p => p.groups.includes(value)) > 0 && !(value === slug));
  const showAudience = count(p => p.audience === 'people') > 0 && count(p => p.audience === 'dogs') > 0;
  return `
    <div class="ast-collection-head">
      ${crumbs(root, [[title]])}
      <div class="ast-wrap ast-range-heading"><div class="ast-heading"><p class="ast-eyebrow">Augustine Approved</p><h1>${title}</h1><p>${description}</p></div>
      <div class="ast-range-photos" aria-hidden="true">${items.filter(p => p.packshot !== 'blend').slice(0, 3).map(p => picture(root, p.image, '')).join('')}</div></div>
    </div>
    <div class="ast-wrap ast-collection">
      <nav class="ast-collection-tabs" aria-label="Collections">${slots.map(c => `<a href="${root}collections/${c.slug}.html"${slug === c.slug ? ' aria-current="page"' : ''}>${c.nav || c.title}</a>`).join('')}</nav>
      <div class="ast-collection-layout is-open" data-collection-layout>
        <aside class="ast-filter-panel" id="filters" data-filters aria-label="Filters">
          <div class="ast-filter-panel__head"><h2>Filters</h2><button type="button" class="ast-icon-button" data-filters-close aria-label="Close filters">${icon('close')}</button></div>
          <div class="ast-filter-panel__body">
            ${showAudience ? group('Shopping for', opt('radio', 'name="audience" data-audience value="" checked', 'All', '') + opt('radio', 'name="audience" data-audience value="dogs"', 'Dogs', count(p => p.audience === 'dogs')) + opt('radio', 'name="audience" data-audience value="people"', 'People', count(p => p.audience === 'people'))) : ''}
            ${offered(needs).length > 1 ? group('Support for', offered(needs).map(([v, l]) => opt('checkbox', `data-filter="need" value="${v}"`, l, count(p => p.groups.includes(v)))).join('')) : ''}
            ${slug === 'all' ? group('Type', types.map(([v, l]) => opt('checkbox', `data-filter="type" value="${v}"`, l, count(p => p.groups.includes(v)))).join('')) : ''}
            ${group('Price', prices.map(([v, l], i) => opt('radio', `name="price" data-price value="${v}"${i === 0 ? ' checked' : ''}`, l, '')).join(''))}
            ${group('Availability', `<label class="ast-switch"><input type="checkbox" data-stock-only data-label="In stock"><span class="ast-switch__track"></span><span>In stock only</span></label>`)}
          </div>
          <div class="ast-filter-panel__foot"><button type="button" class="ast-text-link" data-clear-filter>Clear all</button><button type="button" class="ast-button ast-button--primary" data-filters-close>View <span data-product-count-inline>${items.length}</span> products</button></div>
        </aside>
        <div class="ast-collection-main">
          <div class="ast-toolbar">
            <button type="button" class="ast-filter-toggle" data-filters-toggle aria-expanded="true" aria-controls="filters">${icon('sliders')}<span data-toggle-label>Hide filters</span><span class="ast-filter-toggle__badge" data-filter-badge hidden></span></button>
            <p class="ast-collection-count" role="status" data-product-count>${items.length} ${items.length === 1 ? 'product' : 'products'}</p>
            <label class="ast-sort">Sort by <select data-sort><option value="featured">Featured</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option><option value="name">Name, A–Z</option></select></label>
          </div>
          <div class="ast-active" data-active-filters></div>
          <div class="ast-product-grid" data-collection-grid>${items.map(product => productTile(root, product)).join('')}</div>
          <div class="ast-empty" data-collection-empty hidden>${icon('search')}<h2>No matching products</h2><p>Try removing a filter.</p><button class="ast-button ast-button--secondary" type="button" data-clear-filter>Clear filters</button></div>
        </div>
        <div class="ast-filter-scrim" data-filters-close hidden></div>
      </div>
      <aside class="ast-collection-help"><div><h2>Need a hand choosing?</h2><p>Phivo talks with customers every day about where to start. It’s free.</p></div>${action('Ask Phivo', root + 'pages/contact.html', 'secondary')}</aside>
    </div>`;
}
