export interface NavItem {
  label: string;
  path: string;
}

export const headerNavItems: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Packages', path: '/packages' },
  { label: 'Contact', path: '/contact' },
];

export const footerQuickLinks: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Gousia', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Makeup Portfolio', path: '/portfolio' },
  { label: 'Makeup Packages', path: '/packages' },
  { label: 'Client Reviews', path: '/reviews' },
  { label: 'Book Appointment', path: '/contact' },
];

export const footerServiceLinks: NavItem[] = [
  { label: 'Bridal Makeup', path: '/services#bridal-makeup' },
  { label: 'Engagement Makeup', path: '/services#engagement-makeup' },
  { label: 'Pellikuthuru & Haldi', path: '/services#pellikuthuru-makeup' },
  { label: 'Party & Srimantham', path: '/services#party-makeup' },
  { label: 'Basic Makeup', path: '/services#basic-makeup' },
  { label: 'Saree Box Folding & Hair', path: '/services#saree-box-folding' },
];
