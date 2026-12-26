const footerLinks = [
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

export function Footer({ name, contact }) {
  const socials = [
    ["LinkedIn", contact.linkedin],
    ["GitHub", contact.github],
  ].filter(([, href]) => href);

  return (
    <footer className="site-footer">
      <div className="footer-inner page-shell">
        <a className="footer-brand" href="#home">
          {name}
        </a>
        <p>© {new Date().getFullYear()} {name}. Built with care.</p>
        <nav className="footer-nav" aria-label="Footer navigation">
          {footerLinks.map(([label, href]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
          {socials.map(([label, href]) => (
            <a href={href} key={label} target="_blank" rel="noreferrer">
              {label} ↗
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
