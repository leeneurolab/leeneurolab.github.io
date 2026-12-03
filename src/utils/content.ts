/**
 * Content queries shared by pages and components.
 * Keeps sorting and grouping rules in one place.
 */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Research = CollectionEntry<'research'>;
export type Member = CollectionEntry<'members'>;
export type Publication = CollectionEntry<'publications'>;
export type News = CollectionEntry<'news'>;
export type GalleryItem = CollectionEntry<'gallery'>;
export type MemberRole = Member['data']['role'];

export async function getResearch(): Promise<Research[]> {
  const items = await getCollection('research');
  return items.sort((a, b) => a.data.order - b.data.order);
}

/** Display order and headings for team groups. */
export const ROLE_GROUPS: { heading: string; roles: MemberRole[] }[] = [
  { heading: 'Principal Investigator', roles: ['pi'] },
  { heading: 'Research Staff', roles: ['staff'] },
  { heading: 'Postdoctoral Researchers', roles: ['postdoc'] },
  { heading: 'Graduate Students', roles: ['phd', 'ms'] },
  { heading: 'Undergraduate Students & Interns', roles: ['undergrad', 'intern'] },
  { heading: 'Visiting Researchers', roles: ['visiting'] },
];

const byOrderThenName = (a: Member, b: Member) =>
  a.data.order - b.data.order || a.data.name.localeCompare(b.data.name);

export async function getMembers(): Promise<{ current: Member[]; alumni: Member[] }> {
  const all = await getCollection('members');
  return {
    current: all.filter((m) => m.data.status === 'current').sort(byOrderThenName),
    alumni: all
      .filter((m) => m.data.status === 'alumni')
      .sort((a, b) => (b.data.end ?? 0) - (a.data.end ?? 0) || byOrderThenName(a, b)),
  };
}

export async function getMemberGroups() {
  const { current, alumni } = await getMembers();
  const groups = ROLE_GROUPS.map((g) => ({
    heading: g.heading,
    members: current.filter((m) => g.roles.includes(m.data.role)),
  })).filter((g) => g.members.length > 0);
  return { groups, alumni };
}

/** All author-name spellings of current and former members, for highlighting. */
export async function getLabAuthorNames(): Promise<Set<string>> {
  const all = await getCollection('members');
  const names = new Set<string>();
  for (const m of all) {
    names.add(m.data.name);
    m.data.authorNames.forEach((n) => names.add(n));
  }
  return names;
}

export async function getPublications(): Promise<Publication[]> {
  const items = await getCollection('publications');
  return items.sort(
    (a, b) =>
      b.data.year - a.data.year ||
      (a.data.order ?? Infinity) - (b.data.order ?? Infinity) ||
      a.data.title.localeCompare(b.data.title)
  );
}

export function groupByYear<T extends { data: { year: number } }>(items: T[]) {
  const map = new Map<number, T[]>();
  for (const item of items) {
    const list = map.get(item.data.year) ?? [];
    list.push(item);
    map.set(item.data.year, list);
  }
  return [...map.entries()].sort((a, b) => b[0] - a[0]);
}

export async function getNews(): Promise<News[]> {
  const items = await getCollection('news');
  return items.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getGallery(): Promise<GalleryItem[]> {
  const items = await getCollection('gallery');
  return items.sort(
    (a, b) =>
      a.data.order - b.data.order ||
      (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0),
  );
}

/** Name as displayed on the site, with the degree if set ("Byeongjun Lee, Ph.D."). */
export const displayName = (m: Member) => (m.data.degree ? `${m.data.name}, ${m.data.degree}` : m.data.name);
