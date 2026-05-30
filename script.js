const wheel = document.getElementById('wheel');
const wheelButton = document.getElementById('wheelButton');
const resultText = document.getElementById('resultText');
const turnInfo = document.getElementById('turnInfo');
const turnBadge = document.getElementById('turnBadge');

const rulesBtn = document.getElementById('rulesBtn');
const rulesModal = document.getElementById('rulesModal');
const closeRules = document.getElementById('closeRules');
const understoodBtn = document.getElementById('understoodBtn');

const resultModal = document.getElementById('resultModal');
const closeResult = document.getElementById('closeResult');
const resultOkBtn = document.getElementById('resultOkBtn');
const modalResultTitle = document.getElementById('modalResultTitle');
const modalResultText = document.getElementById('modalResultText');
const modalPrize = document.getElementById('modalPrize');

const segments = [
  '10 points',
  '20 points',
  '30 points',
  'Bouteille YOYO gratuite',
  'Bon de réduction',
  'Rejouez !',
  '50 points',
  'Perdu'
];

const segmentLabels = [
  '10\npoints',
  '20\npoints',
  '30\npoints',
  'Bouteille\nYOYO',
  'Bon de\nréduction',
  'Rejouez !',
  '50\npoints',
  'Perdu'
];

const maxTurns = 3;
const storageKey = 'spinGagnantTurns';

let currentRotation = 0;
let isSpinning = false;

function renderWheelLabels() {
  wheel.innerHTML = '';

  const segmentAngle = 360 / segmentLabels.length;

  segmentLabels.forEach((label, index) => {
    const segment = document.createElement('div');
    segment.className = 'segment';

    const angle = index * segmentAngle + segmentAngle / 2;

    segment.style.setProperty('--angle', `${angle}deg`);
    segment.style.setProperty('--anti-angle', `${-angle}deg`);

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
  turnBadge.textContent = `${turns}/${maxTurns}`;

  const disabled = turns >= maxTurns || isSpinning;

  if (disabled) {
    wheelButton.classList.add('is-disabled');
    wheelButton.setAttribute('aria-disabled', 'true');
  } else {
    wheelButton.classList.remove('is-disabled');
    wheelButton.setAttribute('aria-disabled', 'false');
  }

  if (turns >= maxTurns) {
    resultText.textContent = 'Limite quotidienne atteinte. Revenez demain !';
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

function openResultModal() {
  resultModal.classList.add('open');
  resultModal.setAttribute('aria-hidden', 'false');
}

function closeResultModal() {
  resultModal.classList.remove('open');
  resultModal.setAttribute('aria-hidden', 'true');
}

function getResultText(prize) {
  if (prize === 'Perdu') {
    return {
      title: 'Dommage !',
      text: 'Cette fois, la roue est tombée sur “Perdu”. Retente ta chance au prochain tour.',
      prize: 'Perdu'
    };
  }

  if (prize === 'Rejouez !') {
    return {
      title: 'Bonne nouvelle !',
      text: 'Tu peux rejouer. Ce résultat ne consomme pas de tour.',
      prize: 'Rejouez !'
    };
  }

  if (prize.includes('points')) {
    return {
      title: 'Bravo !',
      text: `Tu gagnes ${prize}. Continue à jouer pour accumuler plus de points.`,
      prize
    };
  }

  return {
    title: 'Super gain !',
    text: `Tu as gagné : ${prize}.`,
    prize
  };
}

function showResult(prize) {
  const content = getResultText(prize);

  modalResultTitle.textContent = content.title;
  modalResultText.textContent = content.text;
  modalPrize.textContent = content.prize;

  resultText.textContent = `Résultat : ${prize}`;

  openResultModal();
}

function spinWheel() {
  const turns = getTurns();

  if (turns >= maxTurns || isSpinning) return;

  isSpinning = true;
  updateInfo();

  resultText.textContent = 'La roue tourne...';

  const randomIndex = Math.floor(Math.random() * segments.length);
  const segmentAngle = 360 / segments.length;
  const segmentCenter = randomIndex * segmentAngle + segmentAngle / 2;

  const extraTurns = 360 * 6;
  const targetRotation = extraTurns - segmentCenter;

  currentRotation += targetRotation;

  wheel.style.transform = `rotate(${currentRotation}deg)`;

  setTimeout(() => {
    const prize = segments[randomIndex];

    if (prize !== 'Rejouez !') {
      setTurns(turns + 1);
    }

    isSpinning = false;

    showResult(prize);
    updateInfo();
  }, 5200);
}

wheelButton.addEventListener('click', spinWheel);

wheelButton.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    spinWheel();
  }
});

rulesBtn.addEventListener('click', openRules);
closeRules.addEventListener('click', closeRulesModal);
understoodBtn.addEventListener('click', closeRulesModal);

closeResult.addEventListener('click', closeResultModal);
resultOkBtn.addEventListener('click', closeResultModal);

rulesModal.addEventListener('click', (event) => {
  if (event.target === rulesModal) closeRulesModal();
});

resultModal.addEventListener('click', (event) => {
  if (event.target === resultModal) closeResultModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeRulesModal();
    closeResultModal();
  }
});

renderWheelLabels();
updateInfo();