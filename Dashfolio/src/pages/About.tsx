import Footer from "../components/Footer";

export default function About() {
  return (
    <>
      <header className="header">
        <h1>About Me.</h1>
        <p className="header-subtitle">
          Developer, designer, and creator based in Varanasi.
          <br />
          Bridging the gap between robust engineering and pixel-perfect design.
        </p>
      </header>

      {/* Inline styles added for quick layout, but you can move these to App.css */}
      <section className="about-section" style={{ maxWidth: '800px', padding: '0 20px', marginBottom: '60px' }}>
        
        <div className="about-block" style={{ marginBottom: '40px' }}>
          <h2 className="section-title" style={{ marginBottom: '16px', color: '#fff' }}>The Journey</h2>
          <p style={{ color: '#a1a1aa', lineHeight: '1.7', fontSize: '1.05rem', marginBottom: '16px' }}>
            I am currently pursuing my B.Tech in Computer Science and Engineering (CSE). My technical focus is heavily rooted in the MERN stack—I love building everything from dynamic, responsive user interfaces with React to scalable backends using Node.js, Express, and MongoDB. 
          </p>
          <p style={{ color: '#a1a1aa', lineHeight: '1.7', fontSize: '1.05rem' }}>
            For me, software development isn't just about writing code; it's about solving real problems. Whether I'm building a dynamic application like Liquid UI or developing full-stack platforms, I treat every project as a chance to refine my craft and push technical boundaries.
          </p>
        </div>

        <div className="about-block" style={{ marginBottom: '40px' }}>
          <h2 className="section-title" style={{ marginBottom: '16px', color: '#fff' }}>Content & Community</h2>
          <p style={{ color: '#a1a1aa', lineHeight: '1.7', fontSize: '1.05rem' }}>
            Beyond building products, I'm passionate about sharing knowledge. I run a YouTube channel dedicated to coding, where I regularly break down Data Structures & Algorithms (DSA), tackle complex LeetCode problems, and help other students and developers level up their software engineering fundamentals.
          </p>
        </div>

        <div className="about-block">
          <h2 className="section-title" style={{ marginBottom: '16px', color: '#fff' }}>Off the Screen</h2>
          <p style={{ color: '#a1a1aa', lineHeight: '1.7', fontSize: '1.05rem' }}>
            When I'm not at my keyboard or recording a video, I'm usually focused on my fitness goals at the gym, practicing my skills as a beginner guitarist, or exploring my deep interest in mythology and history. Living in Varanasi provides a constant, rich source of cultural inspiration that keeps me grounded.
          </p>
        </div>

      </section>

      <Footer />
    </>
  );
}