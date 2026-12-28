import { mkdir, writeFile } from 'node:fs/promises';
import { collections, products } from './src/catalog.mjs';
import { plans } from './src/plans.mjs';
import { resultsGallery } from './src/home/proof.mjs';
import { results } from './src/home/results.mjs';
import { crumbs } from './src/components/ui.mjs';
import { home } from './src/home/index.mjs';
import { layout } from './src/components/layout.mjs';
import { action, escape, icon } from './src/components/ui.mjs';
import { collectionPage } from './src/pages/collection.mjs';
import { settingsPage } from './src/pages/settings.mjs';
import { bundleBuilderPage } from './src/pages/bundle-builder.mjs';
import { productPage } from './src/pages/product.mjs';
import { aboutPage, articles, editorialIndex, editorialPage, recipes } from './src/pages/editorial.mjs';
import { guidesPage, standardsPage, subscribePage } from './src/pages/info.mjs';
import { cartPage, searchPage, supportPage, supportTitles } from './src/pages/support.mjs';

const files = new Map();
function page(path, title, description, render, kind = 'support') {
  const root = path.includes('/') ? '../' : './';
  files.set(path, layout({ root, title, description, kind, body: render(root) }));
}

page('index.html', 'Home', 'Discover Augustine Approved’s wholefood supplements and gentle skincare, made in Australia for the dog beside you.', root => home(root, products, articles), 'home');
collections.forEach(collection => page(
  `collections/${collection.slug}.html`, collection.title, collection.description,
  root => collectionPage(root, collection, products, collections), 'collection'
));
// Only SuperBoost has a full product page while the template is being approved.
const templateSlug = 'augustines-superboost';
products.forEach(product => page(
  `products/${product.slug}.html`, product.name, product.description,
  root => product.slug === templateSlug ? productPage(root, product, products, { v2: true }) : `
  <div class="ast-wrap ast-empty ast-missing"><p class="ast-eyebrow">${escape(product.name)}</p><h1>Product page coming soon.</h1><p>We’re finalising the product page template on Augustine’s SuperBoost first. This page will follow the same layout.</p>
  <div class="ast-link-row">${action('See the SuperBoost template', root + 'products/' + templateSlug + '.html')}${action('Shop the range', root + 'collections/all.html', 'secondary')}</div></div>`,
  product.slug === templateSlug ? 'product' : 'support'
));

// The earlier product page layout, kept until the Shopify move.
page(`products/${templateSlug}-v1.html`, 'Augustine’s SuperBoost · Version 1', products.find(p => p.slug === templateSlug).description,
  root => productPage(root, products.find(p => p.slug === templateSlug), products), 'product');

page('pages/build-a-bundle.html', 'Build a bundle', 'Pick a goal, choose a set size and add an Augustine Approved bundle to your cart.', root => bundleBuilderPage(root, products));
page('pages/settings.html', 'Settings', 'Preview settings.', settingsPage);
page('pages/about.html', 'Our story', 'Meet Phivo and his Boxer, Augustine, the dog behind Augustine Approved.', aboutPage);
page('pages/blogs.html', 'Blogs', 'Feeding notes and everyday care for life with dogs.', root => editorialIndex(root, 'blogs'));
page('pages/section-testing.html', 'Section testing', 'A private page for trying new sections before they go on the home page.', root => `${crumbs(root, [['Section testing']])}${results(root)}`);
page('pages/results.html', 'Results', 'Before and after photos from the Augustine Approved community.', root => `${crumbs(root, [['Results']])}${resultsGallery(root, products)}`);
page('pages/recipes.html', 'Recipes', 'Explore Augustine’s original SuperFood recipes.', root => editorialIndex(root, 'recipes'));
articles.forEach(article => page(`blogs/${article.slug}.html`, article.title, article.lede, root => editorialPage(root, article, false)));
recipes.forEach(recipe => page(`recipes/${recipe.slug}.html`, recipe.title, recipe.lede, root => editorialPage(root, recipe, true)));
Object.entries(supportTitles).forEach(([slug, title]) => page(`pages/${slug}.html`, title, `${title} at Augustine Approved.`, root => supportPage(root, slug)));
page('pages/standards.html', 'Our standards', 'Certified organic, made in Australia, and what Augustine never approves.', standardsPage);
page('pages/subscribe.html', 'Subscribe & save', 'Save on every delivery of your dog’s daily routine.', root => subscribePage(root, products));
page('pages/feeding-guides.html', 'Feeding guides', 'Weight-based feeding charts for dogs and cats.', root => guidesPage(root, products));
page('cart.html', 'Your bag', 'Review your Augustine Approved bag.', root => cartPage(root));
page('checkout.html', 'Order preview', 'Review your bag and estimate shipping in the Augustine Approved preview.', root => cartPage(root, true));
page('search.html', 'Search', 'Search Augustine Approved products, articles and recipes.', searchPage);
page('404.html', 'Page not found', 'Explore the Augustine Approved range.', root => `
  <div class="ast-wrap ast-empty ast-missing"><p class="ast-eyebrow">Error 404</p><h1>We lost the scent.</h1><p>This page may have moved. Try a search, or start from one of these.</p>
  <form action="${root}search.html" role="search" class="ast-search-form"><label class="ast-sr-only" for="missing-search">Search</label><div class="ast-inline-field"><input id="missing-search" type="search" name="q" placeholder="Search products and articles" required><button aria-label="Search">${icon('search')}</button></div></form>
  <div class="ast-link-row">${action('Shop the range', root + 'collections/all.html')}${action('Skin & coat', root + 'collections/skin-coat.html', 'secondary')}${action('Joints & mobility', root + 'collections/mobility.html', 'secondary')}${action('Talk to Phivo', root + 'pages/contact.html', 'secondary')}</div></div>`);

const catalogData = {
  products: products.map(({ slug, name, description, format, label, image, groups, hook, featured, variants, audience, subscribe, category }) => ({
    slug, name, description, format, label, image, groups, hook, featured, variants, audience, subscribe, category
  })),
  editorial: [...articles.map(entry => ({ ...entry, directory: 'blogs' })), ...recipes.map(entry => ({ ...entry, directory: 'recipes' }))]
    .map(({ title, slug, category, image, directory, lede }) => ({ title, slug, category, image, directory, lede })),
  shipping: { auFreeAbove: 19900, auRate: 1500, internationalFreeAbove: 24900,
    // Placeholder: confirm the real free-product offer (threshold in cents and which product) with the client.
    gift: { threshold: 12000, slug: 'augustines-superbalm', variant: '25g' } },
  plans,
  collections: collections.map(({ slug, title, description }) => ({ slug, title, description, image: { all: 'boost-front.webp', supplements: 'boost-front.webp', skincare: 'superbalm-pack.jpg', 'packs-bundles': 'skin-bundle.jpg', 'human-label': 'exchange-human.jpg', everyday: 'everyday-bowl.jpg', 'skin-coat': 'superbalm-pack.jpg', mobility: 'universe-scene.jpg', digestion: 'faith-scene.jpg' }[slug] }))
};
files.set('assets/js/ast-store-data.js', `// Catalog and editorial data used by the storefront scripts.\nwindow.AST_STORE = ${JSON.stringify(catalogData, null, 2)};\n`);
await Promise.all([...files].map(async ([path, content]) => {
  const file = new URL(path, import.meta.url);
  await mkdir(new URL('.', file), { recursive: true });
  await writeFile(file, content);
}));
console.log(`Generated ${files.size - 1} storefront pages.`);
