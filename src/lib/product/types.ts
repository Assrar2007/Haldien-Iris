import { ModelId } from '@/content/models';
import { FinishId, KitId, CardId } from '@/content/options';

export interface ProductState {
  model: ModelId;
  finish: FinishId;
  kit: KitId;
  card: CardId;
}

export const DEFAULT_PRODUCT_STATE: ProductState = {
  model: 'pro',
  finish: 'bone',
  kit: 'zoom',
  card: '512gb',
};
