// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Reveal-on-scroll
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("in"));
}

// Hide header on scroll down, show on scroll up
const header = document.getElementById("siteHeader");
let lastY = window.scrollY;
let ticking = false;

window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y > 80 && y > lastY) header.classList.add("hide");
        else header.classList.remove("hide");
        lastY = y;
        ticking = false;
      });
      ticking = true;
    }
  },
  { passive: true }
);
