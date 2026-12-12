/**
 * Navigation Module
 * - Conditional popover polyfill for older browsers
 * - Container-aware responsive header layout (inline vs. popover menu)
 * - Sticky header scroll state
 * - Native scroll-target-group scrollspy with IntersectionObserver fallback
 */

export function initNavigation() {
  if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
    import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(() => {
      // Graceful degradation if offline
    });
  }

  const header = document.getElementById("site-header");
  const inner = header?.querySelector(".header-inner");
  const menuButton = header?.querySelector(".menu-button");
  const menuList = document.getElementById("primary-menu");

  if (!header || !inner || !menuButton || !menuList) return;

  // 1. Sticky header scroll appearance
  const updateScrolledState = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  updateScrolledState();
  window.addEventListener("scroll", updateScrolledState, { passive: true });

  // 2. Responsive inline vs. collapsed popover measurement
  let lastCollapsedWidth = 0;

  const syncMenuButtonState = () => {
    const isOpen = menuList.matches(":popover-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  };

  menuList.addEventListener("toggle", syncMenuButtonState);

  const measureAndApplyLayout = () => {
    const isCurrentlyWide = header.classList.contains("is-wide");
    const currentWidth = header.clientWidth;

    if (!isCurrentlyWide && currentWidth <= lastCollapsedWidth && lastCollapsedWidth !== 0) {
      return;
    }

    const wasOpen = !isCurrentlyWide && menuList.matches(":popover-open");

    header.classList.add("is-measuring");
    header.classList.add("is-wide");
    menuList.removeAttribute("popover");

    const fitsInline = inner.scrollWidth <= inner.clientWidth;

    if (fitsInline) {
      lastCollapsedWidth = 0;
      menuButton.setAttribute("aria-expanded", "false");
    } else {
      header.classList.remove("is-wide");
      menuList.setAttribute("popover", "auto");
      lastCollapsedWidth = currentWidth;
      if (wasOpen && typeof menuList.showPopover === "function") {
        try {
          menuList.showPopover();
        } catch {
          // Ignore if polyfill hasn't finished upgrading
        }
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove("is-measuring");
    });
  };

  measureAndApplyLayout();

  if (typeof ResizeObserver === "function") {
    const resizeObserver = new ResizeObserver(() => {
      measureAndApplyLayout();
    });
    resizeObserver.observe(header);
    resizeObserver.observe(menuList);
  } else {
    window.addEventListener("resize", measureAndApplyLayout, { passive: true });
  }

  // Close collapsed popover menu when selecting an anchor link
  menuList.addEventListener("click", (event) => {
    const anchor = event.target.closest("a[href^='#']");
    if (!anchor) return;
    if (!header.classList.contains("is-wide") && menuList.matches(":popover-open")) {
      if (typeof menuList.hidePopover === "function") {
        menuList.hidePopover();
      }
    }
  });

  // 3. Scrollspy (Native scroll-target-group + IntersectionObserver fallback)
  initScrollspy(menuList);
}

function initScrollspy(menuList) {
  const navLinks = Array.from(menuList.querySelectorAll('a[href^="#"]'));
  const sectionIds = navLinks
    .map((link) => link.getAttribute("href")?.slice(1))
    .filter(Boolean);
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (!navLinks.length || !sections.length) return;

  if (typeof CSS !== "undefined" && CSS.supports("scroll-target-group", "auto")) {
    const syncAriaCurrent = () => {
      const currentLink = menuList.querySelector("a:target-current");
      navLinks.forEach((link) => {
        link.setAttribute("aria-current", link === currentLink ? "true" : "false");
      });
    };
    syncAriaCurrent();
    document.addEventListener("scrollend", syncAriaCurrent, { passive: true });
    return;
  }

  // Fallback for browsers without scroll-target-group
  const setActiveLink = (activeId) => {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("target-current", isMatch);
      link.setAttribute("aria-current", String(isMatch));
    });
  };

  setActiveLink(sections[0].id);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));
  }
}
