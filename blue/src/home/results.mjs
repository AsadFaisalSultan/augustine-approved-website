import { icon, link, media, escape } from '../components/ui.mjs';

// Before/after cases. Drop the client's photos into assets/media and set `before` / `after`
// (file names). Until then each frame shows a labelled placeholder.
const cases = [
  { id: 'skin', concern: 'Itchy, irritated skin', routine: 'SuperBoost + SuperBalm', note: 'Daily wholefood support from the inside, with gentle topical care.', before: '', after: '', href: 'collections/skin-coat.html' },
  { id: 'allergy', concern: 'Allergy flare-ups', routine: 'Faith’s Cleanse & Detox + SuperBoost', note: 'Starting with the gut, where a healthy coat often begins.', before: '', after: '', href: 'collections/digestion.html' },
  { id: 'paws', concern: 'Sore paws & snouts', routine: 'SuperBalm', note: 'A gentle balm for dry, cracked paws and snouts.', before: '', after: '', href: 'collections/skincare.html' },
  { id: 'coat', concern: 'Dull, patchy coat', routine: 'SuperBoost', note: 'Skin and coat support, mixed into the meals they already eat.', before: '', after: '', href: 'products/augustines-superboost.html' },
  { id: 'hotspots', concern: 'Hot spots', routine: 'SuperBoost + SuperBalm', note: 'Soothing topical care alongside a nourishing daily bowl.', before: '', after: '', href: 'collections/skin-coat.html' }
];

const frame = (root, file, label, cls) => file
  ? `<img class="ast-ba__img ${cls}" src="${media(root, file)}" alt="${label} photo" draggable="false">`
  : `<div class="ast-ba__img ast-ba__ph ${cls}" aria-hidden="true">${icon('image')}<span>${label} photo</span></div>`;

export function results(root) {
  const first = cases[0];
  return `<section class="ast-section ast-results" aria-labelledby="results-title" data-results><div class="ast-wrap">
    <div class="ast-section__head"><div><p class="ast-eyebrow">Before &amp; after</p><h2 id="results-title">Real dogs. Real results.</h2></div>
      <p class="ast-results__intro">Skin, coat and allergy stories from dogs whose people started with what goes in the bowl.</p></div>
    <div class="ast-results__grid">
      <div class="ast-results__stage">
        <div class="ast-ba" data-ba style="--pos:50%">
          <div class="ast-ba__layer">${frame(root, first.after, 'After', 'ast-ba__after')}<span class="ast-ba__tag ast-ba__tag--after">After</span></div>
          <div class="ast-ba__layer ast-ba__layer--before">${frame(root, first.before, 'Before', 'ast-ba__before')}<span class="ast-ba__tag">Before</span></div>
          <span class="ast-ba__line" aria-hidden="true"><i>${icon('swap')}</i></span>
          <input class="ast-ba__range" type="range" min="0" max="100" value="50" aria-label="Drag to compare before and after">
        </div>
        <div class="ast-results__caption"><div><p class="ast-eyebrow" data-case-routine>${escape(first.routine)}</p><h3 data-case-title>${escape(first.concern)}</h3><p data-case-note>${escape(first.note)}</p></div>
          <a class="ast-text-link" data-case-link href="${root}${first.href}">Shop this routine ${icon('arrow')}</a></div>
      </div>
      <ul class="ast-results__list" aria-label="Choose a story">${cases.map((c, i) => `<li><button type="button" data-case-select="${i}" aria-pressed="${i === 0}"><span class="ast-results__thumb"><i>${icon('image')}</i></span><span><small>0${i + 1}</small><b>${escape(c.concern)}</b><em>${escape(c.routine)}</em></span></button></li>`).join('')}</ul>
    </div>
    <p class="ast-results__fine">Individual results vary and are not a substitute for veterinary advice. <span data-ba-placeholder-note>Placeholder frames: client photos to be added.</span></p>
  </div>
  <script type="application/json" data-cases>${JSON.stringify(cases.map(c => ({ ...c, before: c.before && media(root, c.before), after: c.after && media(root, c.after), href: root + c.href })))}</script></section>`;
}
