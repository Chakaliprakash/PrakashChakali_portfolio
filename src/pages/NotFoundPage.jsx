import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta";
import MagneticButton from "../components/MagneticButton";
import styles from "./Pages.module.css";

export default function NotFoundPage() {
  return (
    <section className={`container ${styles.notFound}`}>
      <PageMeta
        title="404 — Page Not Found | Prakash Chakali"
        description="The requested page could not be found."
      />
      <div style={{ display: "grid", gap: "1rem", justifyItems: "center" }}>
        <p style={{ fontWeight: 600 }}>404</p>
        <h1 className={styles.sectionHeading}>This swatch isn&apos;t in the lookbook.</h1>
        <p className={styles.lead}>
          The page you requested does not exist or has moved.
        </p>
        <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
          <MagneticButton as={Link} to="/" variant="ink">
            Return home
          </MagneticButton>
          <MagneticButton as={Link} to="/work" variant="paper">
            Browse work
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
