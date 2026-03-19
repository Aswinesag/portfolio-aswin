from __future__ import annotations

import json
import pickle
from pathlib import Path

import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

from config import TOP_K

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
CHUNKS_PATH = DATA_DIR / "chunks.json"
VECTORIZER_PATH = DATA_DIR / "vectorizer.pkl"

if not CHUNKS_PATH.exists() or not VECTORIZER_PATH.exists():
    raise FileNotFoundError(
        "Missing retrieval artifacts. Run `python ingest.py` to generate data/chunks.json and data/vectorizer.pkl."
    )

_chunks: list[str] = json.loads(CHUNKS_PATH.read_text(encoding="utf-8"))
with VECTORIZER_PATH.open("rb") as f:
    _vectorizer = pickle.load(f)

_chunk_matrix = _vectorizer.transform(_chunks)


def retrieve(query: str) -> list[str]:
    query_text = query.strip()
    if not query_text:
        return []

    query_vec = _vectorizer.transform([query_text])
    sims = cosine_similarity(query_vec, _chunk_matrix).ravel()

    if sims.size == 0:
        return []

    top_indices = np.argsort(sims)[::-1]

    results: list[str] = []
    for idx in top_indices:
        score = float(sims[idx])
        if score < 0.01:
            continue
        results.append(_chunks[int(idx)])
        if len(results) >= TOP_K:
            break

    return results
