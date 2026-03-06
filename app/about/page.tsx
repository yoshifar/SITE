export default function AboutPage() {
  return (
    <section className="page-section">
      <div className="container">
        <span className="badge">אודות</span>
        <h1 className="page-title">איך השלד הזה בנוי</h1>
        <div className="grid grid-items">
          <div className="card">
            <h3>ללא שרת מתמשך</h3>
            <p>
              האתר מוגדר כ-Static Export. כלומר, הוא נבנה לקבצי HTML/CSS/JS שאפשר להגיש מכל אירוח סטטי חינמי.
            </p>
          </div>
          <div className="card">
            <h3>עדכון אוטומטי</h3>
            <p>
              סקריפטי Python אוספים נתונים מן המקורות, מייצרים JSON, ו-GitHub Actions יכול להריץ אותם אוטומטית.
            </p>
          </div>
          <div className="card">
            <h3>מעט תחזוקה</h3>
            <p>
              אין כאן מסד נתונים חיצוני, אין worker קבוע, ואין שירותי חיפוש בתשלום. בהמשך אפשר להוסיף אותם רק אם באמת צריך.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
