import { loadState, saveState } from "./storage.js";
import { createEnvelope } from "./net-local.js";

const state = loadState();
const tabs = document.querySelectorAll(".nav-tabs button");
const views = document.querySelectorAll(".view");
const canvas = document.getElementById("board-canvas");
const ctx = canvas.getContext("2d");
const logEl = document.getElementById("net-log");

tabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabs.forEach((b) => b.classList.remove("active"));
    views.forEach((v) => v.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`view-${btn.dataset.view}`).classList.add("active");
    if (btn.dataset.view === "gm") drawGrid();
  });
});

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, Math.floor(rect.width * dpr));
  canvas.height = Math.max(1, Math.floor(rect.height * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  drawGrid();
}

function drawGrid() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const cell5ft = 48;
  const halfCell = cell5ft / 2;

  ctx.clearRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(0,0,0,0.08)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= w; x += halfCell) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
  for (let y = 0; y <= h; y += halfCell) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }

  ctx.strokeStyle = "rgba(0,0,0,0.35)";
  ctx.lineWidth = 1.25;
  for (let x = 0; x <= w; x += cell5ft) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
  for (let y = 0; y <= h; y += cell5ft) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }
}

document.getElementById("btn-new-map").addEventListener("click", () => {
  const map = { id: crypto.randomUUID(), name: `Mapa ${state.maps.length + 1}`, gridFt: 5 };
  state.maps.push(map);
  state.activeMapId = map.id;
  saveState(state);
  renderMaps();
});

document.getElementById("btn-test-local").addEventListener("click", () => {
  const msg = createEnvelope("STATE_SYNC", { activeMapId: state.activeMapId, mapsCount: state.maps.length });
  logEl.textContent = JSON.stringify(msg, null, 2);
});

function renderMaps() {
  const list = document.getElementById("maps-list");
  list.innerHTML = "";
  for (const m of state.maps) {
    const li = document.createElement("li");
    li.textContent = `${m.name} (${m.gridFt} pies)`;
    list.appendChild(li);
  }
}

window.addEventListener("resize", resizeCanvas);
renderMaps();
resizeCanvas();
