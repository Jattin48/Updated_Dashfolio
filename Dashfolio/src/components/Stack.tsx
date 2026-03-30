import { useEffect, useState } from "react";

export default function Stack() {
  // Stack software/tools info
  const stackItems = [
    {
      label: "Lemon Squeezy",
      description: "Payment Platform",
      iconUrl:
        "https://cdn.iconscout.com/icon/free/png-256/lemon-squeezy-5030392-4179853.png",
    },
    {
      label: "Cron",
      description: "Calendar",
      iconUrl:
        "https://cdn.iconscout.com/icon/free/png-256/cron-3-450912.png",
    },
    {
      label: "Arc",
      description: "Browser",
      iconUrl:
        "https://cdn.iconscout.com/icon/free/png-256/arc-browser-4939885-4119767.png",
    },
    {
      label: "Framer",
      description: "Web Design Platform",
      iconUrl:
        "https://cdn.iconscout.com/icon/free/png-256/framer-4464463-3718153.png",
    },
    {
      label: "Figma",
      description: "Design Tool",
      iconUrl:
        "https://cdn.iconscout.com/icon/free/png-256/figma-3521423-2944870.png",
    },
    {
      label: "Typefully",
      description: "Writer & Scheduler for Twitter/X",
      iconUrl:
        "https://cdn.iconscout.com/icon/free/png-256/typefully-5696196-4763174.png",
    },
  ];

  // Footer navigation links
  const footerNav = {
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

  // Live clock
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
    <>
      {/* Main Stack Section */}
      <section className="stack-section">
        <h2 className="section-title">Stack</h2>
        <p className="stack-subtitle">
          Software and resources I use on a regular basis.
        </p>

        <div className="stack-items">
          {stackItems.map(({ label, description, iconUrl }) => (
            <div key={label} className="stack-item">
              <img src={iconUrl} alt={`${label} icon`} className="stack-icon" />
              <div>
                <strong>{label}</strong>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Section */}
      <Footer navColumns={footerNav} currentTime={time} />
    </>
  );
}

function Footer({
  navColumns,
  currentTime,
}: {
  navColumns: {
    [key: string]: Array<{ label: string; href: string; external?: boolean }>;
  };
  currentTime: string;
}) {
  return (
    <footer className="footer">
      <div className="footer-nav">
        {Object.entries(navColumns).map(([title, links]) => (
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
          {currentTime}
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
