import type { CategorySlug } from '@/lib/routes';
import type {
  DescriptionSection,
  HighlightStat,
  ProductCard,
  ProductDetail,
  ProductImage,
  ProductOption,
  ProductVariant,
  RatingSummary,
  Review,
  ReviewListResponse,
  SpecGroup,
} from '@/types/api';
import { COLOUR_HEX, deviceImage, type DeviceView } from './placeholders';
import { toCard } from './productQuery';
import { PRODUCTS, type MockProduct } from './products';

const OPTION_KEYS: Record<CategorySlug, string[]> = {
  phones: ['colour', 'storage'],
  laptops: ['colour', 'ram', 'storage'],
  consoles: ['colour', 'edition', 'storage'],
};

const LABELS: Record<string, string> = {
  colour: 'Colour',
  storage: 'Storage',
  ram: 'Memory (RAM)',
  edition: 'Edition',
  screen: 'Screen size',
};

/** Extra cents for each step up an option list. Only storage and RAM cost more. */
const STEP_CENTS: Record<CategorySlug, Record<string, number>> = {
  phones: { storage: 10000 },
  laptops: { storage: 15000, ram: 12000 },
  consoles: { storage: 10000 },
};

const VIEWS: { view: DeviceView; label: string }[] = [
  { view: 'front', label: 'front view' },
  { view: 'angle', label: 'angled view' },
  { view: 'back', label: 'rear view' },
  { view: 'detail', label: 'close-up' },
];

// PLACEHOLDER copy. Real descriptions, specs and policies come from the backend.
const COPY: Record<
  CategorySlug,
  { short: string; sections: DescriptionSection[]; box: string[] }
> = {
  phones: {
    short: 'Smartphone with free delivery in 2 to 5 business days.',
    sections: [
      {
        eyebrow: 'Everyday performance',
        title: '{name}: made to keep up',
        body: 'Smooth, responsive performance for apps, games and multitasking. Choose the storage that fits how you use your phone, and pick the colour you like best.',
      },
      {
        eyebrow: 'Camera and battery',
        title: 'Capture more, charge less',
        body: 'A capable camera system for everyday photos and video, backed by battery life that is built to last through the day.',
      },
    ],
    box: ['Phone', 'USB-C cable', 'SIM ejector tool', 'Quick start guide'],
  },
  laptops: {
    short: 'Laptop with free delivery in 2 to 5 business days.',
    sections: [
      {
        eyebrow: 'Work and play',
        title: '{name}: power where you need it',
        body: 'Fast, capable and ready for everything from spreadsheets to creative projects. Pick the memory and storage that match your workload.',
      },
      {
        eyebrow: 'Built to travel',
        title: 'Portable, without compromise',
        body: 'A design made for carrying, with a comfortable keyboard, a clear display and the ports you need.',
      },
    ],
    box: ['Laptop', 'Power adapter', 'Quick start guide'],
  },
  consoles: {
    short: 'Gaming console with free delivery in 2 to 5 business days.',
    sections: [
      {
        eyebrow: 'Play your way',
        title: '{name}: your next game starts here',
        body: 'Jump into a huge library of games with fast load times and smooth play. Choose the edition that suits how you play.',
      },
      {
        eyebrow: 'Ready out of the box',
        title: 'Plug in and play',
        body: 'Everything you need to start playing is in the box, so you can be gaming minutes after it arrives.',
      },
    ],
    box: [
      'Console',
      'Wireless controller',
      'HDMI cable',
      'Power cable',
      'Quick start guide',
    ],
  },
};

const REVIEW_POOL = [
  {
    author: 'Kenji T.',
    location: 'Tokyo, Japan',
    title: 'Exactly as described',
    body: 'Arrived in three days, well packed and exactly as described. Paying with USDT was quick and simple.',
  },
  {
    author: 'Sofia L.',
    location: 'Stockholm, Sweden',
    title: 'Great price',
    body: 'Noticeably cheaper than the shops near me, and delivery really was free. Tracking updates were clear.',
  },
  {
    author: 'Amaka O.',
    location: 'Abuja, Nigeria',
    title: 'Smooth from start to finish',
    body: 'Ordering was easy, the crypto payment confirmed within minutes and it arrived on day four.',
  },
  {
    author: 'Daniel R.',
    location: 'Berlin, Germany',
    title: 'Very happy',
    body: 'Works perfectly and the packaging was solid. Would order from here again.',
  },
  {
    author: 'Maria G.',
    location: 'Madrid, Spain',
    title: 'Good value',
    body: 'Good quality for the price. Delivery took a little under a week door to door.',
  },
  {
    author: 'Ibrahim A.',
    location: 'Kano, Nigeria',
    title: 'Fast delivery',
    body: 'Got it within the 2 to 5 day window. Support answered my question quickly.',
  },
  {
    author: 'Chloe B.',
    location: 'Toronto, Canada',
    title: 'Would recommend',
    body: 'Setup took minutes and everything has worked flawlessly since.',
  },
  {
    author: 'Tunde K.',
    location: 'Lagos, Nigeria',
    title: 'Solid purchase',
    body: 'Better price than I could find anywhere else. The box was sealed when it arrived.',
  },
  {
    author: 'Priya S.',
    location: 'Mumbai, India',
    title: 'Easy checkout',
    body: 'Checkout was easy and the order tracking page kept me updated at every step.',
  },
  {
    author: 'Lucas M.',
    location: 'Lisbon, Portugal',
    title: 'Does the job',
    body: 'Does everything I need. Slightly slower delivery than I hoped, but it arrived safely.',
  },
  {
    author: 'Aisha Y.',
    location: 'Dubai, UAE',
    title: 'Happy customer',
    body: 'Product matches the photos and arrived on time. Good communication throughout.',
  },
  {
    author: 'Oliver W.',
    location: 'London, UK',
    title: 'Great experience',
    body: 'No surprises and no hidden charges. Delivery was free as promised.',
  },
];

