import type { Product } from "@/data/products";

export function ProductIcon({ icon, className }: { icon: Product["icon"]; className?: string }) {
  const common = {
    viewBox: "0 0 24 24",
    className,
  } as const;
  switch (icon) {
    case "xray":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="1" />
          <circle cx="8" cy="12" r="2" />
          <path d="M14 9h4M14 12h4M14 15h4" />
        </svg>
      );
    case "ct":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="3" />
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
        </svg>
      );
    case "contrast":
      return (
        <svg {...common}>
          <path d="M12 3c3 4 5 6.5 5 10a5 5 0 0 1-10 0c0-3.5 2-6 5-10z" />
        </svg>
      );
    case "ecg":
      return (
        <svg {...common}>
          <path d="M3 12h4l2-7 4 14 2-7h6" />
        </svg>
      );
    case "ecgcable":
      return (
        <svg {...common}>
          <path d="M4 12a8 8 0 1 1 16 0" />
          <path d="M4 12v5a2 2 0 0 0 2 2h1M20 12v5a2 2 0 0 1-2 2h-1" />
        </svg>
      );
    case "spo2":
      return (
        <svg {...common}>
          <path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z" />
        </svg>
      );
    case "cuff":
      return (
        <svg {...common}>
          <rect x="4" y="9" width="16" height="7" rx="2" />
          <path d="M8 9V7a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      );
    case "sony":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="2.5" />
        </svg>
      );
  }
}

export function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
    </svg>
  );
}

export function WhatsAppOutlineIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
    </svg>
  );
}
