import Link from 'next/link';

type Crumb = {
  label: string;
  href?: string;
};

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <div className="breadcrumbs">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <span key={`${item.label}-${index}`}>
            {index > 0 ? ' / ' : ''}
            {item.href && !isLast ? <Link href={item.href}>{item.label}</Link> : item.label}
          </span>
        );
      })}
    </div>
  );
}
