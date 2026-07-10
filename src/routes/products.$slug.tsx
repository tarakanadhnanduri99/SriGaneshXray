import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { products, whatsappUrl } from "@/data/products";
import { ProductIcon, WhatsAppGlyph } from "@/components/ProductIcon";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.title} — Sri Ganesh X-Ray` },
          { name: "description", content: loaderData.product.longDesc.slice(0, 155) },
        ]
      : [],
  }),
  component: ProductDetail,
  notFoundComponent: () => (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">404</span>
          <h1>Product not found</h1>
          <p>That product doesn't exist. Browse the full range instead.</p>
          <div className="hero-ctas" style={{ marginTop: 28 }}>
            <Link to="/products" className="btn btn-primary">All products</Link>
          </div>
        </div>
      </section>
    </>
  ),
});

function ProductDetail() {
  const { product } = Route.useLoaderData();
  const related = products.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Link to="/products" className="back-link">← Back to products</Link>
          <span className="eyebrow" style={{ display: "block", marginTop: 8 }}>Product</span>
          <h1>{product.title}</h1>
          <p>{product.shortDesc}</p>
        </div>
      </section>

      <section className="about">
        <div className="wrap pd-grid">
          <div className="pd-visual">
            <ProductIcon icon={product.icon} />
          </div>
          <div className="pd-body">
            <span className="eyebrow">Overview</span>
            <h2>{product.title}</h2>
            <p className="lead">{product.longDesc}</p>
            <ul className="pd-feats">
              {product.features.map((f: string) => <li key={f}>{f}</li>)}
            </ul>
            <div className="pd-actions">
              <a
                href={whatsappUrl(product.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa"
              >
                <WhatsAppGlyph /> Enquire on WhatsApp
              </a>
              <a href="tel:+919949271452" className="btn btn-outline">Call 99492 71452</a>
            </div>
          </div>
        </div>
      </section>

      <section className="products">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">You may also need</span>
            <h2>Related products</h2>
          </div>
          <div className="product-grid">
            {related.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>
    </>
  );
}
