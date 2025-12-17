/* ===============================
   GLOBAL UTILITIES
================================ */
const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);

/* ===============================
   HEADER LOGIC
================================ */

// Sticky header on scroll
const header = $(".site-header");
if (header) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("sticky");
    } else {
      header.classList.remove("sticky");
    }
  });
}

// Active nav link based on scroll
const sections = $$("section[id]");
const navLinks = $$(".nav-links a");

function setActiveNav() {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", setActiveNav);

/* ===============================
   MOBILE MENU (OPTIONAL)
================================ */

const menuBtn = $(".menu-toggle");
const navMenu = $(".nav-links");

if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });
}

/* ===============================
   SMOOTH SCROLL (SITE-WIDE)
================================ */

$$('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", e => {
    const target = $(anchor.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

/* ===============================
   FOOTER LOGIC
================================ */

// Auto update year
const yearSpan = $("#footer-year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Footer link click handler (safe placeholder)
$$(".footer-links li").forEach(item => {
  item.addEventListener("click", () => {
    console.log(`Footer link clicked: ${item.textContent.trim()}`);
  });
});

/* ===============================
   OPTIONAL: SCROLL TO TOP
================================ */

const scrollTopBtn = $(".scroll-top");
if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
