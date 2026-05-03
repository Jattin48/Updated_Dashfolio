import { Link } from 'react-router-dom';
import '../components/Landing.css'; // Import the new vanilla CSS file

function Landing() {
  return (
    <div className="landing-wrapper">

      {/* Navigation */}
      <nav className="landing-nav">
        <Link to="/" className="nav-brand">Jattin<span>.</span></Link>
        <div className="nav-links">
          <Link to="/projects">Projects</Link>
          <Link to="/feed">Timeline</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <Link to="/explore" className="btn btn-dark btn-sm">
          View Dashboard
        </Link>
      </nav>

      {/* Hero Section */}
      <header className="hero-section">
        <div className="version-badge">
          v1.0 is now live
        </div>
        <h1 className="hero-title">
          Your Developer Journey, <br />
          <span className="text-gradient">Visualized.</span>
        </h1>
        <p className="hero-subtitle">
          More than just a portfolio. This is my personal command center to showcase full-stack builds, track coding streaks, and display technical growth.
        </p>
        <div className="button-group">
          <Link to="/explore" className="btn btn-primary">
            Explore My Work
          </Link>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            Download Resume
          </a>
        </div>
      </header>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="features-header">
          <h2>Built for the Modern Developer</h2>
          <p>Everything you need to demonstrate your technical depth.</p>
        </div>

        <div className="features-grid">
          {/* Feature 1 */}
          <div className="feature-card">
            <div className="feature-icon icon-blue">💻</div>
            <h3>MERN Stack Hub</h3>
            <p>
              Deep dive into comprehensive project case studies. From database architecture in MongoDB to dynamic React frontends.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="feature-card">
            <div className="feature-icon icon-indigo">📊</div>
            <h3>DSA & Logic Tracker</h3>
            <p>
              Live widgets syncing your LeetCode problem-solving streaks and algorithm optimizations to highlight logical proficiency.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="feature-card">
            <div className="feature-icon icon-purple">⚡</div>
            <h3>Live API Integration</h3>
            <p>
              Showcase your backend skills with a real-time dashboard that pulls live stats, server health, and GitHub commit histories.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Let's build something great.</h2>
        <p>
          Currently open for new opportunities and exciting collaborations. Whether you have a freelance project or a full-time role, I'd love to chat.
        </p>
        <Link to="/contact" className="btn btn-white">
          Get In Touch
        </Link>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <p>&copy; {new Date().getFullYear()} Jattin Meghani. Engineered with React & CSS.</p>
      </footer>

    </div>
  );
}

export default Landing;