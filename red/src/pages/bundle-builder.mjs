import { bundles, bundleSets } from '../home/bundles.mjs';
import { consultUrl, crumbs, escape, money } from '../components/ui.mjs';

export function bundleBuilderPage(root, products) {
  const cards = bundleSets(products).map(p => {
    const prices = p.variants.map(v => v.price);
    return `<li><img src="${p.photo}" alt="" loading="lazy"><small>${escape(p.goal)}</small><h3>${escape(p.name)}</h3>
      <p>${escape(p.hook)}</p>
      <p class="ast-bundle-grid__price">${prices.length > 1 ? 'From ' : ''}${money(Math.min(...prices))} · ${p.contents.length} items</p>
      <button type="button" class="ast-button ast-button--secondary" data-kit-jump="kit-${p.slug}">See what’s inside</button></li>`;
  }).join('');
  return `${crumbs(root, [['Build a bundle']])}
    <header class="ast-wrap ast-bundle-intro"><h1>Build a bundle.</h1><p>Start with what you’d like to support. We’ll show you the box, what’s in it and the set sizes.</p>
      <ol class="ast-bundle-steps"><li><b>1</b>Pick a goal</li><li><b>2</b>Choose a set size</li><li><b>3</b>Add to cart</li></ol></header>
    ${bundles(root, products, { page: true })}
    <section class="ast-section ast-wrap ast-bundle-all" aria-labelledby="all-bundles"><h2 id="all-bundles">Compare the bundles.</h2><ul class="ast-bundle-grid">${cards}</ul></section>
    <section class="ast-bundle-help"><div class="ast-wrap"><h2>Not sure which one?</h2><p>Talk it through with Phivo on a free dog health call.</p><a class="ast-button ast-button--primary" href="${consultUrl}">Book a free call</a></div></section>`;
}
