import { action, icon, link, picture } from '../components/ui.mjs';

export function hero(root) {
  return `<section class="ast-hero" aria-labelledby="hero-title">
    ${picture(root, 'hero-boxers.webp', 'Two Boxers sitting in a sunlit Australian paddock', 'ast-hero__photo', true)}
    <div class="ast-wrap ast-hero__content">
      <p class="ast-eyebrow">Australian wholefood care for dogs</p>
      <h1 id="hero-title">Good health starts<br>in the bowl.</h1>
      <p class="ast-hero__lede">Wholefood supplements for the meals you already make, and gentle care for the paws that follow you everywhere.</p>
      <div class="ast-hero__actions">${action('Shop the range', root + 'collections/all.html', 'light')}${link('Shop by need', '#shop-by-need')}</div>
    </div>
    <a class="ast-hero-pick" href="${root}products/augustines-superboost.html">${picture(root,'boost-front.webp','')}<span><small>The original formula</small>Augustine’s SuperBoost</span>${icon('arrow')}</a>
  </section>`;
}
