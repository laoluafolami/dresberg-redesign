// Destination groups shown on the Tourism page (and its booking bar).
// Photos live in public/destinations/*.webp (Wikimedia Commons lead images);
// the rest are remote Pexels photos keyed by id.

export type Destination = {
  name: string;
  place: string;
  days: string;
  blurb: string;
  image: number | string;
};

export type Region = { id: string; name: string; tagline: string; destinations: Destination[] };

// Local images (public/destinations/*.webp) come from Wikimedia Commons lead photos.
export const REGIONS: Region[] = [
  {
    id: 'nigeria',
    name: 'Nigeria',
    tagline: 'Start at home — Nigeria is a destination in its own right.',
    destinations: [
      { name: 'Abuja', place: 'Federal Capital Territory', days: '3–5 days', image: '/destinations/abuja.webp', blurb: 'Aso Rock, the monumental city gates and easy day-trips to Gurara Falls.' },
      { name: 'Lagos', place: 'Lagos State', days: '3–5 days', image: '/destinations/lagos.webp', blurb: 'Beach days on the Atlantic, Victoria Island energy and a nightlife all its own.' },
      { name: 'Calabar', place: 'Cross River State', days: '3–5 days', image: '/destinations/calabar.webp', blurb: 'Rainforest, waterfalls and Africa’s biggest street carnival every December.' },
    ],
  },
  {
    id: 'africa',
    name: 'Africa',
    tagline: 'Safari dawns, island afternoons and ancient wonders on your doorstep.',
    destinations: [
      { name: 'Kenya', place: 'Masai Mara & Nairobi', days: '5–7 days', image: 3601426, blurb: 'Game drives across the Mara at golden hour, with Nairobi’s skyline as your bookends.' },
      { name: 'Zanzibar', place: 'Tanzanian coast', days: '4–6 days', image: 457882, blurb: 'White-sand beaches, dhow sails at dusk and slow island days in Stone Town’s shadow.' },
      { name: 'Egypt', place: 'Cairo, Giza & the Nile', days: '5–8 days', image: 1059349, blurb: 'Stand before the pyramids at first light, then drift the Nile past ancient temples.' },
      { name: 'Cape Town', place: 'Western Cape, South Africa', days: '4–7 days', image: 3225538, blurb: 'Table Mountain mornings, wineland afternoons and penguins at Boulders Beach.' },
      { name: 'Morocco', place: 'Marrakech, Atlas & Sahara', days: '5–7 days', image: 1054218, blurb: 'Medina mornings, Atlas passes and a night under the stars in the Merzouga dunes.' },
    ],
  },
  {
    id: 'europe',
    name: 'Europe',
    tagline: 'Towering icons, slow café mornings and rail-smooth weekends.',
    destinations: [
      { name: 'Paris', place: 'France', days: '4–6 days', image: '/destinations/paris.webp', blurb: 'The Eiffel Tower at dusk, Louvre mornings and pâtisserie between every stop.' },
      { name: 'London', place: 'United Kingdom', days: '4–7 days', image: '/destinations/london.webp', blurb: 'Royal parks, world-class museums and theatre lights after a Thames-side walk.' },
      { name: 'Rome', place: 'Italy', days: '4–6 days', image: '/destinations/rome.webp', blurb: 'The Colosseum, Pantheon and a gelato stop for every piazza in between.' },
      { name: 'Greece', place: 'Athens & the islands', days: '5–8 days', image: '/destinations/greece.webp', blurb: 'Ancient Acropolis mornings and whitewashed island sunsets in Santorini.' },
      { name: 'Türkiye', place: 'Istanbul & Cappadocia', days: '6–9 days', image: 1805139, blurb: 'Sunrise balloons over fairy chimneys and two continents in a single Istanbul afternoon.' },
    ],
  },
  {
    id: 'asia',
    name: 'Asia',
    tagline: 'Neon skylines, temple calm and food worth travelling for.',
    destinations: [
      { name: 'Tokyo', place: 'Japan', days: '5–8 days', image: '/destinations/tokyo.webp', blurb: 'Neon crossings, temple calm and ramen counters that deserve their own itinerary.' },
      { name: 'Singapore', place: 'Singapore', days: '3–5 days', image: '/destinations/singapore.webp', blurb: 'Marina Bay lights, garden domes and hawker food that is a destination in itself.' },
      { name: 'China', place: 'Beijing & the Great Wall', days: '6–9 days', image: '/destinations/china.webp', blurb: 'Walk the Great Wall at Jinshanling and stand in the Forbidden City’s shadow.' },
      { name: 'Dubai', place: 'United Arab Emirates', days: '3–5 days', image: 1526493, blurb: 'Record-breaking towers, desert safaris and souks — the city break that does everything.' },
    ],
  },
  {
    id: 'north-america',
    name: 'North America',
    tagline: 'Big-city energy, maple coastlines and Caribbean colour.',
    destinations: [
      { name: 'New York City', place: 'United States', days: '4–7 days', image: '/destinations/new-york.webp', blurb: 'Manhattan’s skyline, Central Park mornings and Broadway lights after dark.' },
      { name: 'Toronto', place: 'Canada', days: '4–6 days', image: '/destinations/toronto.webp', blurb: 'A waterfront skyline, island ferries and day trips to Niagara Falls.' },
      { name: 'Cancún', place: 'Mexico', days: '5–7 days', image: '/destinations/cancun.webp', blurb: 'Caribbean sand, Mayan ruins nearby and cenote swims in the Yucatán.' },
    ],
  },
  {
    id: 'south-america',
    name: 'South America',
    tagline: 'Rhythm, rainforest and lost cities above the clouds.',
    destinations: [
      { name: 'Rio de Janeiro', place: 'Brazil', days: '5–7 days', image: '/destinations/rio-de-janeiro.webp', blurb: 'Copacabana sunsets, Sugarloaf views and samba spilling into the streets.' },
      { name: 'Buenos Aires', place: 'Argentina', days: '5–7 days', image: '/destinations/buenos-aires.webp', blurb: 'Tango halls, late dinners and the widest avenue on the planet.' },
      { name: 'Cusco', place: 'Peru', days: '6–9 days', image: '/destinations/cusco.webp', blurb: 'The gateway to Machu Picchu — Incan streets, mountain air and colourful markets.' },
    ],
  },
  {
    id: 'oceania',
    name: 'Oceania',
    tagline: 'Harbour cities, reef-blue water and island time.',
    destinations: [
      { name: 'Sydney', place: 'Australia', days: '6–9 days', image: '/destinations/sydney.webp', blurb: 'The Opera House, Bondi mornings and ferry rides across the harbour.' },
      { name: 'Melbourne', place: 'Australia', days: '5–7 days', image: '/destinations/melbourne.webp', blurb: 'Laneway coffee, street art and trams that make the city feel like home.' },
      { name: 'Auckland', place: 'New Zealand', days: '5–8 days', image: '/destinations/auckland.webp', blurb: 'A harbour city between two oceans — gateway to beaches, vineyards and Hobbiton.' },
    ],
  },
];

export const ALL_DESTINATIONS = REGIONS.flatMap((r) => r.destinations);

const pexels = (id: number, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const destSrc = (image: number | string, w = 1200) =>
  typeof image === 'number' ? pexels(image, w) : image;
