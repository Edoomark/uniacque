export const site = {
  name: 'Uniacque Educational',
  shortName: 'Uniacque Educational',
  description:
    'Il portale educational di Uniacque: laboratori, visite guidate, formazione scuola-lavoro e area didattica per le scuole di Bergamo.',
  url: 'https://scuole.uniacque.bg.it',
  contactEmail: 'educational@uniacque.bg.it',
  privacyUrl: 'https://www.uniacque.bg.it/privacy/',
  cookieUrl: 'https://www.uniacque.bg.it/chi-siamo/cookie/',
  partner: {
    name: 'Skillherz',
    url: 'https://skillherz.com',
    logo: '/logos/skillherz.svg',
  },
};

export const nav = [
  { label: 'Educational', href: '/educational' },
  { label: 'WaterSchool', href: '/water-school' },
  { label: 'Area didattica', href: '/area-didattica' },
  { label: 'News', href: '/news' },
  { label: 'Contattaci', href: '#contatti' },
];

// Area riservata Uniacque offline dal 2026-11-30: CTA Accedi/Registrati
// nascoste finché i tecnici Uniacque non ripristinano areariservata.uniacque.bg.it.
// Per riattivarle: enabled: true.
export const auth = {
  enabled: false,
  login: import.meta.env.PUBLIC_AUTH_LOGIN_URL || '#',
  register: import.meta.env.PUBLIC_AUTH_REGISTER_URL || '#',
};
