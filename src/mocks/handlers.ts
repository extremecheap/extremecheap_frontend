import { http, HttpResponse } from 'msw/http';
import { isCategorySlug } from '@/lib/routes';
import {
  productDetail,
  relatedProducts,
  reviewsFor,
} from './data/productDetail';
import {
  allBrands,
  brandDetail,
  brandsForCategory,
  categories,
} from './data/catalog';
import { parseProductQuery, queryProducts } from './data/productQuery';
import { apiError, gate, getMockMode, maybeEmpty } from './mode';
import { homeResponse } from './data/home';

// The leading * matches any origin, so this still works if VITE_API_URL is set.
export const handlers = [
  http.get('*/api/v1/home', async () => {
    const failed = await gate();
    if (failed) return failed;
    const home = homeResponse();
    if (getMockMode() === 'empty') {
      return HttpResponse.json({
        ...home,
        hot_now: [],
        featured: [],
        trending_searches: [],
        promo_banners: [],
        brand_banners: [],
        bento: [],
        reviews: [],
      });
    }
    return HttpResponse.json(home);
  }),

  http.post('*/api/v1/newsletter', async ({ request }) => {
    const failed = await gate();
    if (failed) return failed;

    let email = '';
    try {
      const body = (await request.json()) as { email?: unknown };
      email = typeof body.email === 'string' ? body.email.trim() : '';
    } catch {
      /* invalid JSON */
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return apiError(400, 'VALIDATION_ERROR', 'Enter a valid email address.');
    }
    return HttpResponse.json(
      { status: 'pending_confirmation' },
      { status: 202 }
    );
  }),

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
  http.get('*/api/v1/products/:slug/related', async ({ params }) => {
    const failed = await gate();
    if (failed) return failed;
    const items = relatedProducts(String(params.slug));
    if (!items) return apiError(404, 'NOT_FOUND', 'Product not found.');
    return HttpResponse.json(items);
  }),

  http.get('*/api/v1/products/:slug/reviews', async ({ params, request }) => {
    const failed = await gate();
    if (failed) return failed;
    const sp = new URL(request.url).searchParams;
    const page = Math.max(1, Number(sp.get('page')) || 1);
    const pageSize = Math.min(
      24,
      Math.max(1, Number(sp.get('page_size')) || 4)
    );
    const result = reviewsFor(String(params.slug), page, pageSize);
    if (!result) return apiError(404, 'NOT_FOUND', 'Product not found.');
    return HttpResponse.json(result);
  }),

  http.get('*/api/v1/products/:slug', async ({ params }) => {
    const failed = await gate();
    if (failed) return failed;
    const product = productDetail(String(params.slug));
    if (!product) return apiError(404, 'NOT_FOUND', 'Product not found.');
    return HttpResponse.json(product);
  }),
];
