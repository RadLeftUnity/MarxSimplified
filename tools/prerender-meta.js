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
const faqDirPath = path.join(workspaceRoot, 'src', 'data', 'faq');

const SITE_URL = (process.env.SITE_URL || 'https://marxsimplified.onrender.com').replace(/\/+$/, '');

const LEARN_GUIDES = [
  {
    id: 'dialectical-materialism',
    title: 'Dialectical Materialism',
    description:
      'Interactive chart of the Three Laws of Materialist Dialectics, covering Unity of Opposites, Quantity into Quality, and Negation of the Negation.',
  },
  {
    id: 'contradictions',
    title: 'Types of Contradictions',
    description:
      'Interactive 10-node flowchart exploring Principal, Secondary, Antagonistic, and Non-Antagonistic contradictions in Marxist philosophy.',
  },
  {
    id: 'historical-materialism',
    title: 'Historical Materialism',
    description:
      'Visual guide to how the Economic Base and Superstructure interact to shape historical eras and social transformation.',
  },
  {
    id: 'capital-and-surplus-value',
    title: 'Capital and Surplus Value',
    description:
      'Interactive calculator for Constant Capital, Variable Capital, Surplus Value, and the Rate of Exploitation.',
  },
  {
    id: 'class-analysis',
    title: 'Class Analysis Quiz',
    description:
      'Interactive quiz identifying Bourgeoisie, Petty Bourgeoisie, Proletariat, and Lumpenproletariat positions based on relation to production.',
  },
];

function loadCountryData(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const match = content.match(/export const \w+: CountryData = (\{[\s\S]*\});?\s*$/);
  if (!match) return null;
  try {
    const jsObjStr = match[1];
    const evalFn = new Function(`return ${jsObjStr}`);
    return evalFn();
  } catch {
    return null;
  }
}

