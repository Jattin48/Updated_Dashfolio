import { useState, FormEvent } from "react";
import Footer from "../components/Footer";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  // A simple handler to prevent page reload and show a success message
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In a real app, you would connect this to a service like Formspree or your own backend here
    setIsSubmitted(true);
    
    // Reset the success message after a few seconds
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <>
      <header className="header">
        <h1>Let's Connect.</h1>
        <p className="header-subtitle">
          Whether you have a freelance project in mind, a question about a recent
          <br />
          YouTube video, or just want to say hi—my inbox is open.
        </p>
      </header>

      <section className="contact-section" style={{ maxWidth: '800px', marginBottom: '60px', display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        
        {/* Left Side: The Form */}
        <div className="contact-form-container" style={{ flex: '1 1 400px' }}>
          <form 
            onSubmit={handleSubmit} 
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '20px',
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              padding: '32px',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label htmlFor="name" style={{ fontSize: '0.9rem', color: '#a1a1aa' }}>Name</label>
              <input 
                type="text" 
                id="name" 
                required
                style={{ padding: '12px', borderRadius: '8px', border: '1px solid #333', backgroundColor: '#111', color: '#fff' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label htmlFor="email" style={{ fontSize: '0.9rem', color: '#a1a1aa' }}>Email</label>
              <input 
                type="email" 
                id="email" 
                required
                style={{ padding: '12px', borderRadius: '8px', border: '1px solid #333', backgroundColor: '#111', color: '#fff' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label htmlFor="message" style={{ fontSize: '0.9rem', color: '#a1a1aa' }}>Message</label>
              <textarea 
                id="message" 
                rows={5}
                required
                style={{ padding: '12px', borderRadius: '8px', border: '1px solid #333', backgroundColor: '#111', color: '#fff', resize: 'vertical' }}
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="btn about-btn" 
              style={{ padding: '12px', marginTop: '10px', width: '100%', display: 'flex', justifyContent: 'center' }}
            >
              {isSubmitted ? "Message Sent!" : "Send Message"}
            </button>
          </form>
        </div>

        {/* Right Side: Socials and Availability */}
        <div className="contact-info-container" style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', color: '#fff' }}>Find me elsewhere</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <SocialLink icon="▶️" label="YouTube" href="https://youtube.com" />
              <SocialLink icon="🐦" label="Twitter / X" href="https://twitter.com" />
              <SocialLink icon="🔗" label="LinkedIn" href="https://linkedin.com" />
              <SocialLink icon="🐙" label="GitHub" href="https://github.com" />
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', color: '#fff' }}>Current Status</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', backgroundColor: 'rgba(0, 255, 0, 0.05)', borderRadius: '8px', border: '1px solid rgba(0, 255, 0, 0.2)' }}>
              <span className="green-dot" style={{ position: 'relative', margin: 0 }}></span>
              <p style={{ fontSize: '0.9rem', color: '#a1a1aa', margin: 0 }}>Available for freelance opportunities and full-time roles.</p>
            </div>
          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}

// A quick helper component for the social links
function SocialLink({ icon, label, href }: { icon: string; label: string; href: string }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '12px', 
        color: '#a1a1aa', 
        textDecoration: 'none',
        padding: '8px 0',
        transition: 'color 0.2s ease'
      }}
      onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
      onMouseLeave={(e) => e.currentTarget.style.color = '#a1a1aa'}
    >
      <span style={{ fontSize: '1.2rem' }}>{icon}</span>
      <span style={{ fontSize: '1rem' }}>{label}</span>
      <span style={{ marginLeft: 'auto', opacity: 0.5 }}>↗</span>
    </a>
  );
}