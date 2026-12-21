import { BLOG_POSTS } from './posts';
import { postPath, STUDY_PATH } from './profile';

export const study = {
  path: STUDY_PATH,
  title: { en: 'Engineering Organizations in the Agentic Era', ru: 'Как AI-агенты меняют инженерные команды' },
  status: { en: 'Recruiting participants', ru: 'Ищу участников' },
  kind: { en: 'Exploratory study', ru: 'Поисковое исследование' },
  question: {
    en: 'When agents make code cheaper to write, what changes in the way teams ship software, where work gets stuck and what engineers are responsible for?',
    ru: 'Когда агенты снижают стоимость написания кода, как меняется путь до релиза? Где теперь задерживаются задачи и за что отвечают инженеры?'
  },
  audience: {
    en: 'I’m inviting CTOs, VPs of Engineering, engineering directors and technical leads who have tried coding agents, including teams that scaled back or stopped.',
    ru: 'Приглашаю CTO, VP of Engineering, директоров по разработке и техлидов, чьи команды пробовали кодинг-агентов. Если вы сократили использование агентов или отказались от них, мне тоже важен ваш опыт.'
  },
  join: { en: 'Volunteer for an interview', ru: 'Участвовать в интервью' },
  why: {
    en: 'I could put a price on a pull request. It was much harder to say how much attention it took to get that change safely into production. A faster implementation might shorten the release cycle, leave it unchanged or create more work for the reviewer. I want to learn when each happens.',
    ru: 'Я смог посчитать, сколько стоит один PR. Куда сложнее оказалось понять, сколько внимания команды уходит на то, чтобы безопасно выпустить изменение. Если писать код стало быстрее, ускорился ли релиз? Или просто выросла очередь на ревью? Хочу разобраться, от чего это зависит.'
  },
  questions: [
    { en: 'Think of a recent change. Who scoped it, who wrote the code and who decided it was ready to ship?', ru: 'Вспомните недавнее изменение. Кто определил границы задачи, кто написал код и кто решил, что его можно выпускать?' },
    { en: 'Where did that change spend the most time waiting? How would a similar change have progressed before agents?', ru: 'На каком этапе задача дольше всего ждала решения? Как проходила похожая задача до внедрения агентов?' },
    { en: 'What can an agent decide on its own? What still needs a person, and who takes responsibility if it breaks?', ru: 'Что агент решает сам? Где нужен человек и кто отвечает за последствия, если что-то сломается?' },
    { en: 'Have you changed how you hire engineers, assess their work or measure delivery? What evidence led to that decision?', ru: 'Изменились ли требования при найме, оценка работы инженеров или метрики поставки? На какие данные вы опирались?' }
  ],
  method: {
    en: 'I plan to start each one-to-one interview with the same questions, then follow one change from the original request to release. We’ll compare it with a similar change before adoption and look at other factors, such as staffing or release policy. A verbal walkthrough is enough. Please leave out names, source code and confidential details.',
    ru: 'В начале каждого интервью один на один я задам одинаковые вопросы. Затем разберём путь одной задачи от запроса до релиза и сравним с похожей задачей до внедрения агентов. Обсудим, что ещё изменилось, например состав команды или правила релиза. Достаточно устного рассказа без имён, исходного кода и конфиденциальных деталей.'
  },
  value: {
    en: 'We’ll exchange practical approaches to review and delegation. I’ll group recurring patterns and counterexamples by workflow and share an aggregated, anonymized summary with participants. The findings will describe the teams interviewed. They won’t establish an industry benchmark.',
    ru: 'Обменяемся опытом ревью и делегирования. Я сгруппирую повторяющиеся наблюдения и исключения по этапам работы и пришлю участникам обобщённые обезличенные выводы. По ним можно будет сравнить подходы опрошенных команд. Делать выводы обо всей отрасли по этим интервью нельзя.'
  }
};

// Link to the published record, including its real date. A renamed or missing post must fail the build.
function published(slug: string) {
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post?.body) throw new Error('Missing research publication: ' + slug);
  return { href: postPath(post), date: post.published, title: post.title };
}

