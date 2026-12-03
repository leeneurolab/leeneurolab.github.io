/**
 * MAIN NAVIGATION
 *
 * `href` values are site-relative (no base path); the Header adds the base
 * path automatically. Research sub-items are generated from the research
 * collection when `childrenFrom: 'research'` is set.
 */
export interface NavItem {
  label: string;
  href: string;
  childrenFrom?: 'research';
}

export const navigation: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Research', href: '/research', childrenFrom: 'research' },
  { label: 'Team', href: '/team' },
  { label: 'Publications', href: '/publications' },
  { label: 'News', href: '/news' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Join Us', href: '/join' },
];
