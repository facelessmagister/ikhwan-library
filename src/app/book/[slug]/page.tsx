import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getBookBySlug, getBookChapters, getAdjacentChapters, getAllAuthors } from '@/lib/books';
import ChapterReader from '@/components/ChapterReader';

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  const books = require('@/lib/books').getAllBooks();
  return books.filter((b: any) => b.ingested).map((book: any) => ({
    slug: book.slug,
  }));
}

export default function BookPage({ params }: Props) {
  const book = getBookBySlug(params.slug);
  if (!book) notFound();

  const chapters = getBookChapters(params.slug);
  const authors = getAllAuthors();
  const author = authors.find(a => a.slug === book.author_slug);

  return (
    <div style={{ fontFamily: '"Source Sans 3", sans-serif', background: '#f8f6f2', minHeight: '100vh' }}>
      <section style={{ background: '#0a2540', color: '#f8f6f2', padding: '3rem 2rem', textAlign: 'center' }}>
        <div style={{ display: 'inline-block', background: '#c45c3e', color: '#fff', padding: '0.25rem 0.75rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>
          {book.domain}
        </div>
        <h1 style={{ fontFamily: '"DM Serif Display", serif', fontSize: '2.5rem', marginBottom: '0.5rem' }}>
          {book.title}
        </h1>
        <p style={{ fontFamily: '"Amiri", serif', fontSize: '1.2rem', color: '#c45c3e', marginBottom: '1rem' }}>
          {book.arabic_title}
        </p>
        <p style={{ fontSize: '0.9rem', color: '#b0c4de' }}>
          ✍️ <strong>{author?.name || book.author_slug}</strong>
          {book.translated_by && ` · Translated by ${book.translated_by}`}
          {book.translated_at && ` · ${book.translated_at}`}
        </p>
      </section>

      <section style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ fontFamily: '"DM Serif Display", serif', fontSize: '1.5rem', color: '#0a2540', marginBottom: '1.5rem' }}>
          Chapters
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {chapters.length === 0 ? (
            <p style={{ color: '#555' }}>No chapters ingested yet.</p>
          ) : (
            chapters.map((ch, index) => (
              <Link
                key={index}
                href={`/chapter/${params.slug}/${ch.number}/`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '1rem 1.25rem',
                  background: '#fff',
                  borderRadius: '6px',
                  textDecoration: 'none',
                  color: '#0a2540',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
                  transition: 'all 0.2s',
                }}
                className="chapter-row"
              >
                <span style={{
                  width: '2.5rem',
                  height: '2.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#0a2540',
                  color: '#f8f6f2',
                  borderRadius: '50%',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  marginRight: '1rem',
                  flexShrink: 0,
                }}>
                  {String(ch.number).padStart(2, '0')}
                </span>
                <span style={{ fontWeight: 600, fontSize: '1rem', flex: 1 }}>
                  {ch.title}
                </span>
                <span style={{ color: '#c45c3e', fontSize: '1.2rem' }}>→</span>
              </Link>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
