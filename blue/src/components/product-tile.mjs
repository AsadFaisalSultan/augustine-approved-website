import { escape, icon, media, money } from './ui.mjs';

const concernLabels = { 'skin-coat': 'Skin & coat', mobility: 'Joints', digestion: 'Gut', everyday: 'Everyday' };
const sizeShort = label => label.replace(/ pouch/, '').replace(/^2 × /, '2× ');

export function productTile(root, product) {
  const { name, slug, image, hook, variants, category, tone, packshot, audience, groups, certifications, format, subscribe } = product;
  const href = `${root}products/${slug}.html`;
  const options = variants.filter(v => v.available);
  const first = options[0] || variants[0];
  const from = Math.min(...(options.length ? options : variants).map(v => v.price));
  const saving = first.compare && first.compare > first.price ? first.compare - first.price : 0;
  const concerns = groups.filter(g => concernLabels[g]).slice(0, 3);
  const photoClass = packshot === 'blend' ? 'ast-tile-photo--blend' : image.endsWith('webp') ? 'ast-packshot' : '';
  const organic = /organic/i.test(certifications || '');
  const pills = variants.length > 1
    ? `<div class="ast-tile-sizes" role="group" aria-label="Choose a size for ${escape(name)}">${variants.slice(0, 5).map((v, i) =>
      `<button type="button" data-tile-variant="${v.id}" data-price="${v.price}" data-compare="${v.compare || ''}" aria-pressed="${v === first}"${v.available ? '' : ' disabled'}>${escape(sizeShort(v.label))}</button>`).join('')}</div>`
    : `<p class="ast-tile-size">${escape(first.label)}</p>`;
  return `<article class="ast-product-tile" style="--tile-tone:${tone}" data-product="${slug}" data-price="${from}" data-available="${!!options.length}" data-name="${escape(name)}" data-audience="${audience}" data-groups="${groups.join(' ')}" data-format="${format}">
    <a class="ast-tile-photo ${photoClass}" href="${href}" aria-label="View ${escape(name)}" tabindex="-1">
      <span class="ast-tile-label">${escape(category)}</span>
      ${saving ? `<span class="ast-tile-save" data-tile-save>Save ${money(saving)}</span>` : '<span class="ast-tile-save" data-tile-save hidden></span>'}
      <img src="${media(root, image)}" alt="" loading="lazy" decoding="async">
    </a>
    <div class="ast-tile-info">
      <p class="ast-tile-kicker">${escape(product.label)}</p>
      <h3><a href="${href}">${escape(name)}</a></h3>
      <p class="ast-tile-hook">${escape(hook)}</p>
      <ul class="ast-tile-tags">${organic ? '<li class="ast-tile-tags__cert">Certified organic</li>' : ''}${audience === 'people' ? '<li>For people</li>' : concerns.map(c => `<li>${concernLabels[c]}</li>`).join('')}${subscribe ? '<li class="ast-tile-tags__sub">Subscribe &amp; save</li>' : ''}</ul>
    </div>
    ${pills}
    <div class="ast-tile-buy"><div><strong data-tile-price>${money(first.price)}</strong>${first.compare && variants.length === 1 ? `<small><del>${money(first.compare)}</del></small>` : ''}</div>
      ${options.length ? `<button type="button" data-add="${slug}" data-variant="${first.id}" aria-label="Add ${escape(name)} to bag">Add ${icon('plus')}</button>` : `<a href="${href}">Sold out ${icon('arrow')}</a>`}
    </div></article>`;
}
