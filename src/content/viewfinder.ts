import { ModelId } from './models';

export interface ViewfinderStop {
  id: string;
  label: string;
  lux: number;
  displayText: string;
  verdicts: Record<ModelId, string>;
}

export const VIEWFINDER_STOPS: ViewfinderStop[] = [
  {
    id: 'studio',
    label: 'Controlled studio',
    lux: 500,
    displayText: 'Controlled studio, 500 lux',
    verdicts: {
      s: 'Clear and comfortable.',
      pro: 'Clear with extra headroom.',
      cine: 'Clear with the most headroom.',
    },
  },
  {
    id: 'overcast',
    label: 'Bright overcast',
    lux: 10000,
    displayText: 'Bright overcast, 10,000 lux',
    verdicts: {
      s: 'Clear, with less margin.',
      pro: 'Clear and confident.',
      cine: 'Clear with strong margin.',
    },
  },
  {
    id: 'noon',
    label: 'Midday',
    lux: 90000,
    displayText: 'Midday, 90,000 lux',
    verdicts: {
      s: 'Readable, but the brightest highlights push the limit.',
      pro: 'Readable with useful highlight headroom.',
      cine: 'Readable with the strongest highlight headroom.',
    },
  },
];
