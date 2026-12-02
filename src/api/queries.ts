import { queryOptions } from '@tanstack/react-query';
import {
  getBrand,
  getBrands,
  getCategories,
  getCategoryBrands,
} from './catalog';
import type { CategorySlug } from '@/lib/routes';

const FIVE_MINUTES = 5 * 60_000;

export const catalogQueries = {
  categories: () =>
    queryOptions({
      queryKey: ['categories'],
      queryFn: ({ signal }) => getCategories(signal),
      staleTime: FIVE_MINUTES,
    }),

  categoryBrands: (slug: CategorySlug) =>
    queryOptions({
      queryKey: ['categories', slug, 'brands'],
      queryFn: ({ signal }) => getCategoryBrands(slug, signal),
      staleTime: FIVE_MINUTES,
    }),

  brands: (category?: CategorySlug) =>
    queryOptions({
      queryKey: ['brands', { category: category ?? 'all' }],
      queryFn: ({ signal }) => getBrands(category, signal),
      staleTime: FIVE_MINUTES,
    }),

  brand: (slug: string) =>
    queryOptions({
      queryKey: ['brands', slug],
      queryFn: ({ signal }) => getBrand(slug, signal),
      staleTime: FIVE_MINUTES,
    }),
};
