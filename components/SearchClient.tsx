'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { SearchDocument } from '@/lib/types';
import { contentTypeLabel } from '@/lib/utils';

export function SearchClient({ documents }: { documents: SearchDocument[] }) {
  const [query, setQuery] = useState('');
  const [bookFilter, setBookFilter] = useState('all');

  const bookOptions = useMemo(() => {
    return Array.from(new Set(documents.map((doc) => doc.bookSlug))).sort();
  }, [documents]);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return documents.filter((doc) => {
      const bookPass = bookFilter === 'all' || doc.bookSlug === bookFilter;
      if (!bookPass) return false;
      if (!normalized) return true;

      const haystack = [doc.title, doc.summary, doc.body, ...(doc.tags ?? [])].join(' ').toLowerCase();
      return haystack.includes(normalized);
    });
  }, [documents, query, bookFilter]);

  return (
    <div className="search-panel">
      <div className="search-row">
        <input
          className="input"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="חפש לפי ספר, פרק, דמות, נושא או ביטוי..."
        />
        <select className="select" value={bookFilter} onChange={(event) => setBookFilter(event.target.value)}>
          <option value="all">כל הספרים</option>
          {bookOptions.map((book) => (
            <option key={book} value={book}>
              {book}
            </option>
          ))}
        </select>
      </div>

      <div className="section-header">
        <h2>תוצאות</h2>
        <span className="muted">{results.length} פריטים</span>
      </div>

      {results.length === 0 ? (
        <div className="empty-state">לא נמצאו תוצאות. נסה לכתוב ספר, פרק, דמות או נושא אחר.</div>
      ) : (
        <div className="grid grid-items">
          {results.map((doc) => (
            <Link href={doc.url} key={doc.slug} className="card">
              <span className="badge">{contentTypeLabel(doc.type)}</span>
              <h3>{doc.title}</h3>
              <p>{doc.summary}</p>
              <div className="meta-row">
                <span className="meta-pill">{doc.source}</span>
                <span className="meta-pill">{doc.bookSlug}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
