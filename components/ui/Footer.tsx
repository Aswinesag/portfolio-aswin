// components/ui/Footer.tsx
import KatanaSVG from "@/components/ui/KatanaSVG";
import { PERSON } from "@/lib/data";

export default function Footer() {
  return (
    <footer
      className="flex items-center justify-between px-[60px] py-8"
      style={{ borderTop: "1px solid #1A1A1A", background: "rgba(0,0,0,0.9)" }}
    >
      <span className="font-mono text-[10px] tracking-widest2 text-[#333] uppercase">
        © {new Date().getFullYear()} {PERSON.name} — All rights reserved
      </span>

      <KatanaSVG className="w-[120px] h-auto opacity-30" />

      <span className="font-mono text-[10px] tracking-widest2 text-[#333] uppercase">
        {PERSON.location}
      </span>
    </footer>
  );
}
