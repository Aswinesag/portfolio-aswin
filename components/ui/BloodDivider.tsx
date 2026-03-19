// components/ui/BloodDivider.tsx

export default function BloodDivider() {
  return (
    <div className="relative h-[60px] flex items-center px-10 overflow-visible" aria-hidden>
      <div
        className="flex-1 h-px"
        style={{ background: "linear-gradient(to right, transparent, #8B0000, transparent)" }}
      />
      <div
        className="w-2 h-2 rounded-full bg-crimson mx-4"
        style={{ boxShadow: "0 0 12px #CC0000" }}
      />
      <div
        className="flex-1 h-px"
        style={{ background: "linear-gradient(to right, transparent, #8B0000, transparent)" }}
      />
    </div>
  );
}
