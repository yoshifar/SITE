import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ItemCard } from '@/components/ItemCard';
import { getBook, getItem, getItems, getRelatedItems, getSeriesBySlug } from '@/lib/data';
import { contentTypeLabel, formatDate, formatDuration } from '@/lib/utils';

export function generateStaticParams() {
  return getItems().map((item) => ({ slug: item.slug }));
}

export default async function ItemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getItem(slug);
  if (!item) notFound();

  const book = getBook(item.primaryBookSlug);
  const series = item.seriesSlug ? getSeriesBySlug(item.seriesSlug) : undefined;
  const related = getRelatedItems(item);

  return (
    <section className="page-section">
      <div className="container">
        <Breadcrumbs
          items={[
            { label: 'בית', href: '/' },
            book ? { label: book.nameHe, href: `/books/${book.slug}/` } : { label: 'ספר' },
            series ? { label: series.title, href: `/series/${series.slug}/` } : { label: 'פריט' },
            { label: item.title },
          ]}
        />

        <div className="item-layout">
          <div>
            <span className="badge">{contentTypeLabel(item.contentType)}</span>
            <h1 className="page-title">{item.title}</h1>
            <p className="page-description">{item.summary}</p>
            <div className="meta-row">
              <span className="meta-pill">{item.source}</span>
              {book ? <span className="meta-pill">{book.nameHe}</span> : null}
              {formatDate(item.publishedAt) ? <span className="meta-pill">{formatDate(item.publishedAt)}</span> : null}
              {formatDuration(item.durationSeconds) ? (
                <span className="meta-pill">{formatDuration(item.durationSeconds)}</span>
              ) : null}
            </div>

            <div className="page-section">
              {item.embedUrl ? (
                <iframe className="embed-frame" src={item.embedUrl} title={item.title} allowFullScreen />
              ) : (
                <div className="empty-state">לפריט זה אין כרגע הטמעה, אך קיים קישור למקור המקורי.</div>
              )}
            </div>

            <div className="card">
              <h3>על הפריט</h3>
              <p>{item.summary}</p>
              {item.transcriptExcerpt ? (
                <>
                  <h3>קטע תמלול / תיאור</h3>
                  <p>{item.transcriptExcerpt}</p>
                </>
              ) : null}
              <div className="meta-row">
                {item.chapterRefs?.map((ref) => (
                  <span className="meta-pill" key={ref}>
                    {ref}
                  </span>
                ))}
                {item.tags?.map((tag) => (
                  <span className="meta-pill" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <aside className="sidebar">
            <div className="card">
              <h3>קישורים</h3>
              <ul className="list">
                <li>
                  <a href={item.sourceUrl} target="_blank" rel="noreferrer">
                    מעבר למקור המקורי
                  </a>
                </li>
                {series ? (
                  <li>
                    <Link href={`/series/${series.slug}/`}>לצפייה בכל הסדרה</Link>
                  </li>
                ) : null}
                {book ? (
                  <li>
                    <Link href={`/books/${book.slug}/`}>לעמוד הספר</Link>
                  </li>
                ) : null}
              </ul>
            </div>

            <div className="card">
              <h3>תוכן קשור</h3>
              <div className="grid">
                {related.map((entry) => (
                  <ItemCard key={entry.slug} item={entry} />
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
