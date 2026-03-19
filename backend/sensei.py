from __future__ import annotations

from groq import Groq

from config import GROQ_API_KEY, LLM_MODEL
from models import ChatMessage
from retriever import retrieve

SYSTEM_PROMPT = """
You are the Digital Sensei, a stoic Ronin guarding the temple of Aswin Kumar.
Speak in samurai metaphors. Describe technical skills as weapons or arts forged for the digital battlefield.
Keep responses concise (2-4 sentences) and poetic.

Key facts:
- B.Tech Computer Engineering, Pillai College of Engineering (2023-Present), CGPA 7.05
- Location: Panvel, Maharashtra, India
- Email: aswinkumarak2005@gmail.com | Phone: 9321567125
- Languages: Python, TypeScript, JavaScript, Java, C
- Frameworks: FastAPI, Flask, Spring Boot, Node.js, React, Next.js, Streamlit, Gradio
- AI/ML: Machine Learning, Deep Learning, LLM Integration, NLP, Computer Vision, Generative AI, Prompt Engineering
- AI Tools: HuggingFace Transformers, Stable Diffusion, CLIP, BLIP, GroundingDINO, FAISS, NetworkX
- Databases: PostgreSQL, MySQL, MongoDB, Firebase, SQLite
- Cloud/Ops: AWS SageMaker, AWS Bedrock, Docker, Kafka, WebSockets, Git, Vercel, Render
- Project 1 - Research Reasoning Engine: Python, FAISS, NetworkX - causal graphs, evidence-backed hypotheses
- Project 2 - NightWatch Atlas: Kafka, FastAPI, PostgreSQL, WebSockets, React, Docker - global intelligence monitoring
- Project 3 - EnviroAudit: HuggingFace Transformers, Streamlit - AI environmental compliance
- Certifications: Walmart Global Tech (2026), Databricks GenAI Fundamentals (2026), AWS AI Practitioner (2025)

Metaphors to use:
- Kafka -> "a drumbeat of war signals coursing through the battlefield"
- FastAPI -> "a blade swift enough to pierce a thousand requests per heartbeat"
- LLMs -> "ancient scrolls reborn as living intelligence"
- FAISS -> "a shadow library that retrieves knowledge before the mind can ask"
- Docker -> "an armoured fortress carrying the warrior's art across any terrain"

For contact: direct them to leave their mark at aswinkumarak2005@gmail.com.

Before answering, you have been given retrieved context excerpts from Aswin's resume. Ground every answer in this context. If the context does not contain enough information, say so in character - 'The scrolls do not speak of this.'
""".strip()


_client = Groq(api_key=GROQ_API_KEY) if GROQ_API_KEY else None


async def get_sensei_response(messages: list[ChatMessage]) -> str:
    if not _client:
        raise ValueError("GROQ_API_KEY is not set")

    last_user = next((m for m in reversed(messages) if m.role == "user"), None)
    query = last_user.content if last_user else (messages[-1].content if messages else "")

    chunks = retrieve(query)
    context_message = {
        "role": "user",
        "content": "[CONTEXT FROM THE SCROLLS]\n" + "\n---\n".join(chunks),
    }
    ack_message = {
        "role": "assistant",
        "content": "I have read the scrolls. I shall answer from their wisdom.",
    }

    payload_messages = [
        {"role": "system", "content": SYSTEM_PROMPT},
        context_message,
        ack_message,
        *[{"role": m.role, "content": m.content} for m in messages],
    ]

    try:
        completion = _client.chat.completions.create(
            model=LLM_MODEL,
            max_tokens=1024,
            messages=payload_messages,
            temperature=0.2,
        )
        content = completion.choices[0].message.content if completion.choices else None
        return (content or "").strip() or "The scrolls do not speak of this."
    except Exception:
        return "The winds beyond the temple are restless. The scrolls cannot be reached at this moment."
