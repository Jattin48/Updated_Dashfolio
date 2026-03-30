export default function StackSection() {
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
      iconUrl: "https://cdn.iconscout.com/icon/free/png-256/cron-3-450912.png",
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
      <h2 className="section-title">Stack</h2>
      <p className="stack-subtitle">Software and resources I use on a regular basis.</p>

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
  );
}