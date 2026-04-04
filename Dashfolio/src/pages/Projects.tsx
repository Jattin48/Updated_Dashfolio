// pages/Projects.tsx
import { useState, useEffect } from "react";
import Footer from "../components/Footer";

// Define what the project data looks like so TypeScript is happy
type ProjectType = {
  _id: string;
  title: string;
  description: string;
  techStack: string[];
  imgUrl: string;
  demoLink: string;
  githubLink: string;
};

export default function Projects() {
  const [projects, setProjects] = useState<ProjectType[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch projects from your backend when the page loads
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        // Make sure your backend server is running on port 5000!
        const response = await fetch('http://localhost:5000/api/projects');
        if (!response.ok) throw new Error('Failed to fetch projects');
        
        const data = await response.json();
        setProjects(data);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <>
      <header className="header">
        <h1>Projects.</h1>
        <p className="header-subtitle">
          A collection of my recent full-stack applications, frontend experiments,
          <br />
          and freelance client work.
        </p>
      </header>

      {/* Added minHeight so the footer doesn't jump up while loading */}
      <section className="projects-section" style={{ minHeight: '50vh', marginBottom: '60px' }}>
        {isLoading ? (
          <p style={{ color: '#a1a1aa', textAlign: 'center', marginTop: '40px' }}>
            Loading projects from database...
          </p>
        ) : projects.length === 0 ? (
          <p style={{ color: '#a1a1aa', textAlign: 'center', marginTop: '40px' }}>
            No projects found. Add some to your database!
          </p>
        ) : (
          <div className="cards-row projects-grid">
            {projects.map((project) => (
              <ProjectCard key={project._id} {...project} />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}

// Custom component to handle tech stack pills and links dynamically
function ProjectCard({
  title,
  description,
  techStack,
  imgUrl,
  demoLink,
  githubLink,
}: Omit<ProjectType, "_id">) { // Omit _id since it's not used in the UI rendering
  return (
    <article className="new-drop-card project-card">
      <img src={imgUrl} alt={`${title} preview`} className="new-drop-image" />
      <div className="new-drop-footer project-footer">
        <div className="new-drop-texts">
          <h3 className="new-drop-title">{title}</h3>
          <p className="new-drop-description">{description}</p>
          
          <div className="tech-stack-container" style={{ marginTop: '12px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {techStack.map((tech) => (
              <span 
                key={tech} 
                style={{
                  fontSize: '0.75rem',
                  padding: '4px 8px',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '4px',
                  color: '#aaa'
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="project-links" style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
          <a href={demoLink} target="_blank" rel="noopener noreferrer" className="btn" style={{ padding: '6px 12px', fontSize: '0.85rem' }}>Live Demo</a>
          <a href={githubLink} target="_blank" rel="noopener noreferrer" className="btn about-btn" style={{ padding: '6px 12px', fontSize: '0.85rem' }}>GitHub</a>
        </div>
      </div>
    </article>
  );
}