from __future__ import annotations

import os
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

from scripts.ingest.models import RawItem
from scripts.ingest.utils import slugify

ATOM_NS = {'atom': 'http://www.w3.org/2005/Atom', 'yt': 'http://www.youtube.com/xml/schemas/2015'}


class YouTubeFeedConnector:
    def __init__(self, channel_id: str | None = None):
        self.channel_id = channel_id or os.getenv('YOUTUBE_CHANNEL_ID', '')

    def fetch(self) -> list[RawItem]:
        if not self.channel_id:
            return []

        url = f'https://www.youtube.com/feeds/videos.xml?channel_id={urllib.parse.quote(self.channel_id)}'
        with urllib.request.urlopen(url, timeout=30) as response:
            xml_bytes = response.read()

        root = ET.fromstring(xml_bytes)
        items: list[RawItem] = []

        for entry in root.findall('atom:entry', ATOM_NS):
            title = (entry.findtext('atom:title', default='', namespaces=ATOM_NS) or '').strip()
            video_id = (entry.findtext('yt:videoId', default='', namespaces=ATOM_NS) or '').strip()
            published = (entry.findtext('atom:published', default='', namespaces=ATOM_NS) or '').strip()
            summary = f'וידאו שנאסף אוטומטית מערוץ YouTube של יושי פרג׳ון: {title}'

            items.append(
                RawItem(
                    slug=slugify(title),
                    title=title,
                    summary=summary,
                    source='YouTube',
                    source_url=f'https://www.youtube.com/watch?v={video_id}',
                    embed_url=f'https://www.youtube.com/embed/{video_id}',
                    content_type='video',
                    published_at=published[:10] if published else None,
                    primary_book_slug=os.getenv('YOUTUBE_DEFAULT_BOOK_SLUG', ''),
                    tags=['youtube', 'לסיווג'],
                )
            )

        return items
