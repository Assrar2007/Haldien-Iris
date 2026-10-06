import { ProductState } from './types';
import { ModelId } from '@/content/models';
import { FinishId, KitId, CardId, FINISH_OPTIONS, KIT_OPTIONS, CARD_OPTIONS } from '@/content/options';

export function isFinishAvailable(finish: FinishId, model: ModelId): boolean {
  const opt = FINISH_OPTIONS.find((f) => f.id === finish);
  return opt ? opt.availableModels.includes(model) : false;
}

export function isKitAvailable(kit: KitId, model: ModelId): boolean {
  const opt = KIT_OPTIONS.find((k) => k.id === kit);
  return opt ? opt.availableModels.includes(model) : false;
}

export function isCardAvailable(card: CardId, model: ModelId): boolean {
  const opt = CARD_OPTIONS.find((c) => c.id === card);
  return opt ? opt.availableModels.includes(model) : false;
}

export function resolveCompatibility(candidate: ProductState): ProductState {
  let finish = candidate.finish;
  let kit = candidate.kit;
  const card = candidate.card;
  const model = candidate.model;

  if (!isFinishAvailable(finish, model)) {
    finish = 'graphite';
  }

  if (!isKitAvailable(kit, model)) {
    kit = 'zoom';
  }

  return {
    model,
    finish,
    kit,
    card,
  };
}
