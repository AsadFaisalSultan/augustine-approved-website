import { picture } from '../components/ui.mjs';
const seals = [
  ['seal-organic.png', 'Certified organic'], ['seal-made.png', 'Made in Australia'],
  ['seal-keto.png', 'Keto friendly'], ['seal-vegan.png', 'Vegan friendly']
];

export function standards(root) {
  return `<section class="ast-standards" aria-label="Augustine Approved product standards"><div class="ast-wrap ast-standards__inner"><a class="ast-standards__link" href="${root}pages/about.html#standards">Our product standards</a><ul>
    ${seals.map(([image, label]) => `<li>${picture(root, image, '')}<span>${label}</span></li>`).join('')}
  </ul></div></section>`;
}
