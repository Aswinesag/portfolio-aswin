from __future__ import annotations

import json
import pickle
from pathlib import Path
from typing import List

from sklearn.feature_extraction.text import TfidfVectorizer

from config import CHUNK_OVERLAP, CHUNK_SIZE

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
RESUME_PATH = DATA_DIR / "resume.txt"
CHUNKS_PATH = DATA_DIR / "chunks.json"
VECTORIZER_PATH = DATA_DIR / "vectorizer.pkl"


def chunk_words(text: str, chunk_size: int, overlap: int) -> List[str]:
    words = text.split()
    if not words:
        return []

    step = max(1, chunk_size - overlap)
    chunks: List[str] = []

    for start in range(0, len(words), step):
        end = start + chunk_size
        chunk = words[start:end]
        if not chunk:
            break
        chunks.append(" ".join(chunk))
        if end >= len(words):
            break

    return chunks


def main() -> None:
    if not RESUME_PATH.exists():
        raise FileNotFoundError(f"Missing input file: {RESUME_PATH}")

    text = RESUME_PATH.read_text(encoding="utf-8")
    chunks = chunk_words(text, CHUNK_SIZE, CHUNK_OVERLAP)
    if not chunks:
        raise ValueError("No chunks were created from resume.txt")

    vectorizer = TfidfVectorizer()
    vectorizer.fit(chunks)

    with CHUNKS_PATH.open("w", encoding="utf-8") as f:
        json.dump(chunks, f, ensure_ascii=False, indent=2)

    with VECTORIZER_PATH.open("wb") as f:
        pickle.dump(vectorizer, f)

    print(f"Ingestion complete. Chunk count: {len(chunks)}")


if __name__ == "__main__":
    main()
