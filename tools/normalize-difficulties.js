import fs from 'node:fs';
import path from 'node:path';

const BOOKS_DIR = path.resolve('public/data/books');

const DIFFICULTY_MAP = {
  Beginner: 'Easy',
  Introductory: 'Easy',
  Easy: 'Easy',
  'Easy-Medium': 'Medium',
  Intermediate: 'Medium',
  Medium: 'Medium',
  'Medium-Hard': 'Advanced',
  Hard: 'Advanced',
  Advanced: 'Advanced',
};

const BOOK_OVERRIDES = {
  'principles-of-communism': 'Easy',
};

function normalizeAllBookDifficulties() {
  const entries = fs.readdirSync(BOOKS_DIR, { withFileTypes: true });
  const counts = { Easy: 0, Medium: 0, Advanced: 0 };
  let updatedCount = 0;

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    const bookId = entry.name;
    const summaryPath = path.join(BOOKS_DIR, bookId, 'summary.json');
    if (!fs.existsSync(summaryPath)) continue;

    const raw = fs.readFileSync(summaryPath, 'utf8');
    const summary = JSON.parse(raw);
    const current = summary.difficulty;

    const next = BOOK_OVERRIDES[bookId] || DIFFICULTY_MAP[current] || 'Medium';

    if (current !== next) {
      summary.difficulty = next;
      fs.writeFileSync(summaryPath, `${JSON.stringify(summary, null, 2)}\n`, 'utf8');
      updatedCount += 1;
      console.log(`Updated ${bookId}: "${current}" -> "${next}"`);
    }

    counts[next] = (counts[next] || 0) + 1;
  }

  console.log(`\nDone. Updated ${updatedCount} book(s).`);
  console.log('Distribution:', counts);
}

normalizeAllBookDifficulties();
