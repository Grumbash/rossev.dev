import type { Locale } from '../i18n';

export const advisoryPrices = { call: 300, diagnostics: 1200 };

type Copy = {
  title: string;
  lead: string;
  question: string;
  evidence: string;
  checks: [string, string, string][];
  input: string;
  action: string;
};
export type Specialty = {
  slug: string;
  company: 'sully' | 'yagni';
  offer: keyof typeof advisoryPrices | 'evaluation';
  guides: string[];
} & Record<Locale, Copy>;

export const specialties: Specialty[] = [
  {
    slug: 'voice-ai-consultant', company: 'sully', offer: 'call',
    guides: ['voice-ai-agent-greeting-delay', 'debug-voice-ai-latency'],
    en: {
      title: 'Voice AI consultant for LiveKit calls',
      lead: 'I help teams trace silent pickups, clipped greetings and slow replies from the SIP call state to the first word a caller actually hears.',
      question: 'Why does a caller hear silence when the agent says it spoke?',
      evidence: 'At Sully.ai I traced up to 15 seconds of silence to a greeting that played while the phone was ringing. Waiting for the SIP participant and an active call eliminated that race.',
      checks: [
        ['Missing greeting', 'Compare playback start with answer on fast and slow pickups.', 'If playback starts early, check both orders in which the agent and the SIP participant can join.'],
        ['Clipped first word', 'Play a fixed phrase and note its first audible word on a test handset.', 'If the player sent the entire phrase, inspect the subscription and media route.'],
        ['Slow reply', 'Mark the last syllable, the end-of-turn decision and the first audio frame.', 'Repeat with a fixed reply to separate the wait for text from speech generation.']
      ],
      input: 'Describe one call, whether it was inbound or outbound and what the listener heard. Leave out recordings, numbers and patient details.',
      action: 'Discuss a call failure'
    },
    ru: {
      title: 'Консультация по Voice AI и LiveKit',
      lead: 'Помогаю выяснить, почему голосовой агент молчит при ответе, пропускает начало приветствия или долго отвечает. Сопоставляю события SIP со звуком в трубке.',
      question: 'Почему агент уже поздоровался, а в трубке тихо?',
      evidence: 'В Sully.ai я нашёл причину пауз до 15 секунд. Приветствие звучало во время гудков. Я добавил ожидание участника SIP и активного состояния звонка, и паузы из-за этой гонки исчезли.',
      checks: [
        ['Нет приветствия', 'Сравните начало воспроизведения и момент ответа при быстром и позднем поднятии трубки.', 'Если звук пошёл раньше ответа, проверьте оба порядка подключения агента и участника SIP.'],
        ['Пропало первое слово', 'Проиграйте одну и ту же фразу и запишите первое слово, которое слышно в трубке.', 'Если плеер отправил фразу целиком, проверьте подписку на аудио и маршрут звука.'],
        ['Долгая пауза', 'Отметьте последний слог, момент определения конца реплики и первый аудиокадр.', 'Повторите звонок с готовым ответом, чтобы отделить ожидание текста от синтеза речи.']
      ],
      input: 'Опишите один звонок, его направление и то, что услышал собеседник. Не присылайте записи, номера телефонов и данные пациентов.',
      action: 'Обсудить сбой звонка'
    }
  },
  {
    slug: 'ai-agent-evaluation', company: 'yagni', offer: 'evaluation',
    guides: ['how-to-evaluate-ai-coding-agents-in-production'],
    en: {
      title: 'AI agent evaluation before release',
      lead: 'I compare two versions of an agent on the same tasks. Your team gets a release recommendation, the cases behind it and a scoring guide it can reuse.',
      question: 'Can a higher score hide a release blocker?',
      evidence: 'At YAGNI I checked the bill for a Sonnet evaluation. All eleven calls went to other models. A workspace setting had overridden the choice for the run. I now verify the model that served each step before comparing scores.',
      checks: [
        ['Routing', 'Compare requested and served models for one complete task.', 'Investigate any fallback before attributing a score to a model.'],
        ['Critical failures', 'Mark blocking cases before the run. Hide version labels from reviewers.', 'Keep the current version if a new failure violates the agreed release rule.'],
        ['Unstable results', 'Repeat disputed cases on the same inputs and record the cost of each attempt.', 'Report the range. If the decision changes across runs, collect more evidence.']
      ],
      input: 'Describe one workflow, the change you want to ship and a mistake that would block it. Keep customer examples in your environment.',
      action: 'Scope an evaluation'
    },
    ru: {
      title: 'Оценка ИИ-агента перед релизом',
      lead: 'Сравню две версии агента на одинаковых задачах. Команда получит рекомендацию по релизу, набор проверок и критерии оценки для следующего запуска.',
      question: 'Может ли за ростом баллов скрываться критическая ошибка?',
      evidence: 'В YAGNI я проверил расходы на оценку Sonnet. Все одиннадцать запросов ушли другим моделям. Настройка рабочего пространства переопределила выбор модели. Теперь до сравнения баллов я сверяю, какая модель выполнила каждый шаг.',
      checks: [
        ['Выбор модели', 'Для одной задачи сравните запрошенную и фактическую модели на всех этапах.', 'Выясните причину подмены до того, как присвоите модели балл.'],
        ['Критические ошибки', 'Заранее выберите обязательные проверки. Скройте названия версий от экспертов.', 'Оставьте текущую версию, если новая ошибка нарушает согласованное условие релиза.'],
        ['Разброс оценок', 'Повторите спорные задачи с теми же данными и запишите стоимость каждой попытки.', 'Покажите диапазон результатов. Если решение меняется от запуска к запуску, нужны дополнительные проверки.']
      ],
      input: 'Опишите один сценарий, предлагаемое изменение и ошибку, которая остановит релиз. Данные клиентов оставьте у себя.',
      action: 'Обсудить оценку'
    }
  },
  {
    slug: 'coding-agent-consultant', company: 'yagni', offer: 'diagnostics',
    guides: ['benchmarking-review-models-on-our-own-prs', 'what-one-pr-costs-us'],
    en: {
      title: 'Coding agent reliability consultant',
      lead: 'I investigate one stage of a coding agent workflow when reviews disappear, the agent opens the wrong ticket or retries make a merged PR expensive.',
      question: 'Where did a correct code review disappear?',
      evidence: 'While comparing eight review models at YAGNI, I found a parser that treated braces in the explanation as the start of a JSON object. A valid review failed three times on the same pull request.',
      checks: [
        ['Wrong task', 'Compare repository, tracker and issue ID at assignment and at checkout.', 'Replay two tickets with the same short key in different trackers.'],
        ['Empty review', 'Compare the raw response, parsed findings and comments shown on the PR.', 'Replay the saved response through the parser before paying for another model call.'],
        ['Cost spike', 'Group all attempts by ticket and split retries from first attempts.', 'Include abandoned work in spend and divide by merged PRs for the same cohort.']
      ],
      input: 'Name one failing stage and describe what went in and what came out. Leave source code, credentials and raw traces in your own environment.',
      action: 'Discuss an investigation'
    },
    ru: {
      title: 'Диагностика агентов для разработки',
      lead: 'Разбираю один этап работы ИИ-агента, когда пропадают замечания на ревью, агент берёт чужую задачу или повторные попытки повышают стоимость PR.',
      question: 'Куда пропало корректное ревью кода?',
      evidence: 'Когда я сравнивал восемь моделей для ревью в YAGNI, выяснилось, что парсер принимал скобки из пояснения за начало объекта JSON. На одном PR он трижды отклонил корректное ревью.',
      checks: [
        ['Чужая задача', 'Сверьте репозиторий, трекер и идентификатор задачи при назначении и получении кода.', 'Повторите запуск с двумя одинаковыми короткими ключами из разных трекеров.'],
        ['Пустое ревью', 'Сравните ответ модели, результат парсинга и комментарии в PR.', 'Проверьте парсер на сохранённом ответе до следующего платного запроса к модели.'],
        ['Рост затрат', 'Сгруппируйте попытки по задачам и отделите повторные запуски от первых.', 'Включите расходы на закрытые без результата задачи и разделите сумму на число смерженных PR в той же группе.']
      ],
      input: 'Укажите этап, его входные данные и результат в общих словах. Исходный код, ключи и полные логи оставьте у себя.',
      action: 'Обсудить диагностику'
    }
  }
];
