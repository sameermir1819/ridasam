/* =========================================================
   Touch-a-Petal Dark-Red Rose — For Rida
   ========================================================= */

const PETAL_MESSAGES = [
  {
    tag: "Petal I · First Glance",
    title: "My Eyes Find You",
    body: "Even in a room full of a thousand people, Rida, my eyes will always look for you first."
  },
  {
    tag: "Petal II · Your Presence",
    title: "My Quiet Peace",
    body: "You turn ordinary evenings into calm, and you make our house feel like home just by being in it."
  },
  {
    tag: "Petal III · Your Laugh",
    title: "My Favorite Sound",
    body: "Hearing you laugh without holding back is still the sweetest sound in this entire world."
  },
  {
    tag: "Petal IV · Tired Days",
    title: "Never Alone",
    body: "Whenever life feels heavy, lean on me—you never have to carry anything alone while I am beside you."
  },
  {
    tag: "Petal V · Little Details",
    title: "Still Admiring You",
    body: "No matter how much time passes, Rida, I still catch myself admiring you like it's the very first day."
  },
  {
    tag: "Petal VI · Your Heart",
    title: "So Deeply Cherished",
    body: "Your kindness, your patience, and the gentle way you love make me grateful every single morning."
  },
  {
    tag: "Petal VII · Every Tomorrow",
    title: "Always Chosen",
    body: "In every lifetime and every story, choosing you as my wife will always be my proudest blessing."
  },
  {
    tag: "Petal VIII · Heart of the Rose",
    title: "All For You, Rida",
    body: "You are not just someone I love—you are my favorite part of every single day."
  }
];

/* ---------- Drifting Crimson & Gold Dust ---------- */
(function initDust() {
  const canvas = document.getElementById("dust-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  const count = reduced ? 8 : 28;
  const palette = ["156, 12, 30", "110, 6, 18", "196, 160, 104"];
  const specks = Array.from({ length: count }, (_, i) => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 1.1 + Math.random() * 1.9,
    vy: -0.22 - Math.random() * 0.45,
    vx: (Math.random() - 0.5) * 0.22,
    alpha: 0.25 + Math.random() * 0.55,
    color: palette[i % palette.length]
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
    for (let i = 0; i < specks.length; i++) {
      const s = specks[i];
      if (!reduced) {
        s.y += s.vy;
        s.x += s.vx;
        if (s.y < -10) {
          s.y = h + 10;
          s.x = Math.random() * w;
        }
      }
      ctx.fillStyle = `rgba(${s.color}, ${s.alpha})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!reduced) requestAnimationFrame(draw);
  }
  draw();
})();

/* ---------- Touch-a-Petal Controller ---------- */
const roseEl = document.getElementById("interactive-rose");
const haloEl = document.getElementById("rose-halo");
const petals = document.querySelectorAll(".petal");
const progressEl = document.getElementById("petal-progress");
const whisperArea = document.querySelector(".whisper-area");
const whisperTag = document.getElementById("whisper-tag");
const whisperTitle = document.getElementById("whisper-title");
const whisperBody = document.getElementById("whisper-body");
const replayBtn = document.getElementById("replay-btn");

const touchedSet = new Set();

function spawnPetalBurst(x, y) {
  const colors = ["#9c0c1e", "#c41429", "#6e0612", "#c4a068"];
  for (let i = 0; i < 9; i++) {
    const p = document.createElement("span");
    p.className = "burst-petal";
    const angle = (i / 9) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
    const dist = 32 + Math.random() * 52;
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.background = colors[i % colors.length];
    p.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
    p.style.setProperty("--ty", `${Math.sin(angle) * dist - 14}px`);
    p.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 240)}deg`);
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1000);
  }
}

function showWhisper(tag, title, body) {
  if (whisperTag) whisperTag.textContent = tag;
  if (whisperTitle) whisperTitle.textContent = title;
  if (whisperBody) whisperBody.textContent = body;
  if (whisperArea) {
    whisperArea.classList.remove("fade-swap");
    void whisperArea.offsetWidth;
    whisperArea.classList.add("fade-swap");
  }
}

function handlePetalTouch(petalEl, clientX, clientY) {
  const idx = Number(petalEl.dataset.petal);
  const msg = PETAL_MESSAGES[idx];
  if (!msg) return;

  touchedSet.add(idx);
  petalEl.classList.add("touched");

  petals.forEach((p) => p.classList.remove("active-petal"));
  petalEl.classList.add("active-petal");

  const rect = petalEl.getBoundingClientRect();
  const cx = clientX || rect.left + rect.width / 2;
  const cy = clientY || rect.top + rect.height / 2;
  spawnPetalBurst(cx, cy);

  if (progressEl) {
    progressEl.textContent = `${touchedSet.size} / ${PETAL_MESSAGES.length} Petals`;
  }

  if (touchedSet.size === PETAL_MESSAGES.length) {
    if (roseEl) roseEl.classList.add("full-bloom");
    if (haloEl) haloEl.classList.add("full");
    if (replayBtn) replayBtn.classList.remove("hidden");
    showWhisper(
      "Full Bloom · All 8 Petals",
      "Forever Yours, Rida ♥",
      `${msg.body} Every petal has bloomed—just like my love for you.`
    );
  } else {
    showWhisper(msg.tag, msg.title, msg.body);
  }
}

petals.forEach((petal) => {
  petal.addEventListener("pointerup", (e) => {
    handlePetalTouch(petal, e.clientX, e.clientY);
  });
  petal.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handlePetalTouch(petal, 0, 0);
    }
  });
});

if (replayBtn) {
  replayBtn.addEventListener("click", () => {
    touchedSet.clear();
    petals.forEach((p) => p.classList.remove("touched", "active-petal"));
    if (roseEl) roseEl.classList.remove("full-bloom");
    if (haloEl) haloEl.classList.remove("full");
    replayBtn.classList.add("hidden");
    if (progressEl) progressEl.textContent = `0 / ${PETAL_MESSAGES.length} Petals`;
    showWhisper(
      "Touch any petal",
      "Dearest Rida",
      "Every petal on this dark-red rose holds something I want you to feel today."
    );
  });
}
