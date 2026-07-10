import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="site">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand" style={{ display: "flex", alignItems: "center" }}>
            <img src="/footer-logo.png" alt="Sri Ganesh Logo" style={{ height: "40px", width: "auto", borderRadius: "6px", marginRight: "12px" }} />
            <span>Sri Ganesh X-Ray &amp; Allied Products</span>
          </div>
          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/products">Products</Link>
            <Link to="/why-us">Why Us</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Sri Ganesh X-Ray &amp; Allied Products, Guntur.</span>
          <span>GSTIN: 37ALYPN7920M2Z1 · UDYAM: AP-04-0000088</span>
        </div>
      </div>
    </footer>
  );
}
