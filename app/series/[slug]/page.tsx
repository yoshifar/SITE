import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ItemCard } from '@/components/ItemCard';
import { getBook, getItemsForSeries, getSeries, getSeriesBySlug } from '@/lib/data';

export function generateStaticParams() {
  return getSeries().map((entry) => ({ slug: entry.slug }));
}

export default async function SeriesPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const series = getSeriesBySlug(slug);
  if (!series) notFound();

  const items = getItemsForSeries(series.slug);
  const book = getBook(series.primaryBookSlug);

  return (
    <section className="page-section">
      <div className="container">
        <Breadcrumbs
          items={[
            { label: 'בית', href: '/' },
            book ? { label: book.nameHe, href: `/books/${book.slug}/` } : { label: 'ספר' },
            { label: series.title },
          ]}
        />
        <span className="badge">סדרה</span>
        <h1 className="page-title">{series.title}</h1>
        <p className="page-description">{series.description}</p>
        <div className="meta-row">
          <span className="meta-pill">{series.source}</span>
          {book ? <span className="meta-pill">{book.nameHe}</span> : null}
        </div>

        <div className="page-section">
          <div className="section-header">
            <h2>פרקי הסדרה</h2>
            <span className="muted">{items.length} פריטים</span>
          </div>
          <div className="grid grid-items">
            {items.map((item) => (
              <ItemCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
