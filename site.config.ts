import type { SiteConfig } from '@/lib/types';

/* Your details. Change them here and every page updates.
   Everything marked SAMPLE is a placeholder: replace it with your real information before going live. */
export const site: SiteConfig = {
  name: 'Brick & Block',
  tagline: 'Constructions',
  city: 'Bangalore',

  // Contact details. phone2 can be left empty.
  phone: '+91 88926 33866',
  phone2: '+91 96866 14283',
  whatsapp: '',              // digits only with country code, e.g. '919812345678'. Empty hides the WhatsApp button.
  email: 'brickandblockconstructionsinfo@gmail.com',

  // SAMPLE address and hours
  address: 'Your office address, Bangalore',
  hours: 'Monday to Saturday, 9 am to 6 pm',

  // Links to your social pages. The footer shows only the ones you fill in.
  social: { Instagram: '', Facebook: '', YouTube: '' },

  // Client logos: { name: 'Client name', logo: '/images/client.png' }. Leave logo out to show the name as text.
  // SAMPLE: these six companies are invented. Replace them with real clients before going live, and delete "sample: true".
  brands: [
    { name: 'Nordhal', mark: '/images/brands/nordhal.svg', sample: true },
    { name: 'Kivaro', mark: '/images/brands/kivaro.svg', sample: true },
    { name: 'Ombrelo', mark: '/images/brands/ombrelo.svg', sample: true },
    { name: 'Sunmora', mark: '/images/brands/sunmora.svg', sample: true },
    { name: 'Tavrik', mark: '/images/brands/tavrik.svg', sample: true },
    { name: 'Pellune', mark: '/images/brands/pellune.svg', sample: true },
  ],

  // What each line of a plan is about, in the order of its items.
  planLines: ['Steel and concrete', 'Flooring', 'Kitchen', 'Doors', 'Windows', 'Paint'],

  // Plans. photo is a name from lib/photos.ts. rate is rupees per sq ft of built-up area; the cost estimator uses the same rates.
  // badge marks the plan that is highlighted first. The rates are yours; forWho and items are SAMPLE text.
  plans: [
    { name: 'Gold', photo: 'living', rate: 1799, forWho: 'A sound house with simple finishes', items: ['Fe 500 steel, M20 concrete', 'Vitrified tile flooring', 'Granite kitchen counter', 'Flush doors, teak main frame', 'Aluminium sliding windows', 'Putty and emulsion paint'] },
    { name: 'Platinum', photo: 'lounge', rate: 1899, forWho: 'Better tiles, doors and windows', items: ['Fe 550 steel, M20 concrete', 'Large vitrified tiles', 'Granite counter, tiled wall', 'Teak main door', 'uPVC windows, mosquito mesh', 'Premium emulsion paint'] },
    { name: 'Diamond', photo: 'kitchen', rate: 2099, forWho: 'For a long-term family home', badge: 'Best value for price', items: ['Fe 550 steel, M25 concrete', 'Granite floor in living areas', 'Modular kitchen cabinets', 'Teak main door, veneer inside', 'uPVC and toughened glass', 'Washable emulsion paint'] },
    { name: 'Elite', photo: 'arches', rate: 2299, forWho: 'Our most detailed finish', items: ['Fe 550 steel, M25 concrete', 'Marble floor in living areas', 'Modular kitchen, tall units', 'Teak main door, teak frames', 'Slim aluminium windows', 'Texture and designer paint'] },
  ],

  // SAMPLE shares: where the money goes in the cost estimator, in percent. Must add up to 100. Replace them with your own figures.
  split: { 'Materials': 45, 'Labour': 25, 'Finishing': 20, 'Design and site costs': 10 },

  // SAMPLE guarantee terms: period, title, text, and a photo name from lib/photos.ts if you want one.
  // The first entry is the large card. Periods in years are drawn as a row of years.
  guarantee: [
    ['10 years', 'Structure', 'Foundation, columns, beams and slabs are covered against structural defects.', 'dusk'],
    ['5 years', 'Waterproofing', 'Roof, bathrooms and balconies. If water gets in, we come back and fix it.', 'bath'],
    ['1 year', 'Everything else', 'Doors, plumbing, electrical points, tiles and paint are repaired without charge.'],
    ['1 person', 'Support you can call', 'The same project manager looks after you during the build and after handover.'],
  ],

  // SAMPLE names and stock photos (people from Pexels, not customers): replace both, together with the words, before going live.
  // Testimonials: put your customers' own words here, with their permission. Five or more look best; keep each under 25 words so it fits its card.
  // home is a photo of their building from lib/photos.ts. photo is the customer's portrait, e.g. '/images/customer.jpg'; without one the card shows a plain outline.
  testimonials: [
    { words: 'Your customer’s review goes here. Ask what worried them before they started building, and how it turned out.', name: 'Ananya Rao', photo: '/images/people/ananya.jpg', place: 'Home in Whitefield', home: 'villa' },
    { words: 'A second review. One about cost works well: did the final bill match the quotation?', name: 'Vikram Shetty', photo: '/images/people/vikram.jpg', place: 'Villa in Yelahanka', home: 'treehouse' },
    { words: 'A third review. Ask someone who has lived in the house for a year.', name: 'Meera Nair', photo: '/images/people/meera.jpg', place: 'Apartments in HSR Layout', home: 'apartment' },
    { words: 'A fourth review. One about timing: was the house ready when you said it would be?', name: 'Arjun Reddy', photo: '/images/people/arjun.jpg', place: 'Home in Jayanagar', home: 'white' },
    { words: 'A fifth review. Ask about the weekly reports and how quickly calls were answered.', name: 'Kavya Iyer', photo: '/images/people/kavya.jpg', place: 'Office in Indiranagar', home: 'office' },
  ],

  // SAMPLE projects for the landing page, from the smallest to the largest. Eight look best. photo is a name from lib/photos.ts.
  projects: [
    { place: 'Jayanagar', title: 'Courtyard house', size: '2,400 sq ft', photo: 'white' },
    { place: 'Hebbal', title: 'Screened house', size: '2,800 sq ft', photo: 'night' },
    { place: 'RR Nagar', title: 'Stone and timber house', size: '3,000 sq ft', photo: 'dusk' },
    { place: 'Electronic City', title: 'Pool pavilion', size: '3,400 sq ft', photo: 'poolhouse' },
    { place: 'Yelahanka', title: 'Garden house', size: '3,600 sq ft', photo: 'treehouse' },
    { place: 'Whitefield', title: 'Pool villa', size: '4,200 sq ft', photo: 'villa' },
    { place: 'Indiranagar', title: 'Office floor', size: '6,000 sq ft', photo: 'office' },
    { place: 'HSR Layout', title: 'Apartment block', size: '12 homes', photo: 'apartment' },
  ],

  // SAMPLE milestones: stage, share of the price paid when it is complete (adds up to 100), what is finished.
  milestones: [
    ['Agreement and drawings', 10, 'Floor plans, structural drawings and the itemised quotation are signed.'],
    ['Foundation and plinth', 15, 'Footings, plinth beams and the ground slab are complete.'],
    ['Ground floor slab', 15, 'Columns and the first roof slab are cast and cured.'],
    ['Upper floor slab', 15, 'The full frame of the house is standing.'],
    ['Brickwork', 10, 'All walls and lintels are up. Door and window openings are measured.'],
    ['Services and plaster', 15, 'Wiring, pipes, waterproofing and plaster are finished and tested.'],
    ['Flooring, doors and windows', 12, 'Floors are laid. Frames, shutters, glass and railings are fixed.'],
    ['Handover', 8, 'Paint, kitchen and fittings are done, your snag list is closed and you have the keys.'],
  ],

  // The first six are on the landing page; Help shows all of them. The last part is an extra search word for the Help page.
  faqs: [
    ['How is the cost worked out?', 'Built-up area multiplied by the rate of the plan you choose, plus anything your plot needs, such as deeper footings or a retaining wall. You get an itemised quotation before you sign.', 'Cost and payment'],
    ['How long does a house take?', 'It depends on size, soil, approvals and finishes. We give you a dated schedule with the quotation and update it in every weekly report.', 'Time and approvals'],
    ['Do you handle plan approval?', 'Yes. We prepare the drawings and documents and submit them to the authority for your area. Which one that is depends on where your plot is.', 'Time and approvals'],
    ['When do I pay?', 'In stages. Each payment falls due when a milestone is complete and you have seen it. The Milestones page lists them.', 'Cost and payment'],
    ['Can I change something after work starts?', 'Yes. We price the change and tell you how it affects the schedule. Nothing is altered until you approve it in writing.', 'Design and materials'],
    ['Can the house follow Vastu?', 'Yes. Tell us at the design stage, since it affects the entrance, kitchen, bedrooms and water tank.', 'Design and materials'],
    ['Which documents do I need?', 'Usually the sale deed, khata, latest tax receipt, encumbrance certificate and a site sketch. We check them at the first meeting.', 'Time and approvals'],
    ['Can I choose the materials myself?', 'Yes. The quotation lists each material and its price. If you choose something else, you pay or save the difference.', 'Design and materials'],
    ['Do you only do full construction?', 'No. You can take planning, architecture, structure or finishing on its own.', 'Site and handover'],
    ['How do I know the concrete is good?', 'Cubes are cast from each pour and tested at 7 and 28 days. You receive the results.', 'Site and handover'],
    ['Can I visit the site?', 'Any working day. Call the project manager first so someone can walk you around safely.', 'Site and handover'],
    ['What happens after handover?', 'You get the drawings, warranties and manuals. If something goes wrong, call the same project manager.', 'Site and handover'],
  ],
};
