import Footer from "../components/Footer";

// Expanded blog data with dates and read times
const thoughtsData = [
  { 
    id: 1,
    icon: "🧠", 
    title: "Breaking Down Graph Algorithms", 
    category: "Engineering",
    date: "Apr 2, 2026",
    readTime: "8 min read"
  },
  { 
    id: 2,
    icon: "⚡", 
    title: "Optimizing React Re-renders in Complex UIs", 
    category: "Engineering",
    date: "Mar 15, 2026",
    readTime: "6 min read"
  },
  { 
    id: 3,
    icon: "📈", 
    title: "Productize Your Design Skills", 
    category: "Business",
    date: "Feb 28, 2026",
    readTime: "5 min read"
  },
  { 
    id: 4,
    icon: "🔗", 
    title: "Designing for Shareability", 
    category: "Design",
    date: "Feb 10, 2026",
    readTime: "4 min read"
  },
  { 
    id: 5,
    icon: "📱", 
    title: "The Age of Mobile and VR", 
    category: "Business",
    date: "Jan 22, 2026",
    readTime: "5 min read"
  },
  { 
    id: 6,
    icon: "💻", 
    title: "Freelancing in Digital Design", 
    category: "Business",
    date: "Jan 05, 2026",
    readTime: "7 min read"
  },
];

export default function Thoughts() {
  return (
    <>
      <header className="header">
        <h1>Thoughts.</h1>
        <p className="header-subtitle">
          Long-form articles, engineering deep dives, and reflections
          <br />
          on design, tech, and building products.
        </p>
      </header>

      <section className="thoughts-list-section" style={{ maxWidth: '800px', marginBottom: '60px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {thoughtsData.map((article) => (
            <ArticleCard key={article.id} {...article} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

// An expanded version of your ThoughtCard for the dedicated blog page
function ArticleCard({
  icon,
  title,
  category,
  date,
  readTime,
}: {
  icon: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
}) {
  return (
    <article 
      className="thought-item" 
      style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        padding: '20px',
        cursor: 'pointer',
        transition: 'background-color 0.2s ease'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div className="thought-icon-box" aria-hidden="true" style={{ fontSize: '1.5rem' }}>
          {icon}
        </div>
        <div>
          <h3 className="thought-title" style={{ fontSize: '1.1rem', marginBottom: '4px', color: '#fff' }}>
            {title}
          </h3>
          <p className="thought-category" style={{ fontSize: '0.85rem', color: '#a1a1aa' }}>
            {category} • {date}
          </p>
        </div>
      </div>
      
      <div style={{ fontSize: '0.85rem', color: '#666', whiteSpace: 'nowrap' }}>
        {readTime}
      </div>
    </article>
  );
}