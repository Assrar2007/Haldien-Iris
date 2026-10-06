export interface IntelligenceFeature {
  title: string;
  lead: string;
  metrics: {
    label: string;
    value: string;
  }[];
}

export const INTELLIGENCE_CONTENT = {
  heading: 'Subject tracking that calculates intent.',
  subheading: 'A dedicated neural pipeline evaluates subject posture, vector velocity, and gaze direction 120 times every second.',
  modes: [
    { id: 'human', label: 'Human & Eyes', description: 'Immediate lock on ocular pupil even during rapid turns, backlight occlusion, or deep profile angles.' },
    { id: 'wildlife', label: 'Wildlife & Birds', description: 'Trained models accurately identify wingspan silhouettes, head posture, and high-velocity erratic flight.' },
    { id: 'motorsport', label: 'Motorsports & Craft', description: 'Maintains geometric rigidity lock on helmet visors, cockpit canopies, and high-speed hull contours.' },
  ],
};
