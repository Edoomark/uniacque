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

// Area riservata gestita internamente dal 2026-12-12: form registrazione a
// `/area-didattica/registrati/` + risorse protette da gate localStorage a
// `/area-didattica/risorse/` (TTL 90 giorni, utility in src/lib/authGate.ts).
export const auth = {
  enabled: true,
  login: '/area-didattica/risorse',
  register: '/area-didattica/registrati',
};
