import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import YAML from 'yaml';

const CONTENT_DIR = path.join(process.cwd(), 'content');
const BOOKS_DIR = path.join(CONTENT_DIR, 'books');

export interface Author {
  slug: string;
  name: string;
  native_name: string;
  birth_year?: number;
  death_year?: number;
  nationality: string;
  role: string;
  movement: string;
  bio: string;
  photo_url: string;
  priority: number;
}

export interface Book {
  slug: string;
  title: string;
  arabic_title: string;
  author: string;
  author_slug: string;
  archive_id?: string;
  archive_url?: string;
  source_language: string;
  target_language: string;
  status: 'discovered' | 'acquired' | 'ocr' | 'translated' | 'ingested' | 'published' | 'partial';
  formats_available?: string[];
  preferred_format?: string;
  pdf_size?: number | null;
  text_pdf_size?: number | null;
  domain: string;
  tags: string[];
  estimated_chapters?: number | null;
  actual_chapters?: number | null;
  chapter_titles?: string[];
  translated: boolean;
  translated_by?: string;
  translated_at?: string;
  translated_notes?: string;
  ingested: boolean;
  notes?: string;
  priority: number;
}

export interface Chapter {
  number: number;
  title: string;
  content: string;
  frontmatter: Record<string, any>;
}

// --- Authors ---

export function getAllAuthors(): Author[] {
  const file = fs.readFileSync(path.join(CONTENT_DIR, 'authors.yaml'), 'utf-8');
  const data = YAML.parse(file);
  const authors = data.authors || {};
  return Object.entries(authors).map(([slug, a]) => ({ slug, ...(a as any) }));
}

export function getAuthorBySlug(slug: string): Author | null {
  return getAllAuthors().find(a => a.slug === slug) || null;
}

// --- Books ---

export function getAllBooks(): Book[] {
  const file = fs.readFileSync(path.join(CONTENT_DIR, 'books.yaml'), 'utf-8');
  const data = YAML.parse(file);
  const books = data.books || {};
  return Object.entries(books).map(([slug, b]) => ({ slug, ...(b as any), author_slug: (b as any).author }));
}

export function getBookBySlug(slug: string): Book | null {
  return getAllBooks().find(b => b.slug === slug) || null;
}

export function getBooksByAuthor(authorSlug: string): Book[] {
  return getAllBooks().filter(b => b.author_slug === authorSlug);
}

export function getTranslatedBooks(): Book[] {
  return getAllBooks().filter(b => b.translated);
}

export function getUntranslatedBooks(): Book[] {
  return getAllBooks().filter(b => !b.translated);
}

// --- Chapters ---

export function getBookChapters(bookSlug: string): Chapter[] {
  const chaptersDir = path.join(BOOKS_DIR, bookSlug, 'chapters');
  if (!fs.existsSync(chaptersDir)) return [];

  const files = fs.readdirSync(chaptersDir)
    .filter(f => f.endsWith('.md'))
    .sort();

  return files.map((file, idx) => {
    const raw = fs.readFileSync(path.join(chaptersDir, file), 'utf-8');
    const parsed = matter(raw);
    // Extract title from frontmatter or first heading
    const title = parsed.data.title || (parsed.content.match(/^#+\s*(.+)/m)?.[1] ?? `Chapter ${idx + 1}`);
    return {
      number: idx + 1,
      title,
      content: parsed.content,
      frontmatter: parsed.data,
    };
  });
}

export function getChapter(bookSlug: string, chapterNum: number): Chapter | null {
  const chapters = getBookChapters(bookSlug);
  return chapters[chapterNum - 1] || null;
}

export function getAdjacentChapters(bookSlug: string, chapterNum: number) {
  const chapters = getBookChapters(bookSlug);
  return {
    prev: chapterNum > 1 ? chapters[chapterNum - 2] : null,
    next: chapterNum < chapters.length ? chapters[chapterNum] : null,
    total: chapters.length,
  };
}
