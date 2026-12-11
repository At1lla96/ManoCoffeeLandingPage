export const FRAME_COUNT = 201
// Relative (no leading slash): the site ships on GitHub Pages under a
// subpath (base './' in vite.config.js), so root-absolute URLs would break.
export const FALLBACK = 'hero-fallback.jpg'

// AVIF encodes of the same 201 frames (see scripts/convert-frames.mjs), with
// the older WebP sets kept as fallback for browsers without AVIF decoding:
//   desktop       frames-avif        1600w        ~7.9 MB (fallback: 1152w WebP)
//   mobile        frames-mobile      540x810      ~3.7 MB (fallback: 640w WebP)
//                 Center-cropped portrait: on a portrait phone cover-cropping
//                 a landscape frame shows only a ~187px slice; this set shows
//                 ~373px — about 2x the effective resolution at equal weight.
//   mobile-land   frames-mobile-land 720w         ~2.6 MB (fallback: 640w WebP)
// saveData connections skip AVIF entirely and take the small WebP set.
const FRAME_PROFILE = (() => {
  const webp = { dir: 'frames-sm', ext: 'webp', fallbackDir: null }
  if (typeof window === 'undefined') {
    return { dir: 'frames-avif', ext: 'avif', fallbackDir: 'frames-hd' }
  }
  const nav = window.navigator || {}
  if (nav.connection && nav.connection.saveData) return webp
  const small =
    window.matchMedia('(max-width: 820px)').matches ||
    window.matchMedia('(pointer: coarse)').matches
  if (!small) return { dir: 'frames-avif', ext: 'avif', fallbackDir: 'frames-hd' }
  const portrait = window.matchMedia('(orientation: portrait)').matches
  return portrait
    ? { dir: 'frames-mobile', ext: 'avif', fallbackDir: 'frames-sm' }
    : { dir: 'frames-mobile-land', ext: 'avif', fallbackDir: 'frames-sm' }
})()

export const FRAME_DIR = FRAME_PROFILE.dir

const frameName = (i) => `frame_${String(i + 1).padStart(4, '0')}`

export const frameSrc = (i) => `${FRAME_PROFILE.dir}/${frameName(i)}.${FRAME_PROFILE.ext}`

// WebP twin of frameSrc, used when AVIF decoding fails. Null on the WebP set.
export const frameFallbackSrc = (i) =>
  FRAME_PROFILE.fallbackDir ? `${FRAME_PROFILE.fallbackDir}/${frameName(i)}.webp` : null

export const BEATS = [
  {
    from: -0.07,
    to: 0.2,
    align: 'left',
    label: 'Mano Coffee',
    title: 'Cold Brewed. Precision Poured.',
    body: 'Single-origin espresso, slow-melt ice, poured to order.',
  },
  {
    from: 0.25,
    to: 0.48,
    align: 'right',
    title: 'Ice & Extraction',
    body: 'A single-origin double espresso poured over crystal-clear, slow-melt ice.',
  },
  {
    from: 0.52,
    to: 0.75,
    align: 'left',
    title: 'The Crema Splash',
    body: 'Velvety micro-foam and cold-pressed texture, suspended mid-air in the pour.',
  },
  {
    from: 0.8,
    to: 1,
    align: 'center',
    title: 'Sip the craft.',
    cta: true,
  },
]

