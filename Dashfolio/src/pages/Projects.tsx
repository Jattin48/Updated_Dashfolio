import Footer from "../components/Footer";

// Your actual project data
const projectsData = [
  {
    title: "UNIVERSE",
    description:
      "A comprehensive full-stack college selection platform designed to help students navigate their educational options.",
    techStack: ["MongoDB", "Express", "React", "Node.js"],
    imgUrl: "https://via.placeholder.com/600x320?text=UNIVERSE+Project",
    demoLink: "#",
    githubLink: "#",
  },
  {
    title: "Liquid UI",
    description:
      "An innovative web application where the frontend user interface dynamically adapts and changes based on the sentiment of the user's text input.",
    techStack: ["MERN Stack", "Sentiment Analysis API"],
    imgUrl: "https://via.placeholder.com/600x320?text=Liquid+UI",
    demoLink: "#",
    githubLink: "#",
  },
  {
    title: "Varanasi Chocolatiers",
    description:
      "A custom-built digital storefront and landing page for a local homemade chocolate business, featuring a highly visual and appetizing design.",
    techStack: ["React", "CSS", "Frontend"],
    imgUrl: "https://via.placeholder.com/600x320?text=Chocolate+Store",
    demoLink: "#",
    githubLink: "#",
  },
  {
    title: "Personal Dashboard UI",
    description:
      "A sleek, framer-inspired personal portfolio and dashboard built to showcase projects, digital products, and thoughts.",
    techStack: ["MERN Stack", "Google Stitch", "React Router"],
    imgUrl: "https://via.placeholder.com/600x320?text=Portfolio+Dashboard",
    demoLink: "#",
    githubLink: "#",
  },
];

export default function Projects() {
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

      <section className="projects-section">
        <div className="cards-row projects-grid">
          {projectsData.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

// Custom component for Projects to handle tech stack pills and links
function ProjectCard({
  title,
  description,
  techStack,
  imgUrl,
  demoLink,
  githubLink,
}: {
  title: string;
  description: string;
  techStack: string[];
  imgUrl: string;
  demoLink: string;
  githubLink: string;
}) {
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
          <a href={demoLink} className="btn" style={{ padding: '6px 12px', fontSize: '0.85rem' }}>Live Demo</a>
          <a href={githubLink} className="btn about-btn" style={{ padding: '6px 12px', fontSize: '0.85rem' }}>GitHub</a>
        </div>
      </div>
    </article>
  );
}