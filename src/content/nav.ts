export interface NavItem {
  /** Section id on the home page, or null for a standalone route. */
  sectionId: string | null;
  href: string;
  label: string;
}

/**
 * Single source of truth for the header, the drawer and the scroll spy, so
 * the three can never drift apart.
 */
export const NAV_ITEMS: NavItem[] = [
  { sectionId: 'overview', href: '/#overview', label: 'Overview' },
  { sectionId: 'highlights', href: '/#highlights', label: 'Highlights' },
  { sectionId: 'explore', href: '/#explore', label: 'Explore' },
  { sectionId: 'models', href: '/#models', label: 'Models' },
  { sectionId: 'build', href: '/#build', label: 'Build' },
  { sectionId: 'compare', href: '/#compare', label: 'Compare' },
  { sectionId: null, href: '/specs', label: 'Tech Specs' },
];

export const NAV_SECTION_IDS = NAV_ITEMS.map((i) => i.sectionId).filter(
  (id): id is string => id !== null
);
