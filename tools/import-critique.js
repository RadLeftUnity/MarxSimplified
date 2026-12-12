import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { syncCritiqueManifest } from './sync-manifest.js';
import { decodeAllHtmlEntities } from './clean-html-entities.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const workspaceRoot = path.join(__dirname, '..');

const gradients = [
  'linear-gradient(135deg, #2b2d42 0%, #1d1a39 100%)',
  'linear-gradient(135deg, #3b2f2f 0%, #1f1717 100%)',
  'linear-gradient(135deg, #1f3344 0%, #0d1a26 100%)',
  'linear-gradient(135deg, #402a3c 0%, #221420 100%)',
];

function cleanHtml(html) {
  let bodyContent = html;
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (bodyMatch) {
    bodyContent = bodyMatch[1];
  }

  bodyContent = bodyContent
    .replace(/<script[^>]*>([\s\S]*?)<\/script>/gi, '')
    .replace(/<style[^>]*>([\s\S]*?)<\/style>/gi, '')
    .replace(/<!--([\s\S]*?)-->/g, '');

  bodyContent = bodyContent
    .replace(/<(?:table|div|p)[^>]*class=["']footer["'][\s\S]*?<\/(?:table|div|p)>/gi, '')
    .replace(/<hr class="end"[\s\S]*?>/gi, '');

  bodyContent = bodyContent
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<p[^>]*>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi, '\n\n$1\n\n')
    .replace(/<tr[^>]*>/gi, '\n')
    .replace(/<div[^>]*>/gi, '\n')
    .replace(/<\/div>/gi, '\n')
    .replace(/<li[^>]*>/gi, '\n- ')
    .replace(/<\/li>/gi, '\n');

  let text = decodeAllHtmlEntities(bodyContent);
  text = text.replace(/[ \t]+/g, ' ');
  text = text.replace(/\r\n/g, '\n');
  text = text.replace(/\n\s*\n\s*\n+/g, '\n\n');
  return text.trim();
}

async function fetchPage(url) {
  console.log(`Fetching critique source: ${url}`);
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: status ${res.status}`);
  }
  const buffer = await res.arrayBuffer();
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(buffer);
  } catch {
    return new TextDecoder('windows-1252').decode(buffer);
  }
}

function extractTitleAndAuthor(html, fallbackId) {
  let title = fallbackId;
  let author = 'Unknown';
  let year = 'Unknown';

  const titleTagMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  if (titleTagMatch) {
    const rawTitle = decodeAllHtmlEntities(titleTagMatch[1]).trim();
    const parts = rawTitle.split(/[:\-–—|]/).map((s) => s.trim()).filter(Boolean);
    if (parts.length >= 2) {
      title = parts.slice(1).join(': ');
    } else if (rawTitle) {
      title = rawTitle;
    }
  }

  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (h1Match) {
    const h1Text = decodeAllHtmlEntities(h1Match[1]).replace(/\s+/g, ' ').trim();
    if (h1Text && h1Text.length > 2 && h1Text.length < 160) {
      title = h1Text;
    }
  }

  const authorMeta = html.match(/<meta[^>]+name=["']author["'][^>]+content=["']([^"']+)["']/i);
  if (authorMeta && authorMeta[1].trim()) {
    author = authorMeta[1].trim();
  } else {
    const h2Match = html.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i);
    if (h2Match) {
      const h2Text = decodeAllHtmlEntities(h2Match[1]).replace(/\s+/g, ' ').trim();
      if (h2Text && h2Text.length < 80) {
        author = h2Text;
      }
    }
  }

  const yearMatch = html.match(/\b(1[789]\d{2}|20[0-2]\d)\b/);
  if (yearMatch) {
    year = yearMatch[1];
  }

  return { title, author, year };
}

function extractChapterLinks(indexHtml, rawUrl) {
  const baseUrl = rawUrl.substring(0, rawUrl.lastIndexOf('/') + 1);
  const linkRegex = /<a[^>]+href=["']([^"'#]+)(?:#([^"']+))?["'][^>]*>([\s\S]*?)<\/a>/gi;
  const links = [];
  const seen = new Set();
  let match;

  while ((match = linkRegex.exec(indexHtml)) !== null) {
    const href = match[1].trim();
    const anchor = match[2] || '';
    const linkText = decodeAllHtmlEntities(match[3]).replace(/\s+/g, ' ').trim();

    if (!href || !linkText) continue;
    if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('..')) continue;
    if (!/\.(htm|html)$/i.test(href)) continue;
    if (/^(index|contents|home|back|next|prev|previous|top)$/i.test(linkText)) continue;

    const fullUrl = new URL(href, baseUrl).href;
    const key = `${fullUrl}#${anchor}`;
    if (seen.has(key)) continue;
    seen.add(key);

    links.push({ title: linkText, url: fullUrl, anchor });
  }

  return links;
}

