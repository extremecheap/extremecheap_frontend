import { http, HttpResponse } from 'msw/http';
import { isCategorySlug } from '@/lib/routes';
import {
  allBrands,
  brandDetail,
  brandsForCategory,
  categories,
} from './data/catalog';
import { parseProductQuery, queryProducts } from './data/productQuery';
import { apiError, gate, getMockMode, maybeEmpty } from './mode';

// The leading * matches any origin, so this still works if VITE_API_URL is set.
export const handlers = [
  http.get('*/api/v1/categories', async () => {
    const failed = await gate();
    if (failed) return failed;
    return HttpResponse.json(maybeEmpty(categories));
  }),

  http.get('*/api/v1/categories/:slug/brands', async ({ params }) => {
    const failed = await gate();
    if (failed) return failed;
    const slug = String(params.slug);
    if (!isCategorySlug(slug))
      return apiError(404, 'NOT_FOUND', 'Category not found.');
    return HttpResponse.json(maybeEmpty(brandsForCategory(slug)));
  }),

  http.get('*/api/v1/brands', async ({ request }) => {
    const failed = await gate();
    if (failed) return failed;

    const raw = new URL(request.url).searchParams.get('category');
    if (raw && !isCategorySlug(raw)) {
      return apiError(400, 'INVALID_CATEGORY', 'Unknown category.');
    }
    // Re-check so TypeScript knows this is a real CategorySlug (or undefined).
    const category = raw && isCategorySlug(raw) ? raw : undefined;

    return HttpResponse.json(maybeEmpty(allBrands(category)));
  }),

  http.get('*/api/v1/brands/:slug', async ({ params }) => {
    const failed = await gate();
    if (failed) return failed;
    const brand = brandDetail(String(params.slug));
    if (!brand) return apiError(404, 'NOT_FOUND', 'Brand not found.');
    return HttpResponse.json(brand);
  }),

  http.get('*/api/v1/products', async ({ request }) => {
    const failed = await gate();
    if (failed) return failed;

    const sp = new URL(request.url).searchParams;
    const category = sp.get('category');
    if (category && !isCategorySlug(category)) {
      return apiError(400, 'INVALID_CATEGORY', 'Unknown category.');
    }

    const result = queryProducts(parseProductQuery(sp));
    if (getMockMode() === 'empty') {
      return HttpResponse.json({
        ...result,
        items: [],
        total: 0,
        total_pages: 0,
        facets: [],
        price_range: null,
      });
    }
    return HttpResponse.json(result);
  }),
];
