/**
 * Prefix a root-relative path with the configured base path.
 * Works for both `/` and non-root bases such as `/KnowledgeBase`.
 */
export function withBase(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const suffix = path.startsWith('/') ? path : `/${path}`;

  if (suffix === '/') {
    return `${base}/`;
  }

  return `${base}${suffix}`;
}
