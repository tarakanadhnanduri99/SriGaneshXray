import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/why-us")({
  component: WhyUs,
  head: () => ({
    meta: [
      { title: "Why Us — Sri Ganesh X-Ray & Allied Products" },
      { name: "description", content: "Why hospitals and diagnostic centres in Guntur choose Sri Ganesh X-Ray for their consumables." },
    ],
  }),
});

function WhyUs() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Why us</span>
          <h1>Service that matches the trust you place in us</h1>
          <p>Quality supplies, deep inventory, personal service, and fast local delivery — the four things a busy diagnostic table actually needs.</p>
        </div>
      </section>

      <section className="why">
        <div className="wrap">
          <div className="why-grid">
            <div className="why-item"><h3>Quality Assured</h3><p>Every film, gel and cable is sourced directly from authorised channels, never substituted.</p></div>
            <div className="why-item"><h3>Deep inventory</h3><p>Common consumables rarely run out, even during peak months and health camps.</p></div>
            <div className="why-item"><h3>Personal service</h3><p>Speak directly with our team for orders, urgent needs and product advice.</p></div>
            <div className="why-item"><h3>Fast turnaround</h3><p>Local delivery across Guntur, usually within the day of confirming your order.</p></div>
            <div className="why-item"><h3>Correct batch every time</h3><p>Batch, expiry and packaging are re-checked before every dispatch.</p></div>
            <div className="why-item"><h3>Cold-chain aware</h3><p>Contrast and reagent orders are handled with the storage they need.</p></div>
            <div className="why-item"><h3>Transparent quoting</h3><p>Clear pricing on WhatsApp or over a call — no surprises on the invoice.</p></div>
            <div className="why-item"><h3>Regulatory ready</h3><p>GST, MSME (Udyam) and Drug License documentation available on request.</p></div>
          </div>
        </div>
      </section>
    </>
  );
}
