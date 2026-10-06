export interface OwnershipCard {
  id: string;
  title: string;
  body: string;
  policyIsIllustrative: true;
}

export const OWNERSHIP_CARDS: OwnershipCard[] = [
  {
    id: 'pay-your-way',
    title: 'Pay your way',
    body: 'A concept-friendly payment path is shown here for the experience only. No payment is collected.',
    policyIsIllustrative: true,
  },
  {
    id: 'guided-setup',
    title: 'Guided setup',
    body: 'A guided first-use setup helps configure the body, kit and card around the build you selected.',
    policyIsIllustrative: true,
  },
  {
    id: 'trade-in',
    title: 'Trade-in',
    body: 'This concept illustrates a trade-in path; no real valuation, eligibility or offer is provided.',
    policyIsIllustrative: true,
  },
  {
    id: 'two-year-cover',
    title: 'Two-year cover',
    body: 'A two-year coverage concept is shown for storytelling only. It is not a real warranty or service commitment.',
    policyIsIllustrative: true,
  },
  {
    id: 'free-delivery',
    title: 'Free delivery',
    body: 'Delivery is presented as part of the concept journey; no real fulfilment or delivery promise is made.',
    policyIsIllustrative: true,
  },
  {
    id: 'student-pricing',
    title: 'Student pricing',
    body: 'A student-pricing concept is included for comparison; no real eligibility or discount exists.',
    policyIsIllustrative: true,
  },
];