function getSlug(term) {
  return String(term || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function cleanPreviewText(rawText, maxLength = 240) {
  if (!rawText) return '';
  const cleaned = String(rawText)
    .replace(/\*\*|__|`/g, '')
    .replace(/\*([^\*]+)\*/g, '$1')
    .replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1')
    .replace(/\[(\d+)\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (cleaned.length <= maxLength) return cleaned;
  const sliced = cleaned.slice(0, maxLength - 3);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced}...`;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildNavHtml() {
  return `<nav aria-label="Site sections">
    <a href="/">Library</a> |
    <a href="/authors">Authors</a> |
    <a href="/topics">Topics</a> |
    <a href="/learn">Learn</a> |
    <a href="/history">History</a> |
    <a href="/glossary">Glossary</a> |
    <a href="/faq">FAQ</a> |
    <a href="/citations">Citations</a> |
    <a href="/search">Search</a>
  </nav>`;
}

function buildPreviewShell(heading, subtitle, paragraphs = [], extraHtml = '') {
  const safeHeading = escapeHtml(heading);
  const safeSub = subtitle ? `<p><strong>${escapeHtml(subtitle)}</strong></p>` : '';
  const bodyParas = paragraphs
    .filter(Boolean)
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join('\n      ');

  return `<div id="root"><main class="seo-prerender-preview" style="max-width:860px;margin:2rem auto;padding:0 1.25rem;font-family:system-ui,sans-serif;line-height:1.65">
      ${buildNavHtml()}
      <article>
        <h1>${safeHeading}</h1>
        ${safeSub}
        ${bodyParas}
        ${extraHtml}
      </article>
    </main></div>`;
}

function readChapterDetails(bookDir, chapter) {
  let summaryText = '';
  if (chapter.summaryFile) {
    const sumPath = path.join(bookDir, chapter.summaryFile);
    if (fs.existsSync(sumPath)) {
      summaryText = fs.readFileSync(sumPath, 'utf8').trim();
    }
  }

  let annotations = [];
  if (chapter.annotationFile) {
    const annPath = path.join(bookDir, chapter.annotationFile);
    if (fs.existsSync(annPath)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(annPath, 'utf8'));
        annotations = Array.isArray(parsed) ? parsed : parsed.annotations || [];
      } catch {}
    }
  }

  let excerptText = '';
  if (chapter.textFile) {
    const txtPath = path.join(bookDir, chapter.textFile);
    if (fs.existsSync(txtPath)) {
      excerptText = fs.readFileSync(txtPath, 'utf8').trim();
    }
  }

  const metaPreview =
    cleanPreviewText(summaryText, 240) ||
    cleanPreviewText(
      annotations[0]?.summary || annotations[0]?.explanation || annotations[0]?.targetText || '',
      240
    ) ||
    cleanPreviewText(excerptText, 240);

  return {
    summaryText,
    annotations,
    excerptText: cleanPreviewText(excerptText, 900),
    metaPreview,
  };
}

function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

function buildHtmlDocument(template, options) {
  const {
    routePath,
    title,
    description,
    imagePath = '/og/main.png',
    ogType = 'website',
    jsonLd = null,
    previewHtml = '',
  } = options;

  const normalizedRoute = routePath ? `/${routePath.replace(/^\/+/, '')}` : '/';
  const fullUrl = `${SITE_URL}${normalizedRoute === '/' ? '/' : normalizedRoute}`;
  const fullImage = imagePath.startsWith('http')
    ? imagePath
    : `${SITE_URL}${imagePath.startsWith('/') ? '' : '/'}${imagePath}`;

  const safeTitle = escapeHtml(
    title.includes('Marx Simplified') ? title : `${title} | Marx Simplified`
  );
  const safeDesc = escapeHtml(cleanPreviewText(description, 260));

  let html = template;
  html = html.replace(/<title>.*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta name="description" content=".*?" \/>/,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<link rel="canonical" href=".*?" \/>/,
    `<link rel="canonical" href="${escapeHtml(fullUrl)}" />`
  );
  html = html.replace(
    /<meta property="og:type" content=".*?" \/>/,
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`
  );
  html = html.replace(
    /<meta property="og:url" content=".*?" \/>/,
    `<meta property="og:url" content="${escapeHtml(fullUrl)}" />`
  );
  html = html.replace(
    /<meta property="og:title" content=".*?" \/>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta property="og:description" content=".*?" \/>/,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta property="og:image" content=".*?" \/>/,
    `<meta property="og:image" content="${escapeHtml(fullImage)}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content=".*?" \/>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content=".*?" \/>/,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta name="twitter:image" content=".*?" \/>/,
    `<meta name="twitter:image" content="${escapeHtml(fullImage)}" />`
  );

  if (jsonLd) {
    const ldBlocks = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
    const ldScripts = ldBlocks
      .map(
        (block) =>
          `<script type="application/ld+json">${JSON.stringify(block).replace(/</g, '\\u003c')}</script>`
      )
      .join('\n    ');
    html = html.replace('</head>', `    ${ldScripts}\n  </head>`);
  }

  if (previewHtml) {
    html = html.replace('<div id="root"></div>', previewHtml);
  }

  return { html, fullUrl };
}

function writePrerenderedFiles(template, sitemapEntries, options) {
  const { routePath, priority = '0.6', changefreq = 'monthly', includeInSitemap = true } = options;
  const { html, fullUrl } = buildHtmlDocument(template, options);

  const cleanRoute = routePath.replace(/^\/+/, '').replace(/\/+$/, '');
  if (!cleanRoute) {
    fs.writeFileSync(indexHtmlPath, html);
  } else {
    const targetDir = path.join(distDir, cleanRoute);
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), html);

    const filePath = path.join(distDir, `${cleanRoute}.html`);
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, html);
  }

  if (includeInSitemap) {
    sitemapEntries.push({ loc: fullUrl, priority, changefreq });
  }
}

