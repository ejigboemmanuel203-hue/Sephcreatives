// ===== Seph Creatives — Work page (filter + lightbox) =====

// ---------- filtering ----------
const filters = document.querySelectorAll(".filter");
const cards = Array.from(document.querySelectorAll(".work-card"));

filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    const f = btn.dataset.filter;
    cards.forEach((card) => {
      const show = f === "all" || card.dataset.cat === f;
      card.classList.toggle("is-hidden", !show);
    });
  });
});

// ---------- lightbox ----------
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCaption = document.getElementById("lbCaption");
let current = -1;

// visible cards in DOM order — recomputed each open so it respects the active filter
function visibleCards() {
  return cards.filter((c) => !c.classList.contains("is-hidden"));
}

function show(card) {
  const list = visibleCards();
  current = list.indexOf(card);
  const img = card.dataset.img;
  const title = card.dataset.title;
  const tag = card.dataset.tag;
  lbImg.src = img;
  lbImg.alt = title + " — " + tag;
  lbCaption.innerHTML = `<b>${title}</b> &nbsp;·&nbsp; <span>${tag}</span>`;
  lb.classList.add("is-open");
  document.body.style.overflow = "hidden";
}

function step(dir) {
  const list = visibleCards();
  if (!list.length) return;
  current = (current + dir + list.length) % list.length;
  show(list[current]);
}

function close() {
  lb.classList.remove("is-open");
  document.body.style.overflow = "";
}

cards.forEach((card) =>
  card.addEventListener("click", () => show(card))
);

document.getElementById("lbClose").addEventListener("click", close);
document.getElementById("lbNext").addEventListener("click", (e) => { e.stopPropagation(); step(1); });
document.getElementById("lbPrev").addEventListener("click", (e) => { e.stopPropagation(); step(-1); });
lb.addEventListener("click", (e) => { if (e.target === lb) close(); });

document.addEventListener("keydown", (e) => {
  if (!lb.classList.contains("is-open")) return;
  if (e.key === "Escape") close();
  else if (e.key === "ArrowRight") step(1);
  else if (e.key === "ArrowLeft") step(-1);
});
