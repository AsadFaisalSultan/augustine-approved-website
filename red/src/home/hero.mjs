import { media } from '../components/ui.mjs';

export function hero(root) {
  return `<section class="ast-hero" aria-labelledby="hero-title">
    <div class="ast-hero__content">
      <p class="ast-hero__eyebrow">Augustine Approved · Est. 2010</p>
      <h1 id="hero-title">Wholefood nutrition <span>for your dog.</span></h1>
      <p class="ast-hero__lede">Wholefood supplements and natural skincare, made in Australia to support your dog’s everyday wellbeing.</p>
      <div class="ast-hero__actions">
        <a class="ast-button ast-button--primary" href="${root}collections/supplements.html">Shop supplements</a>
        <a class="ast-button ast-button--secondary" href="${root}collections/all.html">Compare products</a>
      </div>
    </div>
    <div class="ast-hero__media">
      <video src="${media(root, 'hero.mp4')}" poster="${media(root, 'hero-poster.jpg')}" autoplay muted loop playsinline preload="auto" disablepictureinpicture aria-hidden="true" tabindex="-1"></video>
    </div>
  </section>`;
}
