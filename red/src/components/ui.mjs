export const shopUrl = 'https://augustineapproved.com.au';
export const consultUrl = 'https://calendly.com/augustineapproved/30min';
export const email = 'info@augustineapproved.com';
export const money = cents => new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(cents / 100);
export const escape = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);

const drawings = {
  search: '<circle cx="10.7" cy="10.7" r="6.3"/><path d="m15.2 15.2 4.5 4.5"/>',
  account: '<circle cx="12" cy="7.3" r="3.3"/><path d="M5 20v-1.5a7 7 0 0 1 14 0V20"/>',
  bag: '<path d="M4.6 8.5h14.8l1.1 12H3.5l1.1-12Z"/><path d="M8.5 10V6a3.5 3.5 0 1 1 7 0v4"/>',
  menu: '<path d="M3 7h18M3 12h18M3 17h18"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  arrow: '<path d="M3 12h17m-6-6 6 6-6 6"/>',
  external: '<path d="M6 18 18 6M8 6h10v10"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.1"/>',
  image: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 5-4.5 3.5 3L16 12l4 4"/>',
  swap: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4"/>',
  sliders: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/>',
  gift: '<rect x="3.5" y="8.5" width="17" height="4" rx="1"/><path d="M5 12.5V20h14v-7.5M12 8.5V20M12 8.5C10 8.5 7.5 7.8 7.5 6a2 2 0 0 1 3.4-1.4c.8.8 1.1 2.4 1.1 3.9ZM12 8.5c2 0 4.5-.7 4.5-2.5a2 2 0 0 0-3.4-1.4c-.8.8-1.1 2.4-1.1 3.9Z"/>',
  play: '<path d="M8.5 5.5v13l10.5-6.5-10.5-6.5Z" fill="currentColor"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  box: '<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5v-9Zm0 0L12 12l8.5-4.5M12 12v9m-4.5-16 9 4.5"/>',
  lock: '<rect x="5.5" y="10" width="13" height="11" rx="1"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
  cart: '<path d="M3 4h2.4l2.2 11h10.6l2-8H6.2"/><circle cx="9.5" cy="19.3" r="1.4"/><circle cx="17" cy="19.3" r="1.4"/>',
  truck: '<path d="M2.5 6h11v10h-11zM13.5 9.5h4.2l3.8 3.7V16h-8"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  calculator: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8.5 11.5h.1M12 11.5h.1M15.5 11.5h.1M8.5 14.5h.1M12 14.5h.1M15.5 14.5h.1M8.5 17.5h.1M12 17.5h.1M15.5 17.5h.1"/>',
  zoom: '<circle cx="10.7" cy="10.7" r="6.3"/><path d="m15.2 15.2 4.5 4.5M10.7 8v5.4M8 10.7h5.4"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
  hex: '<path d="m12 2.5 8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5L12 2.5Z"/>'
};

export function icon(name) {
  return `<svg class="ast-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${drawings[name]}</svg>`;
}
export function action(label, href, variant = 'primary') {
  return `<a class="ast-button ast-button--${variant}" href="${href}">${label}${icon('arrow')}</a>`;
}
export function link(label, href) {
  return `<a class="ast-text-link" href="${href}">${label}${icon('arrow')}</a>`;
}
export const media = (root, file) => /^https?:/.test(file) ? file : `${root}assets/media/${file}`;
export function picture(root, file, alt, classes = '', priority = false) {
  return `<img class="${classes}" src="${media(root, file)}" alt="${escape(alt)}" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="${priority ? 'sync' : 'async'}">`;
}
export function crumbs(root, entries) {
  return `<nav class="ast-crumbs ast-wrap" aria-label="Breadcrumb"><a href="${root}index.html">Home</a>${entries.map(([label, href]) => `<span aria-hidden="true">/</span>${href ? `<a href="${root}${href}">${label}</a>` : `<span aria-current="page">${label}</span>`}`).join('')}</nav>`;
}
export function accordion(label, content, open = false) {
  return `<details class="ast-accordion"${open ? ' open' : ''}><summary>${label}${icon('plus')}</summary><div class="ast-accordion__body">${content}</div></details>`;
}
