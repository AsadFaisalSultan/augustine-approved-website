import { crumbs, icon, media } from '../components/ui.mjs';

// Preview control: compare the hexagon-matched corners with fully rounded ones.
export function settingsPage(root) {
  const hexagon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.5 8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5L12 2.5Z"/></svg>';
  const circle = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/></svg>';
  return `${crumbs(root, [['Settings']])}
  <div class="ast-wrap ast-settings">
    <h1>Settings</h1>
    <section class="ast-settings__row" aria-labelledby="corners-title">
      <div><h2 id="corners-title">Corner style</h2><p>Changes buttons, fields, cards and panels across the site.</p></div>
      <label class="ast-corners"><span>${hexagon}Hexagon</span>
        <input type="checkbox" role="switch" data-corners aria-label="Use round corners"><i aria-hidden="true"></i>
        <span>${circle}Round</span></label>
    </section>
    <section class="ast-settings__row" aria-labelledby="header-style-title">
      <div><h2 id="header-style-title">Header</h2><p>Logo centred or on the left. Desktop only. <a href="${root}index.html">View home page</a></p></div>
      <label class="ast-corners"><span>Version 1</span>
        <input type="checkbox" role="switch" data-header-version aria-label="Use header version 2"><i aria-hidden="true"></i>
        <span>Version 2</span></label>
    </section>
    <section class="ast-settings__row" aria-labelledby="hero-style-title">
      <div><h2 id="hero-style-title">Home hero</h2><p>Video beside the text, or full width behind it. <a href="${root}index.html">View home page</a></p></div>
      <label class="ast-corners"><span>Version 1</span>
        <input type="checkbox" role="switch" data-hero-version aria-label="Use home hero version 2"><i aria-hidden="true"></i>
        <span>Version 2</span></label>
    </section>
    <div class="ast-settings__sample" aria-label="Example">
      <img src="${media(root, 'tile-augustines-superboost.jpg')}" alt="">
      <div>
        <div class="ast-card__sizes"><button type="button" aria-pressed="true">220g</button><button type="button" aria-pressed="false">440g</button><button type="button" aria-pressed="false">880g</button></div>
        <button type="button" class="ast-button ast-button--primary">${icon('cart')}Add to cart</button>
        <button type="button" class="ast-button ast-button--secondary">Compare products</button>
      </div>
    </div>
  </div>`;
}