const list = (values?: string[]) => values?.join(', ') ?? '';

function formatMonth(yearMonth: string) {
  return new Date(`${yearMonth}-01T00:00:00`).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });
}

function buildOptions(p: MockProduct): ProductOption[] {
  return OPTION_KEYS[p.category]
    .filter((key) => (p.attrs[key]?.length ?? 0) > 1) // single-value attributes are not choices
    .map((key) => ({
      key,
      label: LABELS[key],
      values: p.attrs[key].map((value) => ({
        value,
        ...(key === 'colour' ? { swatch: COLOUR_HEX[value] } : {}),
      })),
    }));
}

function buildVariants(
  p: MockProduct,
  options: ProductOption[]
): ProductVariant[] {
  const combos = options.reduce<Record<string, string>[]>(
    (acc, option) =>
      acc.flatMap((a) =>
        option.values.map((v) => ({ ...a, [option.key]: v.value }))
      ),
    [{}]
  );

  const fixed: Record<string, string> = {};
  for (const [key, values] of Object.entries(p.attrs)) {
    if (values.length === 1) fixed[key] = values[0];
  }
  const steps = STEP_CENTS[p.category];

  return combos.map((combo, i) => {
    let extra = 0;
    let drain = 0;
    for (const option of options) {
      const idx = option.values.findIndex((v) => v.value === combo[option.key]);
      extra += (steps[option.key] ?? 0) * idx;
      drain += idx * (option.key === 'colour' ? 2 : 3);
    }
    const qty = Math.max(0, p.stock - drain); // the more expensive options have less stock

    return {
      id: `var_${p.id}_${i + 1}`, // the first variant matches the card's default_variant_id
      sku: `${p.brand.slug.slice(0, 3).toUpperCase()}-${p.id.slice(5)}-${String(i + 1).padStart(2, '0')}`,
      attributes: { ...fixed, ...combo },
      price: { amount: p.price + extra, currency: 'USD' },
      compare_at_price: p.compareAt
        ? { amount: p.compareAt + extra, currency: 'USD' }
        : null,
      stock_status:
        qty === 0 ? 'out_of_stock' : qty <= 3 ? 'low_stock' : 'in_stock',
      max_per_order: Math.min(5, qty),
    };
  });
}

function buildImages(p: MockProduct): ProductImage[] {
  return p.attrs.colour.flatMap((colour) =>
    VIEWS.map(({ view, label }) => ({
      id: `${p.id}-${colour.toLowerCase()}-${view}`,
      colour,
      url: deviceImage(p.category, colour, view),
      alt: `${p.brand.name} ${p.name} in ${colour}, ${label}`,
      blurhash: null,
      width: 300,
      height: 300,
    }))
  );
}

function buildSpecs(p: MockProduct): SpecGroup[] {
  const hardware = [
    p.attrs.ram && { key: 'Memory (RAM)', value: list(p.attrs.ram) },
    p.attrs.storage && { key: 'Storage', value: list(p.attrs.storage) },
    p.attrs.screen && { key: 'Screen size', value: list(p.attrs.screen) },
    p.attrs.edition && { key: 'Edition', value: list(p.attrs.edition) },
  ].filter((item): item is { key: string; value: string } => Boolean(item));

  return [
    {
      group: 'General',
      items: [
        { key: 'Brand', value: p.brand.name },
        { key: 'Model', value: p.name },
        { key: 'Released', value: formatMonth(p.released) },
      ],
    },
    {
      group: p.category === 'laptops' ? 'Performance and display' : 'Hardware',
      items: hardware,
    },
    {
      group: 'Finish',
      items: [{ key: 'Colours', value: list(p.attrs.colour) }],
    },
  ];
}

