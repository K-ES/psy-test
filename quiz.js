const elements = {
  screens: Array.from(document.querySelectorAll('.screen')),
  startButtons: Array.from(document.querySelectorAll('[data-test-start]')),
  exitBtn: document.getElementById('exit-btn'),
  backBtn: document.getElementById('back-btn'),
  nextBtn: document.getElementById('next-btn'),
  restartBtn: document.getElementById('restart-btn'),
  testsBtn: document.getElementById('tests-btn'),
  copyBtn: document.getElementById('copy-btn'),
  form: document.getElementById('quiz-form'),
  stepLabel: document.getElementById('step-label'),
  progress: document.getElementById('progress'),
  progressBar: document.getElementById('progress-bar'),
  questionText: document.getElementById('question-text'),
  answers: document.getElementById('answers'),
  resultTitle: document.getElementById('result-title'),
  resultBadge: document.getElementById('result-badge'),
  resultSubtitle: document.getElementById('result-subtitle'),
  strengths: document.getElementById('strengths'),
  challenges: document.getElementById('challenges'),
  advice: document.getElementById('advice'),
  distributionTitle: document.getElementById('distribution-title'),
  distributionHint: document.getElementById('distribution-hint'),
  bars: document.getElementById('bars'),
  copyStatus: document.getElementById('copy-status')
};

let tests = {};
let activeConfig = null;
let current = 0;
let answers = [];
let lastResult = null;

function showScreen(id) {
  elements.screens.forEach((screen) => {
    const active = screen.id === id;
    screen.hidden = !active;
    screen.classList.toggle('is-active', active);
  });
  const target = elements.screens.find((screen) => screen.id === id);
  target?.querySelector('h1, legend')?.focus();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function renderQuestion() {
  const question = activeConfig.questions[current];
  const progress = Math.round(((current + 1) / activeConfig.questions.length) * 100);

  elements.stepLabel.textContent = `Вопрос ${current + 1} из ${activeConfig.questions.length}`;
  elements.progress.setAttribute('aria-valuenow', String(progress));
  elements.progressBar.style.width = `${progress}%`;
  elements.questionText.textContent = question.text;
  elements.backBtn.disabled = current === 0;
  elements.nextBtn.textContent = current === activeConfig.questions.length - 1 ? 'Показать результат' : 'Далее';
  elements.nextBtn.disabled = answers[current] === null;

  const options = activeConfig.options.map((label, index) => {
    const value = index + 1;
    const item = document.createElement('label');
    item.className = 'answer';

    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'answer';
    input.value = String(value);
    input.checked = answers[current] === value;

    const body = document.createElement('span');
    body.className = 'answer-body';

    const mark = document.createElement('span');
    mark.className = 'answer-mark';
    mark.setAttribute('aria-hidden', 'true');
    mark.textContent = String(value);

    const text = document.createElement('span');
    text.textContent = label;

    body.append(mark, text);
    item.append(input, body);
    return item;
  });

  elements.answers.replaceChildren(...options);
}

function fillList(target, items) {
  const nodes = items.map((text) => {
    const item = document.createElement('li');
    item.textContent = text;
    return item;
  });
  target.replaceChildren(...nodes);
}

function renderBars(bars) {
  const leaders = bars.filter((bar) => bar.isLeader);
  const nodes = bars.map((bar) => {
    const row = document.createElement('div');
    row.className = `bar-row${leaders.includes(bar) ? ' is-leader' : ''}`;
    row.setAttribute('role', 'img');
    row.setAttribute('aria-label', `${bar.name}: ${bar.percent}%`);

    const name = document.createElement('span');
    name.className = 'bar-name';
    name.textContent = bar.name;

    const track = document.createElement('div');
    track.className = 'bar-track';
    const fill = document.createElement('span');
    fill.className = 'bar-fill';
    fill.style.width = `${bar.percent}%`;
    fill.style.background = `linear-gradient(90deg, ${bar.color || '#5b8def'}, ${bar.colorLight || '#a8c8ff'})`;
    track.append(fill);

    const value = document.createElement('span');
    value.className = 'bar-value';
    value.textContent = `${bar.percent}%`;

    row.append(name, track, value);
    return row;
  });

  elements.bars.replaceChildren(...nodes);
}

function showResult() {
  const result = activeConfig.calculate(answers);

  lastResult = result.share;
  elements.resultTitle.textContent = result.title;
  elements.resultBadge.textContent = result.badge;
  elements.resultSubtitle.textContent = result.subtitle;
  elements.advice.textContent = result.advice;
  elements.distributionTitle.textContent = result.distributionTitle;
  elements.distributionHint.textContent = result.distributionHint;
  fillList(elements.strengths, result.strengths);
  fillList(elements.challenges, result.challenges);
  renderBars(result.bars);
  showScreen('result');
}

function start(config) {
  activeConfig = config;
  current = 0;
  answers = Array(config.questions.length).fill(null);
  lastResult = null;
  elements.copyStatus.textContent = '';
  showScreen('quiz');
  renderQuestion();
}

async function copyResult() {
  if (!lastResult) return;

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(lastResult);
    } else {
      const area = document.createElement('textarea');
      area.value = lastResult;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const copied = document.execCommand('copy');
      area.remove();
      if (!copied) throw new Error('copy failed');
    }
    elements.copyStatus.textContent = 'Результат скопирован.';
  } catch {
    elements.copyStatus.textContent = 'Не удалось скопировать автоматически.';
  }
}

elements.startButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const test = tests[button.dataset.testStart];
    if (test) start(test);
  });
});

elements.restartBtn.addEventListener('click', () => {
  if (activeConfig) start(activeConfig);
});
elements.testsBtn.addEventListener('click', () => showScreen('intro'));
elements.exitBtn.addEventListener('click', () => showScreen('intro'));
elements.copyBtn.addEventListener('click', copyResult);

elements.backBtn.addEventListener('click', () => {
  if (current > 0) {
    current -= 1;
    renderQuestion();
  }
});

elements.form.addEventListener('change', (event) => {
  if (event.target.name !== 'answer') return;
  answers[current] = Number(event.target.value);
  elements.nextBtn.disabled = false;
});

elements.form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (answers[current] === null) return;
  if (current < activeConfig.questions.length - 1) {
    current += 1;
    renderQuestion();
  } else {
    showResult();
  }
});

window.PsyRegisterTests = function registerTests(configs) {
  tests = configs;
};
