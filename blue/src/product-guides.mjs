// Formula-specific copy and analysis from the Australian packaging and published product guides.
export const merchandising = {
  'augustines-superboost': ['Daily nutrition', '#eee1d8', 'boost', '220 g'],
  'faiths-cleanse-detox': ['Skin & gut', '#e0e8ec', 'faith', '130 g'],
  'little-universe': ['Mushroom blend', '#eae3ee', 'universe', '125 g'],
  'augustines-superbalm': ['Topical care', '#f3e7c4'],
  'healthy-skin-bundle': ['Skin routine', '#e8e8da'],
  'superheal': ['Topical care', '#f2deca'],
  'the-exchange': ['Mineral powder', '#eddde2', 'exchange', '160 g'],
  'wakame-powder': ['Sea vegetable', '#e0e6d8', 'wakame', '250 g'],
  'the-exchange-for-people': ['Human label', '#eae6dd']
};

const analysis = (protein, fat, fibre, moisture, ash, extra) => [
  ['Crude protein · minimum', protein], ['Crude fat · minimum', fat], ['Crude fibre · maximum', fibre],
  ['Moisture · maximum', moisture], ['Crude ash · maximum', ash], ...extra
];

export const guides = {
  'augustines-superboost': {
    headline: 'The powder that started with Augustine’s bowl.',
    story: 'Phivo first developed this blend for his Boxer’s homemade meals. It became the foundation of Augustine’s SuperFood recipes and a way to add the same wholefoods to a bowl of kibble, canned or raw food.',
    scene: 'boost-scene.jpg', ingredients: 'Certified organic flaxseed, barley grass, arrowroot, sesame, chia, sunflower lecithin, turmeric, maca and wakame.',
    guide: 'Choose the daily minimum for your dog’s size and life stage. Add a little water or coconut oil and stir the measured powder right through the meal.',
    storage: 'Reseal the tub after each meal. Store it somewhere cool, dry and out of the sun. Refrigeration is suitable. Use within three months of opening and by the printed expiry date.',
    analysis: analysis('25.2%', '18.9%', '10.3%', '6.7%', '6.4%', [['Omega-3 fatty acids · minimum','6%'], ['Omega-6 fatty acids · minimum','6%'], ['Calculated energy','3,630 kcal ME/kg']]),
    faqs: [['Can I use it with dry food?', 'Yes. Mix the powder with a little water or coconut oil, then stir it through the kibble so it coats the pieces.'], ['Why is there more powder in the recipe?', 'The homemade recipe uses SuperBoost as an ingredient in the meal. When adding it to an existing meal, use the smaller amount in the feeding guide.']],
    recipe: true
  },
  'faiths-cleanse-detox': {
    headline: 'A closer look at Faith’s botanical blend.',
    story: 'The blue-labelled tub brings together 22 botanicals, from milk thistle and fennel to nettle and ginger. It has a distinctive herbal flavour, so measuring carefully and mixing it throughout the meal makes a difference.',
    scene: 'faith-scene.jpg',
    guide: 'Measure with the Augustine Approved spoons and mix the powder evenly through food. The brand suggests serving it once a day, earlier in the day.',
    caution: 'The label advises against use during pregnancy or lactation.',
    storage: 'Keep the lid closed and store away from heat, light and moisture. Refrigeration is suitable. Use within six months of opening and by the printed expiry date.',
    analysis: analysis('8.4%', '7.5%', '23%', '6%', '8.4%', [['Calcium · minimum','1.4%'], ['Potassium · minimum','1.3%'], ['Calculated energy','2,560 kcal ME/kg']]),
    faqs: [['Is the whole blend certified organic?', 'The blend contains both organic and wild-harvested botanicals. Some are only available wild-harvested, so the finished formula does not carry organic certification.'], ['How much powder is in a teaspoon?', 'The Australian pack lists approximately 1.6 g per level teaspoon. Use the size and species chart for the serving.']]
  },
  'little-universe': {
    headline: 'Seven mushrooms in one small measure.',
    story: 'Little Universe uses fruiting bodies, the part of the mushroom you would recognise above ground. The extracts are concentrated into a dry blend, with extra reishi powder. The label gives a separate extraction ratio for each mushroom.',
    ingredients: 'Turkey tail extract (12∶1), lion’s mane dual extract (8∶1), reishi dual extract (15∶1), maitake extract (8∶1), cordyceps extract (8∶1), shiitake extract (8∶1), chaga dual extract (8∶1) and reishi powder.',
    scene: 'universe-scene.jpg',
    guide: 'Use the species and size chart to measure the powder. Mix well into the meal with water or coconut oil. The Australian tub lists approximately 1.9 g per level teaspoon.',
    storage: 'Keep the lid closed, away from sunlight in a cool, dry place. The Australian pack allows refrigeration and gives a six-month window after opening. Check the expiry date on your tub.',
    analysis: analysis('19.8%', '0.7%', '6.5%', '5%', '8%', [['Beta-glucans · minimum','20%'], ['Polysaccharides · minimum','22.5%'], ['Calculated energy','2,885 kcal ME/kg']]),
    faqs: [['What does an extract ratio mean?', 'An 8∶1 ratio means eight kilograms of mushroom are used for each kilogram of extract.'], ['Where is it packed?', 'The Australian label identifies China as the country of origin and Australia as the place of packing.']]
  },
  'augustines-superbalm': {
    headline: 'A water-free balm for paws and snouts.',
    story: 'Oils, plant butters and candelilla wax give SuperBalm its concentrated texture. The small tin fits in a walking bag, while the larger tin can stay with your dog’s grooming supplies.',
    scene: 'balm-scene.jpg',
    guide: 'Apply to the affected skin one to three times daily, following the tin’s directions.',
    storage: 'Keep the tin closed in a dry place below 30°C and out of direct sun. Store at room temperature. Use within 12 months of opening.',
    faqs: [['How much of the formula is organic?', 'The tin lists 92% certified organic ingredients. Check the back of the tin in the gallery for the ingredient-by-ingredient breakdown.'], ['Does this go in the food?', 'SuperBalm is for external application to the skin. Choose the topical directions on this page.']]
  }
};
