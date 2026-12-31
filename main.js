// Page behaviour. Project text lives in projects.js.

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

/* ---------- Project details and card shapes ---------- */

const dialog = document.getElementById("project");
const dialogBody = document.getElementById("project-body");

function openProject(card) {
  dialogBody.replaceChildren();
  const title = el("h2", "", card.title);
  title.id = "project-title";
  dialogBody.append(title);
  if (card.status) dialogBody.append(el("p", "status", card.status));

  const parts = [
    ["The problem", card.problem],
    ["My approach", card.approach],
    ["The result", card.outcome],
    ["Tools", (card.tools || []).join(", ")]
  ];
  for (const [heading, text] of parts) {
    if (text) dialogBody.append(el("h3", "", heading), el("p", "", text));
  }
  if (card.link) {
    const link = el("a", "button", card.link.text);
    link.href = card.link.url;
    link.target = "_blank";
    link.rel = "noopener";
    dialogBody.append(link);
  }
  dialog.showModal();
  dialog.scrollTop = 0;
}

dialog.querySelector(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  const inside = event.clientX >= box.left && event.clientX <= box.right &&
                 event.clientY >= box.top && event.clientY <= box.bottom;
  if (!inside) dialog.close();
});

// Each section's cards take a shape from its field. This draws the top of the
// card; style.css draws the rest (.card.bell, .card.bars and so on).
const SHAPES = {
  // A normal distribution with its tail shaded past a cut-off
  bell: `<path class="paper" d="M0 131V122C95 120 112 4 180 4S265 120 360 122V131Z"/>
    <path class="accent" d="M260 131V62.25C284.5 91.5 312.5 121 360 122V131Z"/>
    <path class="ink" d="M260 66V131" stroke-dasharray="5 6"/>`,
  // A bar chart
  bars: `<path class="paper" d="M0 131V86H54V131ZM76 131V58H130V131ZM153 131V74H207V131ZM230 131V34H284V131ZM306 131V4H360V131ZM0 112H360V131H0Z"/>`,
  // A processor with circuit traces
  chip: `<path class="ink" d="M24 40H92L116 58H140M24 74H140M24 108H92L116 90H140M336 40H268L244 58H220M336 74H220M336 108H268L244 90H220"/>
    <rect class="solid" x="140" y="34" width="80" height="80" rx="8"/>
    <path class="accent-line" d="M162 92 180 52 198 92M168 80H192"/>
    <g class="accent"><circle cx="24" cy="40" r="6"/><circle cx="24" cy="74" r="6"/><circle cx="24" cy="108" r="6"/><circle cx="336" cy="40" r="6"/><circle cx="336" cy="74" r="6"/><circle cx="336" cy="108" r="6"/></g>`,
  // A database cylinder
  database: `<path class="paper" d="M0 34A180 32 0 0 1 360 34V131H0Z"/>
    <ellipse class="lid" cx="180" cy="34" rx="178" ry="30"/>
    <path class="ink" d="M0 66A180 32 0 0 0 360 66"/>
    <g class="accent"><circle cx="300" cy="76" r="6"/><circle cx="322" cy="71" r="6"/></g>`
};

function cardTop(shape) {
  return `<svg class="card-top" viewBox="0 0 360 130" aria-hidden="true">${SHAPES[shape] || ""}</svg>`;
}

/* ---------- Skill tiles ---------- */

const ICONS = {
  bell: '<path d="M3 21V14H8V21ZM10 21V11H15V21ZM17 21V8H22V21ZM3 9 9 5 13 7 21 2M17 2H21V6"/>',
  bars: '<path d="M2 3V21H22M7 17V11M12 17V7M17 17V13"/>',
  chip: '<path d="M6 6H18V18H6ZM10 10H14V14H10ZM9 2V6M15 2V6M9 18V22M15 18V22M2 9H6M2 15H6M18 9H22M18 15H22"/>',
  database: '<path d="M4 5C4 1.7 20 1.7 20 5V19C20 22.3 4 22.3 4 19ZM4 5C4 8.3 20 8.3 20 5M4 9.7C4 13 20 13 20 9.7M4 14.4C4 17.7 20 17.7 20 14.4"/>'
};
const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12H21M14 5 21 12 14 19"/></svg>';

// Candlesticks: [open, close, low, high] measured from the top
const CANDLES = [[128, 146, 118, 152], [112, 138, 100, 144], [118, 130, 108, 146], [92, 122, 84, 134], [70, 100, 58, 112], [44, 78, 30, 92], [24, 50, 6, 68], [46, 66, 34, 84], [58, 88, 46, 104], [30, 62, 18, 76]];

