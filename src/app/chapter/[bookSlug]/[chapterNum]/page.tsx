import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getBookBySlug, getBookChapters, getAdjacentChapters, getAllAuthors } from '@/lib/books';
import ChapterReader from '@/components/ChapterReader';

interface Props {
  params: { bookSlug: string; chapterNum: string };
}

export function generateStaticParams() {
  const { getAllBooks, getBookChapters } = require('@/lib/books');
  const books = getAllBooks().filter((b: any) => b.ingested);
  const params: { bookSlug: string; chapterNum: string }[] = [];

  for (const book of books) {
    const chapters = getBookChapters(book.slug);
    for (const ch of chapters) {
      params.push({ bookSlug: book.slug, chapterNum: String(ch.number) });
    }
  }
  return params;
}

export default function ChapterPage({ params }: Props) {
  const book = getBookBySlug(params.bookSlug);
  const chapterNum = parseInt(params.chapterNum, 10);
  const chapter = getBookChapters(params.bookSlug)[chapterNum - 1];
  const adjacent = getAdjacentChapters(params.bookSlug, chapterNum);
  const authors = getAllAuthors();
  const author = authors.find(a => a.slug === book?.author_slug);

  if (!book || !chapter) notFound();

  return (
    <ChapterReader
      book={book}
      author={author}
      chapter={chapter}
      chapterNum={chapterNum}
      totalChapters={adjacent.total}
      prev={adjacent.prev}
      next={adjacent.next}
    />
  );
}
