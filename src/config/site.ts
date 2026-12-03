/**
 * LAB IDENTITY — single source of truth.
 *
 * Edit this file to rename the lab, change the tagline, swap the hero image,
 * or update the mission statement. Every page reads from here.
 *
 * To add a hero image or logo:
 *   1. Put the file in src/assets/images/hero/ (or src/assets/images/)
 *   2. Import it at the top of this file, e.g.
 *        import heroImage from '../assets/images/hero/microglia.jpg';
 *   3. Set `hero.image: heroImage` below.
 */
import type { ImageMetadata } from 'astro';
// Original generative illustration (scripts/hero-illustration.html, seed 7). Not experimental data.
import heroImage from '../assets/images/hero/neuroimmune-illustration.jpg';

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  /** One-sentence description used for SEO and social previews. */
  description: string;
  /** Short mission statement shown in the homepage "About" section. */
  mission: string[];
  institution: {
    name: string;
    shortName: string;
    division: string;
    url?: string;
  };
  pi: {
    name: string;
    degree: string;
    /** Must match the file name of the PI entry in src/content/members/. */
    memberId: string;
  };
  /** Image logo. When null, the built-in mark (src/components/ui/BrandMark.astro) + name are used. */
  logo: ImageMetadata | null;
  hero: {
    image: ImageMetadata | null;
    imageAlt: string;
    imageCredit?: string;
    /** Focal point kept visible on narrow screens (CSS object-position), e.g. "68% 45%". */
    imagePosition?: string;
  };
  /** Research interests for the homepage KeywordList section (currently off; see src/pages/index.astro). */
  keywords: string[];
  /** Show "[Placeholder]" badges on unfinished content. Keep true until launch. */
  showPlaceholderBadges: boolean;
  /** Footer "Last updated" uses the build date automatically. */
  language: string;
  /** Google Search Console verification token (the content of its meta tag). */
  googleSiteVerification: string | null;
}

export const site: SiteConfig = {
  name: 'Lee Neurolab',
  shortName: 'Lee Neurolab',
  tagline: 'How immune signals reshape brain circuits and behavior',
  description:
    'The Lee Neurolab at the Brain Science Institute, KIST, studies how immune signals are read by defined neural circuits and how they reshape behavioral states such as anxiety and depression.',
  mission: [
    'Inflammation defends the body. Seen from the brain, it is also a signal — the immune system reporting the state of the body, and the brain adjusting behavior in response.',
    'We follow one chain end to end: how a cytokine reaches the brain, how a neuron reads it within minutes, and how that reading switches anxiety and depression on and off in the amygdala.',
  ],
  institution: {
    name: 'Korea Institute of Science and Technology',
    shortName: 'KIST',
    division: 'Brain Science Institute',
    url: 'https://www.kist.re.kr',
  },
  pi: {
    name: 'Byeongjun Lee',
    degree: 'Ph.D.',
    memberId: 'byeongjun-lee',
  },
  logo: null,
  hero: {
    image: heroImage,
    imageAlt: 'Illustration of a glowing teal neuron receiving a stream of warm-colored cytokine particles released by nearby immune cells',
    imagePosition: '68% 45%',
  },
  keywords: [
    'Cytokine signaling in neurons',
    'IL-17A and IL-10',
    'Immune-to-brain routes',
    'Amygdala circuits, anxiety and depression',
    'Inflammation models',
  ],
  showPlaceholderBadges: false,
  language: 'en',
  googleSiteVerification: 'F_Qd_T8zINrry5K4thSChnCucr46BK5cASY5htqRNro',
};
