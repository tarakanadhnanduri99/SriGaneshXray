import { createFileRoute } from "@tanstack/react-router";
import { generalWhatsappUrl } from "@/data/products";
import { WhatsAppGlyph, WhatsAppOutlineIcon } from "@/components/ProductIcon";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "Contact — Sri Ganesh X-Ray, Guntur" },
      { name: "description", content: "Call, WhatsApp or visit Sri Ganesh X-Ray & Allied Products in IPD Colony, Guntur." },
    ],
  }),
});

function Contact() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Get in touch</span>
          <h1>Visit, call, or send an order</h1>
          <p>Our team is available for orders, quotes and urgent requests throughout business hours.</p>
        </div>
      </section>

      <section className="contact">
        <div className="wrap contact-grid">
          <div>
            <div className="info-row">
              <svg viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>
              <div>
                <h4>Address</h4>
                <p>1st Floor, D.No. 69-15-1114, 8th Line, 2nd Cross Road,<br/>Near Govt. Urban Health Centre, IPD Colony,<br/>Guntur - 522 003, A.P. INDIA</p>
              </div>
            </div>

            <div className="info-row">
              <svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.4 2.1L8.1 9.7a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.9 2.2z"/></svg>
              <div style={{ width: "100%" }}>
                <h4>Call Us</h4>
                <ul className="team-list">
                  <li style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <a href="tel:+919949271452" style={{ flexGrow: 1 }}><span>N.V.S. Sankar <small style={{ fontWeight: 400, opacity: 0.7, fontSize: "0.85em", marginLeft: 4 }}>— Sales Head</small></span><b>99492 71452</b></a>
                    <a href="https://wa.me/919949271452" target="_blank" rel="noopener noreferrer" style={{ color: "var(--wa)", padding: "8px" }} aria-label="WhatsApp N.V.S. Sankar">
                      <WhatsAppOutlineIcon style={{ width: 20, height: 20 }} />
                    </a>
                  </li>
                  <li style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <a href="tel:+919440484352" style={{ flexGrow: 1 }}><span>N.V. Guna Sekhar <small style={{ fontWeight: 400, opacity: 0.7, fontSize: "0.85em", marginLeft: 4 }}>— Managing Director</small></span><b>94404 84352</b></a>
                    <a href="https://wa.me/919440484352" target="_blank" rel="noopener noreferrer" style={{ color: "var(--wa)", padding: "8px" }} aria-label="WhatsApp N.V. Guna Sekhar">
                      <WhatsAppOutlineIcon style={{ width: 20, height: 20 }} />
                    </a>
                  </li>
                  <li style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <a href="tel:+919949193254" style={{ flexGrow: 1 }}><span>N.V. Taraka Nadh <small style={{ fontWeight: 400, opacity: 0.7, fontSize: "0.85em", marginLeft: 4 }}>— Technical Head</small></span><b>99491 93254</b></a>
                    <a href="https://wa.me/919949193254" target="_blank" rel="noopener noreferrer" style={{ color: "var(--wa)", padding: "8px" }} aria-label="WhatsApp N.V. Taraka Nadh">
                      <WhatsAppOutlineIcon style={{ width: 20, height: 20 }} />
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="info-row">
              <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
              <div>
                <h4>Email</h4>
                <p><a href="mailto:xraysankar@gmail.com">xraysankar@gmail.com</a></p>
              </div>
            </div>

            <div style={{ marginTop: 8 }}>
              <a href={generalWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                <WhatsAppGlyph /> Chat on WhatsApp
              </a>
            </div>

            <div className="reg-line">
              GSTIN: 37ALYPN7920M2Z1 &nbsp;·&nbsp; UDYAM (MSME): AP-04-0000088<br/>
              D.L. No.: 20B:56/AP/GN(G)2009/W/G &nbsp;·&nbsp; 21B:56/AP/GN(G)2009/W/G
            </div>
          </div>

          <div className="map-card">
            <span className="eyebrow" style={{ color: "#C48A4C" }}>Find us</span>
            <h3>IPD Colony, Guntur</h3>
            <p>Near Govt. Urban Health Centre, 2nd Cross Road, 8th Line — a short walk from the main colony junction.</p>
            <a href="https://www.google.com/maps/search/?api=1&query=Sri+Ganesh+X-Ray+IPD+Colony+Guntur" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ position: "relative", zIndex: 1 }}>
              Get Directions
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
