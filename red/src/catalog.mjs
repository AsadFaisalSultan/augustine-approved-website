import { guides, merchandising } from './product-guides.mjs';
import { extraProducts } from './catalog-more.mjs';

const variant = (id, label, price, compare = null, available = true) => ({ id, label, price, compare, available });

export const collections = [
  { slug: 'all', title: 'Shop all', description: 'Wholefood supplements, gentle skincare and sets for your daily routine.' },
  { slug: 'supplements', title: 'Wholefood supplements', nav: 'Supplements', description: 'Add wholefood nutrition to the meals you already serve.' },
  { slug: 'skincare', title: 'Skincare', description: 'Gentle care for paws, snouts and skin.' },
  { slug: 'packs-bundles', title: 'Packs & bundles', description: 'Products that work together, with a clear place for each in your dog’s routine.' },
  { slug: 'human-label', title: 'For people', nav: 'For people', description: 'Certified organic pantry staples and supplements with a human label.' },
  { slug: 'everyday', title: 'Everyday wellness', description: 'Start building a wholefood routine, one meal at a time.' },
  { slug: 'skin-coat', title: 'Skin & coat', description: 'Explore everyday nutrition alongside topical care for paws, skin and coat.' },
  { slug: 'mobility', title: 'Joints & mobility', description: 'Wholefood support for an active life.' },
  { slug: 'digestion', title: 'Gut & digestion', description: 'Wholefood blends to make digestive support part of mealtime.' }
];

