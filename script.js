const wheel = document.getElementById('wheel');
const spinBtn = document.getElementById('spinBtn');
const resultText = document.getElementById('resultText');
const turnInfo = document.getElementById('turnInfo');
const rulesBtn = document.getElementById('rulesBtn');
const rulesModal = document.getElementById('rulesModal');
const closeRules = document.getElementById('closeRules');
const understoodBtn = document.getElementById('understoodBtn');

const segments = [
  '10 points',
  '20 points',
  '30 points',
  'Bouteille YOYO gratuite',
  'Bon de réduction',
  'Rejouez !',
  '50 points',
  'Perdu',
];
const segmentLabels = [
  '10 points',
  '20 points',
  '30 points',
  'Bouteille\nYOYO gratuite',
  'Bon de\nréduction',
  'Rejouez !',
  '50 points',
  'Perdu',
];
const maxTurns = 3;
const storageKey = 'spinGagnantTurns';

function renderWheelLabels() {
  wheel.innerHTML = '';
  segmentLabels.forEach((label, index) => {
    const segment = document.createElement('div');
    segment.className = 'segment';
    segment.style.setProperty('--i', index);

    const text = document.createElement('span');
    text.textContent = label;
    segment.appendChild(text);

    wheel.appendChild(segment);
  });
}

function getTodayKey() {
  const today = new Date().toISOString().slice(0, 10);
  return `${storageKey}-${today}`;
}

function getTurns() {
  return Number(localStorage.getItem(getTodayKey()) || '0');
}

function setTurns(value) {
  localStorage.setItem(getTodayKey(), String(value));
}

function updateInfo() {
  const turns = getTurns();
  turnInfo.textContent = `Tours utilisés aujourd'hui : ${turns} / ${maxTurns}`;
  spinBtn.disabled = turns >= maxTurns;
  if (turns >= maxTurns) {
    resultText.textContent = 'Vous avez atteint la limite quotidienne. Revenez demain !';
  }
}

function openRules() {
  rulesModal.classList.add('open');
  rulesModal.setAttribute('aria-hidden', 'false');
}

function closeRulesModal() {
  rulesModal.classList.remove('open');
  rulesModal.setAttribute('aria-hidden', 'true');
}

function spinWheel() {
  const turns = getTurns();
  if (turns >= maxTurns) return;

  spinBtn.disabled = true;
  resultText.textContent = 'La roue tourne...';

  const randomIndex = Math.floor(Math.random() * segments.length);
  const segmentAngle = 360 / segments.length;
  const targetAngle = 360 * 5 + randomIndex * segmentAngle + segmentAngle / 2;

  wheel.style.transform = `rotate(-${targetAngle}deg)`;

  setTimeout(() => {
    const prize = segments[randomIndex];
    resultText.textContent = `Résultat : ${prize}`;
    setTurns(turns + 1);
    updateInfo();
    spinBtn.disabled = getTurns() >= maxTurns;
  }, 5100);
}

spinBtn.addEventListener('click', spinWheel);
rulesBtn.addEventListener('click', openRules);
closeRules.addEventListener('click', closeRulesModal);
understoodBtn.addEventListener('click', closeRulesModal);
rulesModal.addEventListener('click', (event) => {
  if (event.target === rulesModal) closeRulesModal();
});

renderWheelLabels();
updateInfo();
