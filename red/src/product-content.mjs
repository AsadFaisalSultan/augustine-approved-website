// Page content per product. Ratings, quotes and ingredient notes are placeholders until the client confirms them.
export const pageContent = {
  'augustines-superboost': {
    subtitle: 'Supports joints, coat and overall wellbeing',
    rating: { score: '5.0', count: 349 },
    quotes: ['Five years younger!', 'Super glossy coat.', 'Like a puppy again.'],
    // [file, description, fill the frame]
    gallery: [
      ['journal-diet.jpg', 'SuperBoost tub with its ingredients', true],
      ['boost-front.webp', '220g tub, front label'],
      ['boost-lhs.webp', '220g tub, directions'],
      ['boost-rhs.webp', '220g tub, ingredients and analysis']
    ],
    videos: ['Overview', 'Ingredients', 'How to feed', 'Puppies', 'Senior dogs', 'Cats', 'Storage'],
    certifications: [
      ['organic', 'Australian Certified Organic, certificate 13519', true],
      ['australia', 'Made in Australia from at least 55% Australian ingredients', true],
      ['non-gmo', 'Made with non-GMO ingredients'],
      ['gluten-free', 'Gluten free'],
      ['vegan', 'Vegan friendly'],
      ['keto', 'Keto friendly']
    ],
    // [name, what it is, about]
    ingredients: [
      ['Flaxseed', 'The seed of the flax plant, certified organic.', 'A plant source of omega-3 fatty acids, mainly alpha-linolenic acid, along with fibre.'],
      ['Barley grass', 'The young green leaf of the barley plant, harvested before grain forms.', 'A leafy green that brings plant pigments, vitamins and minerals to the bowl.'],
      ['Arrowroot', 'A starch from the root of a tropical plant.', 'A mild, easily mixed ingredient that helps the powder blend evenly.'],
      ['Sesame', 'Seeds of the sesame plant.', 'A source of plant fats, protein and minerals.'],
      ['Chia', 'Small seeds from a plant in the mint family.', 'A plant source of omega-3 fatty acids and soluble fibre.'],
      ['Sunflower lecithin', 'A natural fat compound pressed from sunflower seeds.', 'A source of phospholipids, including phosphatidylcholine.'],
      ['Turmeric', 'The dried, ground root of a plant in the ginger family.', 'Known for its deep colour, which comes from curcuminoids.'],
      ['Maca', 'A root vegetable grown high in the Andes.', 'Dried and ground, it adds plant protein, fibre and minerals.'],
      ['Wakame', 'An edible brown seaweed.', 'A sea vegetable that naturally contains iodine and other minerals.']
    ],
    calculator: { gramsPerTsp: 2.3 },
    pairNotes: { 'raw-coconut-oil': 'Helps the powder mix through food.', 'faiths-cleanse-detox': 'Botanical blend for gut, skin and coat.' },
    extraReviews: [{ dog: 'Boxer, 4', title: 'Easy to add', text: 'A spoonful stirred through dinner with a little water and it is done. No fuss at the bowl.' }],
    reviewPhotos: ['hero-boxer.jpg', 'boxer-meadow.webp', 'hero-boxers.webp']
  }
};
