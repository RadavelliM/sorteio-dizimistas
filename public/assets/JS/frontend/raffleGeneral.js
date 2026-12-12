const colors = ["#e74c3c", "#3498db", "#f1c40f", "#2ecc71"];
const maxSlices = 180;
const maxNumber = 100000;
const fullTurn = Math.PI * 2;

const maximumInput = document.getElementById("Maximum");
const spinButton = document.getElementById("Start");
const warningContainer = document.getElementById("Warning");
const numberDisplay = document.getElementById("Display");
const resultDisplay = document.getElementById("ResultText");
const rouletteCanvas = document.getElementById("Roulette");
const context = rouletteCanvas.getContext("2d");

let participantCount = 2;
let isValid = false;
let rotation = 0;
let isSpinning = false;

function getSliceColor(sliceIndex, sliceCount) {
  if (sliceIndex === sliceCount - 1 && sliceIndex % colors.length === 0) {
    return colors[1];
  }
  return colors[sliceIndex % colors.length];
}

function draw() {
  const canvasSize = rouletteCanvas.clientWidth;
  const pixelScale = window.devicePixelRatio || 1;
  rouletteCanvas.width = rouletteCanvas.height = Math.round(canvasSize * pixelScale);
  context.setTransform(pixelScale, 0, 0, pixelScale, 0, 0);

  const wheelCenter = canvasSize / 2;
  const wheelRadius = wheelCenter - 4;
  const sliceCount = Math.min(participantCount, maxSlices);
  const sliceAngle = fullTurn / sliceCount;

  context.translate(wheelCenter, wheelCenter);
  context.rotate(rotation - Math.PI / 2);

  for (let sliceIndex = 0; sliceIndex < sliceCount; sliceIndex++) {
    context.beginPath();
    context.moveTo(0, 0);
    context.arc(
      0,
      0,
      wheelRadius,
      sliceIndex * sliceAngle,
      (sliceIndex + 1) * sliceAngle,
    );
    context.closePath();
    context.fillStyle = getSliceColor(sliceIndex, sliceCount);
    context.fill();
  }

  if (isValid && participantCount <= 100) {
    const fontSize = Math.max(9, Math.min(22, wheelRadius * sliceAngle * 0.5));
    context.font = `bold ${fontSize}px system-ui, sans-serif`;
    context.fillStyle = "#111";
    context.textAlign = "right";
    context.textBaseline = "middle";
    for (let sliceIndex = 0; sliceIndex < participantCount; sliceIndex++) {
      context.save();
      context.rotate((sliceIndex + 0.5) * sliceAngle);
      context.fillText(sliceIndex + 1, wheelRadius - 26, 0);
      context.restore();
    }
  }

  context.beginPath();
  context.arc(0, 0, wheelRadius * 0.18, 0, fullTurn);
  context.fillStyle = "#fff";
  context.fill();

  updateDisplay();
}

function getNumberAtPointer() {
  const pointerAngle = ((-rotation % fullTurn) + fullTurn) % fullTurn;
  return (Math.floor((pointerAngle / fullTurn) * participantCount) %
    participantCount) + 1;
}

function updateDisplay() {
  numberDisplay.textContent = "";
  if (!isValid) return;
  const currentNumber = getNumberAtPointer();
  const neighborCount = participantCount >= 5 ? 2 : 0;
  for (let offset = -neighborCount; offset <= neighborCount; offset++) {
    const item = document.createElement("span");
    item.textContent =
      ((currentNumber - 1 + offset + participantCount) % participantCount) + 1;
    if (offset === 0) item.className = "Current";
    numberDisplay.appendChild(item);
  }
}

function getRandomInt(maximum) {
  const limit = Math.floor(2 ** 32 / maximum) * maximum;
  const buffer = new Uint32Array(1);
  do {
    crypto.getRandomValues(buffer);
  } while (buffer[0] >= limit);
  return buffer[0] % maximum;
}

function spin() {
  if (!isValid || isSpinning) return;
  isSpinning = true;
  spinButton.disabled = maximumInput.disabled = true;
  resultDisplay.textContent = "";

  const winningNumber = getRandomInt(participantCount);
  const targetRotation =
    fullTurn - ((winningNumber + 0.5) / participantCount) * fullTurn;
  const initialRotation = rotation % fullTurn;
  const finalRotation = targetRotation + fullTurn * 6;
  const duration = 5000;
  const startTime = performance.now();

  function animateFrame(currentTime) {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const easedProgress = 1 - Math.pow(1 - progress, 4);
    rotation =
      initialRotation + (finalRotation - initialRotation) * easedProgress;
    draw();
    if (progress < 1) return requestAnimationFrame(animateFrame);
    isSpinning = false;
    spinButton.disabled = maximumInput.disabled = false;
    resultDisplay.textContent = `Número sorteado: ${winningNumber + 1}`;
  }
  requestAnimationFrame(animateFrame);
}

maximumInput.addEventListener("input", () => {
  clearPreviousMessages();
  const inputValue = Number(maximumInput.value);
  isValid =
    Number.isInteger(inputValue) && inputValue >= 2 && inputValue <= maxNumber;
  participantCount = isValid ? inputValue : 2;
  rotation = 0;
  spinButton.disabled = !isValid;
  resultDisplay.textContent = "";
  isValid || maximumInput.value === ""
    ? ""
    : createFieldErrorMessage(
        `Digite um número inteiro entre 2 e ${maxNumber}.`,
      );
  draw();
});

spinButton.addEventListener("click", spin);
window.addEventListener("resize", draw);
draw();

const clearPreviousMessages = () => {
  document
    .querySelectorAll(".RaffleWarning")
    .forEach((element) => element.remove());
};

const createFieldErrorMessage = (message) => {
  const element = document.createElement("p");
  element.innerHTML = message;
  element.setAttribute("class", "RaffleWarning");
  warningContainer.appendChild(element);
};

const validateMinimumParticipants = () => {
  spinButton.addEventListener("click", () => {
    maximumInput.value < 2
      ? createFieldErrorMessage("O campo de número não pode estar vazio.")
      : "";
  });
};

validateMinimumParticipants();
