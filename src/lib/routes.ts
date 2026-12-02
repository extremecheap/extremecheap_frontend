// Temporary: these will come from the API (GET /categories) once the mock layer exists.
export const CATEGORY_SLUGS = ['phones', 'laptops', 'consoles'] as const;
export type CategorySlug = (typeof CATEGORY_SLUGS)[number];

export const CATEGORY_LABELS: Record<CategorySlug, string> = {
  phones: 'Phones',
  laptops: 'Laptops',
  consoles: 'Gaming Consoles',
};

export function isCategorySlug(
  value: string | undefined
): value is CategorySlug {
  return CATEGORY_SLUGS.includes(value as CategorySlug);
}
