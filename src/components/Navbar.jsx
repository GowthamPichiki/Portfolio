import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Education", "#education"],
  ["Certifications", "#certifications"],
  ["Contact", "#contact"],
];

export function Navbar({ name, theme, onThemeToggle }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <nav className="navbar page-shell" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            {name.replace(/[\[\]]/g, "").trim().charAt(0) || "Y"}
          </span>
          <span>{name}</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <div
          className={`navbar-panel${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
        >
          <ul className="nav-links">
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href} onClick={closeMenu}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle theme={theme} onToggle={onThemeToggle} />
        </div>
      </nav>
    </header>
  );
}
