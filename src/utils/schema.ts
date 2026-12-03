/**
 * schema.org JSON-LD builders.
 *
 * These tell search engines that the English name on the page, the Korean
 * name, the lab and KIST all refer to the same people and organisation, so a
 * Korean query ("이병준 KIST") can reach this English site. Only facts that
 * already exist in src/config and src/content go in here — nothing invented.
 */
import { site } from '@config/site';
import { contact } from '@config/contact';
import type { Member } from '@utils/content';

/** Korean names, used as `alternateName` only; the site itself stays English. */
export const KOREAN_NAMES = {
  institution: '한국과학기술연구원',
  division: '뇌과학연구소',
} as const;

function abs(pathname: string, siteUrl: URL | undefined): string | undefined {
  return siteUrl ? new URL(pathname, siteUrl).href : undefined;
}

/** The lab as a research organisation, with its institution and its head. */
export function labSchema(siteUrl: URL | undefined) {
  const id = abs('/', siteUrl);
  return {
    '@context': 'https://schema.org',
    '@type': 'ResearchOrganization',
    '@id': id ? `${id}#lab` : undefined,
    name: site.name,
    alternateName: [site.shortName],
    url: id,
    description: site.description,
    parentOrganization: {
      '@type': 'ResearchOrganization',
      name: site.institution.name,
      alternateName: [site.institution.shortName, KOREAN_NAMES.institution],
      url: site.institution.url,
    },
    department: {
      '@type': 'Organization',
      name: site.institution.division,
      alternateName: [KOREAN_NAMES.division],
    },
    address: contact.address
      ? { '@type': 'PostalAddress', streetAddress: contact.address.join(', ') }
      : undefined,
    email: contact.email ?? undefined,
    telephone: contact.phone ?? undefined,
    employee: { '@type': 'Person', name: `${site.pi.name}, ${site.pi.degree}` },
  };
}

/** One lab member, linked to the lab and to their public profiles. */
export function personSchema(member: Member, siteUrl: URL | undefined) {
  const d = member.data;
  const home = abs('/', siteUrl);
  const alternateName = [d.nameLocal, `${d.name}, ${d.degree ?? ''}`.trim().replace(/,$/, '')]
    .filter(Boolean)
    .filter((n) => n !== d.name);
  const sameAs = [d.scholar, d.orcid, d.website].filter(Boolean);

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: d.name,
    alternateName: alternateName.length > 0 ? alternateName : undefined,
    jobTitle: d.title,
    email: d.email ?? undefined,
    url: abs(`/team/${member.id}`, siteUrl),
    worksFor: {
      '@type': 'ResearchOrganization',
      name: site.institution.name,
      alternateName: [site.institution.shortName, KOREAN_NAMES.institution],
      url: site.institution.url,
    },
    affiliation: { '@type': 'ResearchOrganization', name: site.name, url: home },
    knowsAbout: d.researchInterests.length > 0 ? d.researchInterests : undefined,
    alumniOf: d.education.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.institution })),
    sameAs: sameAs.length > 0 ? sameAs : undefined,
  };
}
