import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/why-us", label: "Why Us" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const { location } = useRouterState();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site${scrolled ? " scrolled" : ""}`}>
      <div className="wrap">
        <nav className="site">
          <Link to="/" className="brand" aria-label="Sri Ganesh X-Ray — home">
            <img src="/SRIGANESH.png" alt="Sri Ganesh Logo" style={{ height: "40px", width: "auto", borderRadius: "6px", marginRight: "8px" }} />
            <div className="brand-text">
              Sri Ganesh X-Ray<span>&amp; Allied Products</span>
            </div>
          </Link>
          <div className="nav-links">
            {NAV.map((n) => {
              const active =
                n.to === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(n.to);
              return (
                <Link key={n.to} to={n.to} className={active ? "active" : ""}>
                  {n.label}
                </Link>
              );
            })}
          </div>
          <a href="tel:+919949271452" className="nav-cta">
            Call Now
          </a>
        </nav>
      </div>
    </header>
  );
}
