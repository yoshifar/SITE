import Link from 'next/link';
import { BookCard } from '@/components/BookCard';
import { ItemCard } from '@/components/ItemCard';
import { SeriesCard } from '@/components/SeriesCard';
import { getBooks, getFeaturedSeries, getItemsForBook, getItemsForSeries, getNewestItems } from '@/lib/data';
import { groupLabel } from '@/lib/utils';

export default function HomePage() {
  const books = getBooks();
  const grouped = books.reduce<Record<string, typeof books>>((acc, book) => {
    acc[book.canonSection] ??= [];
    acc[book.canonSection].push(book);
    return acc;
  }, {});
  const newestItems = getNewestItems();
  const featuredSeries = getFeaturedSeries();

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero-box">
            <span className="hero-kicker">שלד ראשוני - אתר סטטי וחינמי</span>
            <h1>ספריית התנ״ך של יושי פרג׳ון</h1>
            <p>
              אתר ציבורי המרכז את השיעורים, הסדרות והמאמרים שלך לפי ספרי המקרא. הגרסה הזו בנויה כך שאפשר
              לארח אותה בחינם, לעדכן נתונים אוטומטית, ולהימנע ככל האפשר מתחזוקת שרתים ומסדי נתונים.
            </p>
            <div className="meta-row">
              <Link href="/search/" className="meta-pill">
                חיפוש מהיר
              </Link>
              <Link href="/about/" className="meta-pill">
                על המערכת
              </Link>
            </div>
          </div>
        </div>
      </section>

      {Object.entries(grouped).map(([section, entries]) => (
        <section className="page-section" key={section}>
          <div className="container">
            <div className="section-header">
              <h2>{groupLabel(section)}</h2>
              <span className="muted">ניווט ראשי לפי ספר</span>
            </div>
            <div className="grid grid-books">
              {entries.map((book) => (
                <BookCard key={book.slug} book={book} itemCount={getItemsForBook(book.slug).length} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <h2>סדרות בולטות</h2>
            <span className="muted">דפי סדרה מסודרים לפי ספרים</span>
          </div>
          <div className="grid grid-items">
            {featuredSeries.map((series) => (
              <SeriesCard key={series.slug} series={series} itemCount={getItemsForSeries(series.slug).length} />
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <h2>תכנים חדשים</h2>
            <span className="muted">דוגמה להצגת פריטים חדשים באתר</span>
          </div>
          <div className="grid grid-items">
            {newestItems.map((item) => (
              <ItemCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
