import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { SITE_DATA } from "../data/portfolio";
import styles from "./Header.module.css";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.brand} onClick={() => setMobileOpen(false)}>
          <img
            src="/images/profile.jpg"
            alt="Prakash Chakali"
            className={styles.avatar}
          />
          <span>{SITE_DATA.person.name}</span>
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          <NavLink to="/" end className={({ isActive }) => (isActive ? styles.active : "")}>
            Overview
          </NavLink>
          <NavLink to="/work" className={({ isActive }) => (isActive ? styles.active : "")}>
            Projects
          </NavLink>
          <NavLink to="/stack" className={({ isActive }) => (isActive ? styles.active : "")}>
            Stack
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? styles.active : "")}>
            About
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? styles.active : "")}>
            Contact
          </NavLink>
          <a
            href={SITE_DATA.person.links.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href={SITE_DATA.person.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </nav>

        <div className={styles.actions}>
          <a
            href={SITE_DATA.person.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.resumePill}
          >
            Resume
          </a>

          <button
            type="button"
            className={styles.mobileBtn}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav className={styles.mobileDrawer} aria-label="Mobile">
          <Link to="/" onClick={() => setMobileOpen(false)}>Overview</Link>
          <Link to="/work" onClick={() => setMobileOpen(false)}>Projects</Link>
          <Link to="/stack" onClick={() => setMobileOpen(false)}>Stack</Link>
          <Link to="/about" onClick={() => setMobileOpen(false)}>About</Link>
          <Link to="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>
          <a
            href={SITE_DATA.person.links.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
          >
            GitHub
          </a>
          <a
            href={SITE_DATA.person.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
          >
            LinkedIn
          </a>
        </nav>
      ) : null}
    </header>
  );
}
