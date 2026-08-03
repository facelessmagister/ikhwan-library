#!/usr/bin/env ts-node
/**
 * Ingest a book into the Ikhwan Library content layer.
 *
 * Usage:
 *   npx ts-node scripts/ingest-book.ts <book-slug>
 *
 * The script expects:
 *   - content/books/<book-slug>/chapters/*.md (chapter markdown files)
 *   - content/books/<book-slug>/metadata.json (optional)
 *
 * It updates content/books.yaml with the book's metadata and
 * creates a metadata.json if one does not exist.
 */

import fs from 'fs';
import path from 'path';
import YAML from 'yaml';
import matter from 'gray-matter';

const BOOKS_DIR = path.join(process.cwd(), 'content', 'books');
const BOOKS_YAML = path.join(process.cwd(), 'content', 'books.yaml');

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06FF]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function parseChapterFile(filepath: string, index: number): { num: number; title: string; slug: string; wordCount: number } {
  const raw = fs.readFileSync(filepath, 'utf-8');
  const parsed = matter(raw);
  const title = parsed.data.title || (parsed.content.match(/^#+\s*(.+)/m)?.[1] ?? `Chapter ${index + 1}`);
  const slug = parsed.data.slug || slugify(title) || String(index + 1).padStart(2, '0');
  const wordCount = parsed.content.trim().split(/\s+/).length;
  return { num: index + 1, title, slug, wordCount };
}

function ingestBook(bookSlug: string) {
  const bookDir = path.join(BOOKS_DIR, bookSlug);
  const chaptersDir = path.join(bookDir, 'chapters');
  const metadataPath = path.join(bookDir, 'metadata.json');

  if (!fs.existsSync(chaptersDir)) {
    console.error(`❌ Chapters directory not found: ${chaptersDir}`);
    process.exit(1);
  }

  // Read chapters
  const chapterFiles = fs.readdirSync(chaptersDir)
    .filter(f => f.endsWith('.md'))
    .sort();

  if (chapterFiles.length === 0) {
    console.error(`❌ No chapter files found in ${chaptersDir}`);
    process.exit(1);
  }

  const chapters = chapterFiles.map((file, idx) => parseChapterFile(path.join(chaptersDir, file), idx));
  const totalWordCount = chapters.reduce((sum, ch) => sum + ch.wordCount, 0);

  console.log(`📖 Found ${chapters.length} chapters, ~${totalWordCount} words`);

  // Load existing books.yaml
  let booksData: any = { books: {} };
  if (fs.existsSync(BOOKS_YAML)) {
    const raw = fs.readFileSync(BOOKS_YAML, 'utf-8');
    booksData = YAML.parse(raw);
    if (!booksData.books) booksData.books = {};
  }

  // Find the book entry
  const existingBook = booksData.books[bookSlug];
  if (!existingBook) {
    console.error(`❌ Book "${bookSlug}" not found in content/books.yaml`);
    console.error(`   Add it first with at least title, author, and source_language fields.`);
    process.exit(1);
  }

  // Update the entry
  existingBook.ingested = true;
  existingBook.actual_chapters = chapters.length;
  existingBook.chapter_titles = chapters.map(ch => ch.title);
  existingBook.estimated_chapters = chapters.length;
  existingBook.status = 'published';

  // Create or update metadata.json
  let metadata: any = {};
  if (fs.existsSync(metadataPath)) {
    metadata = JSON.parse(fs.readFileSync(metadataPath, 'utf-8'));
  }

  metadata.chapter_count = chapters.length;
  metadata.word_count = totalWordCount;
  metadata.chapters = chapters.map(ch => ({ num: ch.num, title: ch.title, slug: ch.slug }));

  fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2));

  // Write back books.yaml
  const yamlOut = YAML.stringify(booksData, { indent: 2, lineWidth: 0 });
  fs.writeFileSync(BOOKS_YAML, yamlOut);

  console.log(`✅ Ingested "${existingBook.title}" (${chapters.length} chapters)`);
  console.log(`   Updated: content/books.yaml`);
  console.log(`   Created: content/books/${bookSlug}/metadata.json`);
}

const bookSlug = process.argv[2];
if (!bookSlug) {
  console.error('Usage: npx ts-node scripts/ingest-book.ts <book-slug>');
  process.exit(1);
}

ingestBook(bookSlug);
