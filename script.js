/* ==========================================================================
   PORTFOLIO — ANAÏS MESPLÈDE
   Script global (partagé par les 10 pages)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initStickyHeader();
  initBurgerMenu();
  initScrollReveal();
});

/* --------------------------------------------------------------------------
   1. HEADER STICKY : ajoute une fine séparation rose pastel au scroll
   -------------------------------------------------------------------------- */
function initStickyHeader() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

/* --------------------------------------------------------------------------
   2. MENU BURGER (tablette / mobile)
   -------------------------------------------------------------------------- */
function initBurgerMenu() {
  const header = document.getElementById("site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.getElementById("site-nav");

  if (!header || !navToggle || !siteNav) return;

  const setMenuState = (isOpen) => {
    siteNav.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Fermer le menu de navigation" : "Ouvrir le menu de navigation"
    );
  };

  // Ouvrir / fermer au clic sur le bouton burger
  navToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const isCurrentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
    setMenuState(!isCurrentlyOpen);
  });

  // Fermer quand on clique sur un lien du menu
  siteNav.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (siteNav.classList.contains("is-open")) {
        setMenuState(false);
      }
    });
  });

  // Fermer quand on clique en dehors du header
  document.addEventListener("click", (event) => {
    if (siteNav.classList.contains("is-open") && !header.contains(event.target)) {
      setMenuState(false);
    }
  });

  // Fermer avec la touche Échap et remettre le focus sur le bouton
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
      setMenuState(false);
      navToggle.focus();
    }
  });

  // Fermer automatiquement si on agrandit la fenêtre (quand le burger repasse caché)
  window.addEventListener("resize", () => {
    const toggleHidden = window.getComputedStyle(navToggle).display === "none";
    if (toggleHidden && siteNav.classList.contains("is-open")) {
      setMenuState(false);
    }
  });
}

/* --------------------------------------------------------------------------
   3. APPARITION LÉGÈRE AU SCROLL (.reveal -> .is-visible)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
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
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* Les fonctions lightbox (Fanzine / Laboratoire) et formulaire mailto (Contact)
   seront ajoutées à l'étape 3 lors de la création de ces pages. */