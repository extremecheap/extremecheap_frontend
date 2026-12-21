import { CATEGORY_SLUGS, type CategorySlug } from '@/lib/routes';
import type {
  Banner,
  BentoTile,
  CryptoInfo,
  DeliveryInfo,
  HomeResponse,
  HomeReview,
  HotSlide,
  HotTheme,
  ProductQuery,
  WhyCheap,
} from '@/types/api';

import { deviceImage } from './placeholders';
import { queryProducts, toCard } from './productQuery';
import { PRODUCTS, type MockProduct } from './products';

interface SlideSeed {
  id: string;
  slug?: string; // linked product; leave out for a launch or editorial slide
  title: string;
  tagline: string;
  badge: string;
  cta: { label: string; to: string };
  highlights?: string[];
  art: { category: CategorySlug; colour: string }; // picture used when there is no product
  theme: HotTheme;
}

// PLACEHOLDER content. In production, the business edits these slides in the admin panel.
const SEEDS: SlideSeed[] = [
  {
    id: 'gta-vi',
    title: 'Grand Theft Auto VI',
    tagline: 'Get your console ready.',
    badge: 'Hot right now',
    highlights: ['PlayStation and Xbox', 'Free delivery', 'Pay with crypto'],
    cta: { label: 'Shop consoles', to: '/consoles' },
    art: { category: 'consoles', colour: 'Black' },
    theme: {
      gradient: ['#2a0a4f', '#b3126b', '#ff8a3d'],
      accent: '#ffcf5c',
      text_color: '#ffffff',
      button_text: '#2a0a4f',
    },
  },
  {
    id: 'iphone-16-pro-max',
    slug: 'apple-iphone-16-pro-max',
    title: 'iPhone 16 Pro Max',
    tagline: 'Titanium finish. Serious performance.',
    badge: 'Hot right now',
    cta: { label: 'Shop iPhone', to: '/product/apple-iphone-16-pro-max' },
    art: { category: 'phones', colour: 'Gray' },
    theme: {
      gradient: ['#0b0b0e', '#2e2e35'],
      accent: '#e8e2d6',
      text_color: '#f5f5f7',
      button_text: '#0b0b10',
    },
  },
  {
    id: 'ps5-slim',
    slug: 'sony-playstation-5-slim',
    title: 'PlayStation 5 Slim',
    tagline: 'Fast loading. Big games.',
    badge: 'Hot right now',
    cta: { label: 'Shop PlayStation', to: '/product/sony-playstation-5-slim' },
    art: { category: 'consoles', colour: 'White' },
    theme: {
      gradient: ['#050816', '#0a2a7a'],
      accent: '#5aa9ff',
      text_color: '#ffffff',
      button_text: '#050816',
    },
  },
  {
    id: 'xbox-series-x',
    slug: 'xbox-series-x',
    title: 'Xbox Series X',
    tagline: 'Power your play.',
    badge: 'Hot right now',
    cta: { label: 'Shop Xbox', to: '/product/xbox-series-x' },
    art: { category: 'consoles', colour: 'Black' },
    theme: {
      gradient: ['#050805', '#0f3d1d'],
      accent: '#7ddc6b',
      text_color: '#ffffff',
      button_text: '#050805',
    },
  },
  {
    id: 'switch-oled',
    slug: 'nintendo-switch-oled-model',
    title: 'Nintendo Switch OLED',
    tagline: 'Play at home or on the go.',
    badge: 'Hot right now',
    cta: { label: 'Shop Switch', to: '/product/nintendo-switch-oled-model' },
    art: { category: 'consoles', colour: 'White' },
    theme: {
      gradient: ['#d6000f', '#ff5a5a'],
      accent: '#ffffff',
      text_color: '#ffffff',
      button_text: '#d6000f',
    },
  },
  {
    id: 'macbook-air-m3',
    slug: 'apple-macbook-air-13-m3',
    title: 'MacBook Air M3',
    tagline: 'Thin, light and ready for all day.',
    badge: 'Hot right now',
    cta: { label: 'Shop MacBook', to: '/product/apple-macbook-air-13-m3' },
    art: { category: 'laptops', colour: 'Silver' },
    theme: {
      gradient: ['#f1f1f4', '#c4c5cd'],
      accent: '#1d1d1f',
      text_color: '#1d1d1f',
      button_text: '#ffffff',
    },
  },
];

