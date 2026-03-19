// components/ui/HannyaChat.tsx
"use client";

import { useState, useRef, useEffect } from "react";
import { BACKEND_URL } from "@/lib/data";
import DigitalSenseiWrapper from "@/components/ui/DigitalSenseiWrapper";

interface Message { role: "user" | "assistant"; content: string; }

const INITIAL_MESSAGE: Message = {
  role: "assistant",
  content:
    "A warrior approaches the temple gates... Speak your question, and the Sensei shall answer. " +
    "What knowledge do you seek about the one called Aswin Kumar?",
};

export default function HannyaChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showChips, setShowChips] = useState(true);
  const [chipsExiting, setChipsExiting] = useState(false);
  const [echoTick, setEchoTick] = useState(0);
  const [echoing, setEchoing] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const echoTimerRef = useRef<number>();
  const chipsTimerRef = useRef<number>();
  const sessionRef = useRef<string>("");

  useEffect(() => {
    if (!sessionRef.current) {
      sessionRef.current = crypto.randomUUID();
    }
  }, []);

  const starterChips = [
    "What weapons does he wield?",
    "Tell me of his trials",
    "What honours has he earned?",
    "How do I contact the warrior?",
  ];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (messages.length <= 1) {
      setShowChips(true);
      setChipsExiting(false);
      return;
    }
    if (!showChips || chipsExiting) return;
    setChipsExiting(true);
    chipsTimerRef.current = window.setTimeout(() => {
      setShowChips(false);
      setChipsExiting(false);
    }, 300);
  }, [chipsExiting, messages.length, showChips]);

  useEffect(() => {
    return () => {
      if (echoTimerRef.current) window.clearTimeout(echoTimerRef.current);
      if (chipsTimerRef.current) window.clearTimeout(chipsTimerRef.current);
    };
  }, []);

  const triggerMaskEcho = () => {
    if (echoTimerRef.current) window.clearTimeout(echoTimerRef.current);
    setEchoTick((v) => v + 1);
    setEchoing(true);
    echoTimerRef.current = window.setTimeout(() => setEchoing(false), 900);
  };

  const send = async (forcedText?: string) => {
    const textToSend = (forcedText ?? input).trim();
    if (!textToSend || loading) return;

    const userMsg: Message = { role: "user", content: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(`${BACKEND_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(({ role, content }) => ({ role, content })),
          session_id: sessionRef.current,
        }),
      });
      const data = await res.json();
      const text = data.response ?? "The Sensei meditates in silence…";
      setMessages((prev) => [...prev, { role: "assistant", content: text }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "The temple connection was severed by the wind... Try again, warrior." },
      ]);
    }

    setLoading(false);
  };

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open Digital Sensei chat"
        className="fixed bottom-8 right-8 z-[9000] w-[70px] h-[70px] rounded-full
                   flex items-center justify-center overflow-hidden
                   border-2 border-crimson animate-mask-pulse
                   transition-all duration-300"
        style={{
          background: "radial-gradient(circle at 40% 40%, #2A0000, #000)",
          boxShadow: open ? "0 0 30px #CC0000, 0 0 60px rgba(139,0,0,0.4)" : undefined,
        }}
      >
        {echoing && (
          <>
            <span key={`echo-a-${echoTick}`} aria-hidden className="mask-echo-ring" />
            <span key={`echo-b-${echoTick}`} aria-hidden className="mask-echo-ring mask-echo-ring-delay" />
          </>
        )}
        <DigitalSenseiWrapper onInteraction={triggerMaskEcho} />
      </button>

      {/* Chat panel */}
      {open && (
        <div
          className="w-[340px] z-[8999] animate-chat-slide-in relative"
          style={{ position: "fixed", right: "2rem", bottom: "110px", transformOrigin: "bottom right" }}
        >
          <div
            className="absolute top-0 left-0 right-0 h-[10px] z-[12] pointer-events-none"
            style={{
              background:
                "linear-gradient(to right, #1A0000, #8B0000, #3A0000, #8B0000, #1A0000)",
            }}
          />
          <div
            className="absolute bottom-0 left-0 right-0 h-[10px] z-[12] pointer-events-none"
            style={{
              background:
                "linear-gradient(to right, #1A0000, #8B0000, #3A0000, #8B0000, #1A0000)",
            }}
          />

          <div
            className="relative p-[2px]"
            style={{
              background: "linear-gradient(135deg, #8B0000, #3A0000, #8B0000)",
              boxShadow: "0 0 40px rgba(139,0,0,0.25)",
            }}
          >
            <div
              className="absolute left-0 right-0 h-[20px] z-[10] pointer-events-none"
              style={{ top: "-10px" }}
            >
              <svg width="100%" height="20" viewBox="0 0 800 20" preserveAspectRatio="none">
                <path d="M0,0 L0,8 Q40,20 80,10 Q120,0 160,14 Q200,20 240,8 Q280,0 320,12 Q360,20 400,6 Q440,0 480,16 Q520,20 560,8 Q600,0 640,14 Q680,20 720,6 Q760,0 800,12 L800,0 Z" fill="#0D0A06" />
              </svg>
            </div>
            <div
              className="absolute left-0 right-0 h-[20px] z-[10] pointer-events-none"
              style={{ bottom: "-10px" }}
            >
              <svg width="100%" height="20" viewBox="0 0 800 20" preserveAspectRatio="none">
                <path d="M0,0 L0,8 Q40,20 80,10 Q120,0 160,14 Q200,20 240,8 Q280,0 320,12 Q360,20 400,6 Q440,0 480,16 Q520,20 560,8 Q600,0 640,14 Q680,20 720,6 Q760,0 800,12 L800,0 Z" fill="#0D0A06" transform="scale(1,-1) translate(0,-20)" />
              </svg>
            </div>

            <div
              className="max-h-[500px] flex flex-col overflow-hidden"
              style={{
                backgroundColor: "#0D0A06",
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E\")",
                backgroundSize: "200px 200px",
              }}
            >
              {/* Header */}
              <div
                className="flex items-center gap-3 px-4 py-3 relative z-[3]"
                style={{
                  borderBottom: "1px solid rgba(139,0,0,0.3)",
                  background: "linear-gradient(to right, #1A0E05, #0D0A06)",
                }}
              >
                <span
                  className="w-2 h-2 rounded-full bg-crimson-mid animate-border-pulse"
                  style={{ boxShadow: "0 0 8px #CC0000" }}
                />
                <span className="font-cinzel text-[11px] tracking-widest2 text-bone">
                  DIGITAL SENSEI - TEMPLE ORACLE
                </span>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 min-h-0 relative z-[3]">
                {messages.map((m, i) => (
                  <div
                    key={i}
                    className="max-w-[85%] px-3 py-2 text-[12px] leading-relaxed font-body"
                    style={{
                      alignSelf: m.role === "user" ? "flex-end" : "flex-start",
                      background:
                        m.role === "user"
                          ? "linear-gradient(135deg, #3A0000, #1A0000)"
                          : "rgba(139,0,0,0.06)",
                      border: `1px solid ${m.role === "user" ? "#8B0000" : "rgba(139,0,0,0.2)"}`,
                      borderRadius: "2px",
                      boxShadow:
                        m.role === "user" ? "inset 0 1px 0 rgba(245,245,240,0.05)" : "none",
                      color: "#F5F5F0",
                      fontStyle: m.role === "assistant" ? "italic" : "normal",
                    }}
                  >
                    {m.content}
                  </div>
                ))}

                {loading && <div className="self-start text-crimson text-xl tracking-[0.3em]">...</div>}
                <div ref={bottomRef} />
              </div>

              {showChips && (
                <div
                  className="flex flex-wrap gap-2 px-3 pb-2 relative z-[3]"
                  style={{
                    opacity: chipsExiting ? 0 : 1,
                    transform: chipsExiting ? "translateY(-8px)" : "translateY(0)",
                    transition: "opacity 0.3s ease, transform 0.3s ease",
                  }}
                >
                  {starterChips.map((chip) => (
                    <button
                      key={chip}
                      onClick={() => {
                        setInput(chip);
                        void send(chip);
                      }}
                      className="border text-bone font-cinzel text-[9px] tracking-[0.2em]
                             px-[12px] py-[8px] transition-all duration-200"
                      style={{ border: "1px solid rgba(139,0,0,0.4)", background: "transparent" }}
                      onMouseEnter={(e) => {
                        const target = e.currentTarget as HTMLButtonElement;
                        target.style.borderColor = "#CC0000";
                        target.style.background = "rgba(139,0,0,0.12)";
                        target.style.color = "#CC0000";
                      }}
                      onMouseLeave={(e) => {
                        const target = e.currentTarget as HTMLButtonElement;
                        target.style.borderColor = "rgba(139,0,0,0.4)";
                        target.style.background = "transparent";
                        target.style.color = "#F5F5F0";
                      }}
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              )}

              {/* Input */}
              <div className="flex gap-2 p-3 relative z-[3]" style={{ borderTop: "1px solid #1A1A1A" }}>
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") void send();
                  }}
                  placeholder="Ask the Sensei..."
                  className="flex-1 bg-[#0D0D0D] border border-[#333] text-bone
                         px-3 py-2 text-[12px] font-mono outline-none
                         focus:border-crimson transition-colors duration-200"
                />
                <button
                  onClick={() => {
                    void send();
                  }}
                  className="bg-crimson text-bone px-4 py-2 font-cinzel text-sm
                         border-none transition-colors duration-200
                         hover:bg-crimson-mid"
                >
                  &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
