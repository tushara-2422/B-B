export type NavItem = [label: string, href: string];

export const company: NavItem[] = [
  ['Home', '/'],
  ['Services', '/services'],
  ['Projects', '/projects'],
  ['Cost estimator', '/cost-estimator'],
  ['About us', '/about'],
  ['Help', '/help'],
  ['Milestones', '/milestones'],
];

export const services: NavItem[] = [
  ['Construction', '/services#construction'],
  ['Planning', '/services#planning'],
  ['Cost packages', '/cost-estimator#plans'],
  ['Architecture', '/services#architecture'],
];

export const projectTypes: NavItem[] = [
  ['Residential', '/projects#residential'],
  ['Commercial', '/projects#commercial'],
  ['Villas', '/projects#villas'],
  ['Apartments', '/projects#apartments'],
];
