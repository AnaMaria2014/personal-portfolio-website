document.addEventListener("DOMContentLoaded", () => {
  // Navbar style on scroll
  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", e => {
      const targetId = link.getAttribute("href");

      if (targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

  // Close mobile navbar after click
  const navLinks = document.querySelectorAll(".nav-link");
  const navMenu = document.querySelector(".navbar-collapse");

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (navMenu.classList.contains("show")) {
        const bsCollapse = new bootstrap.Collapse(navMenu);
        bsCollapse.hide();
      }
    });
  });

  // Scroll animations
  const animatedElements = document.querySelectorAll(
    "section, .skill-card, .project-card"
  );

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, {
    threshold: 0.15
  });

  animatedElements.forEach(element => {
    element.classList.add("hidden");
    observer.observe(element);
  });
});