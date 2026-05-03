import { useState,type FormEvent } from "react";
import Footer from "../components/Footer";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // The updated handler that sends data to your new Node/Express backend
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setIsError(false);
    
    const form = e.currentTarget;
    
    // Grab the values from the form inputs
    const formData = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
    };

    try {
      // Make sure your backend server (localhost:5000) is running!
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
        form.reset(); // Clear the form on success
        setTimeout(() => setIsSubmitted(false), 3000); // Hide success message after 3s
      } else {
        setIsError(true);
      }
    } catch (error) {
      console.error("Failed to send message:", error);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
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
                name="name"
                required
                style={{ padding: '12px', borderRadius: '8px', border: '1px solid #333', backgroundColor: '#111', color: '#fff' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label htmlFor="email" style={{ fontSize: '0.9rem', color: '#a1a1aa' }}>Email</label>
              <input 
                type="email" 
                id="email" 
                name="email"
                required
                style={{ padding: '12px', borderRadius: '8px', border: '1px solid #333', backgroundColor: '#111', color: '#fff' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label htmlFor="message" style={{ fontSize: '0.9rem', color: '#a1a1aa' }}>Message</label>
              <textarea 
                id="message" 
                name="message"
                rows={5}
                required
                style={{ padding: '12px', borderRadius: '8px', border: '1px solid #333', backgroundColor: '#111', color: '#fff', resize: 'vertical' }}
              ></textarea>
            </div>

            {isError && (
              <p style={{ color: '#ff6b6b', fontSize: '0.9rem', margin: 0 }}>
                Something went wrong. Please try again.
              </p>
            )}

            <button 
              type="submit" 
              disabled={isLoading}
              className="btn about-btn" 
              style={{ 
                padding: '12px', 
                marginTop: '10px', 
                width: '100%', 
                display: 'flex', 
                justifyContent: 'center',
                opacity: isLoading ? 0.7 : 1,
                cursor: isLoading ? 'not-allowed' : 'pointer'
              }}
            >
              {isLoading ? "Sending..." : isSubmitted ? "Message Sent!" : "Send Message"}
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

// Helper component for the social links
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