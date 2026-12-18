// Remaining range from the Shopify product export (Dec 2026). Same shape as src/catalog.mjs so one PDP template covers everything.
// Copy is a plain-language summary of the live product pages. Health-claim wording is deliberately conservative; the client will supply final copy.
const v = (id, label, price, compare = null) => ({ id, label, price: Math.round(price * 100), compare: compare ? Math.round(compare * 100) : null, available: true });
const live = 'https://cdn.shopify.com/s/files/1/0576/3422/6255/';
const NOT = 'No additives, fillers, flavourings, preservatives, GMOs or synthetics.';

const pack = (slug, name, hook, description, groups, rows, variants, image, tone = '#e8e8da') => ({
  slug, name, format: 'bundle', audience: 'dogs', label: 'Pack · saves on the range', category: 'Pack', tone,
  groups: ['packs-bundles', ...groups], image, gallery: [],
  hook, description, benefits: ['Our foundational products, chosen to work together', 'Three set sizes to suit your dog', 'Priced below the products bought separately'],
  contents: rows, variants, packshot: 'cover',
  guide: 'Use each product according to its own label. If you are not sure which size suits your dog, book a free call with Phivo.',
  faqs: [['Which size should I choose?', 'Small suits dogs up to about 11 kg, Medium suits mid-size dogs and Large suits big dogs or multi-dog homes. The contents table shows the product sizes in each set.'], ['Can I swap a product?', 'Sets are fixed, but Phivo can help you build a custom routine on a free call.']]
});

const people = (slug, name, hook, description, tag, price, image, ingredients, uses, benefits) => ({
  slug, name, format: 'pantry', audience: 'people', label: 'Pantry · human label', category: 'For people', tone: '#eae6dd',
  groups: ['human-label'], image, gallery: [], packshot: /^http/.test(image) ? 'blend' : 'cover',
  hook, description, benefits, ingredients, guide: uses, certifications: 'ACO · USDA Certified Organic',
  variants: [v('default', price[0], price[1])]
});

export const extraProducts = [
  pack('starter-pack', 'Starter Pack', 'Our four foundational products in one set.',
    'SuperBoost, Faith’s Cleanse & Detox, The Exchange and Raw Coconut Oil: the foundation of the Augustine Approved routine for joints, coat, skin and nails.',
    ['everyday', 'skin-coat', 'mobility'],
    [['Augustine’s SuperBoost', '110 g', '220 g', '440 g'], ['Faith’s Cleanse & Detox', '65 g', '130 g', '260 g'], ['The Exchange', '80 g', '160 g', '320 g'], ['Raw Coconut Oil', '280 g', '280 g', '280 g']],
    [v('small', 'Small', 109.95, 131.8), v('medium', 'Medium', 179.95, 214.8), v('large', 'Large', 299.95, 354.8)], 'faiths-pack.jpg', '#eee1d8'),
  pack('augustines-super-pack', 'Super Pack', 'SuperBoost, The Exchange and Raw Coconut Oil.',
    'A smaller starting set for joints, coat, skin and nails. The three products most customers begin with.',
    ['skin-coat', 'mobility'],
    [['Augustine’s SuperBoost', '110 g', '220 g', '440 g'], ['The Exchange', '80 g', '160 g', '320 g'], ['Raw Coconut Oil', '280 g', '280 g', '280 g']],
    [v('small', 'Small', 69.95, 81.85), v('medium', 'Medium', 99.95, 124.85), v('large', 'Large', 159.95, 194.85)], 'boost-front.webp', '#eee1d8'),
  pack('vitality-pack', 'Vitality Pack', 'For everyday vitality and an active life.',
    'SuperBoost with Little Universe’s mushroom blend and Raw Coconut Oil, for overall vitality and mobility.',
    ['everyday', 'mobility'],
    [['Augustine’s SuperBoost', '110 g', '220 g', '440 g'], ['Little Universe', '70 g', '125 g', '250 g'], ['Raw Coconut Oil', '280 g', '280 g', '280 g']],
    [v('small', 'Small', 89.95, 101.85), v('medium', 'Medium', 134.95, 159.85), v('large', 'Large', 214.95, 254.85)], 'little-universe-pack.jpg', '#eae3ee'),
  pack('cleanse-detox-pack', 'Cleanse & Detox Pack', 'Faith’s, The Exchange and Raw Coconut Oil.',
    'A set built around Faith’s Cleanse & Detox, for dogs on a cleansing and detoxifying routine.',
    ['digestion', 'skin-coat'],
    [['Faith’s Cleanse & Detox', '65 g', '130 g', '260 g'], ['The Exchange', '80 g', '160 g', '320 g'], ['Raw Coconut Oil', '280 g', '280 g', '280 g']],
    [v('small', 'Small', 94.95, 104.85), v('medium', 'Medium', 149.95, 169.95), v('large', 'Large', 254.95, 284.85)], 'faiths-pack.jpg', '#e0e8ec'),
  {
    slug: 'augustines-superfood-starter-kit', name: 'SuperFood Starter Kit', format: 'bundle', audience: 'dogs', label: 'Fresh food starter · original', category: 'Kit',
    tone: '#e6e3d4', groups: ['packs-bundles', 'everyday'], image: 'everyday-bowl.jpg', gallery: [], packshot: 'cover',
    hook: 'Everything to start making Augustine’s SuperFood at home.',
    description: 'Augustine’s SuperFood is a super-premium fresh food you make at home from certified organic ingredients using free recipes. The Original versions are mixed with the meat of your choice.',
    benefits: ['100% certified organic ingredients', 'Free puppy and adult recipes', 'Serve fresh, refrigerate or freeze'],
    contents: [['Augustine’s SuperBoost', '220 g'], ['Raw Coconut Oil', '280 g'], ['Recipe cards', 'Puppy and adult']],
    variants: [v('default', 'Starter Kit', 164.95)], guide: 'Follow the SuperFood recipes for your dog’s life stage, then mix with the meat of your choice. Recipes are free for non-commercial use.',
    faqs: [['Does it contain meat?', 'No. The Original versions are kept meat-free for freshness and flexibility. You choose the meat that suits your dog and mix it in.'], ['Where are the recipes?', 'Both recipes are on this site under Recipes.']]
  },
  {
    slug: 'augustines-superbath', name: 'Augustine’s SuperBath', format: 'topical', audience: 'dogs', label: 'Dried-herb bath · for dogs', category: 'Skincare', tone: '#f3e7c4',
    groups: ['skincare', 'skin-coat'], image: 'superbath-front.jpg', packshot: 'blend', gallery: [['superbath-pouch.jpg', '240 g pouch'], ['superbath-group.jpg', 'SuperBath range'], ['superbath-scene.jpg', 'SuperBath and its botanicals']],
    hook: 'A dried-herb bath that cleanses without stripping.',
    description: 'Made solely from dried roots and leaves, with no water and no preservatives. Cleanses, conditions and hydrates skin and coat, and is gentle enough for safe, regular washing. A flower infusion bath bag is included.',
    benefits: ['No water, no preservatives', 'Won’t strip natural skin oils', 'Flower infusion bath bag included'],
    ingredients: 'Dried plant roots and leaves, chosen for their traditional use. Two key ingredients are wild-harvested, so the finished formula is not certified organic. See the label for the full list.',
    headline: 'Why dried herbs instead of shampoo?', story: 'Shampoos and conditioners are largely water, and bacteria breed in water, so they need preservatives. SuperBath skips both. Steep the bath bag, then wash or rinse as part of your dog’s routine.',
    scene: 'superbath-scene.jpg', guide: 'Steep the bath bag or dried herbs in warm water, allow to cool, then pour over your dog’s coat and skin. See the label for the full method.',
    faqs: [['When should I use SuperBath and when SuperBalm?', 'SuperBath cleanses and conditions the whole coat. SuperBalm is a concentrated balm for localised areas such as paws and snouts.'], ['Is it certified organic?', 'Not currently. Two of its key ingredients can only be wild-harvested.']],
    variants: [v('60g', '60 g', 29.95), v('120g', '120 g', 49.95), v('240g', '240 g pouch', 84.95)]
  },
  {
    slug: 'f-off', name: 'F-OFF', format: 'topical', audience: 'dogs', label: 'Natural odour powder', category: 'Skincare', tone: '#e7e5e0',
    groups: ['skincare'], image: 'foff-front.jpg', packshot: 'blend', gallery: [['foff-scene.jpg', 'F-OFF styled photograph']],
    hook: 'A natural zeolite powder for odour and moisture.',
    description: 'F-OFF is a highly absorbent zeolite powder applied topically. It creates a dry environment that reduces odours, and is a natural alternative to chemical products.',
    benefits: ['Single mineral ingredient', 'Reduces odour', 'A natural alternative to chemical products'],
    ingredients: 'Dynacol Zeolite. Rock minerals cannot currently be certified organic; zeolite is accepted for input into organic production.',
    guide: 'Apply well to dry skin, coat or bedding and brush through. See the product label for directions.', variants: [v('160g', '160 g', 64.95)],
    faqs: [['Is it the same as The Exchange?', 'It is the same Dynacol Zeolite powder used in The Exchange, labelled for external use.']]
  },
  {
    slug: 'raw-coconut-oil', name: 'Raw Coconut Oil', format: 'powder', audience: 'dogs', label: 'Dual certified organic · for dogs', category: 'Pantry', tone: '#eae6dd',
    groups: ['supplements', 'skincare', 'everyday', 'skin-coat'], image: 'coconut-scene.jpg', packshot: 'cover', gallery: [],
    hook: 'Virgin, cold-pressed and certified organic.',
    description: 'A staple in the Augustine Approved routine. Mix it into food, blend it with SuperBoost or use it in SuperFood. It can also be applied to coat and skin.',
    benefits: ['Dual certified organic (ACO and USDA)', 'Mixes into meals or applies to skin', 'Used in Augustine’s SuperFood'],
    ingredients: '100% dual certified organic raw coconut oil (virgin, cold-pressed).', guide: 'Start with a small amount and build up gradually. Mix into food, or apply to skin and coat. See the label for amounts by dog weight.',
    certifications: 'ACO · USDA Certified Organic', variants: [v('280g', '280 g', 14.95)]
  },
  {
    slug: 'lecithin-powder', name: 'Lecithin Powder', format: 'powder', audience: 'dogs', label: 'Dual certified organic', category: 'Supplement', tone: '#eceadc',
    groups: ['supplements', 'everyday'], image: 'lecithin-front.jpg', packshot: 'blend', gallery: [['lecithin-scene.jpg', 'Lecithin Powder styled photograph']],
    hook: 'Sunflower lecithin to add to the daily bowl.',
    description: 'A single-ingredient lecithin powder, rich in phospholipids and omega fatty acids, that mixes easily through food.',
    benefits: ['Single ingredient', 'Dual certified organic', 'Mixes easily into meals'],
    ingredients: 'Dual certified organic sunflower lecithin.', guide: 'Stir the measured amount through your dog’s meal. See the label for amounts by weight.',
    certifications: 'ACO · USDA Certified Organic', variants: [v('100g', '100 g', 24.95)]
  },
  {
    slug: 'turmeric-powder', name: 'Turmeric Powder 6%', format: 'powder', audience: 'dogs', label: 'Certified organic', category: 'Supplement', tone: '#f3e7c4',
    groups: ['supplements', 'mobility'], image: 'turmeric-front.jpg', packshot: 'blend', gallery: [['turmeric-scene.jpg', 'Turmeric Powder styled photograph']],
    hook: 'High-strength turmeric, over 6% curcuminoids.',
    description: 'A strong, certified organic turmeric with over 6% naturally occurring curcuminoids. Curcumin is poorly absorbed on its own, so it works best with coconut oil or lecithin.',
    benefits: ['Over 6% curcuminoids', 'Certified organic', 'Pairs with coconut oil or lecithin'],
    ingredients: 'Certified organic turmeric.', guide: 'Mix into food with coconut oil or lecithin. See the label for amounts by dog weight.',
    certifications: 'ACO Certified Organic', variants: [v('100g', '100 g', 19.95)]
  },
  people('lecithin-powder-for-people', 'Lecithin Powder', 'Sunflower lecithin for smoothies and baking.', 'The human-label version of our certified organic lecithin. Sprinkle on breakfast, blend into smoothies or use in baking.', 'lecithin', ['100 g', 24.95], live + 'products/Lecithin_Powder_human_100g__82797.1701350094.1280.1280.jpg', 'Dual certified organic sunflower lecithin.', 'Add to smoothies, breakfast or baking.', ['Dual certified organic', 'Single ingredient', 'Great for baking and smoothies']),
  people('wakame-powder-for-people', 'Wakame Powder', 'Tasmanian wakame for soups and salads.', 'Sustainably harvested Tasmanian wakame, dried and milled to a fine powder for everyday cooking.', 'wakame', ['100 g', 34.95], live + 'products/Wakame_Powder_human_100g__98361.1701349760.1280.1280.jpg', 'Certified organic Tasmanian wakame (Undaria pinnatifida).', 'Use in soups, stews, stocks, stir fries and salads.', ['Harvested in Tasmania', 'Single ingredient', 'Great for soups and salads']),
  people('turmeric-powder-3-for-people', 'Turmeric Powder 3%', 'Food-grade turmeric for curries and juices.', 'A certified organic turmeric with 3% food-grade curcumin, for curries, soups and juices.', 'turmeric', ['100 g', 9.95], live + 'products/Turmeric_Powder_human_100g__99294.1701350277.1280.1280.jpg', 'Certified organic turmeric.', 'Use in curries, soups, stews and juices.', ['3% food-grade curcumin', 'Certified organic', 'Pairs with black pepper or coconut oil']),
  people('raw-coconut-oil-for-people', 'Raw Coconut Oil', 'Virgin, cold-pressed coconut oil for cooking.', 'The same certified organic oil as our canine label, with a human label and instructions for cooking and baking.', 'coconut', ['280 g', 14.95], live + 'products/Raw_Coconut_Oil_Human__53939.1701349712.1280.1280.jpg', '100% dual certified organic raw coconut oil (virgin, cold-pressed).', 'Use for cooking, baking or spreading.', ['Dual certified organic', 'Virgin and cold-pressed', 'Same product as the canine label']),
  people('maca-powder-for-people', 'Maca Powder', 'Maca for smoothies and baking.', 'A certified organic maca powder with an earthy, malty taste. Blend into smoothies or use in baking.', 'maca', ['100 g', 19.95], live + 'products/Maca_Powder_human_100g__54173.1701349936.1280.1280.jpg', 'Dual certified organic maca root powder.', 'Add to smoothies, juices, desserts and baking.', ['High in fibre and protein', 'Dual certified organic', 'Great for smoothies']),
  people('chia-seeds-for-people', 'Chia Seeds', 'Organic chia for breakfast and baking.', 'Certified organic chia seeds, rich in fibre, omega-3 and minerals. Use in puddings, baking or as an egg replacer.', 'chia', ['150 g', 11.95], live + 'products/Chia_Seeds_150g_human_100g__96192.1701350056.1280.1280.jpg', 'Dual certified organic chia seeds.', 'Sprinkle on breakfast, add to smoothies, or use as an egg replacer in baking.', ['High in fibre and calcium', 'Dual certified organic', 'Egg replacer in baking']),
  people('barley-grass-powder-for-people', 'Barley Grass Powder', 'Green barley grass for juices and smoothies.', 'Certified organic barley grass powder, high in chlorophyll, for juices, smoothies and soups.', 'barley', ['100 g', 12.95], live + 'products/Barley_Grass_Powder_human_100g__12458.1701350228.1280.1280.jpg', 'Dual certified organic barley grass powder.', 'Blend into juices, smoothies or soups.', ['High in chlorophyll', 'Dual certified organic', 'Great in juices']),
  people('arrowroot-powder-for-people', 'Arrowroot Powder', 'A natural thickener and wheat substitute.', 'A gluten-free starch from the arrowroot plant, used as a thickener and a wheat substitute in baking and sauces.', 'arrowroot', ['100 g', 12.95], live + 'products/Arrowroot_Powder_human_100g__47050.1701349287.1280.1280.jpg', 'Certified organic arrowroot powder.', 'Use as a thickener in sauces and soups, or in gluten-free baking.', ['Gluten-free', 'Natural thickener', 'Certified organic'])
];
