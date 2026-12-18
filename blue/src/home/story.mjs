import { consultUrl, link, picture } from '../components/ui.mjs';

export function story(root) {
  return `<section class="ast-founder" aria-labelledby="founder-title">
    <div class="ast-wrap ast-founder__grid">
      <div class="ast-founder__image">${picture(root, 'phivo.jpg', 'Augustine Approved founder Phivo')}</div>
      <div class="ast-founder__copy"><p class="ast-eyebrow">Our story</p><h2 id="founder-title">It started with a Boxer named Augustine.</h2>
      <p>Phivo wanted to know exactly what went into his dog’s bowl. That question led to a range of wholefood supplements made to human food standards and an approach to care built around the little things we do every day.</p>
      <div class="ast-link-row">${link('Meet Phivo & Augustine', root + 'pages/about.html')}${link('Book a free call', consultUrl)}</div></div>
    </div>
  </section>`;
}
export function journalPreview(root, articles) {
  return `<section class="ast-section ast-wrap"><div class="ast-section__head"><div><p class="ast-eyebrow">Blogs</p><h2>Notes from The Dog Health Guy.</h2></div>${link('Read all blogs', root + 'pages/blogs.html')}</div>
    <div class="ast-story-grid">${articles.map(article => `<article><a class="ast-story-image" href="${root}blogs/${article.slug}.html" aria-label="${article.title}">${picture(root, article.image, '')}</a>
    <p class="ast-eyebrow">${article.category}</p><h3><a href="${root}blogs/${article.slug}.html">${article.title}</a></h3><p>${article.lede}</p></article>`).join('')}</div>
  </section>`;
}