export const MENU = [
  {
    name: 'Espresso',
    lead: 'The foundation — one rotating single origin, dialled every morning before the doors open.',
    items: [
      { name: 'Espresso', note: '18 g in / 36 g out, 25–28 seconds', price: '2.50' },
      { name: 'Ristretto', note: 'Shorter, sweeter, syrup-thick', price: '2.50' },
      { name: 'Macchiato', note: 'Espresso, a spoon of micro-foam', price: '2.80' },
      { name: 'Americano', note: 'Double shot, hot water, nothing else', price: '3.00' },
      { name: 'Cortado', note: 'Equal parts espresso and steamed milk', price: '3.20' },
      { name: 'Flat White', note: 'Double ristretto, silky micro-foam', price: '3.60' },
      { name: 'Cappuccino', note: 'Six ounces, classic one-to-one-to-one', price: '3.40' },
      { name: 'Caffè Latte', note: 'Long, gentle, milk steamed to 60 °C', price: '3.80' },
      { name: 'Mocha', note: '70 % dark chocolate, espresso, milk', price: '4.20' },
    ],
  },
  {
    name: 'Filter & Brew',
    lead: 'Ground to order and brewed by hand, one cup at a time. Ask what is on the grinder today.',
    items: [
      { name: 'Batch Brew', note: 'Today’s filter, bottomless before noon', price: '2.80' },
      { name: 'V60 Pour Over', note: 'Rotating single origin, 1:16, three pours', price: '4.50' },
      { name: 'Chemex', note: 'For two, bright and clean', price: '6.50' },
      { name: 'AeroPress', note: 'Immersion, medium-fine, 90 seconds', price: '4.00' },
      { name: 'French Press', note: 'Coarse grind, full body, four minutes', price: '3.80' },
      { name: 'Black Eye', note: 'Batch brew with a double espresso', price: '3.50' },
      { name: 'Decaf Filter', note: 'Swiss-water decaf, same care as the rest', price: '3.00' },
    ],
  },
  {
    name: 'Cold & Iced',
    lead: 'Cold brew steeped eighteen hours, ice cut to melt slowly, and nothing sweetened unless you ask.',
    items: [
      { name: 'Cold Brew', note: '18 h steep, served 1:1 over ice', price: '4.00' },
      { name: 'Nitro Cold Brew', note: 'On tap, cascading, no sugar needed', price: '4.80' },
      { name: 'Cold Brew Tonic', note: 'Tonic, orange peel, rosemary', price: '4.50' },
      { name: 'Iced Latte', note: 'Double espresso, cold milk, ice', price: '4.00' },
      { name: 'Espresso Tonic', note: 'Double shot, Indian tonic, grapefruit', price: '4.20' },
      { name: 'Brown Sugar Shakerato', note: 'Shaken espresso, demerara, cream', price: '4.50' },
      { name: 'Affogato', note: 'Vanilla gelato drowned in espresso', price: '4.80' },
    ],
  },
  {
    name: 'Beyond Coffee',
    lead: 'The same precision, applied to leaves and pods. All of it whisked, steeped or simmered to order.',
    items: [
      { name: 'Matcha Latte', note: 'Ceremonial grade, whisked to order', price: '4.50' },
      { name: 'Hojicha Latte', note: 'Roasted green tea, oat or whole milk', price: '4.30' },
      { name: 'Masala Chai', note: 'House spice blend, simmered in milk', price: '4.00' },
      { name: 'Drinking Chocolate', note: '70 % dark, steamed milk, sea salt', price: '4.00' },
      { name: 'London Fog', note: 'Earl Grey, vanilla, steamed milk', price: '4.20' },
      { name: 'Iced Matcha', note: 'Ceremonial matcha over cold milk', price: '4.50' },
      { name: 'Loose-Leaf Tea', note: 'Ask for today’s three', price: '3.50' },
      { name: 'Kombucha', note: 'Local brew, rotating flavour', price: '4.00' },
    ],
  },
  {
    name: 'Pastry',
    lead: 'Baked before sunrise two streets away, gone by late afternoon. Warm on request.',
    items: [
      { name: 'Almond Croissant', note: '48 h lamination, toasted almond', price: '3.50' },
      { name: 'Cardamom Bun', note: 'Nordic style, brown butter', price: '3.50' },
      { name: 'Pain au Chocolat', note: 'Two batons of 64 % chocolate', price: '3.80' },
      { name: 'Espresso Brownie', note: 'Dark chocolate, sea salt, fudgy centre', price: '3.20' },
      { name: 'Lemon & Thyme Cake', note: 'Olive oil sponge, citrus glaze', price: '3.80' },
      { name: 'Banana Bread', note: 'Toasted walnut, brown sugar crust', price: '3.40' },
    ],
  },
  {
    name: 'All-Day Bites',
    lead: 'Small plates from the same kitchen, built for a second coffee and a long conversation.',
    items: [
      { name: 'Sourdough & Butter', note: 'Levain from two streets away, cultured butter', price: '4.00' },
      { name: 'Halloumi Honey Toast', note: 'Grilled halloumi, thyme honey, chilli', price: '6.50' },
      { name: 'Prosciutto Focaccia', note: 'Rosemary focaccia, stracciatella, rocket', price: '7.50' },
      { name: 'Granola & Yogurt', note: 'House granola, Greek yogurt, poached pear', price: '5.50' },
      { name: 'Soup of the Day', note: 'Ask at the bar, served with sourdough', price: '5.00' },
      { name: 'Cheese & Charcuterie', note: 'Three cheeses, two meats, for sharing', price: '12.00' },
    ],
  },
]

