import { ProductState, DEFAULT_PRODUCT_STATE } from './types';
import { resolveCompatibility } from './compatibility';
import { ModelId } from '@/content/models';
import { FinishId, KitId, CardId } from '@/content/options';

const VALID_MODELS: ModelId[] = ['s', 'pro', 'cine'];
const VALID_FINISHES: FinishId[] = ['graphite', 'bone', 'forge'];
const VALID_KITS: KitId[] = ['body', 'zoom', 'primes'];
const VALID_CARDS: CardId[] = ['128gb', '512gb', '1tb'];

export function serializeStateToQuery(state: ProductState): string {
  const params = new URLSearchParams();
  params.set('model', state.model);
  params.set('finish', state.finish);
  params.set('kit', state.kit);
  params.set('card', state.card);
  return params.toString();
}

export function parseQueryToState(searchString: string): ProductState {
  if (!searchString) return DEFAULT_PRODUCT_STATE;

  const clean = searchString.startsWith('?') ? searchString.slice(1) : searchString;
  const params = new URLSearchParams(clean);

  const rawModel = params.get('model') as ModelId;
  const rawFinish = params.get('finish') as FinishId;
  const rawKit = params.get('kit') as KitId;
  const rawCard = params.get('card') as CardId;

  const candidate: ProductState = {
    model: VALID_MODELS.includes(rawModel) ? rawModel : DEFAULT_PRODUCT_STATE.model,
    finish: VALID_FINISHES.includes(rawFinish) ? rawFinish : DEFAULT_PRODUCT_STATE.finish,
    kit: VALID_KITS.includes(rawKit) ? rawKit : DEFAULT_PRODUCT_STATE.kit,
    card: VALID_CARDS.includes(rawCard) ? rawCard : DEFAULT_PRODUCT_STATE.card,
  };

  return resolveCompatibility(candidate);
}