function defaultHighlights(p: MockProduct): string[] {
  const out: string[] = [];
  const storage = p.attrs.storage?.at(-1);
  if (storage) out.push(`Up to ${storage} storage`);
  const ram = p.attrs.ram?.at(-1);
  if (ram && p.category === 'laptops') out.push(`Up to ${ram} memory`);
  if (p.attrs.colour.length > 1) out.push(`${p.attrs.colour.length} colours`);
  out.push('Free delivery');
  return out.slice(0, 3);
}

function buildSlide(seed: SlideSeed): HotSlide | null {
  const p = seed.slug ? PRODUCTS.find((x) => x.slug === seed.slug) : undefined;
  if (seed.slug && !p) return null; // linked product is not in the catalogue, so skip the slide

  const category = p?.category ?? seed.art.category;
  const colour = p?.attrs.colour[0] ?? seed.art.colour;

  return {
    id: seed.id,
    title: seed.title,
    tagline: seed.tagline,
    badge: seed.badge,
    image: {
      url: deviceImage(category, colour, 'angle'),
      alt: seed.title,
      blurhash: null,
    },
    product: p ? toCard(p) : null,
    highlights: seed.highlights ?? (p ? defaultHighlights(p) : []),
    cta: seed.cta,
    theme: seed.theme,
  };
}

/** Hot products, taken in turn from each category so the row is a mix (8 items). */
function featuredProducts(): MockProduct[] {
  const groups = CATEGORY_SLUGS.map((c) =>
    PRODUCTS.filter((p) => p.hot && p.category === c)
  );
  const out: MockProduct[] = [];
  for (let i = 0; out.length < 8 && groups.some((g) => i < g.length); i++) {
    for (const group of groups) if (group[i]) out.push(group[i]);
  }
  return out.slice(0, 8);
}
// ---------- Banners (PLACEHOLDER copy; the business edits these in the admin panel) ----------

const discountRatio = (p: MockProduct) =>
  p.compareAt ? (p.compareAt - p.price) / p.compareAt : 0;

/** The best-selling product of the given brands. */
const lead = (brands: string[]) =>
  PRODUCTS.filter((p) => brands.includes(p.brand.slug)).sort(
    (a, b) => b.reviews - a.reviews
  )[0];

const lowestPrice = (brands: string[]) => {
  const prices = PRODUCTS.filter((p) => brands.includes(p.brand.slug)).map(
    (p) => p.price
  );
  return prices.length
    ? { amount: Math.min(...prices), currency: 'USD' }
    : null;
};

function promoBanners(): Banner[] {
  // The biggest discount among hot products, so the comparison looks like a real offer.
  const deal = PRODUCTS.filter((p) => p.hot && p.compareAt && p.stock > 0).sort(
    (a, b) => discountRatio(b) - discountRatio(a)
  )[0];

  return [
    {
      id: 'lower-prices',
      eyebrow: 'Why shop here',
      title: 'Same premium gadgets. Lower prices.',
      body: 'See the difference for yourself.',
      cta: { label: 'Shop phones', to: '/phones' },
      theme: {
        gradient: ['#1b0f3a', '#5a35d6'],
        accent: '#22d3ee',
        text_color: '#ffffff',
        button_text: '#0b0b10',
      },
      image: null,
      icon: null,
      product: deal ? toCard(deal) : null,
      from_price: null,
    },
    {
      id: 'free-delivery',
      eyebrow: 'Every order',
      title: 'Free delivery on every order',
      body: 'Arrives in 2 to 5 business days, with no shipping fees on any order.',
      cta: { label: 'Start shopping', to: '/phones' },
      theme: {
        gradient: ['#0a3d4a', '#0e8fa6'],
        accent: '#ffffff',
        text_color: '#ffffff',
        button_text: '#0a3d4a',
      },
      image: null,
      icon: 'truck',
      product: null,
      from_price: null,
    },
  ];
}

