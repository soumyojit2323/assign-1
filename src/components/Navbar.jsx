import { useState } from "react";

const links = [
  ["About", "#about"],
  ["Education", "#education"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="navbar" aria-label="Main navigation">
      <a className="nav-brand" href="#home" onClick={closeMenu}>
        <span className="brand-mark">SD</span>
        <span>Soumyojit Dey</span>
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
        className={`nav-links${menuOpen ? " nav-links-open" : ""}`}
        id="primary-navigation"
      >
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={closeMenu}>
            {label}
          </a>
        ))}
        <a className="nav-contact" href="#contact" onClick={closeMenu}>
          Get in touch <span aria-hidden="true">↗</span>
        </a>
      </div>
    </nav>
  );
}
