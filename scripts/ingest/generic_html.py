from __future__ import annotations

import json
import urllib.request
from dataclasses import dataclass
from pathlib import Path

from bs4 import BeautifulSoup

from scripts.ingest.models import RawItem
from scripts.ingest.utils import ROOT, slugify


@dataclass
class SiteConfig:
    name: str
    list_url: str
    item_selector: str
    title_selector: str
    href_selector: str
    summary_selector: str | None = None
    default_type: str = 'article'
    default_book_slug: str = ''


class GenericHtmlConnector:
    def __init__(self, config_path: Path | None = None):
        self.config_path = config_path or ROOT / 'scripts' / 'sources.json'

    def load_configs(self) -> list[SiteConfig]:
        if not self.config_path.exists():
            return []
        raw = json.loads(self.config_path.read_text(encoding='utf-8'))
        return [SiteConfig(**item) for item in raw]

    def fetch(self) -> list[RawItem]:
        all_items: list[RawItem] = []
        for config in self.load_configs():
            with urllib.request.urlopen(config.list_url, timeout=30) as response:
                html = response.read().decode('utf-8', errors='ignore')

            soup = BeautifulSoup(html, 'html.parser')
            for node in soup.select(config.item_selector):
                title_node = node.select_one(config.title_selector)
                href_node = node.select_one(config.href_selector)
                summary_node = node.select_one(config.summary_selector) if config.summary_selector else None
                if not title_node or not href_node:
                    continue

                title = title_node.get_text(' ', strip=True)
                href = href_node.get('href')
                if not href:
                    continue
                if href.startswith('/'):
                    base = '/'.join(config.list_url.split('/')[:3])
                    href = f'{base}{href}'

                summary = summary_node.get_text(' ', strip=True) if summary_node else title
                all_items.append(
                    RawItem(
                        slug=slugify(title),
                        title=title,
                        summary=summary,
                        source=config.name,
                        source_url=href,
                        content_type=config.default_type,  # type: ignore[arg-type]
                        primary_book_slug=config.default_book_slug,
                        tags=['לבדיקה'],
                    )
                )
        return all_items
