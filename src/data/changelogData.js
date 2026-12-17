import { DOC_LINKS } from './deryxen';

/**
 * Verified baseline metadata directly inspected from https://github.com/ayusharyaneth/Deryxen
 * (Cargo.toml, README.md, and GitHub Releases API).
 */
export const CHANGELOG_RELEASE_BASELINE = {
  workspaceVersion: '0.1.0',
  stage: 'Early Development',
  publishedReleaseCount: 0,
  changelogFilePresent: false,
  targetPlatform: 'Windows 11 (x86-64 & ARM64)',
  distributionPolicy: 'Official pre-built Windows packages via GitHub Releases (upcoming)',
  releasesUrl: DOC_LINKS.releases,
  repositoryUrl: DOC_LINKS.repository,
};

export const CHANGELOG_CATEGORIES = [
  { id: 'all', label: 'All updates', tone: 'neutral' },
  { id: 'new', label: 'New', tone: 'new' },
  { id: 'improved', label: 'Improved', tone: 'improved' },
  { id: 'fixed', label: 'Fixed', tone: 'fixed' },
  { id: 'performance', label: 'Performance', tone: 'perf' },
  { id: 'ui-ux', label: 'UI / UX', tone: 'ui' },
  { id: 'technical', label: 'Technical', tone: 'tech' },
];

/**
 * Verified official Deryxen application releases.
 * Remains empty while https://github.com/ayusharyaneth/Deryxen/releases has 0 published releases
 * and CHANGELOG.md is not yet present on main — no fabricated history or commit logs.
 *
 * Entry schema:
 * {
 *   id: string,
 *   title: string,
 *   date: string,
 *   isoDate: string,
 *   periodLabel: string,
 *   version?: string,
 *   stage?: 'Release' | 'Pre-release',
 *   category: 'new' | 'improved' | 'fixed' | 'performance' | 'ui-ux' | 'technical',
 *   isMajor?: boolean,
 *   summary: string,
 *   image?: { src: string, alt: string, caption?: string },
 *   highlights?: string[],
 *   technicalNotes?: string[],
 *   releaseUrl?: string,
 * }
 */
export const CHANGELOG_ENTRIES = [];

export function findChangelogEntry(slug) {
  if (!slug) return null;
  return CHANGELOG_ENTRIES.find((entry) => entry.id === slug) || null;
}

export function getAvailableCategories(entries = CHANGELOG_ENTRIES) {
  if (!entries.length) return [];
  const present = new Set(entries.map((entry) => entry.category));
  return CHANGELOG_CATEGORIES.filter(
    (cat) => cat.id === 'all' || present.has(cat.id),
  );
}

export function groupChangelogEntries(entries = CHANGELOG_ENTRIES, categoryId = 'all') {
  const filtered =
    categoryId === 'all'
      ? entries
      : entries.filter((entry) => entry.category === categoryId);

  const groups = [];
  const byPeriod = new Map();

  for (const entry of filtered) {
    const key = entry.periodLabel || entry.date;
    if (!byPeriod.has(key)) {
      const group = { label: key, items: [] };
      byPeriod.set(key, group);
      groups.push(group);
    }
    byPeriod.get(key).items.push(entry);
  }

  return groups;
}
