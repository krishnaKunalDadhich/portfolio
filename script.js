(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Mobile navigation
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");

  const closeMenu = () => {
    if (!menuToggle || !primaryNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    primaryNav.classList.remove("is-open");
  };

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      menuToggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
      primaryNav.classList.toggle("is-open", !expanded);
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 820) closeMenu();
    });
  }

  // Rotating role label
  const typedRole = document.getElementById("typedRole");
  const roles = ["Full-Stack Developer", "Software Engineer in the Making", "Problem Solver", "AI / ML Enthusiast"];
  if (typedRole && !reducedMotion) {
    let roleIndex = 0;
    let characterIndex = roles[0].length;
    let deleting = true;

    const typeNext = () => {
      const current = roles[roleIndex];
      if (deleting) {
        characterIndex -= 1;
        typedRole.textContent = current.slice(0, Math.max(0, characterIndex));
        if (characterIndex <= 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
        window.setTimeout(typeNext, 42);
      } else {
        const next = roles[roleIndex];
        characterIndex += 1;
        typedRole.textContent = next.slice(0, characterIndex);
        if (characterIndex >= next.length) {
          deleting = true;
          window.setTimeout(typeNext, 1450);
        } else {
          window.setTimeout(typeNext, 75);
        }
      }
    };
    window.setTimeout(typeNext, 1800);
  }

  // Reveal sections progressively, with a safe fallback
  const revealItems = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // Active navigation section
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && observedSections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
    observedSections.forEach((section) => sectionObserver.observe(section));
  }

  // Footer year
  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();

  // Certificate preview modal
  const modal = document.getElementById("certificateModal");
  const modalImage = document.getElementById("certificateImage");
  const modalTitle = document.getElementById("certificateTitle");
  const modalDownload = document.getElementById("certificateDownload");
  const modalTriggers = document.querySelectorAll("[data-certificate]");
  let previousFocus = null;

  const closeModal = () => {
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (previousFocus) previousFocus.focus();
  };

  modalTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      if (!modal || !modalImage || !modalTitle || !modalDownload) return;
      previousFocus = trigger;
      const source = trigger.getAttribute("data-certificate");
      modalImage.src = source;
      modalTitle.textContent = trigger.getAttribute("data-title") || "Certificate";
      modalDownload.href = source;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      const closeButton = modal.querySelector(".modal-close");
      if (closeButton) closeButton.focus();
    });
  });

  if (modal) {
    modal.querySelectorAll("[data-modal-close]").forEach((element) => {
      element.addEventListener("click", closeModal);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeModal();
      if (event.key === "Tab" && modal.classList.contains("is-open")) {
        const focusable = Array.from(modal.querySelectorAll("button, a[href]"))
          .filter((element) => !element.hasAttribute("disabled"));
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }
})();
