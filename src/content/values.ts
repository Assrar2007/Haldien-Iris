export interface ValuePillar {
  id: string;
  title: string;
  lead: string;
  details: string;
}

export const VALUES_CONTENT = {
  heading: 'Built to be kept.',
  subheading: 'Precision tools should endure decades, not annual upgrade cycles.',
  pillars: [
    {
      id: 'repairability',
      title: 'Modular Architecture',
      lead: 'Engineered for field-level serviceability.',
      details: 'Internal circuit modules, ports, and dials can be independently serviced with standard Torx fasteners, reducing premature hardware obsolescence.',
    },
    {
      id: 'materials',
      title: 'Conscious Metallurgy',
      lead: '100% recycled structural magnesium alloy.',
      details: 'All cast chassis elements originate from recovered aerospace-grade magnesium, reducing primary refining emissions while preserving structural rigidity.',
    },
    {
      id: 'longevity',
      title: 'Generational Firmware',
      lead: 'Five years of feature and protocol updates.',
      details: 'The computational pipeline includes reserved headroom for continuous optical firmware evolutions and evolving codec standards.',
    },
  ],
};
