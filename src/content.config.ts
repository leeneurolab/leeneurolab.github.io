/**
 * CONTENT SCHEMAS
 *
 * Defines the fields allowed in each content folder under src/content/.
 * `npm run build` fails with a clear message if a file is missing a required
 * field or uses a wrong value — this protects the live site from typos.
 *
 * Files whose names start with an underscore (e.g. _template.md) are ignored;
 * use them as copy-and-paste templates.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Shared flag for content that is not final. Shows a badge on the site. */
const placeholderFields = {
  placeholder: z.boolean().default(false),
  placeholderNote: z.string().optional(),
};

const research = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/research' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One sentence shown on the research overview (and homepage ResearchOverview section, currently off). */
      summary: z.string(),
      order: z.number(),
      image: image().optional(),
      /**
       * Portrait version of `image`, shown on narrow screens. These figures are
       * lettered panels side by side, which become unreadable on a phone;
       * generate one with `?layout=stacked` (see scripts/research-figures.html).
       */
      imageMobile: image().optional(),
      imageAlt: z.string().optional(),
      imageCredit: z.string().optional(),
      keywords: z.array(z.string()).default([]),
      ...placeholderFields,
    }),
});

export const MEMBER_ROLES = [
  'pi',
  'staff',
  'postdoc',
  'phd',
  'ms',
  'undergrad',
  'intern',
  'visiting',
] as const;

const members = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/members' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      /** Optional name in Korean (or another script). */
      nameLocal: z.string().optional(),
      /** Degree shown after the name, e.g. "Ph.D." → "Jane Doe, Ph.D.". */
      degree: z.string().optional(),
      role: z.enum(MEMBER_ROLES),
      /** Displayed position, e.g. "Principal Investigator", "Ph.D. Student". */
      title: z.string(),
      status: z.enum(['current', 'alumni']).default('current'),
      photo: image().optional(),
      email: z.email().optional(),
      website: z.url().optional(),
      orcid: z.url().optional(),
      scholar: z.url().optional(),
      /**
       * Public CV PDF, as a path inside public/ (e.g. /files/cv/jane-doe.pdf).
       * Use a version without private phone numbers or personal email addresses.
       */
      cv: z.string().startsWith('/').endsWith('.pdf').optional(),
      researchInterests: z.array(z.string()).default([]),
      education: z
        .array(
          z.object({
            degree: z.string(),
            field: z.string().optional(),
            institution: z.string(),
            year: z.union([z.number(), z.string()]).optional(),
          }),
        )
        .default([]),
      appointments: z
        .array(
          z.object({
            position: z.string(),
            institution: z.string(),
            period: z.string().optional(),
          }),
        )
        .default([]),
      awards: z
        .array(
          z.object({
            year: z.union([z.number(), z.string()]),
            title: z.string(),
            organization: z.string().optional(),
          }),
        )
        .default([]),
      /** Year joined / left the lab. */
      start: z.number().optional(),
      end: z.number().optional(),
      /** For alumni: current position after leaving. */
      currentPosition: z.string().optional(),
      /** Lower numbers appear first within the same role. */
      order: z.number().default(100),
      /** Names as they appear in author lists, used to highlight lab members. */
      authorNames: z.array(z.string()).default([]),
      ...placeholderFields,
    }),
});

const publications = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{yaml,yml}', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).min(1),
    journal: z.string(),
    year: z.number().int(),
    volume: z.string().optional(),
    pages: z.string().optional(),
    doi: z.string().optional(),
    url: z.url().optional(),
    pdf: z.string().optional(),
    type: z.enum(['article', 'review', 'preprint', 'conference', 'book-chapter']).default('article'),
    /** `lab`: work from this lab. `prior`: the PI's earlier work. */
    affiliation: z.enum(['lab', 'prior']).default('lab'),
    /** Featured paper, for the homepage `Updates` section (currently off; see src/pages/index.astro). */
    selected: z.boolean().default(false),
    /** Author names marked as equal contribution (†) and corresponding (*). */
    equalContribution: z.array(z.string()).default([]),
    corresponding: z.array(z.string()).default([]),
    note: z.string().optional(),
    /** Position within the same year (lower first). Papers without it follow, by title. */
    order: z.number().optional(),
    ...placeholderFields,
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/news' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      category: z.enum(['paper', 'award', 'member', 'talk', 'event', 'funding', 'lab']).default('lab'),
      /** One-line summary for lists; the Markdown body is the full story. */
      summary: z.string().optional(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      link: z.url().optional(),
      ...placeholderFields,
    }),
});

const gallery = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{yaml,yml}', base: './src/content/gallery' }),
  schema: ({ image }) =>
    z.object({
      image: image(),
      /** Required for accessibility. Describe what is in the image. */
      alt: z.string().min(1),
      caption: z.string().optional(),
      /** Required: who made the image / who holds the rights. */
      credit: z.string().min(1),
      date: z.coerce.date().optional(),
      category: z.enum(['science', 'lab-life', 'events']).default('science'),
      order: z.number().default(100),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    intro: z.string().optional(),
    ...placeholderFields,
  }),
});

export const collections = { research, members, publications, news, gallery, pages };
