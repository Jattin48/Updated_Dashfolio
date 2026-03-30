import StackSection from "../components/StackSection";
import Footer from "../components/Footer";

export default function Explore() {
  const thoughts = [
    { icon: "📈", title: "Productize Your Design Skills", category: "Business" },
    { icon: "🔗", title: "Designing for Shareability", category: "Design" },
    { icon: "📱", title: "The Age of Mobile and VR", category: "Business" },
    { icon: "💻", title: "Freelancing in Digital Design", category: "Business" },
    { icon: "🚀", title: "A New Era of Entrepreneurship", category: "Business" },
    { icon: "🎨", title: "The Evolution of Digital Design", category: "Design" },
  ];

  return (
    <>
      <header className="header">
        <h1>Hey, I'm Jattin.</h1>
        <h1>
          I design <span className="highlighted">software.</span>
        </h1>
        <p className="header-subtitle">
          The Original Dashboard-Styled Personal Website Template for
          <br />
          Framer just got a revamp – with Dashfolio NEO.
        </p>
        <div className="button-group">
          <button className="btn about-btn">About</button>
          <button className="btn email-btn">E-Mail</button>
        </div>
      </header>

      <section className="new-drops-section">
        <h2 className="section-title">New Drops</h2>
        <div className="cards-row">
          {[
            {
              imgUrl: "https://via.placeholder.com/600x320?text=Billify",
              title: "Billify",
              description: "A digital invoice template for designers.",
              price: "$25",
            },
            {
              imgUrl: "https://via.placeholder.com/600x320?text=Supply",
              title: "Supply",
              description: "Lemonsqueezy-powered digital store template.",
              price: "$99",
            },
          ].map(({ imgUrl, title, description, price }) => (
            <NewDropCard
              key={title}
              imgUrl={imgUrl}
              title={title}
              description={description}
              price={price}
            />
          ))}
        </div>
      </section>

      <section className="thoughts-section">
        <h2 className="section-title">Thoughts</h2>
        <p className="thoughts-subtitle">
          Sharing experiences, knowledge and videos on design & tech.
        </p>
        <div className="thoughts-columns">
          <div>
            {thoughts.slice(0, 3).map(({ icon, title, category }, idx) => (
              <ThoughtCard key={idx} icon={icon} title={title} category={category} />
            ))}
          </div>
          <div>
            {thoughts.slice(3).map(({ icon, title, category }, idx) => (
              <ThoughtCard key={idx} icon={icon} title={title} category={category} />
            ))}
          </div>
        </div>
      </section>

      <StackSection />
      <Footer />

      <a href="#" className="buy-template-btn" tabIndex={0}>
        Buy Template
      </a>
    </>
  );
}

// --- Sub-components specific to the Explore page ---

function NewDropCard({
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

function ThoughtCard({
  icon,
  title,
  category,
}: {
  icon: string;
  title: string;
  category: string;
}) {
  return (
    <article className="thought-item">
      <div className="thought-icon-box" aria-hidden="true">
        {icon}
      </div>
      <div className="thought-text">
        <h4 className="thought-title">{title}</h4>
        <p className="thought-category">{category}</p>
      </div>
    </article>
  );
}