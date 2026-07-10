import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About — Sri Ganesh X-Ray & Allied Products" },
      {
        name: "description",
        content:
          "A Guntur-based family business supplying medical imaging and diagnostic consumables to hospitals across Andhra Pradesh.",
      },
    ],
  }),
});

function About() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">About us</span>
          <h1>Trusted by clinics across Guntur</h1>
          <p>Three generations of the family, one commitment — quality products delivered on time.</p>
        </div>
      </section>

      <section className="about">
        <div className="wrap about-grid">
          <div>
            <span className="eyebrow">Our story</span>
            <h2 className="section-head" style={{ marginBottom: 22 }}>
              Built on relationships with radiologists and lab teams
            </h2>
            <p>
              Sri Ganesh X-Ray &amp; Allied Products was founded to serve the diagnostic
              community in and around Guntur with a simple promise — the right product,
              in the right box, at the right time.
            </p>
            <p>
              Today we supply hospitals, diagnostic centres and standalone clinics with
              X-ray films, CT/MRI films, contrast media, lab reagents, ECG rolls, SpO2
              probes, NIBP cuffs and ultrasound consumables. Every order is checked,
              packed and handed over personally by our small family team.
            </p>
            <div className="stat-row">
              <div className="stat-item"><span className="stat-num">8</span><small>Product Categories</small></div>
              <div className="stat-item"><span className="stat-num">100+</span><small>Clinics Served</small></div>
              <div className="stat-item"><span className="stat-num">24h</span><small>Local Delivery</small></div>
            </div>
          </div>
          <div className="badges">
            <div className="badge"><span className="num">GST</span><small>Registered Business</small></div>
            <div className="badge"><span className="num">MSME</span><small>Udyam Certified</small></div>
            <div className="badge"><span className="num">DL</span><small>Drug License Holder</small></div>
          </div>
        </div>
      </section>

      <section className="why">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">What we stand for</span>
            <h2>Reliability our customers can plan around</h2>
          </div>
          <div className="why-grid">
            <div className="why-item"><h3>Authorised sourcing</h3><p>Direct channels from manufacturers and national distributors — no grey stock.</p></div>
            <div className="why-item"><h3>Correct batch</h3><p>Batches and expiry are checked before dispatch, every single time.</p></div>
            <div className="why-item"><h3>Fair pricing</h3><p>Transparent quotes for hospitals, standalone centres, and repeat buyers.</p></div>
            <div className="why-item"><h3>Emergency support</h3><p>Urgent stock requests handled the same day, wherever possible.</p></div>
          </div>
          <div style={{ marginTop: 48 }}>
            <Link to="/contact" className="btn btn-primary">Talk to our team</Link>
          </div>
        </div>
      </section>
    </>
  );
}
