import { Link } from "@tanstack/react-router";
import type { Product } from "@/data/products";
import { whatsappUrl } from "@/data/products";
import { ProductIcon, WhatsAppGlyph } from "./ProductIcon";

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="product-card">
      <ProductIcon icon={product.icon} className="pc-icon" />
      <h3>{product.title}</h3>
      <p>{product.shortDesc}</p>
      <div className="product-actions">
        <Link to="/products/$slug" params={{ slug: product.slug }} className="pc-link">
          Learn more →
        </Link>
        <a
          className="wa-btn"
          href={whatsappUrl(product.title)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Enquire about ${product.title} on WhatsApp`}
        >
          <WhatsAppGlyph />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
