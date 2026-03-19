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


def _parse_bool(raw: str | None, default: bool) -> bool:
    if raw is None:
        return default
    return raw.strip().lower() in {"1", "true", "yes", "on"}


GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")
LLM_MODEL = os.getenv("LLM_MODEL", "llama-3.3-70b-versatile")
CHUNK_SIZE = int(os.getenv("CHUNK_SIZE", "300"))
CHUNK_OVERLAP = int(os.getenv("CHUNK_OVERLAP", "50"))
TOP_K = int(os.getenv("TOP_K", "4"))
CORS_ORIGINS = _parse_cors_origins(os.getenv("CORS_ORIGINS"))

SMTP_HOST = os.getenv("SMTP_HOST", "")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
SMTP_USERNAME = os.getenv("SMTP_USERNAME", "")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD", "")
SMTP_FROM_EMAIL = os.getenv("SMTP_FROM_EMAIL", "")
CONTACT_TO_EMAIL = os.getenv("CONTACT_TO_EMAIL", "")
SMTP_USE_TLS = _parse_bool(os.getenv("SMTP_USE_TLS"), True)
SMTP_USE_SSL = _parse_bool(os.getenv("SMTP_USE_SSL"), False)
