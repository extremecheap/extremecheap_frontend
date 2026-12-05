import { CATEGORY_SLUGS, type CategorySlug } from '@/lib/routes';
import type { HomeResponse, HotSlide, HotTheme } from '@/types/api';
import { deviceImage } from './placeholders';
import { toCard } from './productQuery';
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
  };
}