export const STORY = {
  timeline: [
    ['2019', 'The market stall', 'A borrowed 1 kg roaster, twelve kilos of Ethiopian coffee, and a folding table at the Saturday market.'],
    ['2021', 'The roastery', 'A 6 kg drum and direct contracts with fourteen smallholder farms. Still roasting in the same garage.'],
    ['2024', 'The bar', 'Eleven seats on Fabricii Street, one grinder, no blender in sight.'],
    ['2026', 'Still small', 'One origin on espresso, one on filter, changed every week. The paper bags stayed.'],
  ],
  stats: [
    ['2019', 'Roasting since'],
    ['14', 'Partner farms'],
    ['7', 'Days, max roast age'],
    ['11', 'Seats at the bar'],
  ],
}

// Trading identity shown in the footer. These are intentionally placeholders:
// no real company data was supplied. Replace every field with the registered
// values before the site goes live (Romanian law: CUI, Reg. Com., registered
// office, plus the ANPC SAL / SOL links for consumers).
export const COMPANY = {
  name: 'Mano Coffee S.R.L.',
  cui: 'RO00000000',
  regCom: 'J35/0000/2026',
  street: 'Str. Fabricii nr. 14',
  city: 'Timișoara, județul Timiș',
  email: 'hello@manocoffee.ro',
  phone: '+40 000 000 000',
}

export const LEGAL_LINKS = [
  { label: 'Confidențialitate', href: 'privacy', internal: true },
  { label: 'Cookie-uri', href: 'cookies', internal: true },
  { label: 'ANPC · SAL', href: 'https://anpc.ro/ce-este-sal/' },
  { label: 'ANPC · SOL', href: 'https://anpc.ro/ce-este-sol/' },
]

// Microsoft Clarity project id (free: heatmaps, click maps, anonymous session
// replays). Deliberately NOT committed: it lives only in `.env` (git-ignored)
// as VITE_CLARITY_ID — see .env.example. The tag is never loaded from
// index.html: analytics.js injects it after an explicit opt-in. With no id
// configured the site ships with no tracker and no consent banner.
export const CLARITY_ID = ''

// Placeholder profiles: replace with the café's real accounts before launch.
export const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/manocoffee' },
  { label: 'Facebook', href: 'https://www.facebook.com/manocoffee' },
]

export const BEANS = [
  {
    name: 'Kochere',
    country: 'Ethiopia',
    process: 'Washed · Heirloom',
    notes: 'Bergamot, white peach, jasmine',
    price: '14',
  },
  {
    name: 'El Carmen',
    country: 'Colombia',
    process: 'Honey · Caturra',
    notes: 'Red apple, panela, cocoa nib',
    price: '13',
  },
  {
    name: 'Gitesi',
    country: 'Rwanda',
    process: 'Washed · Bourbon',
    notes: 'Blackcurrant, cane sugar, tea rose',
    price: '14',
  },
]
