import Link from 'next/link';

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link href="/" className="brand">
          ספריית התנ״ך של יושי פרג׳ון
        </Link>
        <nav className="nav" aria-label="ניווט ראשי">
          <Link href="/">בית</Link>
          <Link href="/search/">חיפוש</Link>
          <Link href="/about/">אודות</Link>
          <Link href="/nutmeg/">Nutmeg</Link>
        </nav>
      </div>
    </header>
  );
}
