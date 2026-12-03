import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const MANIFEST_PATH = path.resolve(__dirname, '../public/data/manifest.json');
const BOOKS_DIR = path.resolve(__dirname, '../public/data/books');

function loadEnv() {
  const envPaths = ['.env.local', '.env'];
  for (const envPath of envPaths) {
    const fullPath = path.resolve(process.cwd(), envPath);
    if (fs.existsSync(fullPath)) {
      const content = fs.readFileSync(fullPath, 'utf8');
      for (const line of content.split('\n')) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eqIdx = trimmed.indexOf('=');
        if (eqIdx !== -1) {
          const key = trimmed.slice(0, eqIdx).trim();
          let val = trimmed.slice(eqIdx + 1).trim();
          if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            val = val.slice(1, -1);
          }
          if (!process.env[key]) {
            process.env[key] = val;
          }
        }
      }
    }
  }

  const jsonPath = path.resolve(process.cwd(), 'discord-webhook.json');
  if (fs.existsSync(jsonPath)) {
    try {
      const jsonContent = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
      if (jsonContent.url && !process.env.DISCORD_WEBHOOK_URL) {
        process.env.DISCORD_WEBHOOK_URL = jsonContent.url;
      }
      if (jsonContent.siteUrl && !process.env.SITE_URL) {
        process.env.SITE_URL = jsonContent.siteUrl;
      }
    } catch {
      // Ignore JSON parse errors silently
    }
  }
}

function truncateText(text, maxLength = 1024) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + '...';
}

function loadLibraryVolumes() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    return [];
  }
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const volumes = [];

  for (const book of manifest.books || []) {
    const summaryPath = path.join(BOOKS_DIR, book.id, 'summary.json');
    let summary = {};
    if (fs.existsSync(summaryPath)) {
      try {
        summary = JSON.parse(fs.readFileSync(summaryPath, 'utf8'));
      } catch {
        summary = {};
      }
    }

    volumes.push({
      id: book.id,
      title: summary.title || book.title,
      author: summary.author || book.author || 'Unknown Author',
      year: summary.year || book.year || '',
      subject: summary.subject || book.subject || '',
      readingTime: summary.readingTime || book.readingTime || '',
      context: summary.context || book.shortDescription || '',
      relatesToToday: summary.relatesToToday || '',
    });
  }

  return volumes;
}

async function main() {
  loadEnv();

  const args = process.argv.slice(2);
  const isDryRun = args.includes('--dry-run') || args.includes('-d');

  let targetBookId = null;
  const bookArg = args.find((a) => a.startsWith('--book='));
  if (bookArg) {
    targetBookId = bookArg.split('=').slice(1).join('=').trim().replace(/^['"]|['"]$/g, '');
  }

  const allVolumes = loadLibraryVolumes();
  if (allVolumes.length === 0) {
    console.error('Error: No library volumes found in public/data/manifest.json');
    process.exit(1);
  }

  let selectedVolume = null;
  if (targetBookId) {
    selectedVolume = allVolumes.find(
      (v) => v.id.toLowerCase() === targetBookId.toLowerCase() || v.title.toLowerCase() === targetBookId.toLowerCase()
    );
    if (!selectedVolume) {
      console.error(`Error: Volume "${targetBookId}" not found.`);
      process.exit(1);
    }
  } else {
    const withContext = allVolumes.filter((v) => v.context || v.relatesToToday);
    const pool = withContext.length > 0 ? withContext : allVolumes;
    selectedVolume = pool[Math.floor(Math.random() * pool.length)];
  }

  const siteUrl = (process.env.SITE_URL || 'https://marxsimplified.onrender.com').replace(/\/$/, '');
  const bookUrl = `${siteUrl}/books/${selectedVolume.id}`;

  const fields = [];
  if (selectedVolume.context) {
    fields.push({
      name: 'Historical Context',
      value: truncateText(selectedVolume.context),
      inline: false,
    });
  }

  if (selectedVolume.relatesToToday) {
    fields.push({
      name: 'How This Relates to Today',
      value: truncateText(selectedVolume.relatesToToday),
      inline: false,
    });
  }

  if (selectedVolume.author) {
    fields.push({
      name: 'Author',
      value: truncateText(selectedVolume.author, 256),
      inline: true,
    });
  }

  if (selectedVolume.year) {
    fields.push({
      name: 'Year',
      value: String(selectedVolume.year),
      inline: true,
    });
  }

  if (selectedVolume.subject) {
    fields.push({
      name: 'Subject',
      value: truncateText(selectedVolume.subject, 256),
      inline: true,
    });
  }

  const embedPayload = {
    content: `**Volume of the Day: ${selectedVolume.title}**\n${bookUrl}`,
    embeds: [
      {
        author: {
          name: 'Marx Simplified Library',
          url: bookUrl,
        },
        title: selectedVolume.title,
        url: bookUrl,
        description: `By ${selectedVolume.author}${selectedVolume.year ? ` (${selectedVolume.year})` : ''}`,
        color: 0xd4af37,
        fields,
        footer: {
          text: 'Marx Simplified Library',
        },
        timestamp: new Date().toISOString(),
      },
    ],
    components: [
      {
        type: 1,
        components: [
          {
            type: 2,
            style: 5,
            label: truncateText(`Read "${selectedVolume.title}" on Marx Simplified`, 80),
            url: bookUrl,
          },
        ],
      },
    ],
  };

  console.log(`\n=== Volume of the Day: "${selectedVolume.title}" ===`);
  console.log(`Book Link: ${bookUrl}`);
  console.log(`Library Pool Size: ${allVolumes.length} volumes`);

  if (isDryRun) {
    console.log('\n--- DRY RUN MODE (No POST sent) ---');
    console.log('Discord Webhook Payload JSON:');
    console.log(JSON.stringify(embedPayload, null, 2));
    process.exit(0);
  }

  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error('\nError: DISCORD_WEBHOOK_URL is not configured.');
    console.error('Please set DISCORD_WEBHOOK_URL in your environment variables or run with --dry-run.');
    process.exit(1);
  }

  console.log('\nSending Discord Webhook POST request...');
  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(embedPayload),
    });

    if (response.ok || response.status === 204) {
      console.log('Successfully posted Volume of the Day to Discord Webhook!');
    } else {
      const errorText = await response.text();
      console.error(`Webhook request failed with status ${response.status}: ${errorText}`);
      process.exit(1);
    }
  } catch (err) {
    console.error(`Failed to send request to Discord Webhook: ${err.message}`);
    process.exit(1);
  }
}

main();
