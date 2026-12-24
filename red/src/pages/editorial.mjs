import { action, consultUrl, crumbs, icon, link, picture, shopUrl } from '../components/ui.mjs';
import { journalPreview } from '../home/story.mjs';
import { products } from '../catalog.mjs';
import { productTile } from '../components/product-tile.mjs';

export const articles = [
  {
    slug: 'everyday-bowl', category: 'Feeding', title: 'A closer look at the everyday bowl', image: 'everyday-bowl.jpg',
    lede: 'What to read on a label, how to introduce a change and which questions to ask.',
    source: '/blogs/default-blog/15-tips-to-improve-your-dogs-diet-today',
    content: [
      ['Start with the label', 'Read the ingredient list, then look at how the food is meant to be served. A complete food and a supplement have different roles. If a jar has a weight guide, keep it somewhere easy to check when you’re preparing meals.'],
      ['Make one change at a time', 'A simple routine helps you pay attention to what your dog is eating. Note what you add and how readily they eat it. If you are changing a diet for a health reason, discuss the change with your vet.'],
      ['Find a preparation method you can repeat', 'Have the label and the measuring spoon near the bowl. Follow the product directions for mixing a powder into the food you serve.']
    ]
  },
  {
    slug: 'why-dogs-play-fetch', category: 'Life with dogs', title: 'Why dogs bring the ball back', image: 'boxer-meadow.webp',
    lede: 'The appeal of the chase, the return and the person on the other end of the game.',
    source: '/blogs/default-blog/why-do-dogs-love-playing-fetch',
    content: [
      ['The return is part of the game', 'Once a dog has chased the ball, bringing it back gives them another chance to play. With practice, the game becomes a familiar sequence they can start with you.'],
      ['Watch the dog in front of you', 'Some dogs love carrying a toy. Others would rather sniff, tug or explore. Try a short round, then let your dog choose whether to keep going.']
    ]
  },
  {
    slug: 'dog-dental-health', category: 'Everyday care', title: 'Questions to ask about dental care', image: 'hero-boxer.jpg',
    lede: 'A few notes on teeth and gums to take into your next conversation with your vet.',
    source: '/blogs/default-blog/dog-cat-teeth-cleaning-without-anaesthesia',
    content: [
      ['Start with an examination', 'Ask your vet what they can see during a check-up, what would require a closer look, and whether your dog needs treatment or a home-care routine.'],
      ['Ask what you can do at home', 'Talk through the tools, schedule and technique that suit your dog. If they react to having their mouth handled, describe that reaction so your vet can help you plan an approach.']
    ]
  }
];

const recipeIngredients = (carrot, zucchini, lentils, boost, oil) => [
  ['Broccoli', '60 g'], ['Carrot', carrot], ['Zucchini', zucchini], ['Beetroot', '20 g'], ['Cooked green lentils', lentils],
  ['Augustine’s SuperBoost', boost], ['Virgin cold-pressed coconut oil', oil], ['Meat to add at serving', '500 g']
];
export const recipes = [
  { slug: 'superfood-adult', category: 'Adult dogs', title: 'Augustine’s SuperFood Original for adults',
    image: 'everyday-bowl.jpg', lede: 'The brand’s original vegetable and lentil base for adult dogs.',
    source: '/blogs/recipes/augustines-superfood-original-adult', ingredients: recipeIngredients('55 g', '20 g', '60 g', '40 g', '25 g') },
  { slug: 'superfood-puppy', category: 'Puppies', title: 'Augustine’s SuperFood Original for puppies',
    image: 'everyday-bowl.jpg', lede: 'The puppy version of the Augustine Approved SuperFood recipe.',
    source: '/blogs/recipes/augustines-superfood-original-puppy', ingredients: recipeIngredients('40 g', '15 g', '50 g', '40 g', '55 g') }
];


