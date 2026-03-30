import { useCallback, useState } from "react";
import { Outlet, NavLink } from "react-router-dom";

type NavItem = {
  label: string;
  shortcut: string;
  icon: string | null;
  hasGreenDot?: boolean;
  external?: boolean;
  href: string;
};

type NavSection = {
  section: string;
  items: NavItem[];
};

export default function Layout() {
  const toggleNav = useCallback(() => {
    const sidenav = document.getElementById("mySidenav");
    const main = document.getElementById("mainContent");
    if (sidenav && main) {
      sidenav.classList.toggle("hidden");
      main.classList.toggle("full");
    }
  }, []);

  const navData: NavSection[] = [
    {
      section: "",
      items: [
        { label: "Explore", shortcut: "1", icon: "🏠", href: "/explore" },
        { label: "Boutique", shortcut: "2", icon: "🛍️", href: "/boutique" },
        { label: "Projects", shortcut: "3", icon: "📁", href: "/projects" },
        { label: "Services", shortcut: "4", icon: "🛠️", href: "/services" },
        { label: "About", shortcut: "5", icon: "ℹ️", href: "/about" },
      ],
    },
    {
      section: "RESOURCES",
      items: [
        { label: "Feed", shortcut: "6", icon: null, hasGreenDot: true, href: "/feed" },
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

  return (
    <section className="container">
      {/* SIDEBAR NAVIGATION */}
      <aside id="mySidenav" className="sidenav" aria-label="Sidebar Navigation">
        <div className="profile-section-sidebar">
          <img src="/vite.svg" alt="Jattin Meghani" className="profile-image" />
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
                  item.external ? (
                    // Standard <a> tag for external links
                    <a
                      key={i}
                      className="nav-link external"
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="nav-icon">{item.icon}</span>
                      {item.label}
                      <span className="shortcut">{item.shortcut}</span>
                      <ExternalLinkIcon />
                    </a>
                  ) : (
                    // NavLink for internal routes
                    <NavLink
                      key={i}
                      to={item.href}
                      className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                    >
                      <span className="nav-icon">
                        {item.hasGreenDot ? <span className="green-dot" /> : item.icon}
                      </span>
                      {item.label}
                      <span className="shortcut">{item.shortcut}</span>
                    </NavLink>
                  )
                ))}
              </div>
            ))}

          {/* SEARCH RESULTS */}
          {searchTerm && (
            <>
              <p className="nav-section-title">Search Results</p>
              {filteredItems.length === 0 && <p className="no-results">No results found.</p>}
              {filteredItems.map((item, idx) => (
                <NavLink 
                  key={idx} 
                  to={item.href} 
                  className="nav-link"
                  onClick={() => setSearchTerm("")} // Clear search on click
                >
                  <span className="nav-icon">{item.icon}</span> {item.label}{" "}
                  <span className="shortcut">{item.shortcut}</span>
                  <span className="filtered-section-label">
                    ({item.section || "Main"})
                  </span>
                </NavLink>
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

      {/* MAIN CONTENT AREA */}
      <main id="mainContent" className="main" tabIndex={-1}>
        {/* The Outlet is where your Explore, Stack, or other pages will render */}
        <Outlet />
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