import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/products/")({
  component: ProductsIndex,
  head: () => ({
    meta: [
      { title: "Products — Sri Ganesh X-Ray & Allied Products" },
      { name: "description", content: "Browse medical X-ray films, CT/MRI films, contrast media, ECG rolls, SpO2 probes, NIBP cuffs and ultrasound consumables." },
    ],
  }),
});

function ProductsIndex() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Products</span>
          <h1>Everything your diagnostic table needs</h1>
          <p>Explore our full range and tap the WhatsApp button on any card to enquire directly.</p>
        </div>
      </section>

      <section className="products">
        <div className="wrap">
          <div className="product-grid">
            {products.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>
    </>
  );
}
