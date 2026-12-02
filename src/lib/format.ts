import type { Money } from '@/types/api';

/** Amounts are cents. Whole-dollar prices show without decimals ($1,059). */
export function formatMoney({ amount, currency }: Money) {
  const whole = amount % 100 === 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  }).format(amount / 100);
}