const publication = { en: 'Publication', ru: 'Публикация' };
const experiment = { en: 'Experiment', ru: 'Эксперимент' };
const fieldNote = { en: 'Field note', ru: 'Заметка' };

const review = {
  ...published('benchmarking-review-models-on-our-own-prs'),
  kind: publication,
  note: {
    en: 'Eight models, five merged PRs. I checked precision and recall against reference findings and traced missing reviews to the parser and model router. Repeated runs left the middle of the ranking unresolved.',
    ru: 'Восемь моделей и пять смерженных PR. Я сверил precision и recall с эталонными замечаниями и нашёл ошибки парсера и роутинга. Повторные прогоны не позволили уверенно расставить модели в середине рейтинга.'
  }
};
const economics = {
  ...published('what-one-pr-costs-us'),
  kind: publication,
  note: {
    en: 'Across 950 benchmark PRs in eight repositories, the median agent cost including retries was $0.61. The 90th percentile was $2.37. Human review time sits outside that bill.',
    ru: 'В бенчмарке из 950 PR по восьми репозиториям медиана затрат на агентов с учётом повторных попыток составила $0,61. 90-й перцентиль — $2,37. Время людей на ревью в эти суммы не входит.'
  }
};
const handoff = {
  ...published('handoff-prompt-is-the-roadmap'),
  kind: fieldNote,
  note: {
    en: 'A handoff for a coding agent spells out who owns the change, when to wait for a person and which checks must pass before merge.',
    ru: 'Как передать агенту чужой эпик, описать зоны ответственности, точки остановки и обязательные проверки перед мержем.'
  }
};
const attention = {
  ...published('while-the-agent-works'),
  kind: fieldNote,
  note: {
    en: 'I reviewed my own parallel agent sessions to see which interruptions required a decision and which were status checks.',
    ru: 'По истории своих параллельных сессий я разобрал, когда агентам требовалось моё решение, а когда я просто проверял статус.'
  }
};

const workTransfer = {
  ...published('ai-saved-me-an-hour'), kind: fieldNote,
  note: {
    en: 'Who picks up the work after an engineer saves an hour? I followed changes across roles and built a calculator to compare the time each person spent.',
    ru: 'Кому достаётся работа, когда инженер экономит час? Я проследил путь задачи между людьми и сделал калькулятор трудозатрат команды.'
  }
};

export type ResearchItem = typeof review;
export const background = [workTransfer, attention, handoff, review, economics];
export const areas = [
  {
    name: { en: 'AI Evaluation and Reliability', ru: 'Оценка и надёжность AI' },
    items: [{
      ...published('how-to-evaluate-ai-coding-agents-in-production'), kind: fieldNote,
      note: {
        en: 'What 447 review comments taught me about measuring the work a coding agent leaves for people.',
        ru: 'Как 447 замечаний на ревью изменили мой подход к оценке работы, которую агент оставляет людям.'
      }
    }, review, {
      ...published('every-number-matched'), kind: fieldNote,
      note: { en: 'How a report passed a recount even though the agent used the wrong definitions.', ru: 'Почему пересчёт подтвердил все цифры в отчёте агента, хотя сами определения были ошибочными.' }
    }]
  },
  {
    name: { en: 'Economics of AI Agents', ru: 'Экономика AI-агентов' },
    items: [economics]
  },
  {
    name: { en: 'Agentic Software Engineering', ru: 'Разработка ПО с агентами' },
    items: [handoff, {
      ...published('sleep-agent-learning-from-experience'), kind: experiment,
      note: {
        en: 'I compared five approaches over 235 responses. None solved any of the seven held-out coding tasks, even when scores improved on control questions.',
        ru: 'Сравнил пять подходов на 235 ответах. Ни один вариант не решил ни одной из семи отложенных задач на код, хотя на контрольных вопросах оценки выросли.'
      }
    }]
  },
  {
    name: study.title,
    studyPath: study.path,
    items: [workTransfer, attention, {
      ...published('whats-between-a-customer-and-monday'), kind: fieldNote,
      note: { en: 'A release deadline exposed how little the team knew about the work still blocking a customer.', ru: 'Как перед релизом выяснилось, что команда по-разному понимает, чего ещё ждёт клиент.' }
    }]
  }
];
