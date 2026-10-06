import { CANONICAL_MODELS } from '@/content/models';
import { FINISH_OPTIONS, KIT_OPTIONS, CARD_OPTIONS } from '@/content/options';
import { ProductState } from './types';

export function calculateBuildPrice(state: ProductState): number {
  const model = CANONICAL_MODELS[state.model] || CANONICAL_MODELS.pro;
  const finish = FINISH_OPTIONS.find((f) => f.id === state.finish);
  const kit = KIT_OPTIONS.find((k) => k.id === state.kit);
  const card = CARD_OPTIONS.find((c) => c.id === state.card);

  return (
    model.price +
    (finish?.priceDelta ?? 0) +
    (kit?.priceDelta ?? 0) +
    (card?.priceDelta ?? 0)
  );
}

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatCurrencyINR(amount: number): string {
  return inrFormatter.format(amount);
}
