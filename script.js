/* =========================================================
   Solid Textured Dark Card — 3D Flip & Orbit-Swing — For Rida
   ========================================================= */

const PAGES = [
  {
    chapter: "Note I · V",
    title: "Dearest Rida",
    body: "Even in a room full of a thousand people, Rida, my eyes will always look for you first.",
    sign: "Always yours ♥"
  },
  {
    chapter: "Note II · V",
    title: "Your Quiet Magic",
    body: "You turn ordinary evenings into peace, and you make our house feel like home just by being in it.",
    sign: "Only you ♥"
  },
  {
    chapter: "Note III · V",
    title: "Every Little Laugh",
    body: "Hearing you laugh without holding back is still my favorite sound in this entire world, Rida.",
    sign: "My heart ♥"
  },
  {
    chapter: "Note IV · V",
    title: "On Tired Days",
    body: "Whenever life feels heavy, lean on me—you never have to carry anything alone while I am beside you.",
    sign: "Right here ♥"
  },
  {
    chapter: "Note V · V",
    title: "My Promise",
    body: "In every lifetime and every story, choosing you as my wife will always be my proudest blessing.",
    sign: "Forever yours, Rida ♥"
  }
];

/* ---------- Drifting Dark-Red Rose Petals ---------- */
(function initPetals() {
  const canvas = document.getElementById("petals-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  const count = reduced ? 8 : w < 640 ? 20 : 28;
  const colors = [
    "rgba(156, 12, 30, 0.52)",
    "rgba(110, 6, 18, 0.62)",
    "rgba(184, 20, 39, 0.4)"
  ];

  const items = Array.from({ length: count }, (_, i) => ({
    x: Math.random() * w,
    y: Math.random() * h,
    rx: 5 + Math.random() * 5,
    ry: 2.8 + Math.random() * 2.5,
    vy: 0.4 + Math.random() * 0.65,
    vx: (Math.random() - 0.5) * 0.25,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.02,
    sway: Math.random() * Math.PI * 2,
    color: colors[i % colors.length]
  }));

  window.addEventListener(
    "resize",
    () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    },
    { passive: true }
  );

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < items.length; i++) {
      const p = items[i];
      if (!reduced) {
        p.y += p.vy;
        p.sway += 0.018;
        p.x += p.vx + Math.sin(p.sway) * 0.3;
        p.angle += p.spin;
        if (p.y > h + 16) {
          p.y = -16;
          p.x = Math.random() * w;
        }
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    if (!reduced) requestAnimationFrame(draw);
  }
  draw();
})();

/* ---------- 3D Flip & Orbit-Swing Controller ---------- */
const card = document.getElementById("physical-card");
const cardBack = document.querySelector(".card-back");
const chapterEl = document.getElementById("inside-chapter");
const titleEl = document.getElementById("inside-title");
const bodyEl = document.getElementById("inside-body");
const signEl = document.getElementById("inside-sign");
const closeBtn = document.getElementById("close-card-btn");

let isOpen = false;
let pageIdx = 0;

function spawnPetalBurst(x, y) {
  const colors = ["#9c0c1e", "#b81427", "#6e0612", "#c9a66b"];
  for (let i = 0; i < 11; i++) {
    const p = document.createElement("span");
    p.className = "burst-petal";
    const angle = (i / 11) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
    const dist = 38 + Math.random() * 58;
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.background = colors[i % colors.length];
    p.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
    p.style.setProperty("--ty", `${Math.sin(angle) * dist - 16}px`);
    p.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 260)}deg`);
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 950);
  }
}

function renderPage(idx, animateSwing = true) {
  const p = PAGES[idx];
  if (chapterEl) chapterEl.textContent = p.chapter;
  if (titleEl) titleEl.textContent = p.title;
  if (bodyEl) bodyEl.textContent = p.body;
  if (signEl) signEl.textContent = p.sign;
  if (animateSwing && card) {
    card.classList.remove("orbit-swing");
    void card.offsetWidth;
    card.classList.add("orbit-swing");
  }
  if (animateSwing && cardBack) {
    cardBack.classList.remove("text-stagger");
    void cardBack.offsetWidth;
    cardBack.classList.add("text-stagger");
  }
}

function openCard(x, y) {
  if (!card) return;
  isOpen = true;
  card.style.transform = "";
  card.classList.add("is-open");
  if (closeBtn) closeBtn.classList.remove("hidden");
  spawnPetalBurst(x, y);
}

function closeCard() {
  if (!card) return;
  isOpen = false;
  card.style.transform = "";
  card.classList.remove("is-open", "orbit-swing");
  if (closeBtn) closeBtn.classList.add("hidden");
  pageIdx = 0;
  setTimeout(() => renderPage(0, false), 500);
}

if (card) {
  let startX = 0;

  card.addEventListener("pointerdown", (e) => {
    startX = e.clientX;
  });

  card.addEventListener("pointermove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const baseY = isOpen ? 180 : 0;
    card.style.transform = `rotateY(${baseY + x * 10}deg) rotateX(${-y * 8}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });

  card.addEventListener("pointerup", (e) => {
    const rect = card.getBoundingClientRect();
    const cx = e.clientX || rect.left + rect.width / 2;
    const cy = e.clientY || rect.top + rect.height / 2;
    card.style.transform = "";

    if (!isOpen) {
      openCard(cx, cy);
      return;
    }

    const dx = e.clientX - startX;
    const relX = (e.clientX - rect.left) / rect.width;
    spawnPetalBurst(cx, cy);

    if (dx > 40 || relX < 0.25) {
      pageIdx = (pageIdx - 1 + PAGES.length) % PAGES.length;
    } else {
      pageIdx = (pageIdx + 1) % PAGES.length;
    }
    renderPage(pageIdx, true);
  });

  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!isOpen) {
        const rect = card.getBoundingClientRect();
        openCard(rect.left + rect.width / 2, rect.top + rect.height / 2);
      } else {
        pageIdx = (pageIdx + 1) % PAGES.length;
        renderPage(pageIdx, true);
      }
    }
  });
}

if (closeBtn) {
  closeBtn.addEventListener("click", closeCard);
}
