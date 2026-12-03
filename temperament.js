window.PsyTests = window.PsyTests || {};

(function () {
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

function calculate(answers) {
  const scores = TYPES.map(() => 0);
  QUESTIONS.forEach((question, index) => {
    const answer = answers[index];
    if (answer === null) return;
    scores[question.type] += question.reverse ? 6 - answer : answer;
  });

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

  return {
    title: leader.name,
    badge: leader.badge,
    subtitle,
    strengths: leader.strengths,
    challenges: leader.challenges,
    advice: leader.advice,
    distributionTitle: 'Распределение типов',
    distributionHint: 'Проценты показывают относительную выраженность каждого типа в ваших ответах.',
    bars: ranked.map((type) => ({
      name: type.name,
      percent: type.percent,
      color: type.color,
      colorLight: type.colorLight,
      isLeader: type.score === leader.score
    })),
    share: `${leader.name} — ${leader.badge}. ${subtitle}`
  };
}

window.PsyTests.temperament = {
  id: 'temperament',
  questions: QUESTIONS,
  options: OPTIONS,
  calculate
};

})();
