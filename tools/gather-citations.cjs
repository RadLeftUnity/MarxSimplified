const fs = require('fs');
const path = require('path');

const faqDir = path.join(process.cwd(), 'src/data/faq');
const countriesDir = path.join(process.cwd(), 'src/data/history/countries');
const citationsOutPath = path.join(process.cwd(), 'src/data/citations/citationsData.ts');

const citationsByKey = new Map();
const usedIds = new Set();
const allCitations = [];

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/['"`’‘“”]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64)
    .replace(/-+$/, '');
}

function classifyCitation(title, authorOrPublisher, url) {
  const hay = `${title || ''} ${authorOrPublisher || ''} ${url || ''}`.toLowerCase();
  if (
    hay.includes('marxists.org') ||
    /\b(karl marx|friedrich engels|v\.i\. lenin|vladimir lenin|mao zedong|joseph stalin|rosa luxemburg|che guevara|alexandra kollontai|kwame nkrumah|thomas sankara|clara zetkin|ho chi minh|amilcar cabral)\b/.test(hay)
  ) {
    return 'Marxist Classic';
  }
  if (
    /\b(united nations|un |unsc|resolution|public law|congress\.gov|state\.gov|cia\.gov|whitehouse|ministry|constitution|treaty|statute|oic|government|parliament|court|icj|census|archives|anom)\b/.test(hay)
  ) {
    return 'Official / UN / Legal';
  }
  if (
    /\b(world bank|imf|who|fao|unicef|undp|ilo|insee|pew|stats|report|economic|gdp|data|index|oxfam|sipri)\b/.test(hay)
  ) {
    return 'Economic and Data';
  }
  if (
    /\b(grayzone|wikileaks|mintpress|peoples dispatch|tricontinental|monthly review|jacobin|telegraph|bbc|reuters|guardian|intercept|journalism)\b/.test(hay)
  ) {
    return 'Investigative Journalism';
  }
  return 'Historical Archive';
}

function normalizeUrl(url) {
  if (!url) return '';
  return String(url).trim().replace(/\/+$/, '').toLowerCase();
}

function getOrCreateCitation({ title, authorOrPublisher, year, url, summary }) {
  const cleanTitle = (title || 'Untitled Source').trim();
  const cleanAuthor = authorOrPublisher ? String(authorOrPublisher).trim() : undefined;
  const cleanYear = year ? String(year).trim() : undefined;
  const cleanUrl = url ? String(url).trim() : undefined;
  const cleanSummary = summary ? String(summary).trim() : undefined;

  const normUrl = normalizeUrl(cleanUrl);
  // Treat generic root URLs (like https://www.marxists.org/) as non-unique keys
  const isGenericRoot =
    normUrl === 'https://www.marxists.org' ||
    normUrl === 'https://www.lemonde.fr';

  const key =
    normUrl && !isGenericRoot
      ? `url:${normUrl}`
      : `title:${cleanTitle.toLowerCase()}|${(cleanAuthor || '').toLowerCase()}`;

  if (citationsByKey.has(key)) {
    const existing = citationsByKey.get(key);
    if (!existing.authorOrPublisher && cleanAuthor) existing.authorOrPublisher = cleanAuthor;
    if (!existing.year && cleanYear) existing.year = cleanYear;
    if (!existing.url && cleanUrl) existing.url = cleanUrl;
    if (!existing.summary && cleanSummary) existing.summary = cleanSummary;
    return existing;
  }

  let baseSlug = slugify(`${cleanAuthor ? cleanAuthor.split(' ').slice(-1)[0] + '-' : ''}${cleanTitle}`);
  if (!baseSlug) baseSlug = 'citation';
  let finalId = baseSlug;
  let counter = 2;
  while (usedIds.has(finalId)) {
    finalId = `${baseSlug}-${counter}`;
    counter++;
  }
  usedIds.add(finalId);

  const entry = {
    id: finalId,
    title: cleanTitle,
    ...(cleanAuthor ? { authorOrPublisher: cleanAuthor } : {}),
    ...(cleanYear ? { year: cleanYear } : {}),
    ...(cleanUrl ? { url: cleanUrl } : {}),
    ...(cleanSummary ? { summary: cleanSummary } : {}),
    category: classifyCitation(cleanTitle, cleanAuthor, cleanUrl),
  };

  citationsByKey.set(key, entry);
  allCitations.push(entry);
  return entry;
}

// 1. Migrate FAQ files
const faqFiles = fs
  .readdirSync(faqDir)
  .filter((f) => f.endsWith('.ts') && f !== 'types.ts' && f !== 'faqData.ts');

let faqSourcesCount = 0;
for (const file of faqFiles) {
  const fullPath = path.join(faqDir, file);
  const raw = fs.readFileSync(fullPath, 'utf8');
  const eqIdx = raw.indexOf('FAQItem[] = ');
  if (eqIdx === -1) continue;

  const prefix = raw.slice(0, eqIdx + 'FAQItem[] = '.length);
  const arrayStart = raw.indexOf('[', eqIdx + 'FAQItem[] = '.length);
  const arrayEnd = raw.lastIndexOf(']');
  const items = JSON.parse(raw.slice(arrayStart, arrayEnd + 1));

  let changed = false;
  for (const item of items) {
    if (!Array.isArray(item.sources)) continue;
    item.sources = item.sources.map((src) => {
      if (src.citationId && !src.title && !src.url) {
        return src;
      }
      faqSourcesCount++;
      const canonical = getOrCreateCitation({
        title: src.title,
        authorOrPublisher: src.authorOrPublisher,
        url: src.url,
        summary: src.note,
      });
      changed = true;
      const out = { citationId: canonical.id };
      if (src.note && canonical.summary && src.note.trim() !== canonical.summary.trim()) {
        out.note = src.note.trim();
      }
      return out;
    });
  }

  if (changed) {
    fs.writeFileSync(fullPath, `${prefix}${JSON.stringify(items, null, 2)};\n`, 'utf8');
  }
}