function buildHighlights(p: MockProduct): HighlightStat[] {
  const out: HighlightStat[] = [];
  const storage = p.attrs.storage?.at(-1);
  if (storage)
    out.push({
      value: storage,
      label: 'Top storage option',
      text: `Available in ${list(p.attrs.storage)}.`,
    });
  const ram = p.attrs.ram?.at(-1);
  if (ram)
    out.push({
      value: ram,
      label: 'Memory',
      text: `RAM: ${list(p.attrs.ram)}.`,
    });
  out.push({
    value: String(p.attrs.colour.length),
    label: p.attrs.colour.length === 1 ? 'Colour' : 'Colours',
    text: list(p.attrs.colour),
  });
  out.push({
    value: 'Free',
    label: 'Delivery',
    text: 'Arrives in 2 to 5 business days.',
  });
  return out.slice(0, 3);
}

function buildRating(p: MockProduct): RatingSummary {
  const split =
    p.rating >= 4.8
      ? [0.9, 0.07, 0.02, 0.005, 0.005]
      : p.rating >= 4.5
        ? [0.75, 0.18, 0.05, 0.01, 0.01]
        : p.rating >= 4.2
          ? [0.58, 0.26, 0.1, 0.03, 0.03]
          : [0.45, 0.28, 0.15, 0.07, 0.05];
  const [, r4, r3, r2, r1] = split.map((s) => Math.round(p.reviews * s));
  const r5 = Math.max(0, p.reviews - (r4 + r3 + r2 + r1));
  return {
    average: p.rating,
    count: p.reviews,
    breakdown: { '5': r5, '4': r4, '3': r3, '2': r2, '1': r1 },
  };
}

export function productDetail(slug: string): ProductDetail | undefined {
  const p = PRODUCTS.find((x) => x.slug === slug);
  if (!p) return undefined;

  const card = toCard(p);
  const options = buildOptions(p);
  const variants = buildVariants(p, options);
  const copy = COPY[p.category];
  const fullName = p.name.toLowerCase().startsWith(p.brand.name.toLowerCase())
    ? p.name
    : `${p.brand.name} ${p.name}`;

  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    full_name: fullName,
    brand: p.brand,
    category_slug: p.category,
    short_description: copy.short,
    description_sections: copy.sections.map((s) => ({
      ...s,
      title: s.title.replace('{name}', p.name),
    })),
    highlights: buildHighlights(p),
    images: buildImages(p),
    options,
    variants,
    default_variant_id: variants[0].id,
    specs: buildSpecs(p),
    in_the_box: copy.box,
    rating: buildRating(p),
    discount: card.discount,
    badges: card.badges,
    delivery_note: 'Free delivery · Arrives in 2 to 5 business days',
    warranty: '1-year warranty',
  };
}

export function relatedProducts(slug: string): ProductCard[] | undefined {
  const p = PRODUCTS.find((x) => x.slug === slug);
  if (!p) return undefined;

  return PRODUCTS.filter((o) => o.id !== p.id && o.category === p.category)
    .map((o) => ({
      o,
      // closer price is better; same brand gets a small bonus
      score:
        Math.abs(o.price - p.price) / p.price -
        (o.brand.slug === p.brand.slug ? 0.25 : 0),
    }))
    .sort((a, b) => a.score - b.score)
    .slice(0, 4)
    .map(({ o }) => toCard(o));
}

export function reviewsFor(
  slug: string,
  page: number,
  pageSize: number
): ReviewListResponse | undefined {
  const p = PRODUCTS.find((x) => x.slug === slug);
  if (!p) return undefined;

  const pool = Math.min(p.reviews, REVIEW_POOL.length);
  const offset = Number(p.id.slice(5)) % pool; // so products do not all show identical reviews
  const picked = [
    ...REVIEW_POOL.slice(offset),
    ...REVIEW_POOL.slice(0, offset),
  ].slice(0, pool);
  const pattern =
    p.rating >= 4.5
      ? [5, 5, 4, 5, 5, 4, 5, 5, 3, 5, 4, 5]
      : [4, 5, 3, 4, 4, 5, 3, 4, 5, 4, 3, 4];

  const all: Review[] = picked.map((r, i) => ({
    id: `${p.id}-rev-${i + 1}`,
    ...r,
    rating: pattern[i],
    date: new Date(Date.now() - (i + 1) * 9 * 86_400_000).toISOString(),
    verified: i % 5 !== 4,
  }));

  const start = (page - 1) * pageSize;
  return {
    items: all.slice(start, start + pageSize),
    page,
    page_size: pageSize,
    total: all.length,
    has_more: start + pageSize < all.length,
  };
}
