from __future__ import annotations

import json
import smtplib
import ssl
from datetime import datetime, timezone
from email.message import EmailMessage
from pathlib import Path

import uvicorn
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from config import (
    CONTACT_TO_EMAIL,
    CORS_ORIGINS,
    SMTP_FROM_EMAIL,
    SMTP_HOST,
    SMTP_PASSWORD,
    SMTP_PORT,
    SMTP_USE_SSL,
    SMTP_USE_TLS,
    SMTP_USERNAME,
)
from models import ChatRequest, ChatResponse, ContactRequest, ContactResponse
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

BASE_DIR = Path(__file__).resolve().parent
CONTACT_LOG_PATH = BASE_DIR / "data" / "contact_submissions.jsonl"


def _send_contact_email(record: dict[str, str]) -> None:
    missing = [
        key
        for key, value in {
            "SMTP_HOST": SMTP_HOST,
            "SMTP_FROM_EMAIL": SMTP_FROM_EMAIL,
            "CONTACT_TO_EMAIL": CONTACT_TO_EMAIL,
        }.items()
        if not value
    ]
    if missing:
        raise ValueError(f"Missing email settings: {', '.join(missing)}")

    msg = EmailMessage()
    msg["Subject"] = f"[Portfolio Contact] {record['name']}"
    msg["From"] = SMTP_FROM_EMAIL
    msg["To"] = CONTACT_TO_EMAIL
    msg["Reply-To"] = record["email"]
    msg.set_content(
        "New contact form submission\n\n"
        f"Name: {record['name']}\n"
        f"Email: {record['email']}\n"
        f"Received At (UTC): {record['received_at']}\n\n"
        "Message:\n"
        f"{record['message']}\n"
    )

    context = ssl.create_default_context()
    if SMTP_USE_SSL:
        with smtplib.SMTP_SSL(SMTP_HOST, SMTP_PORT, context=context, timeout=20) as server:
            if SMTP_USERNAME and SMTP_PASSWORD:
                server.login(SMTP_USERNAME, SMTP_PASSWORD)
            server.send_message(msg)
        return

    with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=20) as server:
        if SMTP_USE_TLS:
            server.starttls(context=context)
        if SMTP_USERNAME and SMTP_PASSWORD:
            server.login(SMTP_USERNAME, SMTP_PASSWORD)
        server.send_message(msg)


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


@app.post("/contact", response_model=ContactResponse)
def contact(payload: ContactRequest) -> ContactResponse:
    try:
        CONTACT_LOG_PATH.parent.mkdir(parents=True, exist_ok=True)
        record = {
            "name": payload.name.strip(),
            "email": payload.email.strip(),
            "message": payload.message.strip(),
            "received_at": datetime.now(timezone.utc).isoformat(),
        }
        with CONTACT_LOG_PATH.open("a", encoding="utf-8") as f:
            f.write(json.dumps(record, ensure_ascii=False) + "\n")

        _send_contact_email(record)

        return ContactResponse(
            ok=True,
            message="Your message has reached the shrine. The Sensei will answer soon.",
        )
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail="Contact delivery failed. Check backend SMTP settings.",
        ) from exc


if __name__ == "__main__":
    uvicorn.run("main:app", reload=True, port=8000)
