const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
const pageSections = Array.from(document.querySelectorAll("main section[id]"));
const revealTargets = Array.from(document.querySelectorAll(".reveal"));
const resumeLinks = Array.from(document.querySelectorAll("[data-resume-link]"));
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setMenuState(isOpen) {
  if (!menuToggle || !siteNav) {
    return;
  }

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
  siteNav.classList.toggle("is-open", isOpen);
}

function closeMenu() {
  setMenuState(false);
}

function updateCurrentNav(id) {
  navLinks.forEach((link) => {
    const isCurrent = link.getAttribute("href") === `#${id}`;
    if (isCurrent) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function disableResumeLinks() {
  resumeLinks.forEach((link) => {
    link.classList.add("is-disabled");
    link.setAttribute("aria-disabled", "true");
    link.setAttribute("tabindex", "-1");
    link.removeAttribute("href");
    link.removeAttribute("target");
    link.removeAttribute("download");
    link.textContent = link.classList.contains("button") ? "이력서 준비 중" : "Resume 준비 중";
  });
}

function revealImmediately() {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuState(!isOpen);
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    closeMenu();
  });
});

document.addEventListener("click", (event) => {
  if (!siteNav || !menuToggle) {
    return;
  }

  const clickedInsideMenu =
    siteNav.contains(event.target) || menuToggle.contains(event.target);

  if (!clickedInsideMenu) {
    closeMenu();
  }
});

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visibleEntries = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visibleEntries[0]) {
        updateCurrentNav(visibleEntries[0].target.id);
      }
    },
    {
      rootMargin: "-35% 0px -45% 0px",
      threshold: [0.2, 0.35, 0.6],
    }
  );

  pageSections.forEach((section) => sectionObserver.observe(section));

  if (prefersReducedMotion) {
    revealImmediately();
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.12,
      }
    );

    revealTargets.forEach((target) => revealObserver.observe(target));
  }
} else {
  updateCurrentNav(pageSections[0]?.id || "hero");
  revealImmediately();
}

if (resumeLinks.length) {
  const resumeUrl = resumeLinks[0].getAttribute("href");

  if (resumeUrl) {
    fetch(resumeUrl, { method: "HEAD" })
      .then((response) => {
        if (!response.ok) {
          disableResumeLinks();
        }
      })
      .catch(() => {
        disableResumeLinks();
      });
  } else {
    disableResumeLinks();
  }
}