const curated = [
  {
    slug: 'augustines-superboost', name: 'Augustine’s SuperBoost', format: 'powder', label: 'Daily wholefood supplement',
    groups: ['supplements', 'everyday', 'skin-coat', 'mobility', 'digestion'], featured: true,
    image: 'journal-diet.jpg', gallery: [['superboost.jpg', '220 g front label'], ['nutrition-superboost.jpg', 'Nutrition information']],
    hook: 'Daily support for joints, coat and general wellbeing.',
    description: 'Augustine’s original wholefood blend is made to human food standards. Add it to the meals you already feed to make joint, skin and coat support part of their daily routine.',
    benefits: ['100% certified organic wholefood blend', 'For joints, skin and coat', 'Mixes into their regular meals'],
    ingredients: 'The wholefood blend includes flaxseed meal, barley grass, arrowroot, ground chia, lecithin, maca and Tasmanian wakame. Check the product label for the full list.',
    guide: 'Mix thoroughly into their regular food. The brand’s guide lists amounts by size for puppies and adults, and separately for kittens and adult cats. Refer to the guide for the amount and preparation instructions.',
    feeding: {
      puppy: ['¼ tsp', '½ tsp', '1–2 tsp', '2 tsp–1 tbsp', '1–2 tbsp'],
      dog: ['½ tsp', '1 tsp', '1 tbsp', '2 tbsp', '3 tbsp'],
      kitten: '¼ tsp', cat: '½ tsp'
    },
    guideImage: 'feeding-superboost.jpg', nutrition: 'nutrition-superboost.jpg', certifications: 'ACO Certified Organic',
    variants: [variant('220g', '220 g', 4495), variant('440g', '440 g', 6995), variant('880g', '880 g pouch', 11995), variant('2x880g', '2 × 880 g pouch', 22495)]
  },
  {
    slug: 'faiths-cleanse-detox', name: 'Faith’s Cleanse & Detox', format: 'powder', label: 'Daily wholefood supplement',
    groups: ['supplements', 'skin-coat', 'digestion'], featured: true,
    image: 'faiths-pack.jpg', gallery: [['faiths.jpg', '130 g front label'], ['faiths-context.jpg', 'Product and ingredient photograph']],
    hook: 'Wholefood support for the gut, skin and coat.',
    description: 'A powder made with organic and wild-harvested ingredients, designed to be mixed into your dog’s regular food.',
    benefits: ['Organic and wild-harvested ingredients', 'For gut, skin and coat', 'Mixes into their regular meals'],
    ingredients: 'The blend includes elderberry, milk thistle, fennel, dong quai, rosehip, barberry, gentian, cleavers, burdock, pau d’arco, wormwood, nettle, red clover, dandelion, yellow dock, parsley, red beetroot, rhubarb, ginger, sarsaparilla, cascara sagrada and red raspberry.',
    guide: 'Mix into food using the product’s feeding guide. Check the guide for species-specific amounts.',
    feeding: {
      puppy: ['⅛ tsp', '¼ tsp', '½ tsp', '1 tsp', '1½ tsp'],
      dog: ['¼ tsp', '½ tsp', '1 tsp', '2 tsp', '1 tbsp'],
      kitten: '⅛ tsp', cat: '¼ tsp', note: 'Measure with the spoon set included with the product.'
    },
    guideImage: 'servings-faiths.jpg',
    variants: [variant('65g', '65 g', 4995), variant('130g', '130 g', 8995), variant('260g', '260 g', 15995), variant('520g', '520 g pouch', 29495)]
  },
  {
    slug: 'little-universe', name: 'Little Universe', format: 'powder', label: 'Organic mushroom blend',
    groups: ['supplements', 'everyday', 'digestion'], featured: true,
    image: 'little-universe-pack.jpg', gallery: [['little-universe.jpg', '125 g front label'], ['label-little-universe.jpg', 'Nutrition information']],
    hook: 'A certified organic mushroom blend.',
    description: 'A blend of certified organic mushroom fruiting bodies, formulated for dogs and made to mix into a regular meal.',
    benefits: ['Made with mushroom fruiting bodies', 'ACO and USDA organic certifications', 'Mixes into their regular meals'],
    ingredients: 'Made with extracts of turkey tail, lion’s mane, reishi, maitake, cordyceps, shiitake and chaga, plus reishi powder. See the label for extract ratios.',
    guide: 'Mix into their food and follow the species and weight guidance on the label.',
    feeding: {
      puppy: ['⅛ tsp', '¼ tsp', '½ tsp', '½–1 tsp', '1–1½ tsp'],
      dog: ['¼ tsp', '½ tsp', '1 tsp', '1½ tsp', '2 tsp'],
      kitten: '⅛ tsp', cat: '¼ tsp'
    },
    guideImage: 'servings-little-universe.jpg', nutrition: 'label-little-universe.jpg', certifications: 'ACO Certified Organic · USDA Organic',
    variants: [variant('70g', '70 g', 5995), variant('125g', '125 g', 9995), variant('250g', '250 g', 16995)]
  },
  {
    slug: 'augustines-superbalm', name: 'Augustine’s SuperBalm', format: 'topical', label: 'Topical balm for dogs',
    groups: ['skincare', 'skin-coat'], featured: true,
    image: 'balm-25g-front.webp', gallery: [['balm-25g-back.webp', '25 g tin · ingredients and directions'], ['balm-90g-front.webp', '90 g tin · front'], ['balm-90g-back.webp', '90 g tin · ingredients and directions'], ['balm-scene.jpg', 'SuperBalm and its ingredients']],
    hook: 'Gentle care for paws, snouts and skin.',
    description: 'A concentrated, water-free balm for everyday care of your dog’s paws, snout and skin. Made with 92% certified organic ingredients.',
    benefits: ['Water-free balm', '92% certified organic ingredients', 'For topical use'],
    ingredients: 'Coconut oil, shea butter, sweet almond oil, castor oil, sunflower oil, calendula, candelilla wax, cocoa butter, vitamin E oil, jojoba oil and Roman chamomile.',
    guide: 'Follow the application instructions on the product label. This is a topical balm.',
    certifications: 'Made with 92% ACO certified organic ingredients',
    variants: [{ ...variant('25g', '25 g', 2495), image: 'balm-25g-front.webp' }, { ...variant('90g', '90 g', 4995), image: 'balm-90g-front.webp' }]
  },
  {
    slug: 'healthy-skin-bundle', name: 'Healthy Skin Bundle', format: 'bundle', label: 'Supplements & topical care',
    groups: ['packs-bundles', 'skin-coat'],
    image: 'skin-bundle.jpg', gallery: [['bundle-feature.jpg', 'An overview of the Healthy Skin Bundle']],
    hook: 'A starting routine for everyday skin care.',
    description: 'A set of Augustine Approved wholefood supplements and topical care. Choose a size to see the quantities in the box.',
    benefits: ['A routine in one box', 'Includes supplements and topical care', 'Three set sizes'],
    contents: [
      ['Augustine’s SuperBalm', '25 g', '25 g', '90 g'], ['Augustine’s SuperBath', '60 g', '60 g', '120 g'],
      ['Augustine’s SuperBoost', '110 g', '220 g', '440 g'], ['Faith’s Cleanse & Detox', '65 g', '130 g', '260 g'],
      ['Little Universe', '70 g', '70 g', '125 g'], ['The Exchange', '80 g', '160 g', '160 g'],
      ['Raw Coconut Oil', '280 g', '280 g', '280 g']
    ],
    guide: 'Use each formula according to its own label. For help choosing a set or building a routine, book a call with Phivo.',
    variants: [variant('small', 'Small', 21995, 24665), variant('medium', 'Medium', 27995, 32965), variant('large', 'Large', 44995, 50965)]
  },
  {
    slug: 'superheal', name: 'SuperHeal', format: 'topical', label: 'Topical salve',
    groups: ['skincare', 'skin-coat'], 
    image: 'superheal-pack.jpg', gallery: [['superheal.jpg', '120 g salve label']],
    hook: 'An organic turmeric-based salve.',
    description: 'A ready-made turmeric-based salve from Augustine Approved. The brand also makes the original recipe available.',
    benefits: ['Turmeric-based recipe', 'Topical care', 'Available in two sizes'],
    ingredients: 'The recipe is based on turmeric and coconut oil. See the product label for the complete ingredient list.',
    guide: 'Use according to the current product label. See the original product page for the recipe and detailed guidance.',
    variants: [variant('30g', '30 g', 2995), variant('120g', '120 g', 6995)]
  },
  {
    slug: 'the-exchange', name: 'The Exchange', format: 'powder', label: 'Natural mineral supplement',
    groups: ['supplements', 'skin-coat'],
    image: 'exchange-pack.jpg', gallery: [['the-exchange.jpg', '160 g front label']],
    hook: 'A natural zeolite mineral powder.',
    description: 'Previously named Dynacol Zeolite, The Exchange is a natural mineral powder intended to be added to food.',
    benefits: ['Single mineral ingredient', 'Powder format'],
    ingredients: 'Natural zeolite.',
    guide: 'The Exchange has a daily maximum. Measure the powder carefully and follow the directions for the species on your pack.',
    feeding: {rule: 'Daily maximum', caption: 'Daily maximum amounts from the Australian pack.', puppy:['⅛ tsp','¼ tsp','½ tsp','1 tsp','1½ tsp'], dog:['¼ tsp','½ tsp','1 tsp','1½ tsp','2 tsp']},
    storage: 'Keep sealed in a cool, dry place away from sunlight. May be refrigerated. Use within 12 months of opening.',
    variants: [variant('80g', '80 g', 3995), variant('160g', '160 g', 6495), variant('320g', '320 g', 10995)]
  },
  {
    slug: 'wakame-powder', liveSlug: 'wakame-powder-dual-certified-organic-250g-8-81oz', name: 'Tasmanian Wakame Powder',
    format: 'powder', label: 'Certified organic sea vegetable', groups: ['supplements', 'skin-coat'],
    image: 'wakame-pack.jpg', gallery: [['wakame.jpg', '250 g front label']],
    hook: 'Single-ingredient wakame from Tasmanian waters.',
    description: 'Wakame seaweed grown and harvested in Tasmania, dried and milled into a fine powder.',
    benefits: ['100% wakame', 'Harvested in Tasmania', 'ACO and USDA organic certifications'],
    ingredients: 'Certified organic Tasmanian wakame.',
    guide: 'Measure once daily and stir into food with a little water or coconut oil.',
    feeding: {rule: 'Once daily', caption: 'Once-daily measures from the Australian pack.', puppy:['⅛ tsp','¼ tsp','½ tsp','¾ tsp','1 tsp'], dog:['¼ tsp','½ tsp','1 tsp','1½ tsp','2 tsp']},
    storage: 'Keep sealed in a cool, dry place away from sunlight. May be refrigerated. Use within six months of opening.',
    certifications: 'ACO Certified Organic · USDA Organic',
    variants: [variant('250g', '250 g', 8495)]
  },
  {
    slug: 'the-exchange-for-people', name: 'The Exchange for People', format: 'pantry', audience: 'people', label: 'Human label',
    groups: ['human-label'],
    image: 'exchange-human.jpg', gallery: [],
    hook: 'A natural zeolite product labelled for people.',
    description: 'The human-label version of Augustine Approved’s natural zeolite mineral powder.',
    benefits: ['Human label', 'Single mineral ingredient'],
    ingredients: 'Natural zeolite.',
    guide: 'Follow the usage instructions on the current human product label.',
    variants: [variant('160g', '160 g', 6495)]
  }
].map(product => {
  const [category, tone, pack, sideSize] = merchandising[product.slug];
  const gallery = pack ? [
    [pack + '-lhs.webp', sideSize + ' tub · directions'],
    [pack + '-rhs.webp', sideSize + ' tub · ingredients and analysis'],
    [pack + '-scene.jpg', 'Product and ingredients']
  ] : product.gallery;
  return { audience: 'dogs', ...product, ...guides[product.slug], category, tone, gallery,
    image: pack ? pack + '-front.webp' : product.image };
});

export const products = [...curated, ...extraProducts.map(item => ({ benefits: [], ...item }))]
  .map(item => ({ ...item, subscribe: item.format !== 'bundle' && item.audience === 'dogs' && !item.slug.includes('starter-kit') }));
