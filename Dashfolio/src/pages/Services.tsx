import Footer from "../components/Footer";

const servicesData = [
  {
    title: "Full-Stack Development",
    description:
      "End-to-end web application development using the MERN stack (MongoDB, Express, React, Node.js). From database architecture to seamless user experiences.",
    price: "Custom Quote",
    imgUrl: "https://via.placeholder.com/600x320?text=Full-Stack+Dev",
  },
  {
    title: "Frontend & UI Design",
    description:
      "Crafting dynamic, responsive, and highly interactive user interfaces. Specializing in React, state-driven designs, and modern web aesthetics.",
    price: "Starts at $500",
    imgUrl: "https://via.placeholder.com/600x320?text=Frontend+Design",
  },
  {
    title: "Local Business Websites",
    description:
      "Custom digital storefronts and landing pages designed to give local businesses a beautiful, high-converting online presence.",
    price: "Starts at $300",
    imgUrl: "https://via.placeholder.com/600x320?text=Business+Sites",
  },
  {
    title: "Technical Consultation",
    description:
      "Architecture planning, code reviews, and technical strategy for your next big software project or application.",
    price: "$50 / hour",
    imgUrl: "https://via.placeholder.com/600x320?text=Consultation",
  },
];

export default function Services() {
  return (
    <>
      <header className="header">
        <h1>Services.</h1>
        <p className="header-subtitle">
          Partner with me to bring your digital ideas to life.
          <br />
          Available for freelance opportunities and custom development.
        </p>
      </header>

      <section className="services-section">
        <div className="cards-row services-grid">
          {servicesData.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

// Reusing the reliable card layout for visual consistency
function ServiceCard({
  title,
  description,
  price,
  imgUrl,
}: {
  title: string;
  description: string;
  price: string;
  imgUrl: string;
}) {
  return (
    <article className="new-drop-card">
      <img src={imgUrl} alt={`${title} service`} className="new-drop-image" />
      <div className="new-drop-footer">
        <div className="new-drop-texts">
          <h3 className="new-drop-title">{title}</h3>
          <p className="new-drop-description">{description}</p>
        </div>
        <span className="new-drop-price" style={{ fontWeight: 'bold', color: '#fff' }}>
          {price}
        </span>
      </div>
    </article>
  );
}