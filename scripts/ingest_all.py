from __future__ import annotations

import json
from pathlib import Path

from scripts.ingest.generic_html import GenericHtmlConnector
from scripts.ingest.youtube_feed import YouTubeFeedConnector
from scripts.ingest.utils import DATA_DIR, OUTPUT_DIR, unique_by_slug, write_json

ROOT = Path(__file__).resolve().parents[1]


def load_existing(name: str) -> list[dict]:
    path = DATA_DIR / name
    if not path.exists():
        return []
    return json.loads(path.read_text(encoding='utf-8'))


def build_search_index(items: list[dict]) -> list[dict]:
    docs: list[dict] = []
    for item in items:
        docs.append(
            {
                'slug': item['slug'],
                'title': item['title'],
                'summary': item.get('summary', ''),
                'url': f"/items/{item['slug']}/",
                'bookSlug': item.get('primaryBookSlug', ''),
                'type': item.get('contentType', 'other'),
                'source': item.get('source', ''),
                'seriesSlug': item.get('seriesSlug'),
                'tags': item.get('tags', []),
                'body': ' '.join(
                    [
                        item.get('title', ''),
                        item.get('summary', ''),
                        ' '.join(item.get('chapterRefs', [])),
                        ' '.join(item.get('tags', [])),
                        item.get('transcriptExcerpt', '') or '',
                    ]
                ),
            }
        )
    return docs


def main() -> None:
    existing_items = load_existing('items.json')
    connectors = [YouTubeFeedConnector(), GenericHtmlConnector()]

    discovered: list[dict] = []
    for connector in connectors:
        for item in connector.fetch():
            discovered.append(item.to_item_dict())

    combined = unique_by_slug([*existing_items, *discovered])
    combined.sort(key=lambda item: item.get('title', ''))

    write_json(DATA_DIR / 'items.json', combined)
    write_json(DATA_DIR / 'search-index.json', build_search_index(combined))
    write_json(
        OUTPUT_DIR / 'last-run.json',
        {
            'status': 'ok',
            'itemsBefore': len(existing_items),
            'itemsAfter': len(combined),
            'newlyDiscovered': max(len(combined) - len(existing_items), 0),
        },
    )


if __name__ == '__main__':
    main()
