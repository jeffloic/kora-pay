"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Comment ça marche", href: "#comment" },
  { label: "Fonctionnalités", href: "#features" },
  { label: "Tarifs", href: "#tarifs" },
] as const;

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`nav-header${scrolled ? " nav-scrolled" : ""}`}>
      <div className="nav-bar">
        {/* LEFT — Logo */}
        <Link href="/" className="nav-logo">
          <span className="nav-logo-symbol">✦</span>
          <span className="nav-logo-text">Kora Pay</span>
        </Link>

        {/* CENTER — desktop nav links */}
        <nav className="nav-center" aria-label="Navigation principale">
          {NAV_LINKS.map(({ label, href }) => (
            <a key={href} href={href} className="nav-link">
              {label}
            </a>
          ))}
        </nav>

        {/* RIGHT — actions */}
        <div className="nav-actions">
          <a href="#" className="nav-signin">
            Se connecter
          </a>
          <a href="#" className="nav-cta">
            Commencer
          </a>
          <button
            className="nav-hamburger"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      <div
        className={`nav-mobile-menu${menuOpen ? " open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="nav-mobile-inner">
          {NAV_LINKS.map(({ label, href }) => (
            <a key={href} href={href} className="nav-link" onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a href="#" className="nav-link" onClick={closeMenu}>
            Se connecter
          </a>
        </div>
      </div>
    </header>
  );
}
