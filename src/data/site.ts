// Shared business content, carried over from goldentrianglemotorcycle.com (read 2026-12-03).
// Photos are served from the current site's image CDN for this preview only; at launch they
// move into /public from the original files.

export const CDN = (id: string, w = 1600, q = 72) =>
  `https://hercules-cdn.com/cdn-cgi/image/w=${w},quality=${q},fit=scale-down,format=auto/${id}`;

export const business = {
  name: 'The Golden Triangle Motorcycle & Scooter Adventure',
  short: 'Golden Triangle',
  operator: 'Adventure Connection',
  license: 'TAT License No. 21-01400',
  licenseValid: 'valid to 21 July 2028',
  address: ['195 Moo 1, Baan Pa Khoi Nuea', 'San Phi Suea, Muang Chiang Mai 50300', 'Thailand'],
  phone: '+66 81 468 7000',
  phoneHref: 'tel:+66814687000',
  whatsapp: '+66 91 918 0191',
  whatsappNumber: '66919180191',
  email: 'route66cnx@gmail.com',
  since: 1999,
  geo: { lat: 18.8172, lng: 99.0007 },
  reviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Golden%20Triangle%20Motorcycle%20%26%20Scooter%20Adventure%20Chiang%20Mai',
};

export const wa = (text?: string) =>
  `https://wa.me/${business.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const stats = [
  { value: '24+', label: 'years guiding the north' },
  { value: '500+', label: 'riders brought home' },
  { value: '5.0', label: 'rated on Google' },
  { value: '8', label: 'riders, never more' },
];

export const images = {
  hero: 'file_Rnta6aQM4Vwu60jm2x6xRIyO',
  scooter: 'file_zFTh8JGd9uNazFH8Dh9c4YsH',
  road: 'file_0K3mJq0m4gHjH9e83AP2wu9g',
  offroad: 'file_ve5UYqXEL5EmHVKm36oABWzB',
  village: 'file_zbjyWZDsPw1PHbU15jOTfwfq',
  eak: 'file_PGXR9wIBNzaAHiuHK7S3agwn',
  mountains: 'file_Dqfvw9aPHgl6MQ5irMnGqHnr',
  licenseTat: 'file_kYutjK6R4PHwesF6HcAkTLEn',
  licenseGuide: 'file_GLN9GzdXPjzWgOyiwO6idw4j',
  licenseLeader: 'file_Ve4cLa5SSL0YJ3nPYLB6VZr3',
};

export const styles = [
  {
    key: 'scooter',
    no: '01',
    name: 'Scooter',
    tag: 'Best for beginners',
    body: 'No experience needed. An automatic carries you to city temples, mountain viewpoints and slow coffee stops.',
    bikes: ['Honda Forza 350', 'Honda PCX 160', 'Honda Click 160'],
    image: images.scooter,
  },
  {
    key: 'road',
    no: '02',
    name: 'Road',
    tag: 'Most popular',
    body: 'For riders with some miles behind them. Mountain passes, switchbacks and the big multi-day loops.',
    bikes: ['Kawasaki Versys 650', 'Honda CRF250/300 Rally', 'Honda CB500X'],
    image: images.road,
  },
  {
    key: 'offroad',
    no: '03',
    name: 'Off-road',
    tag: 'For the adventurous',
    body: 'Dirt trails, jungle single track, river crossings and the hill-tribe paths no van can reach.',
    bikes: ['Honda CRF250L/300L', 'Honda CRF250/300 Rally', 'Honda CB500X'],
    image: images.offroad,
  },
];

export const promises = [
  { title: 'One guide, every kilometre', body: 'Eak has ridden Northern Thailand and Laos for 24+ years and knows the families along the way.' },
  { title: 'Licensed and insured to operate', body: 'TAT License No. 21-01400. Guides hold Thai motorcycle guide licences and refresh first aid every year.' },
  { title: 'Born in Chiang Mai', body: 'The roads, temples, trails and noodle stops come from people who grew up here.' },
  { title: 'A truck behind you', body: 'Every multi-day trip runs with a support truck: spare bike, mechanic, luggage and first aid.' },
  { title: 'Eight riders, never more', body: 'Small private groups, paced to the slowest rider and the best light.' },
  { title: 'Real beds', body: '3 to 4 star hotels and family guesthouses, with a western bathroom every night.' },
];

export const reviews = [
  {
    name: 'Alexander Velkov',
    note: 'Google review · Local Guide',
    quote: 'They can source the right bike and design the right programme for your needs.',
  },
  {
    name: 'Dreamgate Red',
    note: 'Google review · 16-day trip',
    quote: 'A lot of fun on our 16 days. Real professionals at motorcycle adventures in Northern Thailand and Laos.',
  },
  {
    name: 'ชา ช่า',
    note: 'Google review · translated from Thai · three trips',
    quote: 'This is the ultimate motorcycle club.',
  },
  {
    name: 'Patcharakorn Ratanachaikirikul',
    note: 'Google review · translated from Thai',
    quote: "It's the only place in Thailand that exceeds international standards.",
  },
];

export const team = [
  { role: 'Guides', line: 'who know every turn' },
  { role: 'Mechanics', line: 'who keep you rolling' },
  { role: 'Drivers', line: 'who know the mountains' },
  { role: 'Support crew', line: 'who are always close by' },
];

export const gallery: { id: string; alt: string }[] = [
  { id: 'file_Ff7IxO3hDXPlsLohwKMSklnD', alt: 'A guest with a Kayan friend near Pai' },
  { id: 'file_UN88G8dUzd9h3gH2aQ7jFySm', alt: 'Feeding an elephant at a Chiang Mai sanctuary' },
  { id: 'file_PmAe5UoXy35GhtXyu2Bquq1G', alt: 'A Kayan mother and her sleeping baby' },
  { id: 'file_h0JAa1smOGNw2281IX2tMgFe', alt: 'Afternoon with a Kayan family in their village' },
  { id: 'file_1UwoV3KA4VrgEW1XMYRDUXCp', alt: 'Hill-tribe women sorting the harvest' },
  { id: 'file_XNqWbcE02TiyUNhoVa7HUg3q', alt: 'New friends in a Kayan village' },
  { id: 'file_05RPVE77aM3hFEXGXWnfabfX', alt: 'Handwoven scarves at a Kayan village market' },
  { id: 'file_lx0M6RYX2RvPmoqemUuFa51v', alt: 'A Kayan weaver at her loom' },
  { id: 'file_IRKq8NfcFBn0dWu6CKUKWby3', alt: 'Walking the lanes of a Kayan village' },
  { id: 'file_kwMbmC2qUzCDyz6ANj3t5y4D', alt: 'Naga guardians at a northern temple' },
  { id: 'file_ha768HC4FlTBgNtnzwaW24CY', alt: 'Releasing a sky lantern on a northern night' },
  { id: 'file_USuOyVOsZdcb2rccZHRpSmZD', alt: 'Akha elders sing for our guests' },
  { id: 'file_PpNodgwxkBfj2XqETAQYCFC0', alt: 'Monk chat at a Chiang Mai temple' },
  { id: 'file_Ar95UbzC626A4165rxRWOPWH', alt: 'Akha children in their festival dress' },
  { id: 'file_oQm3gN9MODTwPxdYtRw4WWoD', alt: 'Evening Lanna dance with our guests' },
  { id: 'file_Bie0BF1Ns09b3HGLtwhf2ccm', alt: 'Your guide with Akha village elders' },
  { id: 'file_eXn3o4JpHAuiVMVl7p5JNYU5', alt: 'Meeting Lisu dancers in the hills' },
  { id: 'file_tw7IS5BapJgyX4bV0EWrOQn6', alt: 'Hill-tribe friends at a mountain viewpoint' },
  { id: 'file_X4w5fhov7zFgIjEmWcCnOybd', alt: 'A garland welcome for our riders' },
  { id: 'file_WWLelFT31WEoYq99y7sdrjkK', alt: 'Smiles with a village grandmother' },
  { id: 'file_A3sytySQy3vyZ1mXV7cEMjl4', alt: 'Village visit by the thatched houses' },
  { id: 'file_HX0s0bBBlagDZesswyyifx7m', alt: 'Learning local crafts in a village' },
  { id: 'file_ZBojmdygk72E0L3LY071MsGw', alt: 'Our group welcomed in a village hall' },
  { id: 'file_Vpfh7UUujj79d10qiDXy00bX', alt: 'Sharing a morning with a village family' },
];

export const faqs: { group: string; items: { q: string; a: string }[] }[] = [
  {
    group: 'Booking and payment',
    items: [
      { q: 'How do I book?', a: 'Pick a trip and a date, then send the request form or message us on WhatsApp. We reply within 24 hours to confirm dates and details. Nothing is paid until we confirm.' },
      { q: 'How do I pay?', a: 'Day trips are paid in full online. Multi-day trips take a 20% deposit, with the balance before the trip by cash or bank transfer. Prices are in Thai baht.' },
      { q: 'What if my plans change?', a: 'Tell us as early as you can. We try to move your trip to another date first.' },
      { q: 'Do you sell gift vouchers?', a: 'Yes, for a set amount or a specific day trip, emailed to you or straight to the rider.' },
    ],
  },
  {
    group: 'Riding',
    items: [
      { q: 'How much experience do I need?', a: 'Easy trips suit beginners on scooters or light bikes. Moderate trips need you comfortable on mountain bends. Challenging trips are for confident riders with real motorcycle experience.' },
      { q: 'What will I ride?', a: 'A scooter, road motorcycle or off-road bike depending on the trip, from Honda Click and Forza scooters to the CRF300L, CB500X and Kawasaki Versys 650. Upgrades may be available.' },
      { q: "Can someone come who doesn't ride?", a: 'Yes. Non-riders can follow in a minivan for an extra charge, or ride pillion on most trips.' },
      { q: 'Is gear included?', a: 'Helmets and protective gear are provided. You are welcome to bring your own helmet.' },
    ],
  },
  {
    group: 'Travel',
    items: [
      { q: 'Do I need a visa for Laos?', a: 'Only on trips that cross into Laos. We arrange it. It takes about five working days, so send passport details early.' },
      { q: 'What should I pack?', a: 'Closed shoes or riding boots, long trousers, a light long-sleeve top, a rain jacket, sunscreen, sunglasses and some cash. Multi-day riders add a soft bag, a warm layer and any personal medication.' },
      { q: 'When is the best time to ride?', a: 'November to February is cool and clear. March to May is hot and sometimes hazy. June to October is the green season: afternoon showers and quiet roads. We ride all year and provide rain gear.' },
      { q: 'Where do trips start?', a: 'Most trips start with a hotel pick-up in Chiang Mai. Chiang Rai trips start in Chiang Rai. Your guide confirms the time the day before.' },
    ],
  },
];

// Typical daytime range in Chiang Mai, °C
export const climate = [
  ['Jan', 14, 29], ['Feb', 15, 32], ['Mar', 18, 35], ['Apr', 22, 36], ['May', 23, 34], ['Jun', 23, 32],
  ['Jul', 23, 31], ['Aug', 23, 31], ['Sep', 22, 31], ['Oct', 21, 31], ['Nov', 18, 30], ['Dec', 15, 28],
] as const;

export const vouchers = {
  amounts: [3000, 5000, 9000, 15000],
  trips: [
    { name: 'Temples & Mountain Roads Scooter Escape', thb: 4500, slug: 'chiang-mai-scooter-day' },
    { name: 'Jungle Trail Rush Dirt Bike Day', thb: 9000, slug: 'chiang-mai-dirt-bike-day' },
  ],
};

export const stories = [
  { title: 'Trip report: cornfield trails and mountain villages on the Honda CRF', kind: 'Ride story' },
  { title: 'A scooter day in the hills: tea fields, golden stupas and village coffee', kind: 'Ride story' },
  { title: 'Riding the Mae Hong Son Loop: a complete guide', kind: 'Riding guide' },
  { title: 'The best time of year to ride Northern Thailand', kind: 'Riding guide' },
];

export const THB_PER_USD = 34; // matches the current site's ≈ conversions

export const usd = (thb: number) => Math.round(thb / THB_PER_USD).toLocaleString('en-US');
export const baht = (thb: number) => thb.toLocaleString('en-US');
