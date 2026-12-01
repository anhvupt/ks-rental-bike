import { shop } from "@/data/shop";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="14" fill="#0D0F12" />
        <rect
          x="0.75"
          y="0.75"
          width="62.5"
          height="62.5"
          rx="13.25"
          fill="none"
          stroke="rgba(255,255,255,0.10)"
          strokeWidth="1.5"
        />
        <path
          d="M12 46 C22 28, 30 22, 52 18"
          fill="none"
          stroke="#F97316"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="20" cy="46" r="5.5" fill="none" stroke="#F3F4F6" strokeWidth="2.4" />
        <circle cx="42" cy="44" r="6.2" fill="none" stroke="#F3F4F6" strokeWidth="2.4" />
        <path
          d="M24.5 45.2 L31 30.5 L40.5 31.5 L42 38"
          fill="none"
          stroke="#F3F4F6"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="50.5" cy="16.5" r="3.2" fill="#FF6B1A" />
      </svg>
      <span className="leading-tight">
        <span className="block font-display text-[0.95rem] tracking-tight text-paper">
          {shop.shortName}
        </span>
        <span className="block text-[0.65rem] uppercase tracking-[0.18em] text-steel">
          Đà Lạt
        </span>
      </span>
    </span>
  );
}