// Points that outline and fill a brain seen from the side
const BRAIN = [[18, 74], [24, 50], [42, 30], [68, 16], [98, 10], [128, 14], [154, 26], [174, 46], [184, 72], [178, 98], [158, 112], [132, 118], [112, 108], [86, 108], [58, 106], [32, 96],
  [50, 58], [48, 82], [74, 44], [78, 74], [102, 36], [104, 66], [100, 90], [130, 44], [128, 76], [134, 98], [156, 60], [156, 88], [122, 140], [132, 158], [108, 128]];

function brainMesh() {
  let lines = "", dots = "";
  BRAIN.forEach(([x, y], i) => {
    for (const [a, b] of BRAIN.slice(i + 1)) {
      if (Math.hypot(a - x, b - y) < 36) lines += `M${x} ${y}L${a} ${b}`;
    }
    dots += `<circle cx="${x}" cy="${y}" r="2.6"/>`;
  });
  return `<path d="${lines}" fill="none" stroke="currentColor" stroke-width="1.3" opacity=".75"/><g fill="currentColor">${dots}</g>`;
}

const TILE_ART = {
  bell: CANDLES.map(([top, bottom, low, high], i) => {
    const x = 6 + i * 20;
    return `<g fill="currentColor" opacity="${0.35 + i * 0.065}"><rect x="${x}" y="${top}" width="11" height="${bottom - top}" rx="1"/><rect x="${x + 4.75}" y="${low}" width="1.5" height="${high - low}"/></g>`;
  }).join(""),
  bars: [48, 84, 64, 46, 62, 90, 118].map((height, i) =>
    `<rect x="${6 + i * 28}" y="${156 - height}" width="17" height="${height}" rx="2" fill="currentColor" opacity="${0.4 + i * 0.08}"/>`).join("") +
    '<path d="M2 78C30 74 40 40 62 40S92 66 112 58S150 8 196 10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M0 157H200" stroke="currentColor" opacity=".5"/>',
  chip: brainMesh(),
  database: [0, 1, 2].map((i) => {
    const y = 26 + i * 40;
    return `<path d="M40 ${y}V${y + 34}C40 ${y + 60} 170 ${y + 60} 170 ${y + 34}V${y}" fill="currentColor" fill-opacity=".16" stroke="currentColor" stroke-width="1.6"/><circle cx="148" cy="${y + 34}" r="3" fill="currentColor"/>`;
  }).join("") + '<ellipse cx="105" cy="26" rx="65" ry="19" fill="currentColor" fill-opacity=".35" stroke="currentColor" stroke-width="1.6"/>'
};

const tileList = document.getElementById("skill-tiles");
const detailList = document.getElementById("skill-details");

// Show one section's projects. Pass null to close them all.
function showSkill(id) {
  for (const skill of SKILLS) {
    document.getElementById(skill.id).hidden = skill.id !== id;
    document.getElementById(skill.id + "-tile").setAttribute("aria-expanded", String(skill.id === id));
  }
}

for (const skill of SKILLS) {
  const tile = el("button", "tile");
  tile.type = "button";
  tile.id = skill.id + "-tile";
  tile.style.setProperty("--accent", skill.colour);
  tile.setAttribute("aria-expanded", "false");
  tile.setAttribute("aria-controls", skill.id);
  tile.innerHTML = `<svg class="tile-art" viewBox="0 0 206 166" aria-hidden="true">${TILE_ART[skill.shape] || ""}</svg>
    <span class="tile-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[skill.shape] || ""}</svg></span>`;
  const more = el("span", "tile-more", "See projects");
  more.insertAdjacentHTML("beforeend", ARROW);
  tile.append(el("span", "tile-title", skill.title), el("span", "tile-text", skill.intro), more);
  tileList.append(tile);

  const detail = el("div", "detail");
  detail.id = skill.id;
  detail.hidden = true;
  detail.style.setProperty("--accent", skill.colour);
  const head = el("div", "detail-head");
  const close = el("button", "detail-close", "Close");
  close.type = "button";
  close.setAttribute("aria-label", "Close " + skill.title);
  head.append(el("h3", "", skill.title), close);
  const chips = el("ul", "chips");
  chips.setAttribute("aria-label", "Skills");
  chips.append(...skill.skills.map((name) => el("li", "", name)));

  const cards = el("div", "cards");
  for (const card of skill.cards) {
    const button = el("button", "card " + skill.shape);
    button.type = "button";
    button.setAttribute("aria-haspopup", "dialog");
    button.innerHTML = cardTop(skill.shape);
    const body = el("span", "card-body");
    body.append(el("span", "card-title", card.title), el("span", "card-result", card.result));
    if (card.status) body.append(el("span", "card-status", card.status));
    body.append(el("span", "card-more", "View project"));
    button.append(body);
    button.addEventListener("click", () => {
      dialog.style.setProperty("--accent", skill.colour);
      openProject(card);
    });
    cards.append(button);
  }
  detail.append(head, el("p", "", skill.summary), chips, cards);
  detailList.append(detail);

  tile.addEventListener("click", () => {
    if (tile.getAttribute("aria-expanded") === "true") return showSkill(null);
    showSkill(skill.id);
    detail.scrollIntoView();
  });
  close.addEventListener("click", () => {
    showSkill(null);
    tile.focus();
  });
}

