const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

const glow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

document.querySelectorAll(".event-card").forEach(card => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = `perspective(900px) rotateX(${y * -2.5}deg) rotateY(${x * 2.5}deg) translateY(-5px)`;
  });
  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});

const nav = document.querySelector(".topbar");
let lastY = 0;
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  if (y > lastY && y > 120) nav.style.transform = "translateY(-100%)";
  else nav.style.transform = "translateY(0)";
  lastY = y;
}, { passive: true });
