import { Link } from "react-router-dom";
import { SITE_DATA } from "../data/portfolio";
import styles from "./Footer.module.css";

export default function Footer() {
  const { name, location, email, resumeUrl, links } = SITE_DATA.person;
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <p className={styles.note}>
          Built with React, Vite, Motion, and GSAP. Project simulations run client-side to demonstrate backend concepts interactively.
        </p>

        <div className={styles.grid}>
          <div>
            <p className={styles.colTitle}>Explore</p>
            <ul>
              <li><Link to="/">Overview</Link></li>
              <li><Link to="/work">All Projects</Link></li>
              <li><Link to="/stack">Technical Stack</Link></li>
              <li><Link to="/about">About Prakash</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <p className={styles.colTitle}>Featured Work</p>
            <ul>
              {SITE_DATA.collections.map((c) => (
                <li key={c.id}>
                  <Link to={`/work/${c.id}`}>{c.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={styles.colTitle}>Connect</p>
            <ul>
              <li><a href={`mailto:${email}`}>{email}</a></li>
              <li><a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
              {links.linkedin ? (
                <li><a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              ) : null}
              <li><a href={resumeUrl} target="_blank" rel="noopener noreferrer">Resume PDF</a></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>Copyright &copy; {year} {name}.</span>
          <span>{location}</span>
        </div>
      </div>
    </footer>
  );
}
