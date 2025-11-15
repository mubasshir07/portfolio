const header = document.getElementById("header"),
  navMenu = document.getElementById("nav-menu"),
  navOpen = document.getElementById("nav-open"),
  navClose = document.getElementById("nav-close"),
  navLinks = document.querySelectorAll(".nav__link");

/* Change header on scroll
---------------------------------------*/
window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    header.classList.add("header--scroll");
  } else {
    header.classList.remove("header--scroll");
  }
});

/* Navigation Menu
---------------------------------------*/

// Open
navOpen.addEventListener("click", () => {
  navMenu.classList.add("nav__menu--open");
});

// Close
navClose.addEventListener("click", () => {
  navMenu.classList.remove("nav__menu--open");
});

// Close the nav menu when the user clicks on each nav link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("nav__menu--open");
  });
});

/* 
Active link on scroll section 
-------------------------------------*/
function addActiveLink() {
  const section = document.querySelectorAll("section[id]");
  section.forEach((section) => {
    const scrollY = window.scrollY,
      sectionTop = section.offsetTop - 100,
      sectionHeight = section.offsetHeight,
      sectionId = section.getAttribute("id");

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document
        .querySelector(".nav__link[href*=" + sectionId + "]")
        .classList.add("nav__link--active");
    } else {
      document
        .querySelector(".nav__link[href*=" + sectionId + "]")
        .classList.remove("nav__link--active");
    }
  });
}

window.addEventListener("scroll", addActiveLink);

/* 
Scrolltop 
----------------------------------------------*/
const scrolltop = document.getElementById("scrolltop");

function showScrollTop() {
  if (window.scrollY > 150) {
    scrolltop.classList.add("scrolltop--show");
  } else {
    scrolltop.classList.remove("scrolltop--show");
  }
}

window.addEventListener("scroll", showScrollTop);

/* 
Testimonial Swiper
----------------------------------------------*/
const testimonialSwiper = new Swiper(".testimonial__wrapper", {
  loop: true,
  spaceBetween: 40,
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: "auto",
  navigation: {
    nextEl: ".swiper__next",
    prevEl: ".swiper__prev",
  },
});

/* 
ScrollReveal - Enhanced Animations
----------------------------------------------*/
const sr = ScrollReveal({
  distance: "60px",
  duration: 2000,
  delay: 100,
  reset: false,
  easing: "cubic-bezier(0.5, 0, 0, 1)",
  opacity: 0,
  scale: 0.9,
});

// Home section - Slide from left with fade
sr.reveal(".home__content", { 
  origin: "left",
  distance: "80px",
  duration: 1800,
  delay: 300,
  scale: 0.95,
});

// Home image - Slide from right with scale
sr.reveal(".home__img", { 
  origin: "right",
  distance: "80px",
  duration: 1800,
  delay: 500,
  scale: 0.9,
});

// Section headers - Fade in from bottom
sr.reveal(".section__header", {
  origin: "bottom",
  distance: "50px",
  duration: 1500,
  delay: 200,
  scale: 1,
});

// Service items - Staggered fade and slide from bottom
sr.reveal(".service__item", {
  origin: "bottom",
  distance: "60px",
  duration: 1600,
  interval: 150,
  scale: 0.95,
  rotate: { x: 0, y: 0, z: 0 },
});

// Skill items - Staggered with slight rotation
sr.reveal(".skill__item", {
  origin: "bottom",
  distance: "70px",
  duration: 1700,
  interval: 120,
  scale: 0.9,
  rotate: { x: 0, y: 0, z: -5 },
});

// Portfolio/Project items - Scale and fade
sr.reveal(".portfolio__video-item", {
  origin: "bottom",
  distance: "80px",
  duration: 1800,
  interval: 200,
  scale: 0.85,
  rotate: { x: 0, y: 0, z: 0 },
});

// Video Resume section - Fade in with scale
sr.reveal(".video-resume__wrapper", {
  origin: "bottom",
  distance: "100px",
  duration: 2000,
  delay: 300,
  scale: 0.9,
});

// Achievement items - Slide from left
sr.reveal(".achievement__item", {
  origin: "left",
  distance: "60px",
  duration: 1600,
  interval: 150,
  scale: 0.95,
});

// Footer - Fade in from bottom
sr.reveal(".footer__wrapper", {
  origin: "bottom",
  distance: "80px",
  duration: 1800,
  delay: 200,
  scale: 1,
});

/* 
Resume PDF Modal
----------------------------------------------*/
const resumeBtn = document.getElementById("resumeBtn"),
  resumeModal = document.getElementById("resumeModal"),
  resumeModalClose = document.getElementById("resumeModalClose"),
  resumeModalOverlay = document.getElementById("resumeModalOverlay");

// Open modal
if (resumeBtn) {
  resumeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    resumeModal.classList.add("resume__modal--active");
    document.body.style.overflow = "hidden"; // Prevent background scrolling
  });
}

// Close modal
function closeResumeModal() {
  resumeModal.classList.remove("resume__modal--active");
  document.body.style.overflow = ""; // Restore scrolling
}

if (resumeModalClose) {
  resumeModalClose.addEventListener("click", closeResumeModal);
}

if (resumeModalOverlay) {
  resumeModalOverlay.addEventListener("click", closeResumeModal);
}

// Close modal on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && resumeModal.classList.contains("resume__modal--active")) {
    closeResumeModal();
  }
});

// Close modal when clicking on nav link (if resume link is clicked)
if (resumeBtn) {
  resumeBtn.addEventListener("click", () => {
    navMenu.classList.remove("nav__menu--open");
  });
}


