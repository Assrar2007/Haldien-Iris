export type ModelId = 's' | 'pro' | 'cine';

export interface ModelData {
  id: ModelId;
  name: string;
  tagline: string;
  price: number; // in INR
  illustrative: true;
  sensor: string;
  readout: string;
  readoutMs: number;
  burst: string;
  burstFps: number;
  subjectLockVsGen1: number; // multiplier e.g. 1.8
  readoutSpeedVsS: number; // multiplier e.g. 1.0, 2.0, 4.1
  maxIso: number;
  stabilisation: string;
  video: string;
  viewfinder: string;
  viewfinderNits: number;
  batteryShots: number;
  chargeTimeMin: number;
  weightGrams: number;
  cards: string;
  dataPort: string;
  videoOut: string;
  wireless: string;
  finishes: Array<'graphite' | 'bone' | 'forge'>;
  targetAudience: string;
}

export const CANONICAL_MODELS: Record<ModelId, ModelData> = {
  s: {
    id: 's',
    name: 'Iris S',
    tagline: 'Pure speed for creators on the move.',
    price: 149900,
    illustrative: true,
    sensor: '33 MP stacked full-frame',
    readout: '8.3 ms',
    readoutMs: 8.3,
    burst: '20 fps',
    burstFps: 20,
    subjectLockVsGen1: 1.8,
    readoutSpeedVsS: 1.0,
    maxIso: 51200,
    stabilisation: '6.5 stops',
    video: '4K 60p 10-bit',
    viewfinder: '3.7M-dot OLED · 1,000 nits',
    viewfinderNits: 1000,
    batteryShots: 720,
    chargeTimeMin: 30,
    weightGrams: 598,
    cards: '2× SD UHS-II',
    dataPort: 'USB-C 10 Gbps',
    videoOut: 'Micro HDMI',
    wireless: 'Wi-Fi 6 · BT 5.3',
    finishes: ['graphite', 'bone'],
    targetAudience: 'Storytellers and weekend editors',
  },
  pro: {
    id: 'pro',
    name: 'Iris Pro',
    tagline: 'The uncompromising standard for working professionals.',
    price: 219900,
    illustrative: true,
    sensor: '45 MP stacked full-frame',
    readout: '4.1 ms',
    readoutMs: 4.1,
    burst: '40 fps',
    burstFps: 40,
    subjectLockVsGen1: 2.6,
    readoutSpeedVsS: 2.0,
    maxIso: 102400,
    stabilisation: '8 stops',
    video: '6K 60p 12-bit',
    viewfinder: '5.76M-dot OLED · 2,000 nits',
    viewfinderNits: 2000,
    batteryShots: 640,
    chargeTimeMin: 25,
    weightGrams: 652,
    cards: 'SD UHS-II + CFexpress B',
    dataPort: 'USB-C 20 Gbps',
    videoOut: 'Full HDMI',
    wireless: 'Wi-Fi 6E · BT 5.4',
    finishes: ['graphite', 'bone', 'forge'],
    targetAudience: 'Working photographers and hybrid shooters',
  },
  cine: {
    id: 'cine',
    name: 'Iris Cine',
    tagline: 'Cinema-grade sensor stack engineered for broadcast sets.',
    price: 349900,
    illustrative: true,
    sensor: '45 MP stacked full-frame',
    readout: '2.0 ms',
    readoutMs: 2.0,
    burst: '60 fps',
    burstFps: 60,
    subjectLockVsGen1: 3.1,
    readoutSpeedVsS: 4.1,
    maxIso: 204800,
    stabilisation: '9 stops',
    video: '8K 60p RAW (internal)',
    viewfinder: '9.4M-dot OLED · 3,000 nits',
    viewfinderNits: 3000,
    batteryShots: 560,
    chargeTimeMin: 20,
    weightGrams: 745,
    cards: '2× CFexpress B',
    dataPort: 'USB-C 40 Gbps',
    videoOut: 'Full HDMI',
    wireless: 'Wi-Fi 6E · BT 5.4',
    finishes: ['graphite', 'bone', 'forge'],
    targetAudience: 'Film crews and broadcast cinematographers',
  },
};

export const MODEL_ORDER: ModelId[] = ['s', 'pro', 'cine'];
