export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CANONICAL_FAQ: FaqItem[] = [
  {
    id: 'faq-real',
    question: 'Is Halden Iris a real camera?',
    answer: 'No. Halden Iris is a fictional concept product created for design demonstration. Its specifications, prices and ownership policies are illustrative.',
  },
  {
    id: 'faq-model',
    question: 'Which Iris model is right for me?',
    answer: 'Iris S is positioned for storytellers and weekend editors, Iris Pro for working photographers and hybrid shooters, and Iris Cine for film crews and broadcast.',
  },
  {
    id: 'faq-config',
    question: 'Can I change the model after building a configuration?',
    answer: 'Yes. Changing the model updates the shared product state and resets only options that are unavailable on the new model.',
  },
  {
    id: 'faq-specs',
    question: 'Are the specifications and prices real?',
    answer: 'No. They are illustrative figures used to demonstrate the product experience and configuration logic.',
  },
  {
    id: 'faq-reserve',
    question: 'Can I reserve an Iris?',
    answer: 'The Reserve flow is a demonstration only. It collects no payment and does not create a real order or inventory reservation.',
  },
  {
    id: 'faq-ownership',
    question: 'Why are some ownership benefits shown?',
    answer: 'They demonstrate how an ownership layer could be presented. They are illustrative and do not represent real commercial terms.',
  },
];