interface BrandBannerSeed {
  id: string;
  brands: string[];
  eyebrow: string;
  title: string;
  body: string;
  cta: { label: string; to: string };
  theme: HotTheme;
}

const BRAND_BANNER_SEEDS: BrandBannerSeed[] = [
  {
    id: 'samsung',
    brands: ['samsung'],
    eyebrow: 'Phones',
    title: 'Samsung for less',
    body: 'Galaxy flagships, foldables and A-series phones.',
    cta: { label: 'Shop Samsung', to: '/brands/samsung' },
    theme: {
      gradient: ['#0b1f4d', '#1d4ed8'],
      accent: '#93c5fd',
      text_color: '#ffffff',
      button_text: '#0b1f4d',
    },
  },
  {
    id: 'apple',
    brands: ['apple'],
    eyebrow: 'Phones and laptops',
    title: 'Apple for less',
    body: 'iPhone and MacBook at prices that are easier to say yes to.',
    cta: { label: 'Shop Apple', to: '/brands/apple' },
    theme: {
      gradient: ['#18181b', '#52525b'],
      accent: '#f5f5f7',
      text_color: '#ffffff',
      button_text: '#18181b',
    },
  },
  {
    id: 'playstation',
    brands: ['sony'],
    eyebrow: 'Consoles',
    title: 'PlayStation for less',
    body: 'PlayStation 5 consoles with free delivery.',
    cta: { label: 'Shop PlayStation', to: '/consoles/sony' },
    theme: {
      gradient: ['#050816', '#0a2a7a'],
      accent: '#5aa9ff',
      text_color: '#ffffff',
      button_text: '#050816',
    },
  },
  {
    id: 'laptops',
    brands: ['hp', 'lenovo', 'dell'],
    eyebrow: 'Laptops',
    title: 'HP, Lenovo and Dell for less',
    body: 'Everyday, work and gaming laptops from the big three.',
    cta: { label: 'Shop laptops', to: '/laptops' },
    theme: {
      gradient: ['#052e2b', '#0f766e'],
      accent: '#5eead4',
      text_color: '#ffffff',
      button_text: '#052e2b',
    },
  },
];

function brandBanners(): Banner[] {
  return BRAND_BANNER_SEEDS.flatMap((seed) => {
    const p = lead(seed.brands);
    if (!p) return [];
    return [
      {
        id: seed.id,
        eyebrow: seed.eyebrow,
        title: seed.title,
        body: seed.body,
        cta: seed.cta,
        theme: seed.theme,
        image: {
          url: deviceImage(p.category, p.attrs.colour[0], 'angle'),
          alt: '',
          blurhash: null,
        },
        icon: null,
        product: null,
        from_price: lowestPrice(seed.brands),
      },
    ];
  });
}

const DELIVERY: DeliveryInfo = {
  headline: 'Free delivery on every order',
  subtext: 'Arrives in 2 to 5 business days. No shipping fees on any order.',
};

const CRYPTO: CryptoInfo = {
  headline: 'Pay with crypto. Pay less.',
  subtext:
    'We buy and sell using cryptocurrency, which keeps our costs low. We pass the savings on to you.',
  points: [
    {
      title: 'No banking intermediaries',
      text: 'Fewer middlemen between you and your gadget.',
    },
    {
      title: 'Fewer conversion charges',
      text: 'Less money lost to currency exchange fees.',
    },
    {
      title: 'Simple international payments',
      text: 'The same easy checkout wherever you are.',
    },
    {
      title: 'Savings passed on to you',
      text: 'Lower costs for us mean lower prices for you.',
    },
  ],
  steps: [
    {
      title: 'Choose your gadget',
      text: 'Browse phones, laptops and consoles.',
    },
    {
      title: 'Pay with crypto',
      text: 'Send BTC, ETH, USDT or USDC to your order payment address.',
    },
    {
      title: 'Get it delivered free',
      text: 'Follow your order. It arrives in 2 to 5 business days.',
    },
  ],
  accepted_assets: ['BTC', 'ETH', 'USDT', 'USDC'],
};