function writeSitemap(sitemapEntries) {
  const seen = new Set();
  const unique = [];
  for (const entry of sitemapEntries) {
    if (seen.has(entry.loc)) continue;
    seen.add(entry.loc);
    unique.push(entry);
  }

  const lastmod = new Date().toISOString().split('T')[0];
  const urlXml = unique
    .map(
      (u) => `  <url>
    <loc>${escapeHtml(u.loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlXml}
</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml);
  return unique.length;
}

function run() {
  if (!fs.existsSync(distDir) || !fs.existsSync(indexHtmlPath)) {
    console.log('Skipping prerender: dist/ or dist/index.html not found. Run vite build first.');
    return;
  }

  const baseTemplate = fs.readFileSync(indexHtmlPath, 'utf8');

  // Preserve lightweight 404.html fallback for unknown SPA client-side routes
  fs.writeFileSync(path.join(distDir, '404.html'), baseTemplate);

  console.log('=== Pre-rendering SEO HTML Content Previews, JSON-LD, and Sitemap ===');

  const sitemapEntries = [];
  const manifest = fs.existsSync(manifestPath)
    ? JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
    : { books: [] };
  const books = manifest.books || [];

  // 0. Home / Root page
  const bookLinksHtml = books.length
    ? `<section><h2>Library Catalog</h2><ul>${books
        .map(
          (b) =>
            `<li><a href="/books/${escapeHtml(b.id)}">${escapeHtml(b.title)}</a> by ${escapeHtml(b.author || 'Classical Marxist')}</li>`
        )
        .join('')}</ul></section>`
    : '';

  writePrerenderedFiles(baseTemplate, sitemapEntries, {
    routePath: '',
    title: 'Marx Simplified - Accessible Marxist Theory Reader',
    description:
      'Study classic Marxist theory books with paragraph-by-paragraph annotations, historical context guides, interactive learning tools, and simplified summaries.',
    priority: '1.0',
    changefreq: 'weekly',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Marx Simplified',
        url: `${SITE_URL}/`,
        description:
          'Study classic Marxist theory books with modern annotations, historical context guides, and simplified summaries.',
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_URL}/search?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
    ],
    previewHtml: buildPreviewShell(
      'Marx Simplified',
      'Accessible Marxist Theory Reader and Study Library',
      [
        'Read foundational works by Karl Marx, Friedrich Engels, V.I. Lenin, Rosa Luxemburg, Mao Zedong, Kwame Nkrumah, Clara Zetkin, and Nikolai Bukharin with plain-language annotations, chapter summaries, and historical context.',
      ],
      bookLinksHtml
    ),
  });

  // Top-level index pages
  writePrerenderedFiles(baseTemplate, sitemapEntries, {
    routePath: 'books',
    title: 'Marxist Theory Library',
    description: `Browse ${books.length} annotated Marxist classics with chapter summaries and historical guides.`,
    priority: '0.9',
    changefreq: 'weekly',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Marxist Theory Library',
      url: `${SITE_URL}/books`,
    },
    previewHtml: buildPreviewShell(
      'Marxist Theory Library',
      `${books.length} Annotated Classics`,
      ['Explore full texts, chapter summaries, and line-by-line annotations.'],
      bookLinksHtml
    ),
  });

  const uniqueAuthors = [...new Set(books.map((b) => b.author).filter(Boolean))];
  writePrerenderedFiles(baseTemplate, sitemapEntries, {
    routePath: 'authors',
    title: 'Marxist Authors and Theorists',
    description: `Explore works by ${uniqueAuthors.slice(0, 8).join(', ')} and more on Marx Simplified.`,
    priority: '0.8',
    changefreq: 'monthly',
    previewHtml: buildPreviewShell(
      'Marxist Authors and Theorists',
      `${uniqueAuthors.length} Authors in the Library`,
      [`Works by ${uniqueAuthors.join(', ')}.`],
      bookLinksHtml
    ),
  });

  writePrerenderedFiles(baseTemplate, sitemapEntries, {
    routePath: 'citations',
    title: 'Sources and Citations',
    description: 'Primary Marxist texts, historical archives, and academic references cited across Marx Simplified.',
    priority: '0.6',
    changefreq: 'monthly',
    previewHtml: buildPreviewShell(
      'Sources and Citations',
      'Primary Literature and Historical References',
      ['Browse the primary Marxist sources and historical documentation cited across FAQs and country histories.']
    ),
  });

  writePrerenderedFiles(baseTemplate, sitemapEntries, {
    routePath: 'search',
    title: 'Search the Marxist Library',
    description: 'Search across full texts, annotations, and chapter summaries in the Marx Simplified catalog.',
    includeInSitemap: false,
    previewHtml: buildPreviewShell(
      'Search Marx Simplified',
      'Full-Text, Annotation, and Summary Search',
      ['Search hundreds of chapters and annotations across classic Marxist texts.']
    ),
  });

  // 1. Pre-render Book, Chapter, and Simplified Pages
  let chapterCount = 0;
  for (const book of books) {
    const bookDir = path.join(booksDistDir, book.id);
    const summaryPath = path.join(bookDir, 'summary.json');
    let summary = null;
    if (fs.existsSync(summaryPath)) {
      try {
        summary = JSON.parse(fs.readFileSync(summaryPath, 'utf8'));
      } catch {}
    }

    const title = summary?.title || book.title;
    const author = summary?.author || book.author || 'Marxist Author';
    const desc =
      summary?.context ||
      book.shortDescription ||
      `Study ${title} by ${author} on Marx Simplified.`;
    const chapters = Array.isArray(summary?.chapters) ? summary.chapters : [];

    const chapterListHtml = chapters.length
      ? `<section><h2>Chapters</h2><ol>${chapters
          .map(
            (ch) =>
              `<li><a href="/books/${escapeHtml(book.id)}/${escapeHtml(ch.id)}">${escapeHtml(ch.title)}</a></li>`
          )
          .join('')}</ol></section>`
      : '';

    const takeawaysHtml =
      Array.isArray(summary?.keyTakeaways) && summary.keyTakeaways.length
        ? `<section><h2>Key Takeaways</h2><ul>${summary.keyTakeaways
            .map((t) => `<li>${escapeHtml(t)}</li>`)
            .join('')}</ul></section>`
        : '';

    writePrerenderedFiles(baseTemplate, sitemapEntries, {
      routePath: `books/${book.id}`,
      title: `${title} by ${author}`,
      description: desc,
      ogType: 'book',
      priority: '0.85',
      changefreq: 'monthly',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Book',
          name: title,
          author: { '@type': 'Person', name: author },
          description: cleanPreviewText(desc, 300),
          url: `${SITE_URL}/books/${book.id}`,
        },
        breadcrumbJsonLd([
          { name: 'Library', path: '/' },
          { name: title, path: `/books/${book.id}` },
        ]),
      ],
      previewHtml: buildPreviewShell(
        title,
        `By ${author}`,
        [summary?.context, summary?.relatesToToday],
        `${takeawaysHtml}${chapterListHtml}`
      ),
    });

    writePrerenderedFiles(baseTemplate, sitemapEntries, {
      routePath: `books/${book.id}/simplified`,
      title: `${title} (Simplified Summary)`,
      description: summary?.relatesToToday || desc,
      ogType: 'article',
      priority: '0.75',
      changefreq: 'monthly',
      previewHtml: buildPreviewShell(
        `${title} (Simplified Summary)`,
        `By ${author}`,
        [summary?.relatesToToday || desc],
        chapterListHtml
      ),
    });

    for (const chapter of chapters) {
      const details = readChapterDetails(bookDir, chapter);
      const chapterPreview =
        details.metaPreview ||
        `Read and explore annotations for ${chapter.title} in ${title} by ${author}.`;

      const annotationsPreviewHtml = details.annotations.length
        ? `<section><h2>Key Annotations</h2><ul>${details.annotations
            .slice(0, 6)
            .map(
              (a) =>
                `<li>${escapeHtml(cleanPreviewText(a.summary || a.explanation || '', 260))}</li>`
            )
            .join('')}</ul></section>`
        : '';

      const bookBackLink = `<p><a href="/books/${escapeHtml(book.id)}">Back to ${escapeHtml(title)}</a></p>`;

      writePrerenderedFiles(baseTemplate, sitemapEntries, {
        routePath: `books/${book.id}/${chapter.id}`,
        title: `${chapter.title} - ${title}`,
        description: chapterPreview,
        ogType: 'article',
        priority: '0.7',
        changefreq: 'monthly',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: `${chapter.title} (${title})`,
            author: { '@type': 'Person', name: author },
            description: cleanPreviewText(chapterPreview, 260),
            isPartOf: { '@type': 'Book', name: title },
            url: `${SITE_URL}/books/${book.id}/${chapter.id}`,
          },
          breadcrumbJsonLd([
            { name: 'Library', path: '/' },
            { name: title, path: `/books/${book.id}` },
            { name: chapter.title, path: `/books/${book.id}/${chapter.id}` },
          ]),
        ],
        previewHtml: buildPreviewShell(
          chapter.title,
          `${title} by ${author}`,
          [details.summaryText, details.excerptText],
          `${annotationsPreviewHtml}${bookBackLink}`
        ),
      });

      writePrerenderedFiles(baseTemplate, sitemapEntries, {
        routePath: `books/${book.id}/simplified/${chapter.id}`,
        title: `${chapter.title} (Simplified) - ${title}`,
        description: chapterPreview,
        ogType: 'article',
        priority: '0.6',
        changefreq: 'monthly',
        previewHtml: buildPreviewShell(
          `${chapter.title} (Simplified)`,
          `${title} by ${author}`,
          [details.summaryText || chapterPreview],
          `${annotationsPreviewHtml}${bookBackLink}`
        ),
      });

      chapterCount++;
    }
  }
  console.log(`✓ Pre-rendered ${books.length} books and ${chapterCount} chapters.`);

  // 1b. Pre-render Critique and Reference Works
  const critiqueManifestPath = path.join(distDir, 'data', 'critique-manifest.json');
  const critiqueDistDir = path.join(distDir, 'data', 'critique');
  const critiqueManifest = fs.existsSync(critiqueManifestPath)
    ? JSON.parse(fs.readFileSync(critiqueManifestPath, 'utf8'))
    : { books: [] };
  const critiqueBooks = critiqueManifest.books || [];

  const critiqueListHtml = critiqueBooks.length
    ? `<ul>${critiqueBooks
        .map(
          (b) =>
            `<li><a href="/critique/${escapeHtml(b.id)}">${escapeHtml(b.title)}</a> by ${escapeHtml(b.author || 'Unknown')}</li>`
        )
        .join('')}</ul>`
    : '';

  writePrerenderedFiles(baseTemplate, sitemapEntries, {
    routePath: 'critique',
    title: 'Critique and Reference Texts',
    description:
      'Examine non-Marxist, anarchist, revisionist, postmodernist, and bourgeois texts annotated from a Marxist-Leninist standpoint.',
    priority: '0.8',
    changefreq: 'weekly',
    previewHtml: buildPreviewShell(
      'Ideological Critique and Reference Archive',
      `${critiqueBooks.length} Reference Works`,
      [
        'Study non-Marxist, anarchist, revisionist, and bourgeois texts alongside Marxist-Leninist annotations explaining class assumptions and historical refutations.',
      ],
      critiqueListHtml
    ),
  });

  let critiqueChapterCount = 0;
  for (const book of critiqueBooks) {
    const bookDir = path.join(critiqueDistDir, book.id);
    const summaryPath = path.join(bookDir, 'summary.json');
    let summary = null;
    if (fs.existsSync(summaryPath)) {
      try {
        summary = JSON.parse(fs.readFileSync(summaryPath, 'utf8'));
      } catch {}
    }
    const title = summary?.title || book.title;
    const author = summary?.author || book.author || 'Unknown';
    const desc = summary?.context || book.shortDescription || `Critical Marxist-Leninist study of ${title} by ${author}.`;
    const chapters = Array.isArray(summary?.chapters) ? summary.chapters : [];

    writePrerenderedFiles(baseTemplate, sitemapEntries, {
      routePath: `critique/${book.id}`,
      title: `${title} by ${author} - Critique`,
      description: desc,
      ogType: 'book',
      priority: '0.75',
      changefreq: 'monthly',
      previewHtml: buildPreviewShell(
        title,
        `By ${author} (Critique Archive)`,
        [summary?.context, summary?.relatesToToday],
        chapters.length
          ? `<ol>${chapters
              .map(
                (ch) =>
                  `<li><a href="/critique/${escapeHtml(book.id)}/${escapeHtml(ch.id)}">${escapeHtml(ch.title)}</a></li>`
              )
              .join('')}</ol>`
          : ''
      ),
    });

    for (const chapter of chapters) {
      const details = readChapterDetails(bookDir, chapter);
      const chapterPreview = details.metaPreview || desc;
      writePrerenderedFiles(baseTemplate, sitemapEntries, {
        routePath: `critique/${book.id}/${chapter.id}`,
        title: `${chapter.title} - ${title} (Critique)`,
        description: chapterPreview,
        ogType: 'article',
        priority: '0.65',
        changefreq: 'monthly',
        previewHtml: buildPreviewShell(
          chapter.title,
          `${title} by ${author}`,
          [details.summaryText, details.excerptText],
          `<p><a href="/critique/${escapeHtml(book.id)}">Back to ${escapeHtml(title)}</a></p>`
        ),
      });
      critiqueChapterCount++;
    }
  }
  console.log(`✓ Pre-rendered ${critiqueBooks.length} critique works and ${critiqueChapterCount} chapters.`);

  // 2. Pre-render History Country Pages
  if (fs.existsSync(historyDir)) {
    const files = fs.readdirSync(historyDir).filter((f) => f.endsWith('.ts') && !f.startsWith('_'));
    const countryLinks = [];
    for (const file of files) {
      const country = loadCountryData(path.join(historyDir, file));
      if (!country) continue;
      const name = country.shortName || country.name;
      const title = `${name} Revolutionary History`;
      const paras = country.overviewText
        ? country.overviewText.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
        : [`Explore the historical overview, social metrics, and economic transformation of ${name}.`];
      const img = country.coverImage || '/og/main.png';

      countryLinks.push({ id: country.id, name });

      writePrerenderedFiles(baseTemplate, sitemapEntries, {
        routePath: `history/${country.id}`,
        title,
        description: paras[0],
        imagePath: img,
        ogType: 'article',
        priority: '0.75',
        changefreq: 'monthly',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: title,
            description: cleanPreviewText(paras[0], 260),
            url: `${SITE_URL}/history/${country.id}`,
          },
          breadcrumbJsonLd([
            { name: 'History', path: '/history' },
            { name, path: `/history/${country.id}` },
          ]),
        ],
        previewHtml: buildPreviewShell(
          title,
          country.period || 'Historical Materialist Country Study',
          paras.slice(0, 4),
          `<p><a href="/history">All Country Histories</a></p>`
        ),
      });
    }

    writePrerenderedFiles(baseTemplate, sitemapEntries, {
      routePath: 'history',
      title: 'World Revolutionary History and Imperialism Map',
      description: `Explore ${countryLinks.length} country histories, socialist experiments, and anti-imperialist struggles on Marx Simplified.`,
      priority: '0.85',
      changefreq: 'weekly',
      previewHtml: buildPreviewShell(
        'World Revolutionary History and Imperialism',
        `${countryLinks.length} Country Studies`,
        ['Explore materialist country histories, timelines, and imperialism relationships across the globe.'],
        `<ul>${countryLinks
          .map((c) => `<li><a href="/history/${escapeHtml(c.id)}">${escapeHtml(c.name)}</a></li>`)
          .join('')}</ul>`
      ),
    });
    console.log(`✓ Pre-rendered ${countryLinks.length} history countries.`);
  }

  // 3. Pre-render Glossary Term Pages
  if (fs.existsSync(glossaryDir)) {
    const files = fs
      .readdirSync(glossaryDir)
      .filter((f) => f.endsWith('.ts') && f !== 'types.ts' && f !== 'index.ts' && f !== 'index.tsx');
    const glossaryLinks = [];
    for (const file of files) {
      const content = fs.readFileSync(path.join(glossaryDir, file), 'utf8');
      const jsonMatch = content.match(/export const \w+: GlossaryTerm\[\] = (\[[\s\S]*\]);?/);
      if (!jsonMatch) continue;
      try {
        const terms = JSON.parse(jsonMatch[1]);
        for (const t of terms) {
          const slug = getSlug(t.term);
          const desc = t.definition || `Learn about ${t.term} on Marx Simplified.`;
          glossaryLinks.push({ slug, term: t.term });

          writePrerenderedFiles(baseTemplate, sitemapEntries, {
            routePath: `glossary/${slug}`,
            title: `${t.term} - Marxist Glossary`,
            description: desc,
            ogType: 'article',
            priority: '0.7',
            changefreq: 'monthly',
            jsonLd: {
              '@context': 'https://schema.org',
              '@type': 'DefinedTerm',
              name: t.term,
              description: cleanPreviewText(desc, 300),
              inDefinedTermSet: `${SITE_URL}/glossary`,
              url: `${SITE_URL}/glossary/${slug}`,
            },
            previewHtml: buildPreviewShell(
              t.term,
              t.category || 'Marxist Glossary',
              [
                t.definition,
                t.misconception ? `Common misconception: ${t.misconception}` : '',
                t.example ? `Example: ${t.example}` : '',
              ],
              `<p><a href="/glossary">Browse Full Glossary</a></p>`
            ),
          });
        }
      } catch {}
    }

    writePrerenderedFiles(baseTemplate, sitemapEntries, {
      routePath: 'glossary',
      title: 'Marxist Theory Glossary',
      description: `Clear definitions of ${glossaryLinks.length} Marxist, economic, philosophical, and historical terms.`,
      priority: '0.85',
      changefreq: 'weekly',
      previewHtml: buildPreviewShell(
        'Marxist Theory Glossary',
        `${glossaryLinks.length} Defined Terms`,
        ['Search and study key terminology in Marxist political economy, philosophy, and history.'],
        `<ul>${glossaryLinks
          .slice(0, 60)
          .map((g) => `<li><a href="/glossary/${escapeHtml(g.slug)}">${escapeHtml(g.term)}</a></li>`)
          .join('')}</ul>`
      ),
    });
    console.log(`✓ Pre-rendered ${glossaryLinks.length} glossary terms.`);
  }

  // 4. Pre-render Topic Category Pages
  if (fs.existsSync(topicsIndexPath)) {
    try {
      const topicsIndex = JSON.parse(fs.readFileSync(topicsIndexPath, 'utf8'));
      const topicLinks = [];
      for (const group of topicsIndex.topics || []) {
        const slug = group.slug || getSlug(group.topic);
        const firstEntry = Array.isArray(group.annotations) && group.annotations[0];
        const sampleText =
          firstEntry?.annotation?.summary ||
          firstEntry?.annotation?.explanation ||
          firstEntry?.annotation?.targetText;
        const desc = sampleText
          ? `${group.count} annotated passages including "${cleanPreviewText(sampleText, 165)}" (${firstEntry.bookTitle || 'Marxist Library'})`
          : `Explore ${group.count} curated annotated passages across Marxist foundational texts on ${group.topic}.`;

        topicLinks.push({ slug, topic: group.topic, count: group.count });

        const sampleListHtml = Array.isArray(group.annotations)
          ? `<ul>${group.annotations
              .slice(0, 6)
              .map((entry) => {
                const text = cleanPreviewText(
                  entry.annotation?.summary || entry.annotation?.explanation || '',
                  220
                );
                return `<li><strong>${escapeHtml(entry.bookTitle || '')}</strong>: ${escapeHtml(text)}</li>`;
              })
              .join('')}</ul>`
          : '';

        writePrerenderedFiles(baseTemplate, sitemapEntries, {
          routePath: `topics/${slug}`,
          title: `${group.topic} - Theoretical Topic`,
          description: desc,
          priority: '0.7',
          changefreq: 'monthly',
          previewHtml: buildPreviewShell(
            group.topic,
            `${group.count} Annotated Passages`,
            [desc],
            `${sampleListHtml}<p><a href="/topics">All Theoretical Topics</a></p>`
          ),
        });
      }

      writePrerenderedFiles(baseTemplate, sitemapEntries, {
        routePath: 'topics',
        title: 'Marxist Theory Topics',
        description: `Browse ${topicLinks.length} theoretical themes across annotated Marxist classics.`,
        priority: '0.85',
        changefreq: 'weekly',
        previewHtml: buildPreviewShell(
          'Marxist Theory Topics',
          `${topicLinks.length} Thematic Collections`,
          ['Explore annotated passages grouped by core Marxist concepts.'],
          `<ul>${topicLinks
            .map(
              (t) =>
                `<li><a href="/topics/${escapeHtml(t.slug)}">${escapeHtml(t.topic)}</a> (${t.count})</li>`
            )
            .join('')}</ul>`
        ),
      });
      console.log(`✓ Pre-rendered ${topicLinks.length} topic categories.`);
    } catch {}
  }

  // 5. Pre-render FAQ Pages
  if (fs.existsSync(faqDirPath)) {
    try {
      const faqFiles = fs
        .readdirSync(faqDirPath)
        .filter((f) => f.endsWith('.ts') && f !== 'types.ts' && f !== 'faqData.ts');
      const faqLinks = [];
      for (const file of faqFiles) {
        const content = fs.readFileSync(path.join(faqDirPath, file), 'utf8');
        const eqIdx = content.indexOf('FAQItem[] = ');
        if (eqIdx === -1) continue;
        const arrayStart = content.indexOf('[', eqIdx + 'FAQItem[] = '.length);
        const arrayEnd = content.lastIndexOf(']');
        if (arrayStart === -1 || arrayEnd === -1) continue;
        const items = JSON.parse(content.slice(arrayStart, arrayEnd + 1));

        for (const item of items) {
          const shortAns =
            item.shortAnswer ||
            'Marxist theoretical answer and original library references on Marx Simplified.';
          const detailParas = String(item.detailedAnswer || '')
            .split(/\n\s*\n/)
            .map((p) => cleanPreviewText(p, 500))
            .filter(Boolean)
            .slice(0, 4);

          faqLinks.push({ id: item.id, question: item.question });

          writePrerenderedFiles(baseTemplate, sitemapEntries, {
            routePath: `faq/${item.id}`,
            title: `${item.question} - Marxist FAQ`,
            description: shortAns,
            ogType: 'article',
            priority: '0.8',
            changefreq: 'monthly',
            jsonLd: [
              {
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: [
                  {
                    '@type': 'Question',
                    name: item.question,
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: cleanPreviewText(`${shortAns} ${detailParas.join(' ')}`, 1200),
                    },
                  },
                ],
              },
              breadcrumbJsonLd([
                { name: 'FAQ', path: '/faq' },
                { name: item.question, path: `/faq/${item.id}` },
              ]),
            ],
            previewHtml: buildPreviewShell(
              item.question,
              item.category ? `Category: ${item.category}` : 'Marxist FAQ',
              [shortAns, ...detailParas],
              `<p><a href="/faq">Browse All Frequently Asked Questions</a></p>`
            ),
          });
        }
      }

      writePrerenderedFiles(baseTemplate, sitemapEntries, {
        routePath: 'faq',
        title: 'Frequently Asked Questions: Marxist Theory and Answers',
        description:
          'Rigorous, theory-grounded answers to common questions and anti-communist misconceptions connected directly to original Marxist texts.',
        priority: '0.9',
        changefreq: 'weekly',
        previewHtml: buildPreviewShell(
          'Marxist Theory FAQ',
          `${faqLinks.length} Questions Answered with Primary Citations`,
          [
            'Evidence-based Marxist answers to common questions about capitalism, socialism, history, imperialism, and philosophy.',
          ],
          `<ul>${faqLinks
            .slice(0, 60)
            .map((f) => `<li><a href="/faq/${escapeHtml(f.id)}">${escapeHtml(f.question)}</a></li>`)
            .join('')}</ul>`
        ),
      });
      console.log(`✓ Pre-rendered ${faqLinks.length} FAQ entries.`);
    } catch {}
  }

  // 6. Pre-render Interactive Learn Pages
  const learnListHtml = `<ul>${LEARN_GUIDES.map(
    (g) => `<li><a href="/learn/${escapeHtml(g.id)}">${escapeHtml(g.title)}</a> - ${escapeHtml(g.description)}</li>`
  ).join('')}</ul>`;

  writePrerenderedFiles(baseTemplate, sitemapEntries, {
    routePath: 'learn',
    title: 'Learn Marxism Interactive Guides',
    description:
      'Interactive visual guides to Dialectical Materialism, Historical Materialism, Contradictions, Surplus Value, and Class Analysis.',
    priority: '0.85',
    changefreq: 'monthly',
    previewHtml: buildPreviewShell(
      'Learn Marxism Interactive Guides',
      'Visual Tools and Study Modules',
      ['Explore interactive diagrams, calculators, and quizzes for core Marxist concepts.'],
      learnListHtml
    ),
  });

  for (const guide of LEARN_GUIDES) {
    writePrerenderedFiles(baseTemplate, sitemapEntries, {
      routePath: `learn/${guide.id}`,
      title: `${guide.title} - Learn Marxism`,
      description: guide.description,
      priority: '0.8',
      changefreq: 'monthly',
      previewHtml: buildPreviewShell(
        guide.title,
        'Interactive Marxist Study Module',
        [guide.description],
        learnListHtml
      ),
    });
  }
  console.log(`✓ Pre-rendered ${LEARN_GUIDES.length} interactive Learn pages.`);

  const totalUrls = writeSitemap(sitemapEntries);
  console.log(`✓ Generated sitemap.xml with ${totalUrls} canonical URLs.`);
  console.log('✓ All static SEO content previews and meta HTML pages generated in dist/!\n');
}

run();
