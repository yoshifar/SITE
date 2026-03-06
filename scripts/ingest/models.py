from __future__ import annotations

from dataclasses import asdict, dataclass, field
from typing import Literal

ContentType = Literal['video', 'audio', 'article', 'source_sheet', 'transcript', 'other']


@dataclass
class RawItem:
    slug: str
    title: str
    summary: str
    source: str
    source_url: str
    content_type: ContentType
    language: str = 'he'
    lecturer: str = "יושי פרג'ון"
    primary_book_slug: str = ''
    series_slug: str | None = None
    series_order: int | None = None
    published_at: str | None = None
    duration_seconds: int | None = None
    embed_url: str | None = None
    thumbnail_url: str | None = None
    chapter_refs: list[str] = field(default_factory=list)
    tags: list[str] = field(default_factory=list)
    transcript_excerpt: str | None = None

    def to_item_dict(self) -> dict:
        data = asdict(self)
        return {
            'slug': data['slug'],
            'title': data['title'],
            'summary': data['summary'],
            'source': data['source'],
            'sourceUrl': data['source_url'],
            'contentType': data['content_type'],
            'language': data['language'],
            'lecturer': data['lecturer'],
            'primaryBookSlug': data['primary_book_slug'],
            'seriesSlug': data['series_slug'],
            'seriesOrder': data['series_order'],
            'publishedAt': data['published_at'],
            'durationSeconds': data['duration_seconds'],
            'embedUrl': data['embed_url'],
            'thumbnailUrl': data['thumbnail_url'],
            'chapterRefs': data['chapter_refs'],
            'tags': data['tags'],
            'transcriptExcerpt': data['transcript_excerpt'],
        }