// ---------- Bento tiles (counts are computed, so each tile matches the page it links to) ----------

interface BentoSeed {
  id: string;
  title: string;
  noun: string;
  to: string;
  size: BentoTile['size'];
  query: ProductQuery; // must describe the same filter as the link in `to`
  art: { category: CategorySlug; colour: string };
  theme: HotTheme;
}

const BENTO_SEEDS: BentoSeed[] = [
  {
    id: 'phones-under-200',
    title: 'Phones under $200',
    noun: 'phones',
    to: '/phones?max=200#all-products',
    size: 'lg',
    query: { category: 'phones', price_max: 20_000 },
    art: { category: 'phones', colour: 'Violet' },
    theme: {
      gradient: ['#1b0f3a', '#5a35d6'],
      accent: '#22d3ee',
      text_color: '#ffffff',
      button_text: '#0b0b10',
    },
  },
  {
    id: 'top-rated-laptops',
    title: 'Top-rated laptops',
    noun: 'laptops',
    to: '/laptops?sort=rating&rating=4.5#all-products',
    size: 'wide',
    query: { category: 'laptops', rating_min: 4.5 },
    art: { category: 'laptops', colour: 'Silver' },
    theme: {
      gradient: ['#0b1f4d', '#1d4ed8'],
      accent: '#93c5fd',
      text_color: '#ffffff',
      button_text: '#0b1f4d',
    },
  },
  {
    id: 'gamer-picks',
    title: 'Gamer picks',
    noun: 'consoles',
    to: '/consoles',
    size: 'sm',
    query: { category: 'consoles' },
    art: { category: 'consoles', colour: 'Black' },
    theme: {
      gradient: ['#3b0a2a', '#b3126b'],
      accent: '#ffcf5c',
      text_color: '#ffffff',
      button_text: '#3b0a2a',
    },
  },
  {
    id: 'student-laptops',
    title: 'Student laptops',
    noun: 'laptops',
    to: '/laptops?max=700#all-products',
    size: 'sm',
    query: { category: 'laptops', price_max: 70_000 },
    art: { category: 'laptops', colour: 'Gray' },
    theme: {
      gradient: ['#052e2b', '#0f766e'],
      accent: '#5eead4',
      text_color: '#ffffff',
      button_text: '#052e2b',
    },
  },
  {
    id: 'phones-for-less',
    title: 'Phones for less',
    noun: 'phones',
    to: '/phones?sale=1#all-products',
    size: 'wide',
    query: { category: 'phones', on_sale: true },
    art: { category: 'phones', colour: 'Blue' },
    theme: {
      gradient: ['#18181b', '#52525b'],
      accent: '#f5f5f7',
      text_color: '#ffffff',
      button_text: '#18181b',
    },
  },
  {
    id: 'consoles-for-less',
    title: 'Consoles for less',
    noun: 'consoles',
    to: '/consoles?sale=1#all-products',
    size: 'wide',
    query: { category: 'consoles', on_sale: true },
    art: { category: 'consoles', colour: 'White' },
    theme: {
      gradient: ['#0a3d4a', '#0e8fa6'],
      accent: '#ffffff',
      text_color: '#ffffff',
      button_text: '#0a3d4a',
    },
  },
];

function bentoTiles(): BentoTile[] {
  return BENTO_SEEDS.map((seed) => ({
    id: seed.id,
    title: seed.title,
    subtitle: `${queryProducts({ ...seed.query, page_size: 1 }).total} ${seed.noun}`,
    to: seed.to,
    size: seed.size,
    theme: seed.theme,
    image: {
      url: deviceImage(seed.art.category, seed.art.colour, 'angle'),
      alt: '',
      blurhash: null,
    },
  }));
}