async function main() {
  const args = process.argv.slice(2);
  const bookId = args[0];
  const rawUrl = args[1];
  const ideology = args[2] || 'Other Ideology';

  if (!bookId || !rawUrl) {
    console.error('Usage: node tools/import-critique.js <book-id> <marxists-org-url> [ideology]');
    process.exit(1);
  }

  console.log(`=== Starting Critique Reference Importer for ID: "${bookId}" ===`);
  console.log(`Source URL: ${rawUrl}`);
  console.log(`Ideology Category: ${ideology}`);

  const html = await fetchPage(rawUrl);
  const { title, author, year } = extractTitleAndAuthor(html, bookId);
  const bookDir = path.join(workspaceRoot, 'public', 'data', 'critique', bookId);
  fs.mkdirSync(bookDir, { recursive: true });

  const isIndexPage = /index\.htm/i.test(rawUrl) || rawUrl.endsWith('/');
  const chapterLinks = isIndexPage ? extractChapterLinks(html, rawUrl) : [];

  const chaptersToSave = [];
  let totalWordCount = 0;

  if (chapterLinks.length > 0) {
    for (let i = 0; i < chapterLinks.length; i++) {
      const ch = chapterLinks[i];
      try {
        const chHtml = await fetchPage(ch.url);
        const text = cleanHtml(chHtml);
        chaptersToSave.push({ title: ch.title, text });
      } catch (err) {
        console.warn(`Skipping chapter "${ch.title}": ${err.message}`);
      }
    }
  }

  if (chaptersToSave.length === 0) {
    chaptersToSave.push({ title, text: cleanHtml(html) });
  }

  const finalChapters = [];
  for (let i = 0; i < chaptersToSave.length; i++) {
    const ch = chaptersToSave[i];
    const chapIndex = i + 1;
    const chapDirName = `chapter${chapIndex}`;
    const chapDirPath = path.join(bookDir, chapDirName);
    fs.mkdirSync(chapDirPath, { recursive: true });

    const words = ch.text.split(/\s+/).filter(Boolean);
    totalWordCount += words.length;

    const txtFileRelative = `${chapDirName}/chapter${chapIndex}.txt`;
    const annFileRelative = `${chapDirName}/chapter${chapIndex}-annotations.json`;
    const sumFileRelative = `${chapDirName}/chapter${chapIndex}-summary.txt`;

    fs.writeFileSync(path.join(bookDir, txtFileRelative), ch.text, 'utf8');
    fs.writeFileSync(path.join(bookDir, annFileRelative), '[]', 'utf8');
    fs.writeFileSync(
      path.join(bookDir, sumFileRelative),
      `A critical Marxist-Leninist reading summary of "${ch.title}" by ${author}, examining its class standpoint, theoretical claims, and points of divergence from scientific socialism.`,
      'utf8'
    );

    const chapId =
      ch.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') || `chapter-${chapIndex}`;

    finalChapters.push({
      id: chapId,
      title: ch.title,
      textFile: txtFileRelative,
      annotationFile: annFileRelative,
      summaryFile: sumFileRelative,
    });
    console.log(`Saved Critique Chapter ${chapIndex}: "${ch.title}" (${words.length} words)`);
  }

  const readingTimeMinutes = Math.max(1, Math.ceil(totalWordCount / 200));
  const readingTime =
    readingTimeMinutes > 60
      ? `${(readingTimeMinutes / 60).toFixed(1)} hours`
      : `${readingTimeMinutes} mins`;

  const summaryJson = {
    id: bookId,
    title,
    author,
    year,
    difficulty: 'Medium',
    readingTime,
    coverGradient: gradients[Math.floor(Math.random() * gradients.length)],
    marxistsOrgUrl: rawUrl,
    isCritique: true,
    ideology,
    subject: ideology,
    tags: ['Critique', ideology],
    context: `Written in ${year} by ${author}, this reference text is studied in the Critique section from a Marxist-Leninist standpoint to examine ${ideology.toLowerCase()} arguments in their historical context.`,
    relatesToToday: `Helps readers identify how ${ideology.toLowerCase()} frameworks misread the state, class power, and political economy compared with historical materialism.`,
    keyTakeaways: [
      `Examines the core claims of ${author} from a Marxist-Leninist class perspective.`,
      `Identifies idealist or non-materialist assumptions about the state, property, and revolution.`,
      `Connects the text to classical Marxist critiques by Marx, Engels, and Lenin.`,
    ],
    chapters: finalChapters,
  };

  fs.writeFileSync(path.join(bookDir, 'summary.json'), JSON.stringify(summaryJson, null, 2), 'utf8');
  console.log(`Saved critique summary.json for "${title}".`);

  syncCritiqueManifest();
  console.log(`=== Critique Importer Completed Successfully for "${title}" ===`);
}

main().catch((err) => {
  console.error('Critique import failed:', err);
  process.exit(1);
});
