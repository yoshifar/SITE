import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="card">
          <span className="badge">404</span>
          <h1 className="page-title">העמוד לא נמצא</h1>
          <p className="page-description">ייתכן שהנתון טרם נאסף או שהקישור השתנה.</p>
          <Link href="/" className="meta-pill">
            חזרה לדף הבית
          </Link>
        </div>
      </div>
    </section>
  );
}
