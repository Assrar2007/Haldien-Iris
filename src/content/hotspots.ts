import { ModelId } from './models';

export interface HotspotItem {
  id: string;
  number: number;
  label: string;
  xPercent: number;
  yPercent: number;
  getDescription: (model: ModelId) => string;
}

export const CANONICAL_HOTSPOTS: HotspotItem[] = [
  {
    id: 'data-port',
    number: 1,
    label: 'Data port',
    xPercent: 24,
    yPercent: 42,
    getDescription: (m) =>
      m === 's'
        ? 'USB-C 10 Gbps for high-speed tethering and backup.'
        : m === 'pro'
        ? 'USB-C 20 Gbps high-bandwidth direct studio offload.'
        : 'USB-C 40 Gbps Thunderbolt-class pipeline for uncompressed capture.',
  },
  {
    id: 'video-out',
    number: 2,
    label: 'Video out',
    xPercent: 28,
    yPercent: 58,
    getDescription: (m) =>
      m === 's'
        ? 'Micro HDMI clean feed out for field monitor assist.'
        : 'Full-size HDMI Type-A uncompressed video feed.',
  },
  {
    id: 'card-bay',
    number: 3,
    label: 'Card bay',
    xPercent: 78,
    yPercent: 48,
    getDescription: (m) =>
      m === 's'
        ? 'Dual SD UHS-II slots for redundant safety recording.'
        : m === 'pro'
        ? 'Matched SD UHS-II + CFexpress Type B slot pairing.'
        : 'Dual CFexpress Type B bays for sustained 8K RAW bursts.',
  },
  {
    id: 'mic-in',
    number: 4,
    label: 'Mic in',
    xPercent: 32,
    yPercent: 32,
    getDescription: () => '3.5 mm low-noise stereo audio input with +48V pre-amp stage.',
  },
  {
    id: 'headphone-out',
    number: 5,
    label: 'Headphone out',
    xPercent: 32,
    yPercent: 72,
    getDescription: () => '3.5 mm dedicated monitor out with zero-latency DAC.',
  },
  {
    id: 'battery-door',
    number: 6,
    label: 'Battery door',
    xPercent: 65,
    yPercent: 82,
    getDescription: (m) =>
      m === 's'
        ? 'High-density lithium cell delivering 720 CIPA-rated shots.'
        : m === 'pro'
        ? 'Powerhouse cell tuned for 640 shots or continuous 6K recording.'
        : 'Continuous high-draw cell rated for 560 shots on demanding cinema rigs.',
  },
];
