const COLORS = ["#e74c3c", "#3498db", "#f1c40f", "#2ecc71"];
const MAX_SLICES = 180;
const MAX_NUMBER = 100000;
const FULL_TURN = Math.PI * 2;

const input = document.getElementById("maximo");
const button = document.getElementById("start");
const errorMessage = document.getElementById("warning");
const display = document.getElementById("visor");
const result = document.getElementById("resultado");
const canvas = document.getElementById("roulette");
const ctx = canvas.getContext("2d");

let total = 2;
let isValid = false;
let rotation = 0;
let isSpinning = false;

function getSliceColor(i, count) {
  if (i === count - 1 && i % COLORS.length === 0) return COLORS[1];
  return COLORS[i % COLORS.length];
}

function draw() {
  const size = canvas.clientWidth;
  const scale = window.devicePixelRatio || 1;
  canvas.width = canvas.height = Math.round(size * scale);
  ctx.setTransform(scale, 0, 0, scale, 0, 0);

  const center = size / 2;
  const radius = center - 4;
  const slices = Math.min(total, MAX_SLICES);
  const angle = FULL_TURN / slices;

  ctx.translate(center, center);
  ctx.rotate(rotation - Math.PI / 2);

  for (let i = 0; i < slices; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, radius, i * angle, (i + 1) * angle);
    ctx.closePath();
    ctx.fillStyle = getSliceColor(i, slices);
    ctx.fill();
  }

  if (isValid && total <= 100) {
    const fontSize = Math.max(9, Math.min(22, radius * angle * 0.5));
    ctx.font = `bold ${fontSize}px system-ui, sans-serif`;
    ctx.fillStyle = "#111";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (let i = 0; i < total; i++) {
      ctx.save();
      ctx.rotate((i + 0.5) * angle);
      ctx.fillText(i + 1, radius - 26, 0);
      ctx.restore();
    }
  }

  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.18, 0, FULL_TURN);
  ctx.fillStyle = "#fff";
  ctx.fill();

  updateDisplay();
}

function getNumberAtPointer() {
  const a = ((-rotation % FULL_TURN) + FULL_TURN) % FULL_TURN;
  return (Math.floor((a / FULL_TURN) * total) % total) + 1;
}

function updateDisplay() {
  display.textContent = "";
  if (!isValid) return;
  const current = getNumberAtPointer();
  const neighbors = total >= 5 ? 2 : 0;
  for (let d = -neighbors; d <= neighbors; d++) {
    const item = document.createElement("span");
    item.textContent = ((current - 1 + d + total) % total) + 1;
    if (d === 0) item.className = "atual";
    display.appendChild(item);
  }
}

function getRandomInt(n) {
  const limit = Math.floor(2 ** 32 / n) * n;
  const buffer = new Uint32Array(1);
  do {
    crypto.getRandomValues(buffer);
  } while (buffer[0] >= limit);
  return buffer[0] % n;
}

function spin() {
  if (!isValid || isSpinning) return;
  isSpinning = true;
  button.disabled = input.disabled = true;
  result.textContent = "";

  const winner = getRandomInt(total);
  const target = FULL_TURN - ((winner + 0.5) / total) * FULL_TURN;
  const start = rotation % FULL_TURN;
  const end = target + FULL_TURN * 6;
  const duration = 5000;
  const startTime = performance.now();

  function animateFrame(now) {
    const t = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 4);
    rotation = start + (end - start) * eased;
    draw();
    if (t < 1) return requestAnimationFrame(animateFrame);
    isSpinning = false;
    button.disabled = input.disabled = false;
    result.textContent = `Número sorteado: ${winner + 1}`;
  }
  requestAnimationFrame(animateFrame);
}

input.addEventListener("input", () => {
  CleanAllPreviousMessages();
  const value = Number(input.value);
  isValid = Number.isInteger(value) && value >= 2 && value <= MAX_NUMBER;
  total = isValid ? value : 2;
  rotation = 0;
  button.disabled = !isValid;
  result.textContent = "";
  isValid || input.value === ""
    ? ""
    : CreateFieldErrorMessage(
        `Digite um número inteiro entre 2 e ${MAX_NUMBER}.`,
      );
  draw();
});

button.addEventListener("click", spin);
window.addEventListener("resize", draw);
draw();

const CleanAllPreviousMessages = () => {
  const raffleWarning = document
    .querySelectorAll(".raffleWarning")
    .forEach((entries) => entries.remove());
};

const CreateFieldErrorMessage = (message) => {
  const element = document.createElement("p");
  element.innerHTML = message;
  element.setAttribute("class", "raffleWarning");
  errorMessage.appendChild(element);
};

const check = () => {
  button.addEventListener("click", (e) => {
    input.value < 2
      ? CreateFieldErrorMessage("O campo de número não pode estar vazio.")
      : "";
  });
};

check();
