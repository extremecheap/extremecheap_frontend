import {
  CATEGORY_LABELS,
  CATEGORY_SLUGS,
  type CategorySlug,
} from '@/lib/routes';
import type { Brand, BrandDetail, Category } from '@/types/api';
import { BRAND_ORDER } from './brands';
import { PRODUCTS } from './products';
import { deviceImage } from './placeholders';

function countIn(category: CategorySlug, brandSlug?: string) {
  return PRODUCTS.filter(
    (p) => p.category === category && (!brandSlug || p.brand.slug === brandSlug)
  ).length;
}

export const categories: Category[] = CATEGORY_SLUGS.map((slug) => ({
  slug,
  name: CATEGORY_LABELS[slug],
  image: deviceImage(slug, 'Violet', 'angle'),
  brand_count: BRAND_ORDER[slug].length,
  product_count: countIn(slug),
}));

export function brandsForCategory(slug: CategorySlug): Brand[] {
  return BRAND_ORDER[slug].map(([brandSlug, name, note]) => ({
    slug: brandSlug,
    name,
    note: note ?? null,
    logo_url: null,
    product_count: countIn(slug, brandSlug),
  }));
}

/** Unique brands across categories (Apple appears once, with counts added up). */
export function allBrands(category?: CategorySlug): Brand[] {
  if (category) return brandsForCategory(category);
  const map = new Map<string, Brand>();
  for (const slug of CATEGORY_SLUGS) {
    for (const brand of brandsForCategory(slug)) {
      const existing = map.get(brand.slug);
      if (existing) existing.product_count += brand.product_count;
      else map.set(brand.slug, { ...brand });
    }
  }
  return [...map.values()];
}

export function brandDetail(brandSlug: string): BrandDetail | undefined {
  const brand = allBrands().find((b) => b.slug === brandSlug);
  if (!brand) return undefined;

  const cats = CATEGORY_SLUGS.flatMap((slug) => {
    const inCategory = BRAND_ORDER[slug].some(([s]) => s === brandSlug);
    return inCategory
      ? [
          {
            slug,
            name: CATEGORY_LABELS[slug],
            product_count: countIn(slug, brandSlug),
          },
        ]
      : [];
  });

  return {
    ...brand,
    description: `Genuine ${brand.name} gadgets at unbeatable prices, with free delivery in 2 to 5 business days.`,
    categories: cats,
  };
}
