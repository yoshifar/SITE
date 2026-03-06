import { SearchClient } from '@/components/SearchClient';
import { getSearchDocuments } from '@/lib/data';

export default function SearchPage() {
  return (
    <section className="page-section">
      <div className="container">
        <span className="badge">חיפוש</span>
        <h1 className="page-title">חיפוש רוחבי בכל התכנים</h1>
        <p className="page-description">
          בגרסה הראשונית החיפוש פועל מתוך אינדקס סטטי. זה חוסך שרת חיפוש חיצוני ושומר על אירוח חינמי ופשוט.
        </p>
        <SearchClient documents={getSearchDocuments()} />
      </div>
    </section>
  );
}
