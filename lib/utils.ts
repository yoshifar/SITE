import { ContentType } from '@/lib/types';

export function groupLabel(section: string): string {
  switch (section) {
    case 'torah':
      return 'תורה';
    case 'prophets':
      return 'נביאים';
    case 'writings':
      return 'כתובים';
    default:
      return section;
  }
}

export function contentTypeLabel(type: ContentType): string {
  switch (type) {
    case 'video':
      return 'וידאו';
    case 'audio':
      return 'אודיו';
    case 'article':
      return 'מאמר';
    case 'source_sheet':
      return 'דף מקורות';
    case 'transcript':
      return 'תמלול';
    default:
      return 'אחר';
  }
}

export function formatDate(value?: string): string | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('he-IL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function formatDuration(seconds?: number): string | null {
  if (!seconds) return null;
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  return `${minutes}:${String(secs).padStart(2, '0')}`;
}

export function absoluteUrl(path: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  return `${basePath}${path}`;
}
