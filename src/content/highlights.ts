export interface HighlightCard {
  id: string;
  theme: string;
  title: string;
  description: string;
  targetId: string;
}

export const HIGHLIGHTS_DATA: HighlightCard[] = [
  {
    id: 'hl-models',
    theme: 'Three Personalities',
    title: 'One platform. Three distinct creative instruments.',
    description: 'From ultralight documentary storytelling to high-throughput cinema sets, Iris adapts without compromise.',
    targetId: '#models',
  },
  {
    id: 'hl-sensor',
    theme: 'Parallel Architecture',
    title: 'Stacked sensor readout faster than organic motion.',
    description: 'Read every pixel in as little as 2.0 milliseconds. Rolling shutter becomes a memory of the past.',
    targetId: '#sensor',
  },
  {
    id: 'hl-intelligence',
    theme: 'Predictive Autofocus',
    title: 'Acquire before the subject enters frame.',
    description: 'Bespoke neural tracking models calculate trajectory in real time, maintaining pin-sharp ocular lock.',
    targetId: '#intelligence',
  },
  {
    id: 'hl-viewfinder',
    theme: 'High-Luminance EVF',
    title: 'Up to 3,000 nits. Clear in raw desert sunlight.',
    description: 'Zero optical latency OLED architecture calibrated for true wide dynamic range monitoring.',
    targetId: '#viewfinder',
  },
  {
    id: 'hl-lenses',
    theme: 'Iris Mount System',
    title: 'Resolving power beyond 100 line pairs per millimetre.',
    description: 'Six native prime and zoom lenses designed with linear voice-coil focus groups and tactile click rings.',
    targetId: '#lenses',
  },
];
