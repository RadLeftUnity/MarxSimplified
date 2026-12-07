import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const workspaceRoot = path.join(__dirname, '..');
const distDir = path.join(workspaceRoot, 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');
const manifestPath = path.join(distDir, 'data', 'manifest.json');
const topicsIndexPath = path.join(distDir, 'data', 'topics-index.json');
const booksDistDir = path.join(distDir, 'data', 'books');
const historyDir = path.join(workspaceRoot, 'src', 'data', 'history', 'countries');
const glossaryDir = path.join(workspaceRoot, 'src', 'data', 'glossary');

function loadCountryData(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const match = content.match(/export const \w+: CountryData = (\{[\s\S]*\});?\s*$/);
  if (!match) return null;
  try {
    const jsObjStr = match[1];
    const evalFn = new Function(`return ${jsObjStr}`);
    return evalFn();
  } catch (e) {
    return null;
  }
}

function getSlug(term) {
  return term.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function cleanPreviewText(rawText, maxLength = 240) {
  if (!rawText) return '';
  const cleaned = String(rawText)
    .replace(/\*\*|__|`/g, '')
    .replace(/\*([^\*]+)\*/g, '$1')
    .replace(/\[(\d+)\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (cleaned.length <= maxLength) return cleaned;
  const sliced = cleaned.slice(0, maxLength - 3);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced}...`;
}

function escapeHtmlAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function readChapterPreview(bookDir, chapter) {
  if (chapter.summaryFile) {
    const sumPath = path.join(bookDir, chapter.summaryFile);
    if (fs.existsSync(sumPath)) {
      const txt = fs.readFileSync(sumPath, 'utf8').trim();
      if (txt) return cleanPreviewText(txt, 240);
    }
  }

  if (chapter.annotationFile) {
    const annPath = path.join(bookDir, chapter.annotationFile);
    if (fs.existsSync(annPath)) {
      try {
        const anns = JSON.parse(fs.readFileSync(annPath, 'utf8'));
        const list = Array.isArray(anns) ? anns : anns.annotations || [];
        if (list.length > 0) {
          const first = list[0];
          const preview = first.summary || first.explanation || first.targetText || '';
          if (preview) return cleanPreviewText(preview, 240);
        }
      } catch {}
    }
  }

  if (chapter.textFile) {
    const txtPath = path.join(bookDir, chapter.textFile);
    if (fs.existsSync(txtPath)) {
      const raw = fs.readFileSync(txtPath, 'utf8').trim();
      if (raw) return cleanPreviewText(raw, 240);
    }
  }

  return '';
}

function prerenderPage(routePath, title, description, imagePath) {
  if (!fs.existsSync(indexHtmlPath)) return;
  const template = fs.readFileSync(indexHtmlPath, 'utf8');

  const safeTitle = escapeHtmlAttr(`${title} | Marx Simplified`);
  const safeDesc = escapeHtmlAttr(cleanPreviewText(description, 260));
  const fullImage = imagePath.startsWith('http')
    ? imagePath
    : `https://marxsimplified.onrender.com${imagePath.startsWith('/') ? '' : '/'}${imagePath}`;
  const fullUrl = `https://marxsimplified.onrender.com/${routePath}`;

  let html = template;
  html = html.replace(/<title>.*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${safeTitle}" />`);
  html = html.replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${safeDesc}" />`);
  html = html.replace(/<meta property="og:image" content=".*?" \/>/, `<meta property="og:image" content="${fullImage}" />`);
  html = html.replace(/<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${fullUrl}" />`);
  html = html.replace(/<meta name="twitter:title" content=".*?" \/>/, `<meta name="twitter:title" content="${safeTitle}" />`);
  html = html.replace(/<meta name="twitter:description" content=".*?" \/>/, `<meta name="twitter:description" content="${safeDesc}" />`);
  html = html.replace(/<meta name="twitter:image" content=".*?" \/>/, `<meta name="twitter:image" content="${fullImage}" />`);

  const targetDir = path.join(distDir, routePath);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html);

  // Also write routePath.html for static servers that map /path to /path.html
  const filePath = path.join(distDir, `${routePath}.html`);
  const fileDir = path.dirname(filePath);
  fs.mkdirSync(fileDir, { recursive: true });
  fs.writeFileSync(filePath, html);
}

function run() {
  if (!fs.existsSync(distDir)) {
    console.log('Skipping prerender: dist/ directory not found. Run vite build first.');
    return;
  }

  // Create 404.html fallback for SPA client-side routing on Render
  if (fs.existsSync(indexHtmlPath)) {
    fs.copyFileSync(indexHtmlPath, path.join(distDir, '404.html'));
  }

  console.log('=== Pre-rendering Static OG HTML Meta Pages for Render Static Site ===');

  // 1. Pre-render Book, Chapter, and Simplified Pages
  if (fs.existsSync(manifestPath)) {
    try {
      const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      let chapterCount = 0;

      for (const book of manifest.books || []) {
        const bookDir = path.join(booksDistDir, book.id);
        const summaryPath = path.join(bookDir, 'summary.json');
        let summary = null;
        if (fs.existsSync(summaryPath)) {
          try {
            summary = JSON.parse(fs.readFileSync(summaryPath, 'utf8'));
          } catch {}
        }

        const title = summary?.title || book.title;
        const desc =
          summary?.context ||
          book.shortDescription ||
          `Study ${title} by ${book.author} on Marx Simplified.`;
        const img = '/og/main.png';

        prerenderPage(`books/${book.id}`, title, desc, img);
        prerenderPage(
          `books/${book.id}/simplified`,
          `${title} (Simplified Summary)`,
          summary?.relatesToToday || desc,
          img
        );

        if (summary && Array.isArray(summary.chapters)) {
          for (const chapter of summary.chapters) {
            const chapterPreview =
              readChapterPreview(bookDir, chapter) ||
              `Read and explore annotations for ${chapter.title} in ${title} by ${book.author}.`;
            prerenderPage(
              `books/${book.id}/${chapter.id}`,
              `${chapter.title} : ${title}`,
              chapterPreview,
              img
            );
            prerenderPage(
              `books/${book.id}/simplified/${chapter.id}`,
              `${chapter.title} (Simplified) : ${title}`,
              chapterPreview,
              img
            );
            chapterCount++;
          }
        }
      }
      console.log(`✓ Pre-rendered static OG meta tags for ${manifest.books.length} books and ${chapterCount} chapters.`);
    } catch (e) {}
  }

  // 2. Pre-render History Country Pages
  if (fs.existsSync(historyDir)) {
    const files = fs.readdirSync(historyDir).filter((f) => f.endsWith('.ts') && !f.startsWith('_'));
    let hCount = 0;
    for (const file of files) {
      const country = loadCountryData(path.join(historyDir, file));
      if (country) {
        const title = `${country.shortName || country.name} : Revolutionary History`;
        const firstPara = country.overviewText
          ? country.overviewText.split(/\n\s*\n/)[0]
          : `Explore the historical overview, social metrics, and economic transformation of ${country.shortName || country.name}.`;
        const img = country.coverImage || '/og/main.png';

        prerenderPage(`history/${country.id}`, title, firstPara, img);
        hCount++;
      }
    }
    console.log(`✓ Pre-rendered static OG meta tags for ${hCount} history countries.`);
  }

  // 3. Pre-render Glossary Term Pages
  if (fs.existsSync(glossaryDir)) {
    const files = fs.readdirSync(glossaryDir).filter(
      (f) => f.endsWith('.ts') && f !== 'types.ts' && f !== 'index.ts' && f !== 'index.tsx'
    );
    let gCount = 0;
    for (const file of files) {
      const filePath = path.join(glossaryDir, file);
      const content = fs.readFileSync(filePath, 'utf8');
      const jsonMatch = content.match(/export const \w+: GlossaryTerm\[\] = (\[[\s\S]*\]);?/);
      if (jsonMatch) {
        try {
          const terms = JSON.parse(jsonMatch[1]);
          for (const t of terms) {
            const slug = getSlug(t.term);
            const title = `${t.term} : Glossary`;
            const desc = t.definition || `Learn about ${t.term} on Marx Simplified.`;
            const img = '/og/main.png';

            prerenderPage(`glossary/${slug}`, title, desc, img);
            gCount++;
          }
        } catch (e) {}
      }
    }
    console.log(`✓ Pre-rendered static OG meta tags for ${gCount} glossary terms.`);
  }

  // 4. Pre-render Topic Category Pages
  if (fs.existsSync(topicsIndexPath)) {
    try {
      const topicsIndex = JSON.parse(fs.readFileSync(topicsIndexPath, 'utf8'));
      let tCount = 0;
      for (const group of topicsIndex.topics || []) {
        const slug = group.slug || getSlug(group.topic);
        const title = `${group.topic} : Theoretical Topic`;
        const firstEntry = Array.isArray(group.annotations) && group.annotations[0];
        const sampleText = firstEntry?.annotation?.summary || firstEntry?.annotation?.explanation || firstEntry?.annotation?.targetText;
        const desc = sampleText
          ? `${group.count} annotated passages including "${cleanPreviewText(sampleText, 165)}" (${firstEntry.bookTitle || 'Marxist Library'})`
          : `Explore ${group.count} curated annotated passages across Marxist foundational texts on ${group.topic}.`;
        const img = '/og/main.png';

        prerenderPage(`topics/${slug}`, title, desc, img);
        tCount++;
      }
      console.log(`✓ Pre-rendered static OG meta tags for ${tCount} topic categories.`);
    } catch (e) {}
  }

  // 5. Pre-render FAQ Pages
  const faqDirPath = path.join(workspaceRoot, 'src', 'data', 'faq');
  if (fs.existsSync(faqDirPath)) {
    try {
      prerenderPage(
        'faq',
        'Frequently Asked Questions: Marxist Theory and Answers',
        'Rigorous, theory-grounded answers to common questions and anti-communist misconceptions connected directly to original Marxist texts.',
        '/og/main.png'
      );

      const faqFiles = fs
        .readdirSync(faqDirPath)
        .filter((f) => f.endsWith('.ts') && f !== 'types.ts' && f !== 'faqData.ts');
      let fCount = 0;
      for (const file of faqFiles) {
        const content = fs.readFileSync(path.join(faqDirPath, file), 'utf8');
        const eqIdx = content.indexOf('FAQItem[] = ');
        if (eqIdx === -1) continue;
        const arrayStart = content.indexOf('[', eqIdx + 'FAQItem[] = '.length);
        const arrayEnd = content.lastIndexOf(']');
        if (arrayStart === -1 || arrayEnd === -1) continue;
        const items = JSON.parse(content.slice(arrayStart, arrayEnd + 1));
        for (const item of items) {
          prerenderPage(
            `faq/${item.id}`,
            `${item.question} : Marxist FAQ`,
            item.shortAnswer || 'Marxist theoretical answer and original library references on Marx Simplified.',
            '/og/main.png'
          );
          fCount++;
        }
      }
      console.log(`✓ Pre-rendered static OG meta tags for ${fCount} FAQ entries.`);
    } catch (e) {}
  }

  console.log('✓ All static OG meta HTML pages generated in dist/!\n');
}

run();
