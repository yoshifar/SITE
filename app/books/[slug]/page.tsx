import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ItemCard } from '@/components/ItemCard';
import { SeriesCard } from '@/components/SeriesCard';
import { getBook, getBooks, getItemsForSeries, getSeriesForBook, getStandaloneItemsForBook } from '@/lib/data';

export function generateStaticParams() {
  return getBooks().map((book) => ({ slug: book.slug }));
}

export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) notFound();

  const series = getSeriesForBook(book.slug);
  const standaloneItems = getStandaloneItemsForBook(book.slug);

  return (
    <section className="page-section">
      <div className="container">
        <Breadcrumbs items={[{ label: 'בית', href: '/' }, { label: book.nameHe }]} />
        <div className="book-layout">
          <div>
            <span className="badge">{book.nameEn}</span>
            <h1 className="page-title">{book.nameHe}</h1>
            <p className="page-description">{book.summary}</p>

            <div className="page-section">
              <div className="section-header">
                <h2>סדרות על הספר</h2>
                <span className="muted">{series.length} סדרות</span>
              </div>
              {series.length === 0 ? (
                <div className="empty-state">עדיין אין סדרות משויכות לספר זה.</div>
              ) : (
                <div className="grid grid-items">
                  {series.map((entry) => (
                    <SeriesCard key={entry.slug} series={entry} itemCount={getItemsForSeries(entry.slug).length} />
                  ))}
                </div>
              )}
            </div>

            <div className="page-section">
              <div className="section-header">
                <h2>פריטים בודדים</h2>
                <span className="muted">{standaloneItems.length} פריטים</span>
              </div>
              {standaloneItems.length === 0 ? (
                <div className="empty-state">אין כרגע פריטים בודדים. כל התוכן נמצא תחת סדרות.</div>
              ) : (
                <div className="grid grid-items">
                  {standaloneItems.map((item) => (
                    <ItemCard key={item.slug} item={item} />
                  ))}
                </div>
              )}
            </div>
          </div>

          <aside className="sidebar">
            <div className="card">
              <h3>מה יש בדף הזה</h3>
              <p>כל התכנים המשויכים ל-{book.nameHe}, עם עדיפות לסדרות ולאחריהן פריטים בודדים.</p>
            </div>
            <div className="card">
              <h3>הרחבה עתידית</h3>
              <p>אפשר להוסיף בהמשך גם חלוקה לפרקים, אוספים מומלצים, ותוכן קשור מתוך תמלולים.</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
