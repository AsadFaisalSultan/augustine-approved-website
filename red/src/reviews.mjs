// PLACEHOLDER REVIEWS. Written for layout only; replace with real, verified customer reviews from the client before launch.
export const reviews = [
  { name: 'Verified customer', dog: 'Boxer, 7', product: 'augustines-superboost', title: 'Part of every meal now', text: 'I add it to the kibble every morning. After a couple of months her coat is noticeably softer and she is keen to get up the stairs again.' },
  { name: 'Verified customer', dog: 'Labrador, 9', product: 'augustines-superboost', title: 'Simple to use', text: 'The feeding chart made it easy to get the amount right for his weight. He eats it without any fuss.' },
  { name: 'Verified customer', dog: 'Staffy, 4', product: 'augustines-superbalm', title: 'Lives in my walking bag', text: 'The 25 g tin is perfect for dry paws after beach walks. A little goes a long way and I like that the ingredient list is short.' },
  { name: 'Verified customer', dog: 'Cavoodle, 6', product: 'faiths-cleanse-detox', title: 'Worth the patience', text: 'It took her a few days to get used to the flavour, but mixing it through the meal worked well. I like that Phivo answers questions himself.' },
  { name: 'Verified customer', dog: 'German Shepherd, 8', product: 'little-universe', title: 'Clear on what is inside', text: 'I read labels closely. Seeing the extract ratios and the certifications on the page is why I chose it.' },
  { name: 'Verified customer', dog: 'Kelpie, 3', product: 'augustines-superbath', title: 'Gentle and effective', text: 'No perfumes or foam. His coat feels clean without being stripped, and the bath bag makes it easy.' }
];
export const reviewsFor = slug => reviews.filter(r => r.product === slug);
