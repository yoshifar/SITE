import booksJson from '@/data/generated/books.json';
import itemsJson from '@/data/generated/items.json';
import searchIndexJson from '@/data/generated/search-index.json';
import seriesJson from '@/data/generated/series.json';
import { Book, Item, SearchDocument, Series } from '@/lib/types';

const books = booksJson as Book[];
const series = seriesJson as Series[];
const items = itemsJson as Item[];
const searchIndex = searchIndexJson as SearchDocument[];

export function getBooks(): Book[] {
  return [...books].sort((a, b) => a.order - b.order);
}

export function getBooksBySection() {
  const all = getBooks();
  return {
    torah: all.filter((book) => book.canonSection === 'torah'),
    prophets: all.filter((book) => book.canonSection === 'prophets'),
    writings: all.filter((book) => book.canonSection === 'writings'),
  };
}

export function getBook(slug: string): Book | undefined {
  return books.find((book) => book.slug === slug);
}

export function getSeries(): Series[] {
  return [...series].sort((a, b) => a.title.localeCompare(b.title, 'he'));
}

export function getSeriesBySlug(slug: string): Series | undefined {
  return series.find((entry) => entry.slug === slug);
}

export function getSeriesForBook(bookSlug: string): Series[] {
  return getSeries().filter((entry) => entry.primaryBookSlug === bookSlug);
}

export function getItems(): Item[] {
  return [...items].sort((a, b) => {
    if (a.seriesSlug && a.seriesSlug === b.seriesSlug) {
      return (a.seriesOrder ?? 9999) - (b.seriesOrder ?? 9999);
    }
    return a.title.localeCompare(b.title, 'he');
  });
}

export function getItem(slug: string): Item | undefined {
  return items.find((item) => item.slug === slug);
}

export function getItemsForBook(bookSlug: string): Item[] {
  return getItems().filter((item) => item.primaryBookSlug === bookSlug);
}

export function getStandaloneItemsForBook(bookSlug: string): Item[] {
  return getItemsForBook(bookSlug).filter((item) => !item.seriesSlug);
}

export function getItemsForSeries(seriesSlug: string): Item[] {
  return getItems()
    .filter((item) => item.seriesSlug === seriesSlug)
    .sort((a, b) => (a.seriesOrder ?? 9999) - (b.seriesOrder ?? 9999));
}

export function getRelatedItems(item: Item, limit = 4): Item[] {
  return getItems()
    .filter((candidate) => candidate.slug !== item.slug)
    .filter((candidate) => {
      if (candidate.primaryBookSlug === item.primaryBookSlug) return true;
      return (candidate.tags ?? []).some((tag) => (item.tags ?? []).includes(tag));
    })
    .slice(0, limit);
}

export function getNewestItems(limit = 8): Item[] {
  return [...items]
    .filter((item) => item.publishedAt)
    .sort((a, b) => new Date(b.publishedAt ?? 0).getTime() - new Date(a.publishedAt ?? 0).getTime())
    .slice(0, limit);
}

export function getFeaturedSeries(limit = 6): Series[] {
  return getSeries().slice(0, limit);
}

export function getSearchDocuments(): SearchDocument[] {
  return searchIndex;
}
