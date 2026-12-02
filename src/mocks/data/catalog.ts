import {
  CATEGORY_LABELS,
  CATEGORY_SLUGS,
  type CategorySlug,
} from '@/lib/routes';
import type { Brand, BrandDetail, Category } from '@/types/api';

type Seed = [slug: string, name: string, productCount: number, note?: string];

// Order matters: this is the order shown on the category pages.
// Product counts are placeholders until the product mocks exist (they will then be derived).
const ORDER: Record<CategorySlug, Seed[]> = {
  phones: [
    ['samsung', 'Samsung', 18],
    ['apple', 'Apple', 14],
    ['nokia', 'Nokia', 8],
    ['tecno', 'Tecno', 9],
    ['infinix', 'Infinix', 8],
    ['google', 'Google', 7],
    ['itel', 'Itel', 6],
    ['huawei', 'Huawei', 9],
    ['oppo', 'Oppo', 10],
    ['blackberry', 'BlackBerry', 3],
    ['gionee', 'Gionee', 4],
    ['vivo', 'Vivo', 9],
    ['htc', 'HTC', 4],
    ['alcatel', 'Alcatel', 5],
    ['motorola', 'Motorola', 9],
    ['honor', 'Honor', 7],
    ['vodafone', 'Vodafone', 3],
    ['xiaomi', 'Xiaomi', 9],
  ],
  laptops: [
    ['hp', 'HP', 12, 'Hewlett-Packard'],
    ['apple', 'Apple', 8],
    ['lenovo', 'Lenovo', 14],
    ['dell', 'Dell', 11],
    ['asus', 'Asus', 10],
    ['acer', 'Acer', 9],
  ],
  consoles: [
    ['sony', 'Sony', 9, 'Including PlayStation'],
    ['xbox', 'Xbox', 7],
    ['nintendo', 'Nintendo', 6],
  ],
};

function toBrand([slug, name, count, note]: Seed, productCount = count): Brand {
  return {
    slug,
    name,
    note: note ?? null,
    logo_url: null,
    product_count: productCount,
  };
}

export const categories: Category[] = CATEGORY_SLUGS.map((slug) => ({
  slug,
  name: CATEGORY_LABELS[slug],
  image: null,
  brand_count: ORDER[slug].length,
  product_count: ORDER[slug].reduce((sum, seed) => sum + seed[2], 0),
}));

export function brandsForCategory(slug: CategorySlug): Brand[] {
  return ORDER[slug].map((seed) => toBrand(seed));
}

/** Unique brands across categories (Apple appears once, with counts added up). */
export function allBrands(category?: CategorySlug): Brand[] {
  if (category) return brandsForCategory(category);
  const map = new Map<string, Brand>();
  for (const slug of CATEGORY_SLUGS) {
    for (const seed of ORDER[slug]) {
      const existing = map.get(seed[0]);
      if (existing) existing.product_count += seed[2];
      else map.set(seed[0], toBrand(seed));
    }
  }
  return [...map.values()];
}

export function brandDetail(brandSlug: string): BrandDetail | undefined {
  const brand = allBrands().find((b) => b.slug === brandSlug);
  if (!brand) return undefined;

  const cats = CATEGORY_SLUGS.flatMap((slug) => {
    const seed = ORDER[slug].find((s) => s[0] === brandSlug);
    return seed
      ? [{ slug, name: CATEGORY_LABELS[slug], product_count: seed[2] }]
      : [];
  });

  return {
    ...brand,
    description: `Genuine ${brand.name} gadgets at unbeatable prices, with free delivery in 2 to 5 business days.`,
    categories: cats,
  };
}
