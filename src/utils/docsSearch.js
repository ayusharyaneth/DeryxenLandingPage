import { DOCS_ARTICLES } from '../data/docsData';

function extractSectionText(section) {
  const parts = [
    section.heading || '',
    ...(section.paragraphs || []),
    ...(section.list || []),
    section.callout?.title || '',
    section.callout?.body || '',
    ...(section.table ? [...section.table.headers, ...section.table.rows.flat()] : []),
  ];
  return parts.join(' ').replace(/\*\*/g, '').replace(/`/g, '');
}

const SEARCH_INDEX = DOCS_ARTICLES.flatMap((article) => {
  const articleEntry = {
    id: `${article.id}::root`,
    articleId: article.id,
    sectionId: null,
    title: article.title,
    subtitle: article.categoryLabel,
    status: article.status,
    text: `${article.title} ${article.description} ${article.categoryLabel}`,
  };

  const sectionEntries = article.sections.map((section) => ({
    id: `${article.id}::${section.id}`,
    articleId: article.id,
    sectionId: section.id,
    title: section.heading,
    subtitle: `${article.shortTitle} · ${article.categoryLabel}`,
    status: article.status,
    text: extractSectionText(section),
  }));

  return [articleEntry, ...sectionEntries];
});

function buildSnippet(text, queryLower) {
  const clean = text.trim();
  const idx = clean.toLowerCase().indexOf(queryLower);
  if (idx === -1) {
    return clean.length > 120 ? `${clean.slice(0, 117)}…` : clean;
  }
  const start = Math.max(0, idx - 36);
  const end = Math.min(clean.length, idx + queryLower.length + 74);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < clean.length ? '…' : '';
  return `${prefix}${clean.slice(start, end)}${suffix}`;
}

export function searchDocs(rawQuery, limit = 8) {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);

  const scored = [];
  for (const entry of SEARCH_INDEX) {
    const titleLower = entry.title.toLowerCase();
    const textLower = entry.text.toLowerCase();
    const subLower = entry.subtitle.toLowerCase();

    let matchesAll = true;
    let score = 0;

    for (const term of terms) {
      const inTitle = titleLower.includes(term);
      const inSub = subLower.includes(term);
      const inBody = textLower.includes(term);
      if (!inTitle && !inSub && !inBody) {
        matchesAll = false;
        break;
      }
      if (inTitle) score += titleLower.startsWith(term) ? 14 : 9;
      if (inSub) score += 4;
      if (inBody) score += 3;
      if (entry.sectionId === null) score += 2;
    }

    if (matchesAll) {
      scored.push({
        ...entry,
        score,
        snippet: buildSnippet(entry.text, terms[0]),
      });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
  return scored.slice(0, limit);
}

export function highlightMatches(text, rawQuery) {
  const clean = rawQuery.trim();
  if (!clean) return [{ text, match: false }];
  const escaped = clean
    .split(/\s+/)
    .filter(Boolean)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (escaped.length === 0) return [{ text, match: false }];

  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex);
  return parts
    .filter((p) => p.length > 0)
    .map((part) => ({
      text: part,
      match: escaped.some((t) => new RegExp(`^${t}$`, 'i').test(part)),
    }));
}
