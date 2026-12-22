/**
 * One-time bulk translation helper: English -> Spanish (es)
 *
 * Reads Category & ColoringPage rows from your exported D1 SQL backup (backup.sql),
 * translates title/description/imageAlt using the Gemini API, and writes an
 * idempotent SQL file (`translations-es.sql`) ready to apply to Cloudflare D1.
 *
 * Incremental & resumable: appends each batch immediately and automatically
 * skips IDs already written to `translations-es.sql`.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const API_KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
const INPUT_SQL = path.resolve(process.cwd(), 'backup.sql');
const OUTPUT_SQL = path.resolve(process.cwd(), 'translations-es.sql');

const limitArg = process.argv.find((a) => a.startsWith('--limit='));
const LIMIT = limitArg ? Number.parseInt(limitArg.split('=')[1], 10) : Infinity;

if (!API_KEY) {
  console.error('Error: Set GEMINI_API_KEY environment variable first.');
  process.exit(1);
}

if (!fs.existsSync(INPUT_SQL)) {
  console.error(`Error: ${INPUT_SQL} not found. Run "npm run db:backup" first.`);
  process.exit(1);
}

function sqlEscape(value) {
  if (value === null || value === undefined) return 'NULL';
  return `'${String(value).replace(/'/g, "''")}'`;
}

function parseSqlValues(tuple) {
  const values = [];
  let current = '';
  let inString = false;
  for (let i = 0; i < tuple.length; i++) {
    const ch = tuple[i];
    if (inString) {
      if (ch === "'" && tuple[i + 1] === "'") {
        current += "'";
        i++;
      } else if (ch === "'") {
        inString = false;
      } else {
        current += ch;
      }
    } else if (ch === "'") {
      inString = true;
    } else if (ch === ',') {
      values.push(current === 'NULL' ? null : current);
      current = '';
    } else {
      current += ch;
    }
  }
  values.push(current === 'NULL' ? null : current);
  return values;
}

function extractRows(sqlContent, tableName) {
  const prefix = `INSERT INTO "${tableName}" `;
  const rows = [];
  for (const line of sqlContent.split(/\r?\n/)) {
    if (!line.startsWith(prefix)) continue;
    const colsMatch = line.match(/\(([^)]+)\)\s+VALUES\((.*)\);$/);
    if (!colsMatch) continue;
    const cols = colsMatch[1].split(',').map((c) => c.trim().replace(/^"|"$/g, ''));
    const vals = parseSqlValues(colsMatch[2]);
    const obj = {};
    cols.forEach((col, i) => {
      obj[col] = vals[i];
    });
    rows.push(obj);
  }
  return rows;
}

function loadDoneIds() {
  const doneCategories = new Set();
  const donePages = new Set();
  if (!fs.existsSync(OUTPUT_SQL)) return { doneCategories, donePages };
  const content = fs.readFileSync(OUTPUT_SQL, 'utf8');
  for (const match of content.matchAll(/INSERT INTO "CategoryTranslation"[^;]+VALUES \('[^']+',\s*'([^']+)'/g)) {
    doneCategories.add(match[1]);
  }
  for (const match of content.matchAll(/INSERT INTO "ColoringPageTranslation"[^;]+VALUES \('[^']+',\s*'([^']+)'/g)) {
    donePages.add(match[1]);
  }
  return { doneCategories, donePages };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function translateBatch(items, attempt = 1) {
  const prompt = [
    'Translate each item from English to natural, SEO-friendly Spanish for a printable coloring pages website (KolorPaper).',
    'Return ONLY a valid JSON array matching the input order with keys: id, title, description, imageAlt.',
    'Keep null fields as null. Keep exact id values unchanged. Do not add markdown fences or extra commentary.',
    JSON.stringify(items),
  ].join('\n\n');

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json', temperature: 0.2 },
      }),
    }
  );

  if (res.status === 429 || res.status === 503) {
    if (attempt <= 5) {
      const waitMs = Math.min(2000 * Math.pow(2, attempt - 1), 30000);
      console.warn(`Rate limited (${res.status}). Waiting ${waitMs / 1000}s before retry ${attempt}/5...`);
      await sleep(waitMs);
      return translateBatch(items, attempt + 1);
    }
  }

  if (!res.ok) {
    throw new Error(`Gemini API failed (${res.status}): ${await res.text()}`);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
  const parsed = JSON.parse(text);
  if (!Array.isArray(parsed)) {
    throw new Error('Model returned non-array JSON response');
  }
  return parsed;
}

async function main() {
  const sql = fs.readFileSync(INPUT_SQL, 'utf8');
  const { doneCategories, donePages } = loadDoneIds();

  const allCategories = extractRows(sql, 'Category').filter((c) => !doneCategories.has(c.id));
  const allPages = extractRows(sql, 'ColoringPage').filter((p) => !donePages.has(p.id));

  const categories = allCategories.slice(0, LIMIT);
  const pages = allPages.slice(0, LIMIT);

  console.log(
    `Model: ${MODEL} | Already done: ${doneCategories.size} categories, ${donePages.size} pages | To translate now: ${categories.length} categories, ${pages.length} pages`
  );

  const BATCH_SIZE = 25;
  let written = 0;

  for (let i = 0; i < categories.length; i += BATCH_SIZE) {
    const batch = categories.slice(i, i + BATCH_SIZE).map((c) => ({
      id: c.id,
      title: c.title,
      description: c.description,
      imageAlt: c.imageAlt,
    }));
    console.log(`Translating categories ${i + 1}-${i + batch.length} of ${categories.length}...`);
    const translated = await translateBatch(batch);
    const lines = translated
      .filter((tr) => tr && tr.id && tr.title)
      .map((tr) => {
        const id = `tr_es_cat_${crypto.createHash('sha1').update(tr.id).digest('hex').slice(0, 16)}`;
        return (
          `INSERT INTO "CategoryTranslation" ("id","categoryId","locale","title","description","imageAlt","createdAt","updatedAt") ` +
          `VALUES (${sqlEscape(id)}, ${sqlEscape(tr.id)}, 'es', ${sqlEscape(tr.title)}, ${sqlEscape(tr.description)}, ${sqlEscape(tr.imageAlt)}, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP) ` +
          `ON CONFLICT("categoryId","locale") DO UPDATE SET "title"=excluded."title", "description"=excluded."description", "imageAlt"=excluded."imageAlt", "updatedAt"=CURRENT_TIMESTAMP;`
        );
      });
    fs.appendFileSync(OUTPUT_SQL, lines.join('\n') + '\n', 'utf8');
    written += lines.length;
    await sleep(600);
  }

  for (let i = 0; i < pages.length; i += BATCH_SIZE) {
    const batch = pages.slice(i, i + BATCH_SIZE).map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description,
      imageAlt: p.imageAlt,
    }));
    console.log(`Translating pages ${i + 1}-${i + batch.length} of ${pages.length}...`);
    const translated = await translateBatch(batch);
    const lines = translated
      .filter((tr) => tr && tr.id && tr.title)
      .map((tr) => {
        const id = `tr_es_pg_${crypto.createHash('sha1').update(tr.id).digest('hex').slice(0, 16)}`;
        return (
          `INSERT INTO "ColoringPageTranslation" ("id","pageId","locale","title","description","imageAlt","createdAt","updatedAt") ` +
          `VALUES (${sqlEscape(id)}, ${sqlEscape(tr.id)}, 'es', ${sqlEscape(tr.title)}, ${sqlEscape(tr.description)}, ${sqlEscape(tr.imageAlt)}, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP) ` +
          `ON CONFLICT("pageId","locale") DO UPDATE SET "title"=excluded."title", "description"=excluded."description", "imageAlt"=excluded."imageAlt", "updatedAt"=CURRENT_TIMESTAMP;`
        );
      });
    fs.appendFileSync(OUTPUT_SQL, lines.join('\n') + '\n', 'utf8');
    written += lines.length;
    await sleep(600);
  }

  console.log(`Done! Appended ${written} SQL statements to ${OUTPUT_SQL}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
