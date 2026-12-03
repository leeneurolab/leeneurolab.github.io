/**
 * CONTACT INFORMATION
 *
 * Every field set to `null` is shown on the site as a labeled placeholder.
 * Replace with verified information only — never guess.
 */
export interface ContactConfig {
  email: string | null;
  phone: string | null;
  /** Address lines, top to bottom. */
  address: string[] | null;
  /** Building / room for visitors. Not shown on the site (Contact page removed, Dec 2026). */
  office: string | null;
  /** Link to an online map (Naver, Kakao, Google). */
  mapUrl: string | null;
  /** Short directions text for visitors. */
  directions: string | null;
  links: {
    googleScholar: string | null;
    orcid: string | null;
    github: string | null;
    x: string | null;
    linkedin: string | null;
  };
}

export const contact: ContactConfig = {
  // Source: PI (office extension and work email); address from PI CV.
  // The PI's personal mobile number must NOT be published.
  email: 'bjlee@kist.re.kr',
  phone: '+82-2-958-6946',
  address: [
    'Brain Science Institute, Korea Institute of Science and Technology (KIST)',
    '5, Hwarang-ro 14-gil, Seongbuk-gu',
    'Seoul 02792, Republic of Korea',
  ],
  office: null,
  mapUrl: null,
  directions: null,
  links: {
    googleScholar: 'https://scholar.google.com/citations?user=xasHqn8AAAAJ',
    orcid: null,
    github: null,
    x: null,
    linkedin: null,
  },
};
