/**
 * Prefix a site-relative path with the configured base path, so links work
 * both at https://user.github.io/ and https://user.github.io/repo-name/.
 * External URLs (http, https, mailto, tel, #) are returned unchanged.
 */
export function withBase(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}` || '/';
}

/** True if `current` is `href` or a sub-page of it (used for active nav state). */
export function isActive(current: string, href: string): boolean {
  const strip = (p: string) => p.replace(/\/+$/, '') || '/';
  const cur = strip(current);
  const target = strip(withBase(href));
  const home = strip(withBase('/'));
  if (target === home) return cur === home;
  return cur === target || cur.startsWith(`${target}/`);
}