export function newsletterBand(root, heading = 'Notes from Augustine', text = 'Feeding tips, new releases and reads from The Dog Health Guy. No spam.') {
  return `<section class="ast-news-band"><div class="ast-wrap"><div><h2>${heading}</h2><p>${text}</p></div>
    <form data-newsletter><label class="ast-sr-only" for="band-email">Email address</label><div class="ast-inline-field"><input id="band-email" type="email" autocomplete="email" name="email" placeholder="Your email address" required><button aria-label="Sign up">${icon('arrow')}</button></div><p data-form-status role="status"></p></form></div></section>`;
}
const minutes = entry => Math.max(2, Math.round((entry.content || []).reduce((n, [h, t]) => n + (h + t).split(' ').length, 0) / 200) || 3);
const slugFor = { Feeding: ['augustines-superboost', 'faiths-cleanse-detox', 'little-universe'], default: ['augustines-superboost', 'augustines-superbalm', 'little-universe'] };

export function aboutPage(root) {
  return `${crumbs(root, [['Our story']])}<section class="ast-wrap ast-about-hero">
    <div><p class="ast-eyebrow">Our story</p><h1>It started with Augustine.</h1><p>Phivo wanted to make fresh dog food after seeing what a change in food meant for his Boxer puppy, Augustine. The idea grew into an Australian range of wholefood supplements and skincare.</p>${link('Shop the range', root + 'collections/all.html')}</div>
    ${picture(root, 'phivo.jpg', 'Phivo at home with his dogs', '', true)}
  </section>
  <section class="ast-about-facts"><div class="ast-wrap"><dl>
    <div><dt>First</dt><dd>Certified organic supplements for dogs made to human food standards</dd></div>
    <div><dt>Australian</dt><dd>Made in Australia, with certifications held by individual formulas</dd></div>
    <div><dt>Founder-led</dt><dd>Phivo still talks with customers about their dogs, one on one</dd></div>
    <div><dt>Prevention</dt><dd>A daily routine for every life stage, from puppyhood to old age</dd></div></dl></div></section>
  <section class="ast-wrap ast-story-chapters"><div class="ast-story-quote"><blockquote>“I could reach more dogs and help more people if I turned my attention to supplements and skincare.”</blockquote><p>Phivo · Founder, Augustine Approved</p></div>
    <div class="ast-prose"><h2>From one bowl to many</h2><p>Fresh food was where Phivo started. Supplements let him share the wholefood ingredients he cared about with people who were already feeding their dogs in their own way. A spoonful added to a meal could travel much further than fresh food ever could.</p>
    <h2 id="standards">Our product standards</h2><p>The original SuperBoost blend is made in Australia from certified organic wholefoods to human food standards. Certifications apply to individual formulas. Faith’s combines organic and wild-harvested botanicals, while Little Universe carries both ACO and USDA organic certifications. Each product guide includes its own ingredients and pack details.</p>
    <h2>Ask the person who made it</h2><p>Phivo still makes time to talk to customers about their dogs. Bring the question you’re working through or ask where to start.</p>${action('Book a free call with Phivo', consultUrl)}
  </div></section>${newsletterBand(root)}`;
}
export function editorialIndex(root, type) {
  const isRecipe = type === 'recipes';
  const title = isRecipe ? 'Recipes' : 'Blogs';
  const collection = isRecipe ? recipes : articles;
  const directory = isRecipe ? 'recipes' : 'blogs';
  const [lead, ...rest] = collection;
  return `${crumbs(root, [[title]])}<section class="ast-wrap ast-heading"><h1>${title}</h1><p>${isRecipe ? 'From Augustine’s original bowl to your kitchen.' : 'Feeding notes and life with dogs, inspired by The Dog Health Guy.'}</p></section>
    <nav class="ast-wrap ast-editorial-tabs" aria-label="Filter by topic"><button type="button" class="ast-chip-button" data-editorial-topic="" aria-pressed="true">All</button>${[...new Set(collection.map(e => e.category))].map(c => `<button type="button" class="ast-chip-button" data-editorial-topic="${c}" aria-pressed="false">${c}</button>`).join('')}</nav><section class="ast-wrap ast-section ast-editorial-list"><a class="ast-editorial-lead" href="${root}${directory}/${lead.slug}.html">${picture(root, lead.image, '')}<div><p class="ast-eyebrow">${lead.category}</p><h2>${lead.title}</h2><p>${lead.lede}</p><span class="ast-text-link">Read ${isRecipe ? 'recipe' : 'article'} ${icon('arrow')}</span></div></a><div class="ast-story-grid" data-editorial-grid>${rest.map(entry => `<article data-category="${entry.category}"><a class="ast-story-image" href="${root}${directory}/${entry.slug}.html" aria-label="${entry.title}">${picture(root, entry.image, '')}</a><p class="ast-eyebrow">${entry.category}</p><h3><a href="${root}${directory}/${entry.slug}.html">${entry.title}</a></h3><p>${entry.lede}</p></article>`).join('')}</div></section>${newsletterBand(root)}`;
}
export function editorialPage(root, entry, isRecipe) {
  const title = isRecipe ? 'Recipes' : 'Blogs';
  const parent = isRecipe ? 'recipes' : 'blogs';
  return `${crumbs(root, [[title, `pages/${parent}.html`], [entry.title]])}
    <article class="ast-wrap ast-article">
      <div class="ast-heading"><p class="ast-eyebrow">${entry.category}</p><h1>${entry.title}</h1><p>${entry.lede}</p>${isRecipe ? '' : `<p class="ast-byline">By The Dog Health Guy · ${minutes(entry)} min read</p>`}</div>
      <figure class="ast-article__image">${picture(root, entry.image, isRecipe ? 'Ingredients for Augustine’s SuperFood' : '', '', true)}</figure>
      <div class="ast-article__copy ast-prose">
        ${isRecipe ? `<h2>Before you start</h2><p>Use the original instructions and feeding guide for the full recipe and preparation details.</p>
          <h2>Ingredients</h2><ul class="ast-recipe-list">${entry.ingredients.map(([label, amount]) => `<li><span>${label}</span><strong>${amount}</strong></li>`).join('')}</ul>
            <h2>Prepare the base</h2><ol><li>Cook and drain the lentils. Wash, trim and blanch the vegetables.</li><li>Blend the vegetables with the lentils. Let the mixture cool before stirring through the melted coconut oil and SuperBoost.</li><li>Portion the base according to the original recipe. Follow the brand’s instructions for storing and serving it with the meat.</li></ol><button type="button" class="ast-button ast-button--secondary" data-print>Print recipe</button>
          <div class="ast-link-row">${link('Original recipe & feeding guide', shopUrl + entry.source)}${link('Shop SuperBoost', root + 'products/augustines-superboost.html')}</div>`
          : `${entry.content.map(([heading, paragraph]) => `<h2>${heading}</h2><p>${paragraph}</p>`).join('')}${link('Read more from The Dog Health Guy', shopUrl + entry.source)}`}
      </div>
    </article>
    <section class="ast-wrap ast-article-shop"><div class="ast-section__head"><div><p class="ast-eyebrow">${isRecipe ? 'For this recipe' : 'From the range'}</p><h2>${isRecipe ? 'What you’ll need.' : 'Put it into practice.'}</h2></div>${link('Shop all products', root + 'collections/all.html')}</div>
      <div class="ast-product-grid">${(isRecipe ? ['augustines-superboost', 'raw-coconut-oil', 'augustines-superfood-starter-kit'] : slugFor[entry.category] || slugFor.default).map(slug => productTile(root, products.find(p => p.slug === slug))).join('')}</div></section>
    ${newsletterBand(root)}
    ${isRecipe ? '' : journalPreview(root, articles.filter(article => article.slug !== entry.slug))}`;
}
