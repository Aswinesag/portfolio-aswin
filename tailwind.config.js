/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void:          "#000000",
        shadow:        "#1A1A1A",
        bone:          "#F5F5F0",
        crimson:       "#8B0000",
        "crimson-mid": "#CC0000",
        "crimson-glow":"#FF1A1A",
        steel:         "#C0C0C0",
        ash:           "#555555",
        ember:         "#3A0000",
      },
      fontFamily: {
        brush:  ["'Cinzel Decorative'", "'Noto Serif JP'", "serif"],
        cinzel: ["'Cinzel'",            "serif"],
        body:   ["'Crimson Text'",      "Georgia", "serif"],
        mono:   ["'Courier New'",       "monospace"],
      },
      letterSpacing: {
        widest2: "0.3em",
        widest3: "0.4em",
        widest4: "0.5em",
      },
      animation: {
        "kanji-float":   "kanjiFloat 10s ease-in-out infinite",
        "hero-reveal":   "heroReveal 1.2s cubic-bezier(0.77,0,0.175,1) both",
        "katana-slide":  "katanaSlide 1.2s cubic-bezier(0.77,0,0.175,1) both",
        "fade-in-up":    "fadeInUp 1s ease both",
        "blood-drip":    "bloodDrip 2s ease-in-out infinite",
        "border-pulse":  "borderPulse 2s ease-in-out infinite",
        "mask-pulse":    "maskPulse 3s ease-in-out infinite",
        "chat-slide-in": "chatSlideIn 0.3s ease both",
        "slash-reveal":  "slashReveal 0.8s cubic-bezier(0.77,0,0.175,1) forwards",
        "slash-line":    "slashLine 0.4s ease-out forwards",
      },
      keyframes: {
        kanjiFloat: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)", opacity: "0.04" },
          "50%":      { transform: "translateY(-20px) rotate(3deg)", opacity: "0.07" },
        },
        heroReveal: {
          from: { opacity: "0", transform: "translateY(40px) skewY(-2deg)" },
          to:   { opacity: "1", transform: "translateY(0) skewY(0)" },
        },
        katanaSlide: {
          from: { opacity: "0", transform: "translateX(-200px) rotate(-5deg)" },
          to:   { opacity: "1", transform: "translateX(0) rotate(0)" },
        },
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        bloodDrip: {
          "0%":    { height: "0",    opacity: "1" },
          "100%":  { height: "60px", opacity: "0" },
        },
        borderPulse: {
          "0%, 100%": { opacity: "0.4" },
          "50%":      { opacity: "1" },
        },
        maskPulse: {
          "0%, 100%": { boxShadow: "0 0 15px rgba(139,0,0,0.5)" },
          "50%":      { boxShadow: "0 0 30px #CC0000, 0 0 60px rgba(139,0,0,0.27)" },
        },
        chatSlideIn: {
          from: { opacity: "0", transform: "translateY(20px) scale(0.95)" },
          to:   { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        slashReveal: {
          "0%":   { clipPath: "polygon(0 0,100% 0,100% 100%,0 100%)", opacity: "1" },
          "100%": { clipPath: "polygon(50% 0,50% 0,50% 100%,50% 100%)", opacity: "0" },
        },
        slashLine: {
          "0%":   { height: "0",    opacity: "1" },
          "50%":  { height: "100vh",opacity: "1" },
          "100%": { height: "100vh",opacity: "0" },
        },
      },
      backgroundImage: {
        "void-radial":    "radial-gradient(ellipse at center, #1A0000 0%, #000 70%)",
        "crimson-glow-r": "radial-gradient(circle at 40% 40%, #2A0000, #000)",
        "blade-grad":     "linear-gradient(to right, #F5F5F0 0%, #C0C0C0 70%, rgba(139,0,0,0.5) 100%)",
      },
      boxShadow: {
        crimson:       "0 0 15px rgba(139,0,0,0.5)",
        "crimson-lg":  "0 0 30px #CC0000, 0 0 60px rgba(139,0,0,0.27)",
        "crimson-xl":  "0 20px 60px rgba(139,0,0,0.2), inset 0 0 60px rgba(139,0,0,0.03)",
        "crimson-btn": "0 0 40px rgba(139,0,0,0.4)",
      },
    },
  },
  plugins: [],
};
