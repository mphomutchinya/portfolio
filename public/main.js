// Page behaviour. Project text lives in projects.js.

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

/* ---------- Skill sections and cards ---------- */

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

function setOpen(section, open) {
  section.querySelector(".skill-toggle").setAttribute("aria-expanded", String(open));
  section.querySelector(".panel").classList.toggle("open", open);
}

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

for (const skill of SKILLS) {
  const section = el("div", "skill");
  section.id = skill.id;
  section.style.setProperty("--accent", skill.colour);

  const heading = el("h3");
  const toggle = el("button", "skill-toggle", skill.title);
  toggle.type = "button";
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", skill.id + "-panel");
  const sign = el("span", "sign");
  sign.setAttribute("aria-hidden", "true");
  toggle.append(sign);
  toggle.addEventListener("click", () => setOpen(section, toggle.getAttribute("aria-expanded") !== "true"));
  heading.append(toggle);

  const panel = el("div", "panel");
  panel.id = skill.id + "-panel";
  const inner = el("div", "panel-inner");
  const pad = el("div", "panel-pad");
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
    button.addEventListener("click", () => openProject(card));
    cards.append(button);
  }
  pad.append(el("p", "", skill.summary), el("p", "skill-names", skill.skills.join(", ")), cards);
  inner.append(pad);
  panel.append(inner);
  section.append(heading, panel);
  document.getElementById("skill-list").append(section);
}

// Links such as #analytics open that section.
function openFromHash(hash) {
  const section = SKILLS.some((s) => "#" + s.id === hash) && document.querySelector(hash);
  if (section) setOpen(section, true);
  return section;
}
document.querySelectorAll(".roles a").forEach((link) => {
  link.addEventListener("click", () => openFromHash(link.hash));
});
const linked = openFromHash(location.hash);
if (linked) linked.scrollIntoView();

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