// ---------- Why our prices are low (PLACEHOLDER copy: the business must be able to prove every claim) ----------

const WHY_CHEAP: WhyCheap = {
  headline: 'Why are our prices so low?',
  subtext: 'We buy in bulk directly from our Chinese supplier. No middlemen.',
  typical: {
    label: 'In a typical supply chain',
    steps: ['Manufacturer', 'Distributor', 'Wholesaler', 'Retailer', 'You'],
  },
  ours: {
    label: 'At Extreme Cheap',
    steps: ['Our supplier', 'Extreme Cheap', 'You'],
  },
  benefits: [
    {
      title: 'Bulk buying power',
      text: 'We buy large quantities at a time, which lowers the cost of every device.',
    },
    {
      title: 'Direct from the source',
      text: 'We work directly with our supplier, so fewer companies take a cut along the way.',
    },
    {
      title: 'Savings passed on to you',
      text: 'What we save on buying, we pass on to you in lower prices.',
    },
  ],
};

// ---------- Customer reviews ----------
// PLACEHOLDER: these testimonials are invented for development. Before launch, use only real reviews
// from real, verified customers. Never publish made-up reviews.

const REVIEWS: HomeReview[] = [
  {
    id: 'r1',
    author: 'Kenji T.',
    location: 'Tokyo, Japan',
    rating: 5,
    title: 'Exactly as described',
    body: 'Arrived in three days, well packed. Paying with USDT was quick and simple.',
    product_name: 'Galaxy S25 Ultra',
    verified: true,
  },
  {
    id: 'r2',
    author: 'Amaka O.',
    location: 'Abuja, Nigeria',
    rating: 5,
    title: 'Smooth from start to finish',
    body: 'The crypto payment confirmed within minutes and it arrived on day four.',
    product_name: 'PlayStation 5 Slim',
    verified: true,
  },
  {
    id: 'r3',
    author: 'Sofia L.',
    location: 'Stockholm, Sweden',
    rating: 5,
    title: 'Great price',
    body: 'Noticeably cheaper than the shops near me, and delivery really was free.',
    product_name: 'MacBook Air 13 M3',
    verified: true,
  },
  {
    id: 'r4',
    author: 'Daniel R.',
    location: 'Berlin, Germany',
    rating: 4,
    title: 'Very happy',
    body: 'Works perfectly and the packaging was solid. Would order again.',
    product_name: 'Pixel 9 Pro XL',
    verified: true,
  },
  {
    id: 'r5',
    author: 'Tunde K.',
    location: 'Lagos, Nigeria',
    rating: 5,
    title: 'Solid purchase',
    body: 'Better price than I could find anywhere else. The box was sealed when it arrived.',
    product_name: 'Xbox Series X',
    verified: false,
  },
  {
    id: 'r6',
    author: 'Priya S.',
    location: 'Mumbai, India',
    rating: 4,
    title: 'Easy checkout',
    body: 'Checkout was easy and the order tracking page kept me updated at every step.',
    product_name: 'Legion 5i',
    verified: true,
  },
];

/** Deals end at the next midnight UTC. The real backend sends the actual campaign end time. */
// function dealsEndAt() {
//   const d = new Date()
//   d.setUTCHours(24, 0, 0, 0)
//   return d.toISOString()
// }

export function homeResponse(): HomeResponse {
  return {
    hot_now: SEEDS.flatMap((seed) => {
      const slide = buildSlide(seed);
      return slide ? [slide] : [];
    }),
    featured: featuredProducts().map(toCard),
    trending_searches: [
      'PS5',
      'iPhone 16',
      'MacBook Air',
      'Galaxy S25',
      'Xbox Series X',
    ],
    promo_banners: promoBanners(),
    brand_banners: brandBanners(),
    delivery: DELIVERY,
    crypto_info: CRYPTO,
    bento: bentoTiles(),
    why_cheap: WHY_CHEAP,
    reviews: REVIEWS,
  };
}
