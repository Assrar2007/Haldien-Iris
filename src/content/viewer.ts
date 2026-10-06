export interface ViewerStage {
  id: string;
  index: number;
  label: string;
  heading: string;
  caption: string;
}

export const VIEWER_STAGES: ViewerStage[] = [
  {
    id: 'stage-front',
    index: 1,
    label: 'Front Architecture',
    heading: 'Magnesium monocoque chassis.',
    caption: 'Forged from high-tensile magnesium alloy with stainless bayonet mount fasteners and precision acoustic seals.',
  },
  {
    id: 'stage-sensor',
    index: 2,
    label: 'Stacked Photosite Array',
    heading: 'Direct copper-to-copper bonded sensor.',
    caption: 'Sub-micron interconnects pair each active pixel directly to an underlying high-density storage buffer.',
  },
  {
    id: 'stage-grip',
    index: 3,
    label: 'Ergonomic Grip',
    heading: 'Contoured for eight-hour field sessions.',
    caption: 'Deep tactile recess with textured synthetic elastomer engineered to distribute payload pressure evenly.',
  },
  {
    id: 'stage-top',
    index: 4,
    label: 'Top Control Deck',
    heading: 'Milled aluminium dials and lock latches.',
    caption: 'Hard-anodised tactile rotaries with positive mechanical feedback and high-contrast engraved indices.',
  },
  {
    id: 'stage-back',
    index: 5,
    label: 'Interface Deck',
    heading: 'Zero-air-gap OLED and articulating hinge.',
    caption: 'Reinforced dual-axis titanium hinge with high-luminance capacitive glass panel readable under midday glare.',
  },
];
