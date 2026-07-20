// @section: page-interactions
// JavaScript vanilla para navegación, estados activos y microinteracciones sutiles.

const navToggle = document.querySelector(".nav__toggle");
const navList = document.querySelector(".nav__list");
const navLinks = document.querySelectorAll(".nav__link");
const backToTopButton = document.querySelector(".back-to-top");
const currentYear = document.querySelector("#current-year");
const revealElements = document.querySelectorAll(".reveal");
const skillBars = document.querySelectorAll(".skill-list__item");
const sections = document.querySelectorAll("main section[id]");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

const closeMenu = () => {
  if (!navToggle || !navList) return;
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Abrir menú");
  navList.classList.remove("is-open");
};

const openMenu = () => {
  if (!navToggle || !navList) return;
  navToggle.setAttribute("aria-expanded", "true");
  navToggle.setAttribute("aria-label", "Cerrar menú");
  navList.classList.add("is-open");
};

if (navToggle && navList) {
  navToggle.addEventListener("click", () => {
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    if (isExpanded) {
      closeMenu();
    } else {
      openMenu();
    }
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => closeMenu());
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

document.addEventListener("click", (event) => {
  const target = event.target;
  const clickedInsideMenu = navList?.contains(target);
  const clickedToggle = navToggle?.contains(target);

  if (!clickedInsideMenu && !clickedToggle) {
    closeMenu();
  }
});

if (backToTopButton) {
  backToTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const updateBackToTop = () => {
  if (!backToTopButton) return;
  const shouldShow = window.scrollY > 520;
  backToTopButton.classList.toggle("is-visible", shouldShow);
};

const updateActiveNavLink = () => {
  let currentSectionId = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 140;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSectionId = section.getAttribute("id") || "";
    }
  });

  navLinks.forEach((link) => {
    const href = link.getAttribute("href") || "";
    link.classList.toggle("is-active", href === `#${currentSectionId}`);
  });
};

window.addEventListener("scroll", () => {
  updateBackToTop();
  updateActiveNavLink();
}, { passive: true });

const observerOptions = {
  root: null,
  threshold: 0.16,
  rootMargin: "0px 0px -6% 0px",
};

const revealImmediately = () => {
  revealElements.forEach((element) => element.classList.add("is-visible"));
  skillBars.forEach((bar) => bar.classList.add("is-visible"));
};

if (typeof IntersectionObserver === "undefined") {
  // Fail open: without the observer, reveal content instead of leaving it hidden.
  revealImmediately();
} else {
  try {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, observerOptions);

    revealElements.forEach((element) => revealObserver.observe(element));
    skillBars.forEach((bar) => revealObserver.observe(bar));
  } catch (error) {
    console.error("Reveal-on-scroll observer failed to initialize:", error);
    revealImmediately();
  }
}

updateBackToTop();
updateActiveNavLink();
