import { useCallback, useEffect, useState } from "react";

type NavItem = {
  label: string;
  shortcut: string;
  icon: string | null;
  active?: boolean;
  hasGreenDot?: boolean;
  external?: boolean;
  href?: string;
};

type NavSection = {
  section: string;
  items: NavItem[];
};

export default function Explore() {
  const toggleNav = useCallback(() => {
    const sidenav = document.getElementById("mySidenav");
    const main = document.getElementById("mainContent");
    if (sidenav && main) {
      sidenav.classList.toggle("hidden");
      main.classList.toggle("full");
    }
  }, []);

  // Sidebar navigation with href links
  const navData: NavSection[] = [
    {
      section: "",
      items: [
        { label: "Explore", shortcut: "1", icon: "🏠", active: true, href: "/explore" },
        { label: "Boutique", shortcut: "2", icon: "🛍️", href: "/boutique" },
        { label: "Projects", shortcut: "3", icon: "📁", href: "/projects" },
        { label: "Services", shortcut: "4", icon: "🛠️", href: "/services" },
        { label: "About", shortcut: "5", icon: "ℹ️", href: "/about" },
      ],
    },
    {
      section: "RESOURCES",
      items: [
        { label: "Feed", shortcut: "6", icon: null, active: true, hasGreenDot: true, href: "/feed" },
        { label: "Thoughts", shortcut: "7", icon: "💭", href: "/thoughts" },
        { label: "Stack", shortcut: "8", icon: "📚", href: "/stack" },
      ],
    },
    {
      section: "CONNECT",
      items: [
        { label: "Contact", shortcut: "c", icon: "✉️", external: false, href: "/contact" },
        { label: "Twitter", shortcut: "7", icon: "🐦", external: true, href: "https://twitter.com" },
        { label: "LinkedIn", shortcut: "7", icon: "🔗", external: true, href: "https://linkedin.com" },
        { label: "YouTube", shortcut: "7", icon: "▶️", external: true, href: "https://youtube.com" },
      ],
    },
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const allNavItems = navData.flatMap((section) =>
    section.items.map((item) => ({ ...item, section: section.section }))
  );

  const filteredItems = searchTerm
    ? allNavItems.filter((item) =>
        item.label.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  const thoughts = [
    { icon: "📈", title: "Productize Your Design Skills", category: "Business" },
    { icon: "🔗", title: "Designing for Shareability", category: "Design" },
    { icon: "📱", title: "The Age of Mobile and VR", category: "Business" },
    { icon: "💻", title: "Freelancing in Digital Design", category: "Business" },
    { icon: "🚀", title: "A New Era of Entrepreneurship", category: "Business" },
    { icon: "🎨", title: "The Evolution of Digital Design", category: "Design" },
  ];

  // Time state for footer clock
  function getCurrentTimeString() {
    const now = new Date();
    return now.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
  }

  const [time, setTime] = useState(getCurrentTimeString());
  useEffect(() => {
    const interval = setInterval(() => setTime(getCurrentTimeString()), 1000);
    return () => clearInterval(interval);
  }, []);

  // Footer navigation with URLs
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

  return (
    <section className="container">
      <aside id="mySidenav" className="sidenav" aria-label="Sidebar Navigation">
        <div className="profile-section-sidebar">
          <img src="/vite.svg" alt="Jackson Carter" className="profile-image" />
          <div className="profile-info">
            <h2 className="full-name">Jattin Meghani</h2>
            <p className="designation">Product Designer</p>
          </div>
          <button
            className="collapse-btn"
            onClick={toggleNav}
            aria-label="Toggle Sidebar"
          >
            &lt;
          </button>
        </div>

        <nav className="navbar">
          {!searchTerm &&
            navData.map((section, index) => (
              <div key={index}>
                {section.section && <p className="nav-section-title">{section.section}</p>}
                {section.items.map((item, i) => (
                  <a
                    key={i}
                    className={`nav-link${item.active ? " active" : ""} ${item.external ? "external" : ""}`}
                    href={item.href || "#"}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                  >
                    <span className="nav-icon">
                      {item.hasGreenDot ? <span className="green-dot" /> : item.icon}
                    </span>
                    {item.label}
                    <span className="shortcut">{item.shortcut}</span>
                    {item.external && <ExternalLinkIcon />}
                  </a>
                ))}
              </div>
            ))}

          {searchTerm && (
            <>
              <p className="nav-section-title">Search Results</p>
              {filteredItems.length === 0 && <p className="no-results">No results found.</p>}
              {filteredItems.map((item, idx) => (
                <a key={idx} href="#" className="nav-link">
                  <span className="nav-icon">{item.icon}</span> {item.label}{" "}
                  <span className="shortcut">{item.shortcut}</span>
                  <span className="filtered-section-label">
                    ({item.section || "Main"})
                  </span>
                </a>
              ))}
            </>
          )}

          <div className="search-container">
            <input
              type="text"
              placeholder="Search..."
              aria-label="Search navigation items"
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              autoComplete="off"
              spellCheck={false}
            />
          </div>
        </nav>
      </aside>

      <main id="mainContent" className="main" tabIndex={-1}>
        <header className="header">
          <h1>Hey, I'm Jattin.</h1>
          <h1>
            I design <span className="highlighted">software.</span>
          </h1>
          <p className="header-subtitle">
            The Original Dashboard-Styled Personal Website Template for
            <br />
            Framer just got a revamp – with Dashfolio NEO.
          </p>
          <div className="button-group">
            <button className="btn about-btn">About</button>
            <button className="btn email-btn">E-Mail</button>
          </div>
        </header>

        <section className="new-drops-section">
          <h2 className="section-title">New Drops</h2>
          <div className="cards-row">
            {[
              {
                imgUrl: "https://via.placeholder.com/600x320?text=Billify",
                title: "Billify",
                description: "A digital invoice template for designers.",
                price: "$25",
              },
              {
                imgUrl: "https://via.placeholder.com/600x320?text=Supply",
                title: "Supply",
                description: "Lemonsqueezy-powered digital store template.",
                price: "$99",
              },
            ].map(({ imgUrl, title, description, price }) => (
              <NewDropCard
                key={title}
                imgUrl={imgUrl}
                title={title}
                description={description}
                price={price}
              />
            ))}
          </div>
        </section>

        <section className="thoughts-section">
          <h2 className="section-title">Thoughts</h2>
          <p className="thoughts-subtitle">
            Sharing experiences, knowledge and videos on design & tech.
          </p>
          <div className="thoughts-columns">
            <div>
              {thoughts.slice(0, 3).map(({ icon, title, category }, idx) => (
                <ThoughtCard key={idx} icon={icon} title={title} category={category} />
              ))}
            </div>
            <div>
              {thoughts.slice(3).map(({ icon, title, category }, idx) => (
                <ThoughtCard key={idx} icon={icon} title={title} category={category} />
              ))}
            </div>
          </div>
        </section>



        <StackSection />

        <Footer navColumns={footerNav} currentTime={time} />

        <a href="#" className="buy-template-btn" tabIndex={0}>
          Buy Template
        </a>
      </main>
    </section>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      className="external-link-icon"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      viewBox="0 0 24 24"
      width={16}
      height={16}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function NewDropCard({
  imgUrl,
  title,
  description,
  price,
}: {
  imgUrl: string;
  title: string;
  description: string;
  price: string;
}) {
  return (
    <article className="new-drop-card">
      <img src={imgUrl} alt={`${title} preview`} className="new-drop-image" />
      <div className="new-drop-footer">
        <div className="new-drop-texts">
          <h3 className="new-drop-title">{title}</h3>
          <p className="new-drop-description">{description}</p>
        </div>
        <span className="new-drop-price">{price}</span>
      </div>
    </article>
  );
}

function ThoughtCard({
  icon,
  title,
  category,
}: {
  icon: string;
  title: string;
  category: string;
}) {
  return (
    <article className="thought-item">
      <div className="thought-icon-box" aria-hidden="true">
        {icon}
      </div>
      <div className="thought-text">
        <h4 className="thought-title">{title}</h4>
        <p className="thought-category">{category}</p>
      </div>
    </article>
  );
}

function StackSection() {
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

  return (
    <section className="stack-section" id="stack">
      <h2>Stack</h2>
      <p>Software and resources I use on a regular basis.</p>

      <div className="stack-items">
        {stackItems.map(({ label, description, iconUrl }) => (
          <div key={label} className="stack-item">
            <img src={iconUrl} alt={label} className="stack-icon" />
            <div>
              <strong>{label}</strong>
              <p>{description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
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
  // For footer navigation links, add URLs
  // You may want to replace these with actual working hrefs in your app
  return (
    <footer className="footer">
      <div className="footer-nav">
        {Object.entries(navColumns).map(([title, links]) => (
          <nav aria-label={title} key={title} className="footer-column">
            <h4 className="footer-column-title">{title}</h4>
            <ul>
              {links.map(({ label, href, external }) => (
                <li key={label}>
                  <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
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
          <strong>Currently 🧑‍💻 working</strong> <span className="green-dot"></span>
          <a href="#" className="footer-reach-out">Reach out →</a>
        </div>
        <div className="footer-clock" aria-live="off" aria-atomic="true">{currentTime}</div>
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
