import Footer from "../components/Footer";

// You can easily add, remove, or edit your digital products here.
const products = [
  {
    imgUrl: "https://via.placeholder.com/600x320?text=Billify",
    title: "Billify",
    description: "A digital invoice template for modern designers.",
    price: "$25",
  },
  {
    imgUrl: "https://via.placeholder.com/600x320?text=Supply",
    title: "Supply",
    description: "Lemonsqueezy-powered digital store template.",
    price: "$99",
  },
  {
    imgUrl: "https://via.placeholder.com/600x320?text=Linx",
    title: "Linx",
    description: "A sleek link-in-bio template for creators.",
    price: "$15",
  },
  {
    imgUrl: "https://via.placeholder.com/600x320?text=CourseOS",
    title: "CourseOS",
    description: "The ultimate Notion dashboard for course creators.",
    price: "$49",
  },
];

export default function Boutique() {
  return (
    <>
      <header className="header">
        <h1>Boutique.</h1>
        <p className="header-subtitle">
          Premium digital assets, Framer templates, and resources
          <br />
          designed to help you build and sell faster.
        </p>
      </header>

      <section className="new-drops-section">
        <div className="cards-row boutique-grid">
          {products.map(({ imgUrl, title, description, price }) => (
            <ProductCard
              key={title}
              imgUrl={imgUrl}
              title={title}
              description={description}
              price={price}
            />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

// Reusing the same card structure from Explore.tsx for visual consistency
function ProductCard({
  imgUrl,
  title,
  description,
  price,
}: {
  imgUrl: string;
  title: string;
  description: string;
  price: string;
}) {
  return (
    <article className="new-drop-card">
      <img src={imgUrl} alt={`${title} preview`} className="new-drop-image" />
      <div className="new-drop-footer">
        <div className="new-drop-texts">
          <h3 className="new-drop-title">{title}</h3>
          <p className="new-drop-description">{description}</p>
        </div>
        <span className="new-drop-price">{price}</span>
      </div>
    </article>
  );
}