import Footer from "../components/Footer";

// Your feed data: Mix of videos, project updates, and quick thoughts
const feedItems = [
  {
    id: 1,
    type: "video",
    date: "Just now",
    title: "Mastering Graph Algorithms in JS",
    description: "Just dropped a new video breaking down Dijkstra's algorithm and how to implement it cleanly in JavaScript. Essential for your next DSA interview!",
    linkText: "Watch on YouTube →",
    linkUrl: "https://youtube.com",
    tag: "YouTube",
  },
  {
    id: 2,
    type: "update",
    date: "2 days ago",
    title: "Liquid UI is officially live 🚀",
    description: "After weeks of tweaking the sentiment analysis API, the dynamic frontend is finally behaving. Really proud of how the UI shifts based on the text inputs.",
    linkText: "Check the Repo →",
    linkUrl: "https://github.com",
    tag: "Project Update",
  },
  {
    id: 3,
    type: "thought",
    date: "1 week ago",
    title: "Why React Server Components are game-changing",
    description: "Been reading up on RSCs lately. The ability to keep heavy dependencies on the server while still shipping interactive UI is going to completely shift how we build full-stack apps.",
    linkText: null,
    linkUrl: null,
    tag: "Insight",
  },
];

export default function Feed() {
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

      <section className="feed-section" style={{ maxWidth: "700px", marginBottom: "60px" }}>
        <div className="feed-timeline" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {feedItems.map((item) => (
            <FeedCard key={item.id} {...item} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

// Custom component for the timeline look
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
        borderRadius: "12px" 
      }}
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