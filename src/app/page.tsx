import Link from 'next/link';
import { getAllAuthors, getAllBooks, getTranslatedBooks, getUntranslatedBooks } from '@/lib/books';

export default function HomePage() {
  const authors = getAllAuthors();
  const books = getAllBooks();
  const translated = getTranslatedBooks();
  const untranslated = getUntranslatedBooks();

  const priorityAuthors = authors.filter(a => a.priority <= 2);

  return (
    <div style={{ fontFamily: '"Source Sans 3", sans-serif', background: '#f8f6f2', minHeight: '100vh' }}>
      {/* Hero */}
      <section style={{ background: '#0a2540', color: '#f8f6f2', padding: '4rem 2rem', textAlign: 'center' }}>
        <h1 style={{ fontFamily: '"DM Serif Display", serif', fontSize: '3rem', marginBottom: '1rem' }}>
          Ikhwan Library
        </h1>
        <p style={{ fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto 2rem', lineHeight: 1.6, color: '#b0c4de' }}>
          A digital library of the Muslim Brotherhood's foundational literature —
          <br />
          collected from Arabic, English, Bahasa Indonesia, and Bahasa Malaysia,
          <br />
          and published for English-speaking readers.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>{authors.length}</div>
            <div style={{ fontSize: '0.85rem', color: '#b0c4de' }}>Authors</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>{books.length}</div>
            <div style={{ fontSize: '0.85rem', color: '#b0c4de' }}>Books Tracked</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#c45c3e' }}>{translated.length}</div>
            <div style={{ fontSize: '0.85rem', color: '#b0c4de' }}>Translated &amp; Published</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#c45c3e' }}>{untranslated.length}</div>
            <div style={{ fontSize: '0.85rem', color: '#b0c4de' }}>Awaiting Translation</div>
          </div>
        </div>
      </section>

      {/* Authors */}
      <section style={{ padding: '3rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontFamily: '"DM Serif Display", serif', fontSize: '2rem', color: '#0a2540', marginBottom: '1.5rem' }}>
          Core Authors
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {priorityAuthors.map(author => (
            <div key={author.slug} style={{ background: '#fff', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0a2540', marginBottom: '0.25rem' }}>
                {author.name}
              </h3>
              <p style={{ fontFamily: '"Amiri", serif', fontSize: '0.95rem', color: '#c45c3e', marginBottom: '0.5rem' }}>
                {author.native_name}
              </p>
              <p style={{ fontSize: '0.85rem', color: '#555', marginBottom: '0.5rem' }}>
                {author.nationality} · {author.role}
              </p>
              <p style={{ fontSize: '0.8rem', color: '#777', lineHeight: 1.5 }}>
                {author.bio.substring(0, 120)}...
              </p>
              <Link
                href={`/book/${books.find(b => b.author_slug === author.slug && b.translated)?.slug || '#'}`}
                style={{
                  display: 'inline-block',
                  marginTop: '0.75rem',
                  color: '#0a2540',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  textDecoration: 'none',
                  borderBottom: '1px solid #c45c3e',
                  paddingBottom: '2px',
                }}
              >
                {books.filter(b => b.author_slug === author.slug && b.translated).length > 0
                  ? `Read ${books.filter(b => b.author_slug === author.slug && b.translated).length} published work(s) →`
                  : `${books.filter(b => b.author_slug === author.slug).length} book(s) tracked →`}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Translated */}
      <section id="translated" style={{ padding: '3rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontFamily: '"DM Serif Display", serif', fontSize: '2rem', color: '#0a2540', marginBottom: '1.5rem' }}>
          Published Translations
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {translated.map(book => (
            <Link key={book.slug} href={`/book/${book.slug}/`} style={{ textDecoration: 'none' }}>
              <div style={{ background: '#fff', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', borderTop: '4px solid #c45c3e' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0a2540', marginBottom: '0.5rem' }}>
                  {book.title}
                </h3>
                <p style={{ fontFamily: '"Amiri", serif', fontSize: '0.85rem', color: '#c45c3e', marginBottom: '0.5rem' }}>
                  {book.arabic_title}
                </p>
                <p style={{ fontSize: '0.8rem', color: '#555' }}>
                  {authorName(book.author_slug)} · {book.status}
                </p>
                {book.actual_chapters && (
                  <p style={{ fontSize: '0.75rem', color: '#888', marginTop: '0.5rem' }}>
                    {book.actual_chapters} chapters
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Untranslated */}
      <section id="untranslated" style={{ padding: '3rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontFamily: '"DM Serif Display", serif', fontSize: '2rem', color: '#0a2540', marginBottom: '1.5rem' }}>
          Works Awaiting Translation
        </h2>
        <p style={{ color: '#555', marginBottom: '1.5rem', maxWidth: '700px', lineHeight: 1.6 }}>
          These books have been discovered on Archive.org with available Arabic PDFs but have no
          English translation. Priority 1 items are the most influential and urgently needed.
        </p>

        {['1', '2', '3'].map(pri => (
          <div key={pri} style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#0a2540', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Priority {pri}
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
              {untranslated
                .filter(b => String(b.priority) === pri)
                .map(book => (
                  <div key={book.slug} style={{ background: '#fff', borderRadius: '6px', padding: '1rem', border: '1px solid #e0ddd5' }}>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#0a2540', marginBottom: '0.25rem' }}>
                      {book.title}
                    </h4>
                    <p style={{ fontFamily: '"Amiri", serif', fontSize: '0.8rem', color: '#c45c3e', marginBottom: '0.25rem' }}>
                      {book.arabic_title}
                    </p>
                    <p style={{ fontSize: '0.75rem', color: '#777' }}>
                      {authorName(book.author_slug)} · {book.domain}
                    </p>
                    {book.archive_url && (
                      <a href={book.archive_url} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.7rem', color: '#0a2540', textDecoration: 'underline' }}>
                        View on Archive.org →
                      </a>
                    )}
                  </div>
                ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

function authorName(slug: string): string {
  const authors = getAllAuthors();
  const a = authors.find(x => x.slug === slug);
  return a ? a.name : slug;
}
