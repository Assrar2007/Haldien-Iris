import { ProductState } from './types';
import { ModelId, CANONICAL_MODELS } from '@/content/models';
import {
  FinishId,
  KitId,
  CardId,
  FINISH_OPTIONS,
  KIT_OPTIONS,
  CARD_OPTIONS,
} from '@/content/options';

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
  return resolveCompatibilityWithReport(candidate).state;
}

export interface CompatibilityReport {
  state: ProductState;
  /** Human-readable note per option that had to be changed. Empty when none. */
  changes: string[];
}

/**
 * Same resolution as `resolveCompatibility`, but also reports what it had to
 * change, so the UI can tell the user instead of silently rewriting a choice.
 */
export function resolveCompatibilityWithReport(
  candidate: ProductState
): CompatibilityReport {
  const { model, card } = candidate;
  const modelName = CANONICAL_MODELS[model]?.name ?? model;
  const changes: string[] = [];

  let finish = candidate.finish;
  let kit = candidate.kit;

  if (!isFinishAvailable(finish, model)) {
    const previous = FINISH_OPTIONS.find((f) => f.id === finish);
    const fallback = FINISH_OPTIONS.find((f) => isFinishAvailable(f.id, model));
    finish = fallback?.id ?? 'graphite';
    if (previous) {
      changes.push(
        `${previous.name} finish is not offered on ${modelName}, so the finish changed to ${
          FINISH_OPTIONS.find((f) => f.id === finish)?.name ?? finish
        }.`
      );
    }
  }

  if (!isKitAvailable(kit, model)) {
    const previous = KIT_OPTIONS.find((k) => k.id === kit);
    const fallback = KIT_OPTIONS.find((k) => isKitAvailable(k.id, model));
    kit = fallback?.id ?? 'zoom';
    if (previous) {
      changes.push(
        `The ${previous.name} kit is not offered on ${modelName}, so the optical kit changed to ${
          KIT_OPTIONS.find((k) => k.id === kit)?.name ?? kit
        }.`
      );
    }
  }

  return { state: { model, finish, kit, card }, changes };
}
