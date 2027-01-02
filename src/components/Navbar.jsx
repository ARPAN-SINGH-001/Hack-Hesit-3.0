import { useEffect, useState } from "react";
import { ArrowUpRight, Handshake, Menu, X } from "lucide-react";
import "../css/Navbar.css";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Tracks", href: "#tracks" },
  { label: "Prizes", href: "#prizes" },
  { label: "Timeline", href: "#timeline" },
  { label: "Archive", href: "#past-heists" },
  { label: "Crew", href: "#organizers" },
  { label: "FAQs", href: "#faqs" },
];

const SPONSOR_FORM_URL = "https://forms.gle/JUu5YQLKieGhbqzJ9";

function GdgLogo() {
  return (
    <svg
      className="nav-gdg-svg"
      viewBox="0 0 48 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M15.8 5.2L6.2 14L15.8 22.8"
        stroke="#EA4335"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.8 5.2L6.2 14"
        stroke="#4285F4"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M32.2 5.2L41.8 14L32.2 22.8"
        stroke="#34A853"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32.2 5.2L41.8 14"
        stroke="#FBBC04"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`navbar-wrapper ${scrolled ? "navbar-scrolled" : ""}`}>
      <nav className="navbar" aria-label="Main Navigation">
        {/* Minimal Brand + GDG On Campus MIET Lockup */}
        <div className="nav-brand-cluster">
          <a href="#" className="nav-logo" aria-label="HackHeist 3.0 Home">
            <img
              src="/assets/hackheist-logo.webp"
              alt="HackHeist 3.0"
              className="nav-logo-img"
              width={148}
              height={38}
            />
          </a>

          <span className="nav-brand-sep" aria-hidden="true">/</span>

          <a
            href="#about"
            className="nav-gdg-badge"
            title="GDG On Campus MIET Meerut"
          >
            <GdgLogo />
            <span className="nav-gdg-label">GDG MIET</span>
          </a>
        </div>

        {/* Clean Minimal Links */}
        <div className="nav-links">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link-item">
              {item.label}
            </a>
          ))}
        </div>

        {/* Sponsor Us + Register CTA + Mobile Toggle */}
        <div className="nav-actions">
          <a
            href={SPONSOR_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-sponsor-btn"
          >
            <Handshake className="nav-sponsor-icon" size={14} strokeWidth={2.1} />
            <span>Sponsor Us</span>
          </a>

          <a
            href="https://unstop.com/p/hack-heist-30-meerut-institute-of-engineering-technology-miet-in-meerut-uttar-pradesh-1903749"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-cta-btn"
          >
            <span>Register</span>
            <ArrowUpRight className="nav-cta-icon" size={14} strokeWidth={2.2} />
          </a>

          <button
            type="button"
            className="nav-mobile-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`nav-mobile-drawer ${menuOpen ? "open" : ""}`}>
        <div className="nav-mobile-gdg">
          <GdgLogo />
          <span>GDG On Campus · MIET Meerut</span>
        </div>

        <div className="nav-mobile-links">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-mobile-link"
              onClick={handleLinkClick}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-mobile-actions">
          <a
            href={SPONSOR_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-mobile-sponsor"
            onClick={handleLinkClick}
          >
            <Handshake size={15} strokeWidth={2.1} />
            <span>Sponsor Us</span>
          </a>

          <a
            href="https://unstop.com/p/hack-heist-30-meerut-institute-of-engineering-technology-miet-in-meerut-uttar-pradesh-1903749"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-mobile-cta"
            onClick={handleLinkClick}
          >
            <span>Register</span>
            <ArrowUpRight size={15} strokeWidth={2.2} />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;