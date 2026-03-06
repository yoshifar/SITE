import Link from 'next/link';
import { Item } from '@/lib/types';
import { contentTypeLabel, formatDate, formatDuration } from '@/lib/utils';

export function ItemCard({ item }: { item: Item }) {
  return (
    <Link href={`/items/${item.slug}/`} className="card">
      <span className="badge">{contentTypeLabel(item.contentType)}</span>
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      <div className="meta-row">
        <span className="meta-pill">{item.source}</span>
        {formatDate(item.publishedAt) ? <span className="meta-pill">{formatDate(item.publishedAt)}</span> : null}
        {formatDuration(item.durationSeconds) ? <span className="meta-pill">{formatDuration(item.durationSeconds)}</span> : null}
      </div>
    </Link>
  );
}
