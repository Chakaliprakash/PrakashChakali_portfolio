/**
 * Animations Module
 * Subtle scroll-triggered entrance reveals via IntersectionObserver.
 * Respects prefers-reduced-motion: reduce.
 */

export function initAnimations() {
  const revealElements = document.querySelectorAll(".reveal");
  if (!revealElements.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    {
      rootMargin: "0px 0px -48px 0px",
      threshold: 0.08,
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}
