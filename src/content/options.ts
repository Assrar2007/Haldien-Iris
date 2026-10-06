import { ModelId } from './models';

export type FinishId = 'graphite' | 'bone' | 'forge';
export type KitId = 'body' | 'zoom' | 'primes';
export type CardId = '128gb' | '512gb' | '1tb';

export interface OptionItem<T extends string> {
  id: T;
  name: string;
  priceDelta: number;
  availableModels: ModelId[];
  disabledReason?: string;
}

export const FINISH_OPTIONS: OptionItem<FinishId>[] = [
  {
    id: 'graphite',
    name: 'Graphite',
    priceDelta: 0,
    availableModels: ['s', 'pro', 'cine'],
  },
  {
    id: 'bone',
    name: 'Bone',
    priceDelta: 0,
    availableModels: ['s', 'pro', 'cine'],
  },
  {
    id: 'forge',
    name: 'Forge',
    priceDelta: 5000,
    availableModels: ['pro', 'cine'],
    disabledReason: 'Forge finish is exclusive to Iris Pro and Iris Cine.',
  },
];

export const KIT_OPTIONS: OptionItem<KitId>[] = [
  {
    id: 'body',
    name: 'Body only',
    priceDelta: 0,
    availableModels: ['s', 'pro', 'cine'],
  },
  {
    id: 'zoom',
    name: 'Zoom 24–70 f/2.8',
    priceDelta: 74900,
    availableModels: ['s', 'pro', 'cine'],
  },
  {
    id: 'primes',
    name: 'Prime Trio (35/50/85)',
    priceDelta: 189900,
    availableModels: ['pro', 'cine'],
    disabledReason: 'Prime Trio kit is available with Iris Pro and Iris Cine only.',
  },
];

export const CARD_OPTIONS: OptionItem<CardId>[] = [
  {
    id: '128gb',
    name: '128 GB',
    priceDelta: 0,
    availableModels: ['s', 'pro', 'cine'],
  },
  {
    id: '512gb',
    name: '512 GB',
    priceDelta: 8900,
    availableModels: ['s', 'pro', 'cine'],
  },
  {
    id: '1tb',
    name: '1 TB',
    priceDelta: 16900,
    availableModels: ['s', 'pro', 'cine'],
  },
];
