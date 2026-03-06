import Link from 'next/link';
import { Series } from '@/lib/types';

export function SeriesCard({ series, itemCount }: { series: Series; itemCount: number }) {
  return (
    <Link href={`/series/${series.slug}/`} className="card">
      <span className="badge">סדרה</span>
      <h3>{series.title}</h3>
      <p>{series.description}</p>
      <div className="meta-row">
        <span className="meta-pill">{series.source}</span>
        <span className="meta-pill">{itemCount} פריטים</span>
      </div>
    </Link>
  );
}
