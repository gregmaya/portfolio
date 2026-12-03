import type { Lang } from '../data/projects';

// Production: clean absolute URLs under /portfolio/ (Spanish under /portfolio/es/).
// Preview build (PREVIEW=1): relative .html links so the static output
// opens from any host or folder.
const PREVIEW = !!process.env.PREVIEW;
const BASE = '/portfolio/';

/** `depth` = how many folders deep the current page sits below the site root. */
export function link(target: string, lang: Lang, depth = 0): string {
  const path = lang === 'es' ? (target ? `es/${target}` : 'es') : target;
  if (!PREVIEW) return BASE + path;
  const file = path === '' ? 'index.html' : path + '.html';
  return '../'.repeat(depth) + file;
}

// CV destinations. Fill these in as each version goes live; null = not yet.
export const CVS = {
  professional: { en: null as string | null, es: 'https://gregmaya.github.io/cv/' as string | null },
  academic: { en: null as string | null, es: 'https://gregmaya.github.io/cv/ac/' as string | null },
};

export const depthOf = (lang: Lang, path: string) =>
  (lang === 'es' && path !== '' ? 1 : 0) + (path.match(/\//g) || []).length;

/** Files in public/, e.g. asset('images/about/portrait.webp'). */
export const asset = (path: string) => BASE + path;
