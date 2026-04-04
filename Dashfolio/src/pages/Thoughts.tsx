// pages/Thoughts.tsx
import { useState, useEffect } from "react";
import Footer from "../components/Footer";

// Define the TypeScript type for your database documents
type ThoughtType = {
  _id: string;
  icon: string;
  title: string;
  category: string;
  readTime: string;
  createdAt: string;
};

export default function Thoughts() {
  const [thoughts, setThoughts] = useState<ThoughtType[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch thoughts from your backend when the page loads
  useEffect(() => {
    const fetchThoughts = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/thoughts');
        if (!response.ok) throw new Error('Failed to fetch thoughts');
        
        const data = await response.json();
        setThoughts(data);
      } catch (error) {
        console.error("Error fetching thoughts:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchThoughts();
  }, []);

  // Helper function to format MongoDB ISO dates into "Mon DD, YYYY"
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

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

      <section className="thoughts-list-section" style={{ maxWidth: '800px', marginBottom: '60px', minHeight: '50vh' }}>
        {isLoading ? (
          <p style={{ color: '#a1a1aa', textAlign: 'center', marginTop: '40px' }}>Loading thoughts from database...</p>
        ) : thoughts.length === 0 ? (
          <p style={{ color: '#a1a1aa', textAlign: 'center', marginTop: '40px' }}>No thoughts published yet. Add some to your database!</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {thoughts.map((article) => (
              <ArticleCard 
                key={article._id} 
                icon={article.icon}
                title={article.title}
                category={article.category}
                readTime={article.readTime}
                date={formatDate(article.createdAt)}
              />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}

// Sub-component for individual articles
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
        transition: 'background-color 0.2s ease',
        backgroundColor: 'rgba(255, 255, 255, 0.02)',
        borderRadius: '12px',
        border: '1px solid rgba(255, 255, 255, 0.05)'
      }}
      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)'}
      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.02)'}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div className="thought-icon-box" aria-hidden="true" style={{ fontSize: '1.5rem' }}>
          {icon}
        </div>
        <div>
          <h3 className="thought-title" style={{ fontSize: '1.1rem', marginBottom: '4px', color: '#fff' }}>
            {title}
          </h3>
          <p className="thought-category" style={{ fontSize: '0.85rem', color: '#a1a1aa', margin: 0 }}>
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