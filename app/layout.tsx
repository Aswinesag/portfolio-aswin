// app/layout.tsx
import type { Metadata } from "next";
import "../styles/globals.css";
import LenisProvider from "@/components/ui/LenisProvider";

export const metadata: Metadata = {
  title:       "Aswin Kumar — Student | AI & ML Enthusiast | Intelligence Architect",
  description: "Samurai-themed portfolio of Aswin Kumar, AI-focused Computer Engineering student at Pillai College of Engineering.",
  keywords:    ["AI & ML Enthusiast", "Computer Engineering Student", "LLM", "FastAPI", "Kafka", "Portfolio"],
  authors:     [{ name: "Aswin Kumar", url: "mailto:aswinkumarak2005@gmail.com" }],
  openGraph: {
    title:       "Aswin Kumar — Digital Ronin",
    description: "Student | AI & Machine Learning Enthusiast | Intelligence Architect",
    type:        "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Preconnect for Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Cinzel:wght@400;600;800&family=Noto+Serif+JP:wght@300;400&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-void text-bone overflow-x-hidden">
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
