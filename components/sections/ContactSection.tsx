// components/sections/ContactSection.tsx
"use client";

import { useState } from "react";
import { BACKEND_URL, PERSON } from "@/lib/data";

interface Props {
  onSlash: () => void;
}

interface FormState {
  name: string;
  email: string;
  message: string;
}

const INITIAL_FORM: FormState = { name: "", email: "", message: "" };

export default function ContactSection({ onSlash }: Props) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (submitting) return;

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setError("All fields are required before the scroll can be sent.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const res = await fetch(`${BACKEND_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) {
        throw new Error("Failed to send the scroll.");
      }

      onSlash();
      setForm(INITIAL_FORM);
      setTimeout(() => setSubmitted(true), 800);
    } catch {
      setError(`Unable to send right now. Reach the shrine directly at ${PERSON.email}.`);
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass =
    "w-full px-4 py-[14px] bg-[#0A0A0A] border border-[#2A2A2A] text-bone " +
    "text-[14px] font-body outline-none transition-colors duration-200 " +
    "focus:border-crimson";

  return (
    <section
      id="contact"
      className="min-h-[80vh] px-[60px] pb-[100px] pt-[60px] relative flex flex-col items-center"
    >
      <div className="text-center mb-[60px]">
        <p className="font-cinzel text-[10px] tracking-widest3 text-crimson mb-4">
          THE SHRINE
        </p>
        <h2 className="font-brush font-black text-bone leading-tight" style={{ fontSize: "clamp(32px,4vw,52px)" }}>
          LEAVE YOUR
          <br />
          <span className="text-crimson">MARK</span>
        </h2>
        <p className="font-body text-ash italic text-[15px] mt-4">
          "A true warrior does not hide from those who seek alliance."
        </p>
      </div>

      {!submitted ? (
        <div className="w-full max-w-[560px] flex flex-col gap-4">
          <div>
            <label className="block font-cinzel text-[9px] tracking-widest2 text-crimson mb-2">YOUR NAME</label>
            <input
              type="text"
              placeholder="Warrior's name..."
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              className={fieldClass}
              disabled={submitting}
            />
          </div>

          <div>
            <label className="block font-cinzel text-[9px] tracking-widest2 text-crimson mb-2">YOUR SCROLL</label>
            <input
              type="email"
              placeholder={PERSON.email}
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              className={fieldClass}
              disabled={submitting}
            />
          </div>

          <div>
            <label className="block font-cinzel text-[9px] tracking-widest2 text-crimson mb-2">YOUR BATTLE CRY</label>
            <textarea
              rows={5}
              placeholder="State your purpose, warrior..."
              value={form.message}
              onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
              className={`${fieldClass} resize-y`}
              disabled={submitting}
            />
          </div>

          {error ? <p className="font-body text-[13px] text-crimson">{error}</p> : null}

          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="w-full py-[18px] mt-2 bg-crimson text-bone border-none
                       font-cinzel text-[12px] tracking-widest3 uppercase
                       transition-all duration-300
                       hover:bg-crimson-mid hover:shadow-crimson-btn
                       disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? "SENDING..." : "STRIKE - SEND THE SCROLL"}
          </button>
        </div>
      ) : (
        <div className="text-center animate-hero-reveal">
          <div className="text-[60px] mb-6">OK</div>
          <h3 className="font-brush text-[32px] text-crimson mb-4">THE SCROLL FLIES</h3>
          <p className="font-body text-ash italic text-[16px] max-w-[400px]">
            "Your message has been received at the shrine. The Sensei shall answer when the moon rises."
          </p>
          <p className="font-mono text-[13px] text-ash mt-6 tracking-[0.1em]">{PERSON.email}</p>
        </div>
      )}
    </section>
  );
}
