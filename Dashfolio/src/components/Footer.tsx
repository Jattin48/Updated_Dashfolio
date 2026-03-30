import { useEffect, useState } from "react";

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

interface FooterNav {
  [key: string]: FooterLink[];
}

export default function Footer() {
  const footerNav: FooterNav = {
    Index: [
      { label: "Explore", href: "/explore" },
      { label: "Boutique", href: "/boutique" },
      { label: "Projects", href: "/projects" },
      { label: "Services", href: "/services" },
      { label: "About", href: "/about" },
    ],
    Products: [
      { label: "Billify", href: "/billify" },
      { label: "Supply", href: "/supply" },
      { label: "Linx", href: "/linx" },
      { label: "CourseOS", href: "/courseos" },
    ],
    Resources: [
      { label: "Feed", href: "/feed" },
      { label: "Thoughts", href: "/thoughts" },
      { label: "Stack", href: "/stack" },
    ],
    Connect: [
      { label: "Contact", href: "/contact" },
      { label: "Twitter", href: "https://twitter.com", external: true },
      { label: "LinkedIn", href: "https://linkedin.com", external: true },
      { label: "YouTube", href: "https://youtube.com", external: true },
    ],
  };

  function getCurrentTimeString() {
    const now = new Date();
    return now.toLocaleTimeString(undefined, {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  }

  const [time, setTime] = useState(getCurrentTimeString());

  useEffect(() => {
    const interval = setInterval(() => setTime(getCurrentTimeString()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="footer">
      <div className="footer-nav">
        {Object.entries(footerNav).map(([title, links]) => (
          <nav aria-label={title} key={title} className="footer-column">
            <h4 className="footer-column-title">{title}</h4>
            <ul>
              {links.map(({ label, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="footer-middle">
        <div className="footer-status">
          <strong>Currently 🧑‍💻 working</strong>
          <span className="green-dot"></span>
          <a href="#" className="footer-reach-out">
            Reach out →
          </a>
        </div>
        <div className="footer-clock" aria-live="off" aria-atomic="true">
          {time}
        </div>
      </div>

      <div className="footer-bottom-links" role="contentinfo">
        <a href="#">Buy this template →</a>
        <a href="#">Pro Version</a>
        <a href="#">By Canvas Supply</a>
        <a href="#">Made in Framer</a>
      </div>
    </footer>
  );
}