/**
 * Interactions Module
 * - Configurable availability badge
 * - Configurable social & repository links
 * - Accessible native <dialog> for project detail expansion
 * - Dynamic copyright year
 */

import { PORTFOLIO_CONFIG } from "./config.js";

let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById("status-toast");
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;

  if (toastTimer) {
    clearTimeout(toastTimer);
  }
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3600);
}

export function initInteractions() {
  initCopyrightYear();
  initAvailabilityIndicator();
  initProfileLinks();
  initProjectRepoLinks();
  initProjectDialog();
  initContactSpotlight();
}

function initContactSpotlight() {
  const surface = document.getElementById("contact-surface");
  if (!surface) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.matchMedia("(hover: hover)").matches) return;

  surface.addEventListener(
    "pointermove",
    (e) => {
      const rect = surface.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      surface.style.setProperty("--pointer-x", `${x.toFixed(1)}%`);
      surface.style.setProperty("--pointer-y", `${y.toFixed(1)}%`);
    },
    { passive: true }
  );
}

function initCopyrightYear() {
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initAvailabilityIndicator() {
  const pill = document.getElementById("availability-indicator");
  const textEl = document.getElementById("availability-text");
  if (!pill || !textEl) return;

  const { isAvailable, defaultLabel, availableLabel } = PORTFOLIO_CONFIG.availability;
  pill.classList.toggle("is-available", Boolean(isAvailable));
  textEl.textContent = isAvailable ? availableLabel : defaultLabel;
}

function bindConfigurableLink(anchor, url, unconfiguredLabel) {
  if (url && /^https?:\/\//i.test(url)) {
    anchor.href = url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    return;
  }

  anchor.addEventListener("click", (event) => {
    event.preventDefault();
    showToast(`${unconfiguredLabel} URL can be configured in js/config.js.`);
  });
}

function initProfileLinks() {
  const linkedinLinks = document.querySelectorAll('[data-profile="linkedin"]');
  const githubLinks = document.querySelectorAll('[data-profile="github"]');

  linkedinLinks.forEach((link) =>
    bindConfigurableLink(link, PORTFOLIO_CONFIG.profiles.linkedin, "LinkedIn profile")
  );
  githubLinks.forEach((link) =>
    bindConfigurableLink(link, PORTFOLIO_CONFIG.profiles.github, "GitHub profile")
  );
}

function initProjectRepoLinks() {
  const repoLinks = document.querySelectorAll(".project-repo-link[data-repo]");
  repoLinks.forEach((link) => {
    const projectId = link.getAttribute("data-repo");
    const project = PORTFOLIO_CONFIG.projects[projectId];
    const url = project?.repoUrl || "";
    const title = project?.title || "Project";
    bindConfigurableLink(link, url, `${title} repository`);
  });
}

function initProjectDialog() {
  const dialog = document.getElementById("project-dialog");
  const closeBtn = document.getElementById("dialog-close");
  const doneBtn = document.getElementById("dialog-done-btn");
  const detailButtons = document.querySelectorAll(".project-detail-btn[data-project-id]");

  if (!dialog || !detailButtons.length) return;

  const titleEl = document.getElementById("dialog-title");
  const categoryEl = document.getElementById("dialog-category");
  const statusRow = document.getElementById("dialog-status-row");
  const descEl = document.getElementById("dialog-description");
  const featuresEl = document.getElementById("dialog-features");
  const archEl = document.getElementById("dialog-architecture");
  const techEl = document.getElementById("dialog-tech");
  const liveLink = document.getElementById("dialog-live-link");
  const repoLink = document.getElementById("dialog-repo-link");

  // Light-dismiss fallback for browsers without <dialog closedby="any">
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (e) => {
      pressedOutside = isOutside(e);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    });
  }

  dialog.addEventListener("close", () => {
    dialog.returnValue = "";
  });

  closeBtn?.addEventListener("click", () => dialog.close());
  doneBtn?.addEventListener("click", () => dialog.close());

  let activeRepoHandler = null;

  detailButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const projectId = btn.getAttribute("data-project-id");
      const project = PORTFOLIO_CONFIG.projects[projectId];
      if (!project) return;

      categoryEl.textContent = project.category;
      titleEl.textContent = project.title;
      descEl.textContent = project.description;
      archEl.textContent = project.architecture;

      // Status / Role badges
      statusRow.innerHTML = "";
      if (project.status || project.role) {
        statusRow.hidden = false;
        if (project.status) {
          const badge = document.createElement("span");
          badge.className = project.status.includes("Development")
            ? "status-badge status-dev"
            : "status-badge status-award";
          badge.textContent = project.status;
          statusRow.appendChild(badge);
        }
        if (project.role) {
          const roleSpan = document.createElement("span");
          roleSpan.className = "project-role-line";
          roleSpan.style.margin = "0.5rem 0 0";
          roleSpan.style.display = "block";
          roleSpan.textContent = project.role;
          statusRow.appendChild(roleSpan);
        }
      } else {
        statusRow.hidden = true;
      }

      // Features list
      featuresEl.innerHTML = "";
      project.features.forEach((feat) => {
        const li = document.createElement("li");
        li.textContent = feat;
        featuresEl.appendChild(li);
      });

      // Tech stack
      techEl.innerHTML = "";
      project.tech.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        techEl.appendChild(li);
      });

      // Live demo link handling
      if (liveLink) {
        if (project.liveUrl && /^https?:\/\//i.test(project.liveUrl)) {
          liveLink.hidden = false;
          liveLink.href = project.liveUrl;
          liveLink.target = "_blank";
          liveLink.rel = "noopener noreferrer";
        } else {
          liveLink.hidden = true;
        }
      }

      // Repo link handling
      if (activeRepoHandler) {
        repoLink.removeEventListener("click", activeRepoHandler);
        activeRepoHandler = null;
      }

      if (project.repoUrl && /^https?:\/\//i.test(project.repoUrl)) {
        repoLink.href = project.repoUrl;
        repoLink.target = "_blank";
        repoLink.rel = "noopener noreferrer";
      } else {
        repoLink.href = "#projects";
        repoLink.removeAttribute("target");
        repoLink.removeAttribute("rel");
        activeRepoHandler = (e) => {
          e.preventDefault();
          showToast(`${project.title} repository URL can be configured in js/config.js.`);
        };
        repoLink.addEventListener("click", activeRepoHandler);
      }

      dialog.showModal();
    });
  });
}
