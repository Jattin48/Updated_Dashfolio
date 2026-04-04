// pages/Feed.tsx
import { useState, useEffect } from "react";
import Footer from "../components/Footer";

// Define the TypeScript type for your database documents
type FeedItemType = {
  _id: string;
  type: string;
  title: string;
  description: string;
  linkText: string | null;
  linkUrl: string | null;
  tag: string;
  createdAt: string;
};

export default function Feed() {
  const [feedItems, setFeedItems] = useState<FeedItemType[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch feed items from your backend when the page loads
  useEffect(() => {
    const fetchFeed = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/feed');
        if (!response.ok) throw new Error('Failed to fetch feed');
        
        const data = await response.json();
        setFeedItems(data);
      } catch (error) {
        console.error("Error fetching feed:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchFeed();
  }, []);

  // Helper to convert dates into "2 days ago", "Just now", etc.
  const getRelativeTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (seconds < 60) return "Just now";
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 30) return `${days}d ago`;
    
    // Fallback for older posts
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <>
      <header className="header">
        <h1>Activity Feed.</h1>
        <p className="header-subtitle">
          The latest updates, new YouTube videos, and quick thoughts
          <br />
          straight from my desk.
        </p>
      </header>

      <section className="feed-section" style={{ maxWidth: "700px", marginBottom: "60px", minHeight: "50vh" }}>
        {isLoading ? (
          <p style={{ color: '#a1a1aa', textAlign: 'center', marginTop: '40px' }}>Syncing timeline from database...</p>
        ) : feedItems.length === 0 ? (
          <p style={{ color: '#a1a1aa', textAlign: 'center', marginTop: '40px' }}>No activity yet. Add some to your database!</p>
        ) : (
          <div className="feed-timeline" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {feedItems.map((item) => (
              <FeedCard 
                key={item._id} 
                date={getRelativeTime(item.createdAt)}
                title={item.title}
                description={item.description}
                linkText={item.linkText}
                linkUrl={item.linkUrl}
                tag={item.tag}
              />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}

// Sub-component for individual feed items
function FeedCard({
  date,
  title,
  description,
  linkText,
  linkUrl,
  tag,
}: {
  date: string;
  title: string;
  description: string;
  linkText: string | null;
  linkUrl: string | null;
  tag: string;
}) {
  return (
    <article 
      className="feed-card" 
      style={{ 
        padding: "24px", 
        backgroundColor: "rgba(255, 255, 255, 0.03)", 
        border: "1px solid rgba(255, 255, 255, 0.1)", 
        borderRadius: "12px",
        transition: "background-color 0.2s ease"
      }}
      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)'}
      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)'}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
        <span style={{ fontSize: "0.85rem", color: "#a1a1aa" }}>{date}</span>
        <span style={{ fontSize: "0.75rem", padding: "4px 8px", backgroundColor: "rgba(255,255,255,0.1)", borderRadius: "4px", color: "#fff" }}>
          {tag}
        </span>
      </div>
      
      <h3 style={{ fontSize: "1.25rem", color: "#fff", marginBottom: "8px" }}>{title}</h3>
      <p style={{ color: "#a1a1aa", lineHeight: "1.6", marginBottom: linkText ? "16px" : "0" }}>
        {description}
      </p>

      {linkText && linkUrl && (
        <a 
          href={linkUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          style={{ color: "#fff", fontWeight: "bold", textDecoration: "none", fontSize: "0.9rem" }}
        >
          {linkText}
        </a>
      )}
    </article>
  );
}