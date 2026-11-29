const TYPES = [
  {
    id: 'sanguine',
    name: 'Сангвиник',
    genitive: 'сангвиника',
    badge: 'Общительность и оптимизм',
    color: '#5b8def',
    colorLight: '#a8c8ff',
    summary: 'Вы быстро включаетесь в общение и легко находите общий язык с людьми.',
    strengths: [
      'Легко налаживает контакты и заряжает окружающих энергией.',
      'Быстро адаптируется к новым условиям.',
      'Видит возможности там, где другие видят ограничения.'
    ],
    challenges: [
      'Может рассеиваться и не доводить дела до конца.',
      'Склонен избегать рутины и глубокой аналитики.',
      'Иногда обещает больше, чем успевает выполнить.'
    ],
    advice: 'Используйте коммуникабельность в командной работе, но важные задачи фиксируйте письменно: короткий чек-лист поможет довести начатое до конца.'
  },
  {
    id: 'choleric',
    name: 'Холерик',
    genitive: 'холерика',
    badge: 'Цель и скорость',
    color: '#e0655b',
    colorLight: '#f5a79f',
    summary: 'Вы действуете решительно и уверенно ведёте дела к результату.',
    strengths: [
      'Быстро принимает решения и берёт инициативу.',
      'Устойчиво движется к поставленной цели.',
      'Не боится сложных и срочных задач.'
    ],
    challenges: [
      'Склонен к импульсивности и раздражительности.',
      'Может давить на окружающих и спешить с выводами.',
      'Трудно переключается и не всегда умеет отдыхать.'
    ],
    advice: 'Перед важным решением делайте короткую паузу и спрашивайте себя, что даст эта скорость через неделю. Разделяйте напор и давление на других.'
  },
  {
    id: 'phlegmatic',
    name: 'Флегматик',
    genitive: 'флегматика',
    badge: 'Спокойствие и устойчивость',
    color: '#39a58b',
    colorLight: '#8fd8c5',
    summary: 'Вы сохраняете равновесие и действуете размеренно, даже когда вокруг неспокойно.',
    strengths: [
      'Сохраняет спокойствие в напряжённых ситуациях.',
      'Работает размеренно и доводит дела до конца.',
      'Не поддаётся сиюминутным эмоциям.'
    ],
    challenges: [
      'Медленно включается в новые задачи.',
      'Иногда упускает инициативу и ждёт внешнего толчка.',
      'Может избегать перемен и открытых конфликтов.'
    ],
    advice: 'Заранее резервируйте время на раскачку и ставьте мягкие промежуточные сроки. Так ваш темп будет понятнее окружающим.'
  },
  {
    id: 'melancholic',
    name: 'Меланхолик',
    genitive: 'меланхолика',
    badge: 'Глубина и чувствительность',
    color: '#9a6cdb',
    colorLight: '#cdb1f2',
    summary: 'Вы замечаете тонкие детали и вдумчиво оцениваете то, что происходит.',
    strengths: [
      'Замечает детали и тонкие связи, которые упускают другие.',
      'Глубоко анализирует ситуацию и последствия.',
      'Внимательно относится к чувствам окружающих.'
    ],
    challenges: [
      'Склонен к тревоге и застреванию на проблеме.',
      'Остро реагирует на критику.',
      'Может сомневаться даже после принятия решения.'
    ],
    advice: 'Разделяйте анализ и действие: отведите размышлениям фиксированное время, затем сделайте один небольшой конкретный шаг.'
  }
];

const QUESTIONS = [
  { type: 0, text: 'Я легко завожу новые знакомства.', reverse: false },
  { type: 1, text: 'Я часто действую импульсивно, не взвесив все варианты.', reverse: false },
  { type: 2, text: 'Я предпочитаю размеренный ритм и предсказуемость.', reverse: false },
  { type: 3, text: 'Я глубоко переживаю даже небольшие неприятности.', reverse: false },
  { type: 0, text: 'Мне нравится быть в центре внимания.', reverse: false },
  { type: 1, text: 'Мне легко брать инициативу и быстро принимать решения.', reverse: false },
  { type: 2, text: 'Меня трудно вывести из равновесия.', reverse: false },
  { type: 3, text: 'Я замечаю тонкие детали и нюансы, которые другие упускают.', reverse: false },
  { type: 0, text: 'Я быстро переключаюсь с одного дела на другое.', reverse: false },
  { type: 1, text: 'Меня раздражает, когда другие работают медленно.', reverse: false },
  { type: 2, text: 'Я могу долго и спокойно работать над одной задачей.', reverse: false },
  { type: 3, text: 'Мне бывает трудно перестать думать о проблеме.', reverse: false },
  { type: 0, text: 'Я редко чувствую усталость после общения с людьми.', reverse: false },
  { type: 1, text: 'Я спокойно переношу задержки и перемены планов.', reverse: true },
  { type: 2, text: 'Мне нужно время, чтобы включиться в новое дело.', reverse: false },
  { type: 3, text: 'Критика почти не влияет на моё настроение.', reverse: true },
  { type: 0, text: 'Мне не нравится общаться с большим количеством людей.', reverse: true },
  { type: 1, text: 'Мне важно довести начатое до результата без внешнего контроля.', reverse: false },
  { type: 2, text: 'Я часто меняю планы в последний момент.', reverse: true },
  { type: 3, text: 'Я чувствителен к настроению и словам окружающих.', reverse: false }
];

const OPTIONS = [
  'Совсем не согласен',
  'Скорее не согласен',
  'Затрудняюсь ответить',
  'Скорее согласен',
  'Полностью согласен'
];

const elements = {
  screens: Array.from(document.querySelectorAll('.screen')),
  startBtn: document.getElementById('start-btn'),
  exitBtn: document.getElementById('exit-btn'),
  backBtn: document.getElementById('back-btn'),
  nextBtn: document.getElementById('next-btn'),
  restartBtn: document.getElementById('restart-btn'),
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
  bars: document.getElementById('bars'),
  copyStatus: document.getElementById('copy-status')
};

let current = 0;
let answers = Array(QUESTIONS.length).fill(null);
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

function startTest() {
  current = 0;
  answers = Array(QUESTIONS.length).fill(null);
  lastResult = null;
  elements.copyStatus.textContent = '';
  showScreen('quiz');
  renderQuestion();
}

function renderQuestion() {
  const question = QUESTIONS[current];
  const progress = Math.round(((current + 1) / QUESTIONS.length) * 100);

  elements.stepLabel.textContent = `Вопрос ${current + 1} из ${QUESTIONS.length}`;
  elements.progress.setAttribute('aria-valuenow', String(progress));
  elements.progressBar.style.width = `${progress}%`;
  elements.questionText.textContent = question.text;
  elements.backBtn.disabled = current === 0;
  elements.nextBtn.textContent = current === QUESTIONS.length - 1 ? 'Показать результат' : 'Далее';
  elements.nextBtn.disabled = answers[current] === null;

  const options = OPTIONS.map((label, index) => {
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

function calculateScores() {
  const scores = TYPES.map(() => 0);
  QUESTIONS.forEach((question, index) => {
    const answer = answers[index];
    if (answer === null) return;
    scores[question.type] += question.reverse ? 6 - answer : answer;
  });
  return scores;
}

function toPercentages(scores) {
  const total = scores.reduce((sum, value) => sum + value, 0);
  if (total === 0) return scores.map(() => 0);

  const exact = scores.map((value) => (value / total) * 100);
  const result = exact.map(Math.floor);
  const remainders = exact
    .map((value, index) => ({ index, fraction: value - result[index] }))
    .sort((a, b) => b.fraction - a.fraction);
  let left = 100 - result.reduce((sum, value) => sum + value, 0);

  for (let i = 0; i < left; i += 1) {
    result[remainders[i].index] += 1;
  }
  return result;
}

function fillList(target, items) {
  const nodes = items.map((text) => {
    const item = document.createElement('li');
    item.textContent = text;
    return item;
  });
  target.replaceChildren(...nodes);
}

function renderBars(ranked) {
  const rows = ranked.map((type) => {
    const row = document.createElement('div');
    row.className = `bar-row${type.percent === ranked[0].percent ? ' is-leader' : ''}`;
    row.setAttribute('role', 'img');
    row.setAttribute('aria-label', `${type.name}: ${type.percent}%`);

    const name = document.createElement('span');
    name.className = 'bar-name';
    name.textContent = type.name;

    const track = document.createElement('div');
    track.className = 'bar-track';
    const fill = document.createElement('span');
    fill.className = 'bar-fill';
    fill.style.width = `${type.percent}%`;
    fill.style.background = `linear-gradient(90deg, ${type.color}, ${type.colorLight})`;
    track.append(fill);

    const value = document.createElement('span');
    value.className = 'bar-value';
    value.textContent = `${type.percent}%`;

    row.append(name, track, value);
    return row;
  });

  elements.bars.replaceChildren(...rows);
}

function showResult() {
  const scores = calculateScores();
  const percentages = toPercentages(scores);
  const ranked = TYPES
    .map((type, index) => ({ ...type, score: scores[index], percent: percentages[index] }))
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, 'ru'));

  const leader = ranked[0];
  const runnerUp = ranked[1];
  const mixed = leader.score - runnerUp.score <= 2;
  const subtitle = mixed
    ? `${leader.summary} Почти так же выражены черты ${runnerUp.genitive}.`
    : leader.summary;

  lastResult = `${leader.name} — ${leader.badge}. ${subtitle}`;
  elements.resultTitle.textContent = leader.name;
  elements.resultBadge.textContent = leader.badge;
  elements.resultSubtitle.textContent = subtitle;
  elements.advice.textContent = leader.advice;
  fillList(elements.strengths, leader.strengths);
  fillList(elements.challenges, leader.challenges);
  renderBars(ranked);
  showScreen('result');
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

elements.startBtn.addEventListener('click', startTest);
elements.restartBtn.addEventListener('click', startTest);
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
  if (current < QUESTIONS.length - 1) {
    current += 1;
    renderQuestion();
  } else {
    showResult();
  }
});
