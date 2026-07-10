export const WHATSAPP_NUMBER = "919949271452"; // Sri Ganesh X-Ray primary WhatsApp

export type Product = {
  slug: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  features: string[];
  icon: "xray" | "ct" | "contrast" | "ecg" | "ecgcable" | "spo2" | "cuff" | "sony";
};

export const products: Product[] = [
  {
    slug: "medical-x-ray-films",
    title: "Medical X-Ray Films",
    shortDesc: "All standard sizes, trusted brands.",
    longDesc:
      "Full range of medical X-ray films for general radiography — stocked in every standard size and packaged in original sealed boxes. Sourced directly from authorised channels for consistent density and contrast.",
    features: [
      "Sizes 8×10, 10×12, 12×15, 14×14, 14×17 and more",
      "Blue and green sensitive emulsions",
      "Original sealed packing, correct batch",
      "Bulk pricing for hospitals and diagnostic centres",
    ],
    icon: "xray",
  },
  {
    slug: "ct-mri-films",
    title: "CT & MRI Films",
    shortDesc: "High-clarity imaging film for every scanner.",
    longDesc:
      "Dry imaging films compatible with the leading CT and MRI printers. Sharp greyscale rendition for accurate reporting, delivered in sealed cartons.",
    features: [
      "Compatible with Fuji, Kodak, Konica, AGFA printers",
      "Sizes 8×10, 10×12, 11×14, 14×17",
      "Consistent optical density",
      "Stored in climate-controlled conditions",
    ],
    icon: "ct",
  },
  {
    slug: "contrast-lab-kits",
    title: "Contrast & Lab Kits",
    shortDesc: "Contrast media and diagnostic lab kits.",
    longDesc:
      "Iodinated contrast media for CT and angiography plus a curated range of diagnostic lab kits — dated stock, temperature-monitored during transit.",
    features: [
      "Non-ionic contrast agents (Iohexol, Iopamidol, Iodixanol)",
      "Barium suspensions",
      "Diagnostic reagent and test kits",
      "Cold-chain handled deliveries",
    ],
    icon: "contrast",
  },
  {
    slug: "ecg-rolls",
    title: "ECG Rolls",
    shortDesc: "All company ECG recording rolls in stock.",
    longDesc:
      "Thermal ECG recording paper for every major machine — smooth feed, clean trace, no jamming.",
    features: [
      "50mm, 80mm, 110mm, 210mm widths",
      "Z-fold and roll formats",
      "Compatible with BPL, Schiller, Nihon Kohden, GE, Philips",
      "High-quality grid printing for accurate readings",
    ],
    icon: "ecg",
  },
  {
    slug: "ecg-gel-cable",
    title: "ECG Gel & Cable",
    shortDesc: "Conducting gel and patient cables.",
    longDesc:
      "Conductive ECG gel and full patient-cable assemblies. Reliable contact, low artefact, replacement-ready leads for busy OPDs.",
    features: [
      "250ml, 500ml, 5L gel packs",
      "3-lead, 5-lead, 10-lead patient cables",
      "Banana / snap / clip terminations",
      "OEM-compatible connectors",
    ],
    icon: "ecgcable",
  },
  {
    slug: "spo2-probes",
    title: "SpO2 Probes",
    shortDesc: "Reliable pulse-oximetry probes.",
    longDesc:
      "Adult, paediatric and neonatal SpO2 sensors with clean signal and long service life. Original and OEM-compatible options in stock.",
    features: [
      "Finger clip, wrap and Y-type",
      "Nellcor, Masimo, BCI, Nihon Kohden compatible",
      "Reusable and disposable variants",
      "Adult / paediatric / neonatal",
    ],
    icon: "spo2",
  },
  {
    slug: "nibp-cuffs-hfnc-cannula",
    title: "NIBP Cuffs & HFNC Cannula",
    shortDesc: "Blood-pressure cuffs and nasal cannula.",
    longDesc:
      "Non-invasive BP cuffs across every size, plus high-flow nasal cannula sets for critical care and post-op wards.",
    features: [
      "Neonate, infant, child, adult, large-adult, thigh",
      "Single and dual tube",
      "Reusable and disposable HFNC circuits",
      "Compatible with major monitors and HFNC systems",
    ],
    icon: "cuff",
  },
  {
    slug: "sony-scan-rolls-gel",
    title: "Sony Scan Rolls & Gel",
    shortDesc: "Ultrasound printer rolls and scan gel.",
    longDesc:
      "Premium Sony UPP printer rolls and ultrasound coupling gel — the day-to-day consumables scan rooms cannot afford to run out of.",
    features: [
      "Sony UPP-110S, UPP-110HG, UPP-110HD rolls",
      "Standard density and high-density variants",
      "5L ultrasound scan gel packs",
      "Bulk delivery across Guntur, same day",
    ],
    icon: "sony",
  },
];

export function whatsappUrl(productTitle: string) {
  const msg = `Hii, I'm messaging to enquiry on ${productTitle}. Please share availability and pricing.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

export function generalWhatsappUrl(text = "Hii, I'd like to enquire about your products.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
