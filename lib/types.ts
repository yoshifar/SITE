export type CanonSection = 'torah' | 'prophets' | 'writings';

export type ContentType = 'video' | 'audio' | 'article' | 'source_sheet' | 'transcript' | 'other';

export type Book = {
  slug: string;
  nameHe: string;
  nameEn: string;
  canonSection: CanonSection;
  order: number;
  summary?: string;
};

export type Series = {
  slug: string;
  title: string;
  description: string;
  source: string;
  sourceUrl?: string;
  primaryBookSlug: string;
};

export type Item = {
  slug: string;
  title: string;
  summary: string;
  source: string;
  sourceUrl: string;
  embedUrl?: string;
  thumbnailUrl?: string;
  contentType: ContentType;
  language: string;
  publishedAt?: string;
  durationSeconds?: number;
  lecturer: string;
  primaryBookSlug: string;
  secondaryBookSlugs?: string[];
  seriesSlug?: string;
  seriesOrder?: number;
  chapterRefs?: string[];
  tags?: string[];
  transcriptExcerpt?: string;
};

export type SearchDocument = {
  slug: string;
  title: string;
  summary: string;
  url: string;
  bookSlug: string;
  type: ContentType;
  source: string;
  seriesSlug?: string;
  tags?: string[];
  body: string;
};
