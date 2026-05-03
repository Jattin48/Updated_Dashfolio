/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"project" | "thought" | "feed">("feed");
  const [statusMessage, setStatusMessage] = useState("");

  // Security Check: If there's no token in local storage, kick them out to the login page
  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/admin");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin");
  };

  // A reusable function to handle form submissions to your different API endpoints
  const handleSubmit = async (e: FormEvent<HTMLFormElement>, endpoint: string) => {
    e.preventDefault();
    setStatusMessage("Saving...");
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Special handling for the tech stack array in the Project form
    if (data.techStack && typeof data.techStack === "string") {
      data.techStack = data.techStack.split(",").map(item => item.trim()) as any;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // In a fully locked-down app, your backend would check this token before saving!
          "Authorization": `Bearer ${localStorage.getItem("adminToken")}` 
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatusMessage("✅ Successfully published!");
        form.reset();
        setTimeout(() => setStatusMessage(""), 3000);
      } else {
        setStatusMessage("❌ Error saving data. Check console.");
      }
    } catch (error) {
      console.error(error);
      setStatusMessage("❌ Network error.");
    }
  };

  return (
    <>
      <header className="header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>Command Center.</h1>
          <p className="header-subtitle" style={{ margin: 0 }}>Welcome back, Jattin.</p>
        </div>
        <button onClick={handleLogout} className="btn about-btn" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
          Log Out
        </button>
      </header>

      <section style={{ maxWidth: "800px", marginBottom: "60px" }}>
        
        {/* Tab Navigation */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '32px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '16px' }}>
          <TabButton active={activeTab === "feed"} onClick={() => setActiveTab("feed")}>+ New Feed Item</TabButton>
          <TabButton active={activeTab === "thought"} onClick={() => setActiveTab("thought")}>+ New Thought</TabButton>
          <TabButton active={activeTab === "project"} onClick={() => setActiveTab("project")}>+ New Project</TabButton>
        </div>

        {/* Status Message */}
        {statusMessage && (
          <div style={{ padding: '12px', marginBottom: '24px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '8px', color: '#fff', textAlign: 'center' }}>
            {statusMessage}
          </div>
        )}

        {/* --- FEED FORM --- */}
        {activeTab === "feed" && (
          <form onSubmit={(e) => handleSubmit(e, "feed")} className="admin-form">
            <h3 style={{ marginBottom: '20px' }}>Post to Timeline</h3>
            <div className="form-group">
              <label>Type</label>
              <select name="type" required>
                <option value="video">YouTube Video</option>
                <option value="update">Project Update</option>
                <option value="thought">Quick Thought</option>
              </select>
            </div>
            <div className="form-group">
              <label>Tag (e.g., "YouTube", "Insight")</label>
              <input type="text" name="tag" required />
            </div>
            <div className="form-group">
              <label>Title</label>
              <input type="text" name="title" required />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea name="description" rows={4} required></textarea>
            </div>
            <div className="form-group">
              <label>Link Text (Optional, e.g., "Watch on YouTube →")</label>
              <input type="text" name="linkText" />
            </div>
            <div className="form-group">
              <label>Link URL (Optional)</label>
              <input type="url" name="linkUrl" />
            </div>
            <button type="submit" className="btn" style={{ marginTop: '16px', width: '100%', padding: '12px' }}>Publish to Feed</button>
          </form>
        )}

        {/* --- THOUGHTS FORM --- */}
        {activeTab === "thought" && (
          <form onSubmit={(e) => handleSubmit(e, "thoughts")} className="admin-form">
            <h3 style={{ marginBottom: '20px' }}>Publish an Article</h3>
            <div className="form-group">
              <label>Emoji Icon</label>
              <input type="text" name="icon" defaultValue="💡" required />
            </div>
            <div className="form-group">
              <label>Title</label>
              <input type="text" name="title" required />
            </div>
            <div className="form-group">
              <label>Category</label>
              <input type="text" name="category" placeholder="e.g., Engineering, Design" required />
            </div>
            <div className="form-group">
              <label>Read Time</label>
              <input type="text" name="readTime" placeholder="e.g., 5 min read" required />
            </div>
            <button type="submit" className="btn" style={{ marginTop: '16px', width: '100%', padding: '12px' }}>Publish Thought</button>
          </form>
        )}

        {/* --- PROJECTS FORM --- */}
        {activeTab === "project" && (
          <form onSubmit={(e) => handleSubmit(e, "projects")} className="admin-form">
            <h3 style={{ marginBottom: '20px' }}>Add a Portfolio Project</h3>
            <div className="form-group">
              <label>Title</label>
              <input type="text" name="title" required />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea name="description" rows={3} required></textarea>
            </div>
            <div className="form-group">
              <label>Tech Stack (Comma separated, e.g., React, Node.js, MongoDB)</label>
              <input type="text" name="techStack" required />
            </div>
            <div className="form-group">
              <label>Image URL</label>
              <input type="url" name="imgUrl" placeholder="https://..." required />
            </div>
            <div className="form-group">
              <label>Live Demo Link (Optional)</label>
              <input type="url" name="demoLink" />
            </div>
            <div className="form-group">
              <label>GitHub Link (Optional)</label>
              <input type="url" name="githubLink" />
            </div>
            <button type="submit" className="btn" style={{ marginTop: '16px', width: '100%', padding: '12px' }}>Publish Project</button>
          </form>
        )}

      </section>

      {/* Embedded CSS just for the admin forms to keep it clean */}
      <style>{`
        .admin-form {
          background-color: rgba(255, 255, 255, 0.02);
          padding: 32px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 16px;
        }
        .form-group label {
          font-size: 0.85rem;
          color: #a1a1aa;
        }
        .form-group input, .form-group textarea, .form-group select {
          padding: 12px;
          border-radius: 8px;
          border: 1px solid #333;
          background-color: #111;
          color: #fff;
          font-family: inherit;
        }
      `}</style>
    </>
  );
}

// Helper component for the tabs
function TabButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button 
      onClick={onClick}
      style={{
        background: active ? '#fff' : 'transparent',
        color: active ? '#000' : '#a1a1aa',
        border: 'none',
        padding: '8px 16px',
        borderRadius: '20px',
        cursor: 'pointer',
        fontWeight: active ? 'bold' : 'normal',
        transition: 'all 0.2s ease'
      }}
    >
      {children}
    </button>
  );
}