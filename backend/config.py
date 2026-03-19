from __future__ import annotations

import os
from pathlib import Path
from typing import List

from dotenv import dotenv_values

BASE_DIR = Path(__file__).resolve().parent
for _key, _value in dotenv_values(BASE_DIR / ".env").items():
    if _value is None:
        continue
    os.environ[_key.lstrip("\ufeff")] = _value


def _parse_cors_origins(raw: str | None) -> List[str]:
    if not raw:
        return ["http://localhost:3000"]
    origins = [item.strip() for item in raw.split(",") if item.strip()]
    return origins or ["http://localhost:3000"]


GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")
LLM_MODEL = os.getenv("LLM_MODEL", "llama-3.3-70b-versatile")
EMBED_MODEL = os.getenv("EMBED_MODEL", "all-MiniLM-L6-v2")
CHUNK_SIZE = int(os.getenv("CHUNK_SIZE", "300"))
CHUNK_OVERLAP = int(os.getenv("CHUNK_OVERLAP", "50"))
TOP_K = int(os.getenv("TOP_K", "4"))
CORS_ORIGINS = _parse_cors_origins(os.getenv("CORS_ORIGINS"))
