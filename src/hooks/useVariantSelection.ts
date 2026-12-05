import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import type { ProductDetail, StockStatus } from '@/types/api';

/** The chosen options live in the URL (?colour=Black&storage=512GB), so they are shareable. */
export function useVariantSelection(product: ProductDetail) {
  const [sp, setSp] = useSearchParams();
  const fallback =
    product.variants.find((v) => v.id === product.default_variant_id) ??
    product.variants[0];

  const selection = useMemo(() => {
    const result: Record<string, string> = {};
    for (const option of product.options) {
      const wanted = sp.get(option.key);
      result[option.key] =
        option.values.find((v) => v.value === wanted)?.value ??
        fallback.attributes[option.key];
    }
    return result;
  }, [sp, product.options, fallback]);

  const variant =
    product.variants.find((v) =>
      product.options.every((o) => v.attributes[o.key] === selection[o.key])
    ) ?? fallback;

  const select = useCallback(
    (key: string, value: string) => {
      setSp(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.set(key, value);
          return next;
        },
        { replace: true, preventScrollReset: true }
      );
    },
    [setSp]
  );

  /** Stock of the variant you would get by choosing `value` for `key`, keeping the other choices. */
  const statusFor = useCallback(
    (key: string, value: string): StockStatus => {
      const match = product.variants.find((v) =>
        product.options.every(
          (o) =>
            v.attributes[o.key] === (o.key === key ? value : selection[o.key])
        )
      );
      return match?.stock_status ?? 'out_of_stock';
    },
    [product, selection]
  );

  return { selection, variant, select, statusFor };
}
