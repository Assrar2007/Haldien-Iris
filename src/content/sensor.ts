export interface SensorLayer {
  id: string;
  name: string;
  description: string;
  offsetY: number;
}

export const SENSOR_LAYERS: SensorLayer[] = [
  {
    id: 'layer-photosite',
    name: 'Photosite Array',
    description: 'BSI silicon with zero-gap microlenses capturing uncompressed photon charges.',
    offsetY: -120,
  },
  {
    id: 'layer-adc',
    name: 'Column-Parallel ADCs',
    description: 'Sub-micron copper pillars routing analogue signals directly into instantaneous digital converters.',
    offsetY: -40,
  },
  {
    id: 'layer-dram',
    name: 'High-Density DRAM Cache',
    description: 'Stacked memory buffer absorbing multi-gigabyte continuous bursts without bus congestion.',
    offsetY: 40,
  },
  {
    id: 'layer-isp',
    name: 'Computational ISP',
    description: 'Dedicated neural vision processor executing real-time demosaic and sensor correction.',
    offsetY: 120,
  },
];

export const SENSOR_CAPTIONS = [
  'Every photosite wired for speed.',
  'Four layers. One pass.',
  'Read in milliseconds.',
];
