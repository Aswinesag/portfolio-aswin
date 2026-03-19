from __future__ import annotations

import json
from pathlib import Path
from typing import List

import faiss
import numpy as np
from sentence_transformers import SentenceTransformer

from config import CHUNK_OVERLAP, CHUNK_SIZE, EMBED_MODEL

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
RESUME_PATH = DATA_DIR / "resume.txt"
INDEX_PATH = DATA_DIR / "faiss.index"
CHUNKS_PATH = DATA_DIR / "chunks.json"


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


def build_index(chunks: List[str]) -> None:
    model = SentenceTransformer(EMBED_MODEL)
    embeddings = model.encode(chunks, convert_to_numpy=True).astype("float32")

    dim = embeddings.shape[1]
    index = faiss.IndexFlatL2(dim)
    index.add(np.ascontiguousarray(embeddings))

    faiss.write_index(index, str(INDEX_PATH))
    with CHUNKS_PATH.open("w", encoding="utf-8") as f:
        json.dump(chunks, f, ensure_ascii=False, indent=2)


def main() -> None:
    if not RESUME_PATH.exists():
        raise FileNotFoundError(f"Missing input file: {RESUME_PATH}")

    text = RESUME_PATH.read_text(encoding="utf-8")
    chunks = chunk_words(text, CHUNK_SIZE, CHUNK_OVERLAP)
    if not chunks:
        raise ValueError("No chunks were created from resume.txt")

    build_index(chunks)
    print(f"Ingestion complete. Chunk count: {len(chunks)}")


if __name__ == "__main__":
    main()
