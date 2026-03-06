from __future__ import annotations

import json
import re
from pathlib import Path
from typing import Iterable

ROOT = Path(__file__).resolve().parents[2]
DATA_DIR = ROOT / 'data' / 'generated'
OUTPUT_DIR = ROOT / 'scripts' / 'output'


def slugify(value: str) -> str:
    value = value.lower().strip()
    value = re.sub(r"['\"׳״]+", '', value)
    value = re.sub(r"[^a-z0-9א-ת]+", '-', value)
    return value.strip('-') or 'item'


def write_json(path: Path, payload: object) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding='utf-8')


def unique_by_slug(items: Iterable[dict]) -> list[dict]:
    seen: dict[str, dict] = {}
    for item in items:
      seen[item['slug']] = item
    return list(seen.values())
