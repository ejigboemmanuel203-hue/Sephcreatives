// ===== Seph Creatives — landing interactions =====

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Sticky navbar styling on scroll
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("is-stuck", window.scrollY > 12);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Mobile menu toggle (CSS-class driven so desktop layout is never overridden)
const burger = document.getElementById("burger");
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("nav--open");
  burger.setAttribute("aria-expanded", String(open));
});
// Close the menu after tapping a link
document.querySelectorAll(".nav__links a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("nav--open");
    burger.setAttribute("aria-expanded", "false");
  })
);

// Role flipper
const roles = ["Graphics Design", "Photography", "Videography", "Digital Creation"];
const flip = document.querySelector("#roleflip .roleflip__word");
let ri = 0;
if (flip) {
  setInterval(() => {
    flip.classList.add("is-out");
    setTimeout(() => {
      ri = (ri + 1) % roles.length;
      flip.textContent = roles[ri];
      flip.classList.remove("is-out");
    }, 350);
  }, 2200);
}

// Scroll reveal
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${Math.min(i * 80, 480)}ms`;
  io.observe(el);
});
