import { hero } from './hero.mjs';
import { standards } from './standards.mjs';
import { essentials } from './essentials.mjs';
import { journalPreview, story } from './story.mjs';
import { proofStrip } from './proof.mjs';
import { bundles } from './bundles.mjs';
import { reviewsSection } from './reviews.mjs';

export function home(root, products, articles) {
  return hero(root) + standards(root) + proofStrip(root, products) + essentials(root, products) + bundles(root, products) + reviewsSection(root, Object.fromEntries(products.map(p => [p.slug, p.name]))) + story(root) + journalPreview(root, articles);
}