// 2. Migrate History country files
function findMatchingBracket(str, openIdx) {
  let depth = 0;
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;
  let escaped = false;

  for (let i = openIdx; i < str.length; i++) {
    const ch = str[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (ch === '\\') {
      escaped = true;
      continue;
    }
    if (!inDouble && !inTemplate && ch === "'" && !inSingle) {
      inSingle = true;
      continue;
    } else if (inSingle && ch === "'") {
      inSingle = false;
      continue;
    }
    if (!inSingle && !inTemplate && ch === '"' && !inDouble) {
      inDouble = true;
      continue;
    } else if (inDouble && ch === '"') {
      inDouble = false;
      continue;
    }
    if (!inSingle && !inDouble && ch === '`' && !inTemplate) {
      inTemplate = true;
      continue;
    } else if (inTemplate && ch === '`') {
      inTemplate = false;
      continue;
    }
    if (inSingle || inDouble || inTemplate) continue;

    if (ch === '[') depth++;
    else if (ch === ']') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

const countryFiles = fs
  .readdirSync(countriesDir)
  .filter((f) => f.endsWith('.ts') && f !== '_template.ts' && f !== 'index.ts' && f !== 'types.ts');
let historySourcesCount = 0;

for (const file of countryFiles) {
  const fullPath = path.join(countriesDir, file);
  const raw = fs.readFileSync(fullPath, 'utf8');
  const match = raw.match(/\bsources\s*:\s*\[/);
  if (!match) continue;

  const openIdx = match.index + match[0].length - 1;
  const closeIdx = findMatchingBracket(raw, openIdx);
  if (closeIdx === -1) {
    console.warn('Could not find closing bracket for sources in', file);
    continue;
  }

  const arrayText = raw.slice(openIdx, closeIdx + 1);
  let sourcesArr;
  try {
    sourcesArr = new Function(`return ${arrayText}`)();
  } catch (err) {
    console.warn('Failed parsing sources in', file, err.message);
    continue;
  }

  if (!Array.isArray(sourcesArr) || sourcesArr.length === 0) continue;

  const newSources = sourcesArr.map((src) => {
    if (src.citationId && !src.label) {
      return src;
    }
    historySourcesCount++;
    const canonical = getOrCreateCitation({
      title: src.label,
      authorOrPublisher: src.publisher,
      year: src.year,
      url: src.url,
      summary: src.excerpt,
    });
    const out = { id: src.id, citationId: canonical.id };
    if (src.excerpt && canonical.summary && src.excerpt.trim() !== canonical.summary.trim()) {
      out.excerpt = src.excerpt.trim();
    }
    return out;
  });

  const formatted = JSON.stringify(newSources, null, 2)
    .split('\n')
    .map((line, idx) => (idx === 0 ? line : '  ' + line))
    .join('\n');

  const updated = raw.slice(0, openIdx) + formatted + raw.slice(closeIdx + 1);
  fs.writeFileSync(fullPath, updated, 'utf8');
}

// Sort citations alphabetically by title
allCitations.sort((a, b) => a.title.localeCompare(b.title));

const citationsModule = `import type { ModularCitation } from './types';
import type { FAQSourceItem } from '../faq/types';
import type { Citation } from '../history/types';

export * from './types';

export const MODULAR_CITATIONS: ModularCitation[] = ${JSON.stringify(allCitations, null, 2)};

export const CITATIONS_BY_ID: Map<string, ModularCitation> = new Map(
  MODULAR_CITATIONS.map((c) => [c.id, c])
);

export function getCitationById(id?: string): ModularCitation | undefined {
  if (!id) return undefined;
  return CITATIONS_BY_ID.get(id);
}

export function resolveFaqSource(src: FAQSourceItem): Required<Pick<FAQSourceItem, 'title' | 'url'>> & FAQSourceItem {
  const base = getCitationById(src.citationId);
  return {
    ...src,
    title: src.title || base?.title || 'Source Document',
    authorOrPublisher: src.authorOrPublisher || base?.authorOrPublisher,
    url: src.url || base?.url || '',
    note: src.note || base?.summary,
  };
}

export function resolveHistoryCitation(cit: Citation): Citation & { label: string } {
  const base = getCitationById(cit.citationId);
  return {
    ...cit,
    label: cit.label || base?.title || 'Historical Source',
    publisher: cit.publisher || base?.authorOrPublisher,
    year: cit.year || base?.year,
    url: cit.url || base?.url,
    excerpt: cit.excerpt || base?.summary,
  };
}
`;

fs.writeFileSync(citationsOutPath, citationsModule, 'utf8');

console.log(`Migrated ${faqSourcesCount} FAQ sources and ${historySourcesCount} History sources.`);
console.log(`Generated ${allCitations.length} unique modular citations in src/data/citations/citationsData.ts`);
