from __future__ import annotations

import uvicorn
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from config import CORS_ORIGINS
from models import ChatRequest, ChatResponse
from retriever import retrieve
from sensei import get_sensei_response

app = FastAPI(title="Digital Sensei Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health() -> dict:
    return {"status": "the temple stands"}


@app.post("/chat", response_model=ChatResponse)
async def chat(payload: ChatRequest) -> ChatResponse:
    try:
        if not payload.messages:
            raise ValueError("messages cannot be empty")

        query_msg = next((m for m in reversed(payload.messages) if m.role == "user"), None)
        query = query_msg.content if query_msg else payload.messages[-1].content
        sources = retrieve(query)

        response_text = await get_sensei_response(payload.messages)
        return ChatResponse(response=response_text, sources=sources)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc


if __name__ == "__main__":
    uvicorn.run("main:app", reload=True, port=8000)
