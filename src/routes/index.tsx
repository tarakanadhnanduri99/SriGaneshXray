import { createFileRoute, Link } from "@tanstack/react-router";
import { products, generalWhatsappUrl } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppGlyph } from "@/components/ProductIcon";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Sri Ganesh X-Ray & Allied Products — Guntur" },
      {
        name: "description",
        content:
          "Family-run distributor of X-ray & CT/MRI films, contrast media, ECG rolls, SpO2 probes and ultrasound consumables in Guntur.",
      },
    ],
  }),
});

function Home() {
  return (
    <>
      <section className="hero">
        <svg className="mandala" viewBox="0 0 200 200">
          <g fill="none" stroke="#1E2F4A" strokeWidth="0.4">
            <circle cx="100" cy="100" r="95" />
            <circle cx="100" cy="100" r="80" />
            <circle cx="100" cy="100" r="60" />
            <circle cx="100" cy="100" r="40" />
          </g>
        </svg>
        <div className="hero-inner">
          <img src="/SRIGANESH.png" alt="Sri Ganesh Hero" style={{ width: "220px", height: "220px", objectFit: "cover", borderRadius: "16px", zIndex: 2, position: "relative", boxShadow: "0 8px 24px rgba(0,0,0,0.12)", margin: "0 auto 18px", display: "block" }} />
          <span className="eyebrow">Guntur · Since years of service</span>
          <h1>
            Medical imaging &amp; diagnostic <em>consumables</em>, delivered on time.
          </h1>
          <p className="lede">
            Sri Ganesh X-Ray &amp; Allied Products supplies hospitals and diagnostic centres
            across Guntur with quality films, contrast media, lab kits and monitoring accessories.
          </p>
          <div className="hero-ctas">
            <Link to="/products" className="btn btn-primary">View Products</Link>
            <a href={generalWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
              <WhatsAppGlyph /> WhatsApp Us
            </a>
            <a href="tel:+919949271452" className="btn btn-outline">Call 99492 71452</a>
          </div>
          <div className="kolam" aria-hidden="true">
            {Array.from({ length: 7 }).map((_, i) => <span key={i} />)}
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="wrap about-grid">
          <div>
            <span className="eyebrow">Who we are</span>
            <h2 className="section-head" style={{ marginBottom: 22 }}>
              A family-run supplier hospitals have trusted for years
            </h2>
            <p>
              We stock and distribute the everyday consumables a diagnostic centre cannot
              function without — X-ray and CT/MRI films, contrast media, lab kits, and a full
              line of ECG and monitoring accessories.
            </p>
            <p>
              Every order is handled personally by our team, so what you receive is exactly what
              you ordered — quality supplies, correct batch, on time.
            </p>

          </div>
          <div className="badges">
            <div className="badge"><span className="num">GST</span><small>Registered Business</small></div>
            <div className="badge"><span className="num">MSME</span><small>Udyam Certified</small></div>
            <div className="badge"><span className="num">DL</span><small>Drug License</small></div>
            <div className="badge"><span className="num">24h</span><small>Prompt Delivery</small></div>
          </div>
        </div>
      </section>

      <section className="products" id="products">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">Distributors &amp; suppliers of</span>
            <h2>Everything your diagnostic table needs</h2>
          </div>
          <div className="product-grid">
            {products.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>

      <section className="why" id="why">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Why clinics choose us</span>
            <h2>Service that matches the trust you place in us</h2>
          </div>
          <div className="why-grid">
            <div className="why-item"><h3>Quality Assured</h3><p>Every film, gel and cable is sourced directly, never substituted.</p></div>
            <div className="why-item"><h3>Deep inventory</h3><p>Common consumables rarely run out, even during busy months.</p></div>
            <div className="why-item"><h3>Personal service</h3><p>Speak directly with our team for orders and urgent needs.</p></div>
            <div className="why-item"><h3>Fast turnaround</h3><p>Local delivery across Guntur, usually within the day.</p></div>
          </div>
        </div>
      </section>
    </>
  );
}
