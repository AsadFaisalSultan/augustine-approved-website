import { hero } from './hero.mjs';
import { standards } from './standards.mjs';
import { bestsellers, needs, featureBundle } from './shopping.mjs';
import { journalPreview, story } from './story.mjs';
import { proofStrip } from './proof.mjs';
import { finder } from './finder.mjs';
import { reviewsSection } from './reviews.mjs';

export function home(root, products, articles) {
  return hero(root) + standards(root) + proofStrip(root, products) + bestsellers(root, products) + finder(root, products) + featureBundle(root) + reviewsSection(root, Object.fromEntries(products.map(p => [p.slug, p.name]))) + story(root) + journalPreview(root, articles);
}
