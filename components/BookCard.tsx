import Link from 'next/link';
import { Book } from '@/lib/types';

export function BookCard({ book, itemCount }: { book: Book; itemCount: number }) {
  return (
    <Link href={`/books/${book.slug}/`} className="card">
      <span className="badge">{book.nameEn}</span>
      <h3>{book.nameHe}</h3>
      <p>{book.summary ?? 'דף מרכזי לספר זה.'}</p>
      <div className="meta-row">
        <span className="meta-pill">{itemCount} פריטים</span>
      </div>
    </Link>
  );
}
