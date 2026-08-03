'use client';

import Link from 'next/link';
import { useState } from 'react';

interface ChapterReaderProps {
  book: any;
  author: any;
  chapter: any;
  chapterNum: number;
  totalChapters: number;
  prev: any;
  next: any;
}

export default function ChapterReader({ book, author, chapter, chapterNum, totalChapters, prev, next }: ChapterReaderProps) {
  const [fontSize, setFontSize] = useState(18);
  const [lineHeight, setLineHeight] = useState(1.8);

  return (
    <div style={{ fontFamily: '"Source Sans 3", sans-serif', background: '#f8f6f2', minHeight: '100vh' }}>
      {/* Top bar */}
      <div style={{
        position: 'sticky',
        top: 0,
        background: '#0a2540',
        color: '#f8f6f2',
        padding: '0.75rem 1.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 100,
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Link href={`/book/${book.slug}/`} style={{ color: '#f8f6f2', textDecoration: 'none', fontSize: '0.85rem' }}>
            ← {book.title}
          </Link>
        </div>
        <div style={{ fontSize: '0.8rem', color: '#b0c4de' }}>
          Chapter {chapterNum} of {totalChapters}
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={() => setFontSize(f => Math.max(14, f - 1))}
            style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.3)', color: '#f8f6f2', padding: '0.25rem 0.5rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.75rem' }}
          >
            A-
          </button>
          <button
            onClick={() => setFontSize(f => Math.min(26, f + 1))}
            style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.3)', color: '#f8f6f2', padding: '0.25rem 0.5rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.75rem' }}
          >
            A+
          </button>
        </div>
      </div>

      {/* Chapter header */}
      <div style={{ padding: '3rem 2rem 1rem', maxWidth: '740px', margin: '0 auto', textAlign: 'center' }}>
        <p style={{ fontSize: '0.8rem', color: '#c45c3e', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
          {book.title}
        </p>
        <h1 style={{ fontFamily: '"DM Serif Display", serif', fontSize: '2rem', color: '#0a2540', marginBottom: '0.5rem', lineHeight: 1.3 }}>
          {chapter.title}
        </h1>
        <p style={{ fontSize: '0.8rem', color: '#888' }}>
          {author?.name || book.author_slug} · Chapter {chapterNum}
        </p>
      </div>

      {/* Chapter content */}
      <article style={{
        maxWidth: '740px',
        margin: '0 auto',
        padding: '2rem',
        fontSize: `${fontSize}px`,
        lineHeight: `${lineHeight}`,
        color: '#1a1a1a',
        textAlign: 'justify',
        hyphens: 'auto',
      }}>
        <style jsx>{`
          article h2 { font-family: "DM Serif Display", serif; color: #0a2540; font-size: 1.4em; margin-top: 2em; margin-bottom: 0.75em; }
          article h3 { font-family: "DM Serif Display", serif; color: #0a2540; font-size: 1.2em; margin-top: 1.5em; margin-bottom: 0.5em; }
          article p { margin-bottom: 1.2em; }
          article blockquote { border-left: 3px solid #c45c3e; margin: 1.5em 0; padding-left: 1.5em; color: #333; font-style: italic; }
          article sup { color: #c45c3e; font-size: 0.75em; }
          article hr { border: none; border-top: 1px solid #ddd; margin: 2em 0; }
          article ul, article ol { margin-bottom: 1.2em; padding-left: 1.5em; }
          article li { margin-bottom: 0.5em; }
          article strong { color: #0a2540; }
          article em { color: #555; }
          article .arabic { font-family: "Amiri", serif; direction: rtl; text-align: right; }
          article a { color: #c45c3e; text-decoration: underline; text-decoration-color: #c45c3e55; }
        `}</style>

        <div dangerouslySetInnerHTML={{ __html: formatMarkdown(chapter.content) }} />
      </article>

      {/* Chapter navigation */}
      <div style={{ maxWidth: '740px', margin: '0 auto', padding: '0 2rem 3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          {prev && (
            <Link href={`/chapter/${book.slug}/${prev.number}/`} style={{ textDecoration: 'none', color: '#0a2540' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.5rem' }}>←</span>
                <div>
                  <div style={{ fontSize: '0.7rem', color: '#888', textTransform: 'uppercase' }}>Previous</div>
                  <div style={{ fontWeight: 600 }}>{prev.title}</div>
                </div>
              </div>
            </Link>
          )}
        </div>

        <div>
          <Link href={`/book/${book.slug}/`} style={{ textDecoration: 'none' }}>
            <div style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a2540', color: '#f8f6f2', borderRadius: '50%', fontSize: '0.8rem' }}>
              ☰
            </div>
          </Link>
        </div>

        <div>
          {next && (
            <Link href={`/chapter/${book.slug}/${next.number}/`} style={{ textDecoration: 'none', color: '#0a2540' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textAlign: 'right' }}>
                <div>
                  <div style={{ fontSize: '0.7rem', color: '#888', textTransform: 'uppercase' }}>Next</div>
                  <div style={{ fontWeight: 600 }}>{next.title}</div>
                </div>
                <span style={{ fontSize: '1.5rem' }}>→</span>
              </div>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

function formatMarkdown(content: string): string {
  // Simple markdown-to-HTML conversion for static display
  // In production, use remark/remark-html
  let html = content
    .replace(/^#{6}\s+(.+)$/gm, '<h6>$1</h6>')
    .replace(/^#{5}\s+(.+)$/gm, '<h5>$1</h5>')
    .replace(/^#{4}\s+(.+)$/gm, '<h4>$1</h4>')
    .replace(/^#{3}\s+(.+)$/gm, '<h3>$1</h3>')
    .replace(/^#{2}\s+(.+)$/gm, '<h2>$1</h2>')
    .replace(/^#{1}\s+(.+)$/gm, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/^\>\s+(.+)$/gm, '<blockquote>$1</blockquote>')
    .replace(/^\*\s+(.+)$/gm, '<ul><li>$1</li></ul>')
    .replace(/^\d+\.\s+(.+)$/gm, '<ol><li>$1</li></ol>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/---/g, '<hr/>');

  // Wrap in paragraphs if not already wrapped
  if (!html.startsWith('<h') && !html.startsWith('<p>')) {
    html = '<p>' + html + '</p>';
  }

  // Fix consecutive blockquotes and lists
  html = html.replace(/<\/blockquote>\s*\u003cblockquote>/g, '<br/>')
    .replace(/<\/ul>\s*\u003cul>/g, '')
    .replace(/<\/ol>\s*\u003col>/g, '');

  return html;
}
