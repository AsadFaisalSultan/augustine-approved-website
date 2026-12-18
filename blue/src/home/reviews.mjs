import { reviews } from '../reviews.mjs';
import { escape, icon, link } from '../components/ui.mjs';

const stars = () => `<span class="ast-stars" role="img" aria-label="5 out of 5 stars">${'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.5 8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5L12 2.5Z"/></svg>'.repeat(5)}</span>`;
export function reviewsSection(root, names) {
  const [lead, ...rest] = reviews;
  return `<section class="ast-reviews" aria-labelledby="reviews-title"><div class="ast-wrap">
    <div class="ast-reviews__lead">
      <div><p class="ast-eyebrow">What customers tell Phivo</p><h2 id="reviews-title">Trusted in the bowl, every day.</h2>
        <p class="ast-reviews__sub">Customers read the label, ask questions and stay for the routine. A lot of our orders are repeat orders and word of mouth.</p>
        ${link('Read the full story', root + 'pages/about.html')}</div>
      <figure class="ast-reviews__feature">${stars()}<blockquote>“${escape(lead.text)}”</blockquote>
        <figcaption><b>${escape(lead.name)}</b> · ${escape(lead.dog)} · ${escape(names[lead.product] || '')}</figcaption></figure>
    </div>
    <div class="ast-reviews__row">${rest.slice(0, 3).map(r => `<figure>${stars()}<h3>${escape(r.title)}</h3><blockquote>${escape(r.text)}</blockquote>
      <figcaption><b>${escape(r.name)}</b> · ${escape(r.dog)}<br><small>${escape(names[r.product] || '')}</small></figcaption></figure>`).join('')}</div>
    <p class="ast-reviews__note">Sample reviews shown for the design preview. Live site will show verified customer reviews.</p>
  </div></section>`;
}
