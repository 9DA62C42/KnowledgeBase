export type PrimaryNavKey = 'overview' | 'info';
export type ContributingNavKey = 'contributing';
export type NavKey = PrimaryNavKey | ContributingNavKey;

export interface NavItem<K extends NavKey = NavKey> {
  key: K;
  label: string;
  href: string;
  route: string;
}

export interface ActiveNavItem {
  item: NavItem<PrimaryNavKey>;
  /**
   * ARIA current value for the active rail link. Exact page matches use
   * "page"; section matches (such as /courses/... under Overview) use "true".
   */
  current: 'page' | 'true';
}

export interface TocItem {
  href: string;
  label: string;
}

export const COURSES_ROUTE = '/courses/';
export const NOTES_ROUTE = '/notes/';
export const SUBJECTS_ROUTE = '/subjects/';

export const primaryNavItems: NavItem<PrimaryNavKey>[] = [
  { key: 'overview', label: 'Overview', href: '/', route: '/' },
  { key: 'info', label: 'Info', href: '/info/', route: '/info/' },
];

export const contributingNavItem: NavItem<ContributingNavKey> = {
  key: 'contributing',
  label: 'Contributing',
  href: '/info/contribute/',
  route: '/info/contribute/',
};

/**
 * Strip the configured base path from a pathname and normalize it to a
 * trailing-slash route, so active navigation works at the root or below any
 * project subpath.
 */
export function normalizeRoute(pathname: string, baseUrl: string): string {
  const base = baseUrl.replace(/\/+$/, '');
  let route = pathname;

  if (base && (route === base || route.startsWith(`${base}/`))) {
    route = route.slice(base.length);
  }

  if (!route.endsWith('/')) {
    route = `${route}/`;
  }

  return route || '/';
}

export function isCoursesRoute(route: string): boolean {
  return route === COURSES_ROUTE || route.startsWith(COURSES_ROUTE);
}

export function isNotesRoute(route: string): boolean {
  return route === NOTES_ROUTE || route.startsWith(NOTES_ROUTE);
}

export function isSubjectsRoute(route: string): boolean {
  return route === SUBJECTS_ROUTE || route.startsWith(SUBJECTS_ROUTE);
}

function findPrimaryItem(key: PrimaryNavKey): NavItem<PrimaryNavKey> | null {
  return primaryNavItems.find((item) => item.key === key) ?? null;
}

export function getActiveNavItem(pathname: string, baseUrl: string): ActiveNavItem | null {
  const route = normalizeRoute(pathname, baseUrl);
  const infoItem = findPrimaryItem('info');
  const overviewItem = findPrimaryItem('overview');

  // Info stays active for every /info/ descendant, including /info/zh/ routes.
  // The Contributing shortcut points inside Info but is never marked current.
  if (infoItem && route.startsWith(infoItem.route)) {
    return { item: infoItem, current: 'page' };
  }

  // Course, subject, and notes routes belong to the Overview section, but are
  // not the homepage itself.
  if (
    overviewItem &&
    (isCoursesRoute(route) || isNotesRoute(route) || isSubjectsRoute(route))
  ) {
    return { item: overviewItem, current: 'true' };
  }

  const exactItem = primaryNavItems.find((item) => item.route === route) ?? null;
  return exactItem ? { item: exactItem, current: 'page' } : null;
}

/**
 * Label for the visual, aria-hidden top-bar breadcrumb. Derived from the
 * normalized route so it works under any base path.
 */
export function getHeaderCrumb(pathname: string, baseUrl: string): string | null {
  const route = normalizeRoute(pathname, baseUrl);

  if (route === '/') {
    return 'Overview';
  }

  if (isCoursesRoute(route)) {
    return 'Courses';
  }

  if (isNotesRoute(route)) {
    return 'Notes';
  }

  if (isSubjectsRoute(route)) {
    return 'Subjects';
  }

  if (route.startsWith('/info/')) {
    return 'Info';
  }

  return null;
}
