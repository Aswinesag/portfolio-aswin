from __future__ import annotations

import json
import re
from pathlib import Path

import faiss
import numpy as np
from sentence_transformers import SentenceTransformer

from config import EMBED_MODEL, TOP_K

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
INDEX_PATH = DATA_DIR / "faiss.index"
CHUNKS_PATH = DATA_DIR / "chunks.json"

if not INDEX_PATH.exists() or not CHUNKS_PATH.exists():
    raise FileNotFoundError(
        "Missing retrieval artifacts. Run `python ingest.py` to generate data/faiss.index and data/chunks.json."
    )

_index = faiss.read_index(str(INDEX_PATH))
_chunks: list[str] = json.loads(CHUNKS_PATH.read_text(encoding="utf-8"))
_model: SentenceTransformer | None = None
_model_error: str | None = None

try:
    try:
        _model = SentenceTransformer(EMBED_MODEL, local_files_only=True)
    except TypeError:
        _model = SentenceTransformer(EMBED_MODEL)
except Exception as exc:  # pragma: no cover - runtime fallback path
    _model_error = str(exc)


def _lexical_fallback(query_text: str) -> list[str]:
    tokens = [t for t in re.findall(r"[a-z0-9]+", query_text.lower()) if len(t) > 1]
    if not tokens:
        return _chunks[:TOP_K]

    scored: list[tuple[int, int]] = []
    for idx, chunk in enumerate(_chunks):
        lowered = chunk.lower()
        score = sum(lowered.count(token) for token in tokens)
        if score > 0:
            scored.append((score, idx))

    if not scored:
        return _chunks[:TOP_K]

    scored.sort(key=lambda item: item[0], reverse=True)
    return [_chunks[idx] for _, idx in scored[:TOP_K]]


def retrieve(query: str) -> list[str]:
    query_text = query.strip()
    if not query_text:
        return []

    if _model is None:
        return _lexical_fallback(query_text)

    query_embedding = _model.encode([query_text], convert_to_numpy=True).astype("float32")
    _, indices = _index.search(np.ascontiguousarray(query_embedding), TOP_K)

    results: list[str] = []
    for idx in indices[0]:
        if 0 <= idx < len(_chunks):
            results.append(_chunks[idx])

    return results or _lexical_fallback(query_text)