// Links such as #analytics open that section.
function openFromHash(hash) {
  const skill = SKILLS.find((s) => "#" + s.id === hash);
  if (skill) showSkill(skill.id);
  return skill;
}
document.querySelectorAll(".roles a").forEach((link) => {
  link.addEventListener("click", () => openFromHash(link.hash));
});
const linked = openFromHash(location.hash);
if (linked) document.getElementById(linked.id).scrollIntoView();

/* ---------- Underline the current section in the menu ---------- */

const navLinks = [...document.querySelectorAll(".site-header nav a")];
const spy = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    for (const link of navLinks) {
      if (link.hash === "#" + entry.target.id) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
  }
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main > section").forEach((section) => spy.observe(section));

/* ---------- 357 frauds, one caught ---------- */

const dots = document.getElementById("fraud-dots");
for (let i = 0; i < 357; i++) {
  const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  dot.setAttribute("cx", 10 + (i % 21) * 20);
  dot.setAttribute("cy", 10 + Math.floor(i / 21) * 20);
  dot.setAttribute("r", i === 224 ? 8 : 5);
  if (i === 224) dot.setAttribute("class", "caught");
  dots.append(dot);
}

/* ---------- Hero: simulated price paths (geometric Brownian motion) ---------- */

const canvas = document.getElementById("paths");
const ctx = canvas.getContext("2d");
const PATHS = 80, STEPS = 160, DRIFT = 0.25, VOLATILITY = 0.55;
const stillMotion = matchMedia("(prefers-reduced-motion: reduce)");
let paths = [];
let frame = 0;

function normal() {
  return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
}

function simulate() {
  const dt = 1 / STEPS;
  paths = Array.from({ length: PATHS }, () => {
    let logPrice = 0;
    const path = [0];
    for (let i = 0; i < STEPS; i++) {
      logPrice += (DRIFT - VOLATILITY ** 2 / 2) * dt + VOLATILITY * Math.sqrt(dt) * normal();
      path.push(logPrice);
    }
    return path;
  });
}

function draw(progress) {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const last = Math.floor(progress * STEPS);
  ctx.clearRect(0, 0, w, h);
  // Fade in from the left so the text stays readable.
  const fade = (rgb, strength) => {
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, `rgba(${rgb},${strength * 0.1})`);
    g.addColorStop(0.45, `rgba(${rgb},${strength * 0.25})`);
    g.addColorStop(1, `rgba(${rgb},${strength})`);
    return g;
  };
  const small = w < 700; // fewer, fainter paths on phones
  const quiet = fade("154,163,255", small ? 0.3 : 0.5), bright = fade("255,181,71", 1);
  paths.forEach((path, n) => {
    const isLast = n === paths.length - 1;
    if (small && !isLast && n % 3) return;
    ctx.strokeStyle = isLast ? bright : quiet;
    ctx.lineWidth = isLast ? 2.5 : 1;
    ctx.beginPath();
    for (let i = 0; i <= last; i++) ctx.lineTo((i / STEPS) * w, h * (0.55 - path[i] * 0.36));
    ctx.stroke();
  });
}

function play() {
  cancelAnimationFrame(frame);
  simulate();
  if (stillMotion.matches) return draw(1);
  const start = performance.now();
  const tick = (now) => {
    const t = Math.min(Math.max((now - start) / 1800, 0), 1);
    draw(1 - (1 - t) ** 3);
    if (t < 1) frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
}

function resize() {
  const ratio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = canvas.clientWidth * ratio;
  canvas.height = canvas.clientHeight * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

resize();
play();
let size = canvas.clientWidth + "x" + canvas.clientHeight;
new ResizeObserver(() => {
  const next = canvas.clientWidth + "x" + canvas.clientHeight;
  if (next === size) return; // the observer also fires once on load
  size = next;
  cancelAnimationFrame(frame);
  resize();
  draw(1);
}).observe(canvas);
document.getElementById("resim").addEventListener("click", play);
