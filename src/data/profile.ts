
export interface CaseStudy {
  id: string;
  company: string;
  period: { en: string; ru: string };
  location: { en: string; ru: string };
  color: string;
  badge: { en: string; ru: string };
  title: { en: string; ru: string };
  summary: { en: string; ru: string };
  metrics: { value: { en: string; ru: string }; label: { en: string; ru: string } }[];
  stack: string[];
  architecture: {
    en: {
      challenge: string;
      solution: string;
      outcomes: string[];
      topology: string[];
    };
    ru: {
      challenge: string;
      solution: string;
      outcomes: string[];
      topology: string[];
    };
  };
}

export interface ExperienceItem {
  cvHighlights: string[];
  id: string;
  role: { en: string; ru: string };
  company: string;
  period: { en: string; ru: string };
  location: { en: string; ru: string };
  domain: { en: string; ru: string };
  color: string;
  metrics: string[];
  highlights: { en: string[]; ru: string[] };
  // Company or product site; rendered as a link on the company name.
  url?: string;
  // CASE_STUDIES id whose architecture breakdown expands under this job.
  caseId?: string;
  stack: string[];
}

export interface BlogPost {
  id: string;
  // Page at /writing/<slug>/. Never change a published slug: it is the canonical URL.
  slug: string;
  // UTC date of the LinkedIn original, from the snowflake id in `url` (top bits = ms timestamp);
  // for a post first published here, the day it went up.
  published: string;
  category: 'ai' | 'leadership' | 'systems' | 'delivery';
  categoryLabel: { en: string; ru: string };
  // Read time of the LinkedIn original; the brief itself is a 30-second read.
  originalMinutes: number;
  // The LinkedIn post. None for a post first published here (it then has a body).
  url?: string;
  title: { en: string; ru: string };
  takeaway: { en: string; ru: string };
  tags: string[];
  // The on-site 30-second brief, rendered by PostBrief.astro both inline and on the post page.
  brief: {
    quote: { en: string; ru: string };
    bullets: { en: string[]; ru: string[] };
  };
  // Optional longer text for the post page only. A small Markdown subset: see ./post-body.ts.
  body?: { en: string; ru: string };
  // The same post in plain language, for the depth dial on technical posts ("for people" vs "for
  // engineers", which is `body`). Same Markdown subset. Opt-in: depth: true in the post's .md.
  plain?: { en: string; ru: string };
  color: string;
  // The Publora draft of a post written in src/content/writing (scripts/ci/writing.ts): when it
  // goes out on LinkedIn, the Publora sync gives the post its url instead of adding a second entry.
  publora?: string;
}

// "30-SEC BRIEF · 3-MIN ORIGINAL": what the reader gets here vs. on LinkedIn. With a body the
// full post is on the page itself, so the minutes describe that.
export const readTimeLabel = (post: BlogPost) =>
  post.body
    ? { en: `30-SEC BRIEF · ${post.originalMinutes}-MIN FULL POST`, ru: `КОНСПЕКТ НА 30 СЕК · ПОЛНЫЙ ТЕКСТ ${post.originalMinutes} МИН` }
    : { en: `30-SEC BRIEF · ${post.originalMinutes}-MIN ORIGINAL`, ru: `КОНСПЕКТ НА 30 СЕК · ОРИГИНАЛ ${post.originalMinutes} МИН` };

export const postPath = (post: BlogPost) => `/writing/${post.slug}/`;

// The grid card's read time: the same idea, shorter.
export const cardReadTime = (post: BlogPost) =>
  post.body
    ? { en: `${post.originalMinutes}-MIN FULL POST`, ru: `ПОЛНЫЙ ТЕКСТ ${post.originalMinutes} МИН` }
    : { en: `${post.originalMinutes}-MIN ORIGINAL`, ru: `ОРИГИНАЛ ${post.originalMinutes} МИН` };

// With the full text on the site, LinkedIn is where the post was also published, not the original.
// Null for a post that is not on LinkedIn at all.
export const linkedinLabel = (post: BlogPost) =>
  !post.url
    ? null
    : post.body
      ? { en: 'ALSO ON LINKEDIN ↗', ru: 'ТАКЖЕ В LINKEDIN ↗' }
      : { en: 'ORIGINAL POST ON LINKEDIN ↗', ru: 'ОРИГИНАЛ В LINKEDIN ↗' };

// The inline reader shows the brief only; when the page has the full text, it links there.
export const fullPostLink = (post: BlogPost, inline: boolean) =>
  inline && post.body ? { href: postPath(post), en: 'READ THE FULL POST →', ru: 'ЧИТАТЬ ПОЛНОСТЬЮ →' } : null;

const SITE_URL = 'https://rossev.dev/';

// The BlogPosting node of a post page, in that page's language (/writing/... en, /ru/writing/... ru).
// Without a body the LinkedIn post is the original (isBasedOn); with the full text here this page
// is the original and LinkedIn another copy (sameAs). A post only on this site has neither.
export const blogPostingLd = (post: BlogPost, url: string, image: string, lang: 'en' | 'ru' = 'en'): Record<string, unknown> => ({
  '@type': 'BlogPosting',
  '@id': `${url}#post`,
  headline: post.title[lang],
  description: post.takeaway[lang],
  url,
  mainEntityOfPage: { '@id': url },
  datePublished: post.published,
  author: { '@id': `${SITE_URL}#person` },
  publisher: { '@id': `${SITE_URL}#person` },
  isPartOf: { '@id': `${SITE_URL}#website` },
  ...(post.url && !post.body ? { isBasedOn: post.url } : {}),
  ...(post.url ? { sameAs: post.url } : {}),
  inLanguage: lang,
  keywords: post.tags,
  image
});

// Home and its grid partials show this many posts, newest first; /writing/ lists them all.
export const HOME_POST_COUNT = 6;
export const latestPosts = (posts: BlogPost[], n = HOME_POST_COUNT) =>
  [...posts].sort((a, b) => b.published.localeCompare(a.published)).slice(0, n);

export const STUDY_PATH = '/research/engineering-organizations-in-the-agentic-era/';
export const PROFILE = {
  title: 'AI Engineer',
  yagniEnd: '2026-12-11',
  opportunities: {
    en: 'I’m open to Staff AI Engineer, Principal Engineer, AI Engineering Lead and Founding Engineer roles. Let’s discuss your team, what you’re building and the decisions I’d own.',
    ru: 'Рассматриваю роли Staff AI Engineer, Principal Engineer, AI Engineering Lead и Founding Engineer. Обсудим вашу команду, продукт и решения, за которые мне предстоит отвечать.'
  },
  education: { school: 'Belarusian State University', study: 'Coursework in medicine', period: '2015 — 2019' },
  name: {
    en: 'Gleb Rosev',
    ru: 'Глеб Росев'
  },
  tagline: {
    en: 'STAFF AI ENGINEER // APPLIED AI RESEARCHER',
    ru: 'STAFF AI ENGINEER // ПРИКЛАДНЫЕ ИССЛЕДОВАНИЯ AI'
  },
  location: {
    en: 'Tbilisi, Georgia',
    ru: 'Тбилиси, Грузия'
  },
  phone: '+995 591 90 81 80',
  email: 'gleb@rossev.dev',
  linkedin: 'https://www.linkedin.com/in/rossev',
  linkedinHandle: 'linkedin.com/in/rossev',
  github: 'https://github.com/Grumbash',
  githubHandle: 'github.com/Grumbash',
  languages: [
    { en: 'English · C1', ru: 'Английский · C1' },
    { en: 'Russian · native', ru: 'Русский · родной' }
  ],
  timezone: 'UTC+4',
  summaryThirdPerson: {
    en: 'Gleb Rosev (also spelled Rossev) is an AI engineer in Tbilisi who builds production voice and coding agents and studies how engineering teams use them.',
    ru: 'Глеб Росев (Gleb Rosev, также Rossev) — AI-инженер из Тбилиси. Разрабатывает голосовых и кодинг-агентов и исследует, как с ними работают инженерные команды.'
  },
  valueLine: {
    en: 'I build voice and coding agents and trace failures across models, tools and infrastructure. At Sully.ai, I tracked 15 seconds of silence on clinic calls to a greeting that played before anyone picked up.',
    ru: 'Разрабатываю голосовых и кодинг-агентов. Разбираюсь, где произошёл сбой — в модели, инструментах или инфраструктуре. В Sully.ai нашёл причину 15 секунд тишины в звонках клиник. Агент здоровался ещё до ответа.'
  },
  bioShort: {
    en: 'As Founding Engineer at YAGNI, I built evaluations for coding agents. At Sully.ai, I led engineering for a regional voice AI launch. I also study how teams review and ship agent-written code.',
    ru: 'В YAGNI я был Founding Engineer и разрабатывал тесты для кодинг-агентов. В Sully.ai отвечал за инженерную часть запуска голосового AI на Ближнем Востоке. Сейчас изучаю, как команды проверяют и выпускают код агентов.'
  },
  heroStats: [
    {
      value: { en: '8+ yrs', ru: '8+ лет' },
      label: { en: 'Production engineering', ru: 'В продакшене' },
      href: '/#experience'
    },
    {
      value: { en: '8 models', ru: '8 моделей' },
      label: { en: 'Code review benchmark', ru: 'Бенчмарк код-ревью' },
      href: '/writing/benchmarking-review-models-on-our-own-prs/'
    },
    {
      value: { en: '950 PRs', ru: '950 PR' },
      label: { en: 'Agent cost analysis', ru: 'Стоимость работы агентов' },
      href: '/writing/what-one-pr-costs-us/'
    },
    {
      value: { en: '5–12', ru: '5–12' },
      label: { en: 'Team sizes I led', ru: 'Человек в моих командах' },
      href: '/cases/kingpin/'
    }
  ]
};

export const TOPIC_EMAILS = {
  advisory: 'advisory@rossev.dev',
  research: 'research@rossev.dev'
};

// Only public booking paths belong here. Send paid links privately after qualification.
const cal = 'https://cal.com/rossev';
export const CALENDARS = {
  intro: cal + '/intro',
  hire: cal + '/engineering-interview',
  research: cal + '/research-interview'
};

// /hire introduces each topic. Paid formats and prices live on /advisory.
export const TOPICS = [
  {
    id: 'roles',
    name: { en: 'Engineering leadership', ru: 'Техническое лидерство' },
    text: PROFILE.opportunities,
    proof: [
      { href: '/cases/sully/', label: { en: 'Voice AI in production', ru: 'Голосовой AI в продакшене' } },
      { href: '/cases/yagni/', label: { en: 'Orchestrating coding agents', ru: 'Оркестрация кодинг-агентов' } }
    ]
  },
  {
    id: 'advisory',
    name: { en: 'Technical advisory', ru: 'Технические консультации' },
    text: {
      en: 'I help teams compare AI agents before release, trace production failures and assess Applied AI finalists.',
      ru: 'Помогаю сравнить версии AI-агента перед релизом, найти причину сбоя в продакшене и оценить финалиста на роль Applied AI Engineer.'
    },
    proof: [
      { href: '/advisory/', label: { en: 'AI evaluation and diagnostics', ru: 'Оценка и диагностика AI-агентов' } },
      { href: '/technical-hiring/', label: { en: 'Independent finalist interview', ru: 'Независимое интервью с финалистом' } }
    ]
  },
  {
    id: 'research',
    name: { en: 'Research collaboration', ru: 'Совместные исследования' },
    text: {
      en: 'I’m looking for engineering leaders to interview about how work moves from a ticket to production when agents write code. I’d also like to compare methods for evaluating agents and measuring cost per change.',
      ru: 'Ищу руководителей инженерных команд для интервью о том, как задача доходит до продакшена, когда код пишут агенты. Ещё мне интересно сравнить способы проверки агентов и оценки затрат на одно изменение.'
    },
    proof: [
      { href: STUDY_PATH, label: { en: 'Join the interview study', ru: 'Принять участие в интервью' } },
      { href: '/research/', label: { en: 'Research and experiments', ru: 'Исследования и эксперименты' } }
    ]
  },
  {
    id: 'talks',
    name: { en: 'Talks and workshops', ru: 'Доклады и воркшопы' },
    text: {
      en: 'I speak in English or Russian about evaluating code review agents, debugging voice systems and deciding when a human needs to step in. Tell me who will be in the room and what they’re trying to build.',
      ru: 'Выступаю на русском и английском. Могу разобрать, как проверять агентов для ревью кода, отлаживать голосовые системы и определять, где нужен человек. Расскажите об аудитории и её задачах.'
    },
    proof: [
      { href: '/how-its-built/', label: { en: 'How agents built this site', ru: 'Как агенты собрали этот сайт' } }
    ]
  }
];

const kingpinPeriod = { en: 'Sep 2024 — Nov 2025', ru: 'сен 2024 — ноя 2025' };
const sullyPeriod = { en: 'Nov 2025 — Oct 2026', ru: 'ноя 2025 — окт 2026' };
const yagniPeriod = { en: 'Nov 2026 — Dec 2026', ru: 'ноя 2026 — дек 2026' };

export const CV = {
  headline: 'Staff AI Engineer | Production Systems & Agent Evaluation',
  summary: 'I build distributed systems for voice and coding agents. At YAGNI, I built evaluation suites and traced failures across models, tools and orchestration. At Sully.ai, I led engineering for a regional voice AI launch in healthcare. I have 8+ years in software engineering and have led teams of up to 12.',
  skills: [
    'AI systems — LLM evaluation, multi-agent orchestration, tool calling, MCP, retrieval-augmented generation (RAG), LiveKit, Twilio, speech recognition and synthesis',
    'Software — TypeScript, Node.js, NestJS, PostgreSQL, Redis, React, Next.js, React Native',
    'Infrastructure — AWS, Kubernetes, Docker, CI/CD, Grafana, Loki, Mimir'
  ],
  publications: [
    {
      slug: 'benchmarking-review-models-on-our-own-prs',
      label: 'Benchmarking eight code review models',
      detail: 'Compared precision and recall against reference findings. Repeated runs showed enough variation to leave the middle of the ranking unresolved.'
    },
    {
      slug: 'what-one-pr-costs-us',
      label: 'What a coding agent costs per pull request',
      detail: 'Analyzed 950 benchmark pull requests across eight repositories. Including retries, the median cost was $0.61 and the 90th percentile was $2.37.'
    },
    {
      slug: 'sleep-agent-learning-from-experience',
      label: 'Can a coding model learn from its own mistakes?',
      detail: 'Tested five methods and audited all 90 training records. Control scores improved, but none of the methods solved any of the seven held-out coding tasks.'
    }
  ]
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'yagni',
    company: 'YAGNI (yagni.app)',
    period: yagniPeriod,
    location: { en: 'Tbilisi · Remote', ru: 'Тбилиси · удалённо' },
    color: 'var(--lime)',
    badge: { en: 'AGENT TEAMS FOR ENGINEERING', ru: 'КОМАНДЫ AI-АГЕНТОВ' },
    title: {
      en: 'Dependable Agent Teams: From Proposal to Merged GitHub PR',
      ru: 'Команды AI-агентов: от предложения до смерженного PR в GitHub'
    },
    summary: {
      en: 'Named AI agents (builder, reviewer, PM) that work under human-approved plans with auditable records, sandboxed execution, and realistic evaluation benchmarks.',
      ru: 'AI-агенты с ролями (PM, Builder, Reviewer) работают по утверждённому человеком плану: аудит каждого шага, песочница и бенчмарки на реальных задачах.'
    },
    metrics: [
      { value: { en: '28 PRs', ru: '28 PR' }, label: { en: 'Merged in my first week working with coding agents at YAGNI', ru: 'Смержено за мою первую неделю работы с агентами в YAGNI' } }
    ],
    stack: ['Agent Benchmarks', 'Self-Improving Loops', 'Sandboxed Runner', 'Tenant Query Guards', 'Self-Healing Syncs', 'Risk Radar'],
    architecture: {
      en: {
        challenge: 'Making AI agent teams dependable in real customer codebases—where every action must be auditable, tenant data strictly isolated, external workspace syncs self-healing, and regressions caught before customers notice.',
        solution: 'Built tenant isolation and code-review agent routing, made external workspace backfills self-healing, streamlined single-command worktree/CI builds, and built realistic evaluation benchmarks with an early-warning risk radar.',
        outcomes: [
          'Scoped database queries by tenant and ran agent code in a sandbox.',
          'Improved code-review agent reliability and evaluation benchmarks: fixed ticket-key collisions across external trackers and built realistic task suites to measure agent changes.',
          'Made connector backfills self-healing (stuck-cursor recovery, progress tracking, hard caps) and built an early-warning risk radar for stalled customer runs.',
          'Developed an experimental self-improving loop where agents inspect failed runs and propose fixes, and streamlined the monorepo build chain to a single command for worktrees and CI.'
        ],
        topology: [
          '[Human-Approved Plan] ──► [Named Agent Team: PM · Builder · Reviewer]',
          '[Sandboxed Code Runner + Org Isolation] ──► [Auditable GitHub PR]',
          '[Risk Radar & Stalled-Run Monitor] ──► [Self-Improving Root-Cause Agent]'
        ]
      },
      ru: {
        challenge: 'Сделать команды AI-агентов надёжными в реальных кодовых базах клиентов: каждый шаг можно проверить, данные тенантов строго изолированы, синхронизация внешних воркспейсов восстанавливается сама, а регрессии ловятся раньше, чем их заметит клиент.',
        solution: 'Сделал изоляцию тенантов и маршрутизацию агента код-ревью, научил бэкфиллы внешних воркспейсов восстанавливаться самим, свёл сборку worktree и CI к одной команде и построил бенчмарки на реальных задачах с радаром рисков.',
        outcomes: [
          'Ограничил запросы к базе данных рамками одного тенанта и изолировал запуск кода агентов в песочнице.',
          'Сделал агента код-ревью надёжнее: убрал коллизии ключей тикетов между YAGNI и внешними трекерами. Собрал бенчмарки на реальных задачах, чтобы мерить изменения агентов.',
          'Бэкфиллы коннекторов восстанавливаются сами (зависшие курсоры, трекинг прогресса, жёсткие лимиты); построил радар рисков, который замечает зависшие прогоны клиентов.',
          'Собрал экспериментальный цикл самоулучшения: агенты разбирают упавшие прогоны и предлагают фиксы. Сборку монорепо для worktree и CI свёл к одной команде.'
        ],
        topology: [
          '[Утверждённый человеком план] ──► [Команда агентов: PM · Builder · Reviewer]',
          '[Песочница + гарды запросов по тенанту] ──► [Проверяемый PR в GitHub]',
          '[Радар рисков и зависших прогонов] ──► [Агент поиска первопричин сбоев]'
        ]
      }
    }
  },
  {
    id: 'sully',
    company: 'Sully.ai',
    period: sullyPeriod,
    location: { en: 'Dubai, UAE', ru: 'Дубай, ОАЭ' },
    color: 'var(--cyan)',
    badge: { en: 'VOICE AI & HARNESS', ru: 'ГОЛОСОВОЙ AI' },
    title: {
      en: 'Multilingual Voice AI & Runtime Diagnostic Harness',
      ru: 'Мультиязычный голосовой AI и харнесс для runtime-диагностики'
    },
    summary: {
      en: 'AI receptionist for healthcare: voice agents for scheduling and clinic operations. Outbound call reliability, LiveKit dispatch, UAE data residency and the MENA launch.',
      ru: 'AI-ресепшионист для медицины: голосовые агенты для записи пациентов и работы клиник. Надёжность исходящих звонков, диспетчеризация в LiveKit, резидентность данных в ОАЭ и запуск в MENA.'
    },
    metrics: [
      { value: { en: '15s → 0s', ru: '15 с → 0' }, label: { en: 'Dead Air at Pickup', ru: 'Тишина после ответа' } },
      { value: { en: 'MENA', ru: 'MENA' }, label: { en: 'Launch Led', ru: 'Запуск в регионе' } },
      { value: { en: '400+', ru: '400+' }, label: { en: 'Healthcare Orgs (Sully)', ru: 'Медорганизаций (Sully)' } }
    ],
    stack: ['LiveKit', 'Twilio', 'Speechmatics', 'OpenAI / Claude / Gemini', 'TypeScript', 'Node.js', 'Agent Evals'],
    architecture: {
      en: {
        challenge: 'Patients answered calls from the clinic and heard up to 15 seconds of silence. The agent had already played its greeting while the phone was still ringing.',
        solution: 'I traced the problem to a race condition. If the agent started before the SIP participant joined the LiveKit room, it skipped the answer check. I changed the startup sequence so the agent waits for the participant to join and the call status to become “active” before greeting the patient.',
        outcomes: [
          'Silence after pickup fell from 15 seconds to zero. Patients heard the full greeting even when they answered late.',
          'Made agent dispatch reliable on LiveKit: retry-and-verify, no duplicate agents in one call, no silent calls.',
          'Designed UAE audio-residency guardrails so TTS and STT fallbacks stay within approved regional providers.'
        ],
        topology: [
          '[Telephony / SIP / Twilio] ──► [LiveKit Real-Time Media Router]',
          '[LiveKit Stream] ──► [Speechmatics ASR] ──► [AI Agent Harness & Guardrails]',
          '[Agent Harness] ──► [Eval & Runtime Trace Collector] ──► [Clinical EHR / Backend]'
        ]
      },
      ru: {
        challenge: 'Иногда пациенты брали трубку и до 15 секунд слышали только тишину. Агент уже успевал произнести приветствие, пока шли гудки.',
        solution: 'Причиной оказалась гонка при запуске. Если агент стартовал до подключения SIP-участника к комнате LiveKit, он пропускал проверку ответа. Я изменил порядок запуска. Сначала агент ждёт подключения участника, затем проверяет статус звонка и при переходе в «active» произносит приветствие.',
        outcomes: [
          'Пауза после ответа сократилась с 15 секунд до нуля. Даже если пациент долго не брал трубку, он слышал приветствие целиком.',
          'Сделал диспетчеризацию агентов в LiveKit надёжной: retry-and-verify, без двойных агентов в звонке и без «немых» звонков.',
          'Спроектировал гардрейлы резидентности аудио в ОАЭ: фолбэки TTS и STT не уходят за пределы одобренных региональных провайдеров.'
        ],
        topology: [
          '[Телефония / SIP / Twilio] ──► [LiveKit Real-Time Media Router]',
          '[Аудиопоток] ──► [Speechmatics ASR] ──► [AI Agent Harness & Guardrails]',
          '[Agent Harness] ──► [Eval & Runtime Trace Collector] ──► [МИС и бэкенд клиники]'
        ]
      }
    }
  },
  {
    id: 'kingpin',
    company: 'Kingpin',
    period: kingpinPeriod,
    location: { en: 'Dubai, UAE', ru: 'Дубай, ОАЭ' },
    color: 'var(--yellow)',
    badge: { en: 'MULTI-TENANT B2B SAAS', ru: 'B2B SAAS И AI' },
    title: {
      en: 'Building an AI team and pricing company data',
      ru: 'Найм в AI-команду и расчёт стоимости данных'
    },
    summary: {
      en: 'I led a cross-functional team of up to 12, built AI agents and worked with our CEO on hiring, product scope and pricing.',
      ru: 'Руководил кросс-функциональной командой до 12 человек, разрабатывал AI-агентов и вместе с CEO принимал решения о найме, границах прототипа и тарифах.'
    },
    metrics: [
      { value: { en: '-80%', ru: '−80%' }, label: { en: 'Feedback analysis time (est.)', ru: 'Время разбора фидбека (оценка)' } },
      { value: { en: 'Up to 12', ru: 'До 12' }, label: { en: 'Team size', ru: 'Человек в команде' } },
      { value: { en: 'AI backend', ru: 'AI backend' }, label: { en: 'Engineer hired', ru: 'Закрыл вакансию' } }
    ],
    stack: ['TypeScript', 'NestJS', 'React / Next.js', 'PostgreSQL', 'Redis', 'OpenAI / RAG', 'Grafana / Loki'],
    architecture: {
      en: {
        challenge: 'A one-week AI prototype could answer a product question quickly. Reusing it as the foundation of a live B2B platform would commit the team to an architecture we had never evaluated for production.',
        solution: 'I raised that risk with our CEO. We scoped the experiment and estimated the production build separately. We also mapped the next product milestones to the backend skills we needed.',
        outcomes: [
          'I wrote the AI backend role profile and led sourcing and interviews until the engineer joined.',
          'I built and registered AI agents and worked on the catalog, orders and ERP and CRM integrations. We used feature flags and canary releases with Grafana alerts.',
          'I built an LLM workflow that extracted customer requests from sales and support calls and wrote them to Notion. We estimated it cut analysis time by 80%.'
        ],
        topology: [
          '[Multi-Tenant B2B Portal] ──► [Feature-Flagged API Gateway / NestJS]',
          '[Order & Catalog Core] ◄──► [Async ERP / CRM Sync Workers + Redis]',
          '[Sales & CS Inputs] ──► [LLM Insight Pipeline] ──► [-80% Feedback Analysis Time]'
        ]
      },
      ru: {
        challenge: 'За неделю можно собрать AI-прототип и проверить продуктовую гипотезу. Если сразу взять его за основу B2B-платформы, команда окажется привязана к архитектуре, которую ещё не проверяли в продакшене.',
        solution: 'Я обсудил этот риск с CEO. Мы разделили оценку эксперимента и работ для запуска в продакшене. Затем определили, каких навыков в бэкенде не хватает для ближайших задач.',
        outcomes: [
          'Составил профиль backend-инженера для AI-направления, вёл поиск и интервью до выхода человека в команду.',
          'Разрабатывал и регистрировал AI-агентов, работал над каталогом, заказами и интеграциями с ERP и CRM. Для релизов использовали фича-флаги, канареечные выкатки и алерты в Grafana.',
          'Собрал LLM-пайплайн, который извлекал запросы клиентов из звонков Sales и Customer Success и записывал их в Notion. По нашей оценке, время разбора сократилось на 80%.'
        ],
        topology: [
          '[Multi-Tenant B2B Portal] ──► [Feature-Flagged API Gateway / NestJS]',
          '[Order & Catalog Core] ◄──► [Async ERP / CRM Sync Workers + Redis]',
          '[Sales & CS Inputs] ──► [LLM Insight Pipeline] ──► [-80% времени анализа]'
        ]
      }
    }
  },
  {
    id: 'battlepro',
    company: 'BattlePro · Kernelics · ITechArt',
    period: { en: '2018 — 2024', ru: '2018 — 2024' },
    location: { en: 'UK & US', ru: 'Великобритания и США' },
    color: 'var(--orange)',
    badge: { en: '220MS TTFB · CRYPTO · $10M+ ARCH', ru: '220 МС TTFB · КРИПТО · $10M+ АРХИТЕКТУРА' },
    title: {
      en: 'High-Velocity Web/Mobile Monorepos & $10M+ Virtual Network',
      ru: 'Крипто-приложение со 100K+ скачиваний, 220 мс TTFB и продукт с $10M+ инвестиций'
    },
    summary: {
      en: 'Shipped native crypto modules to 100K+ downloads at Kernelics, doubled velocity (25 → 55 SP, 220ms TTFB) at BattlePro, and architected a $10M+ funded product.',
      ru: 'В Kernelics — нативные крипто-модули в приложении со 100K+ скачиваний; в BattlePro удвоил велосити (25 → 55 SP) и вышел на 220 мс TTFB; в ITechArt — архитектура продукта, который привлёк $10M+.'
    },
    metrics: [
      { value: { en: '100K+', ru: '100K+' }, label: { en: 'Crypto App Users', ru: 'Пользователей приложения' } },
      { value: { en: '220ms', ru: '220 мс' }, label: { en: 'TTFB (1.7s TTI)', ru: 'TTFB (1,7 с TTI)' } },
      { value: { en: '$10M+', ru: '$10M+' }, label: { en: 'Funding Raised', ru: 'Инвестиций' } }
    ],
    stack: ['TypeScript', 'React Native', 'Next.js', 'Native Crypto', 'Monorepo', 'Node.js', 'AWS'],
    architecture: {
      en: {
        challenge: 'Delivering high-security native cryptographic mobile apps and ultra-fast tournament platforms under hard event-driven launch deadlines.',
        solution: 'Unified web/mobile monorepo pipelines with native cryptographic bridges, redesigned SSR/caching for 220ms TTFB, and architected cloud virtual networking.',
        outcomes: [
          'Shipped secure cryptographic modules into an application with 100,000+ downloads at Kernelics.',
          'Hit 220–250ms TTFB and 1.7s TTI while doubling sprint throughput from 25 to 55 story points at BattlePro.',
          'Architected a full-stack virtual networking product that subsequently attracted $10M+ in investment.'
        ],
        topology: [
          '[Shared Monorepo] ──► [Native Crypto Modules (100K+ Downloads)]',
          '[Edge SSR & Cache Layer (220ms TTFB)] ──► [CMS-Driven UI Engine (1.7s TTI)]',
          '[Virtual Networking Orchestrator] ──► [$10M+ Funded Cloud Architecture]'
        ]
      },
      ru: {
        challenge: 'Выпускать мобильные приложения с нативной криптографией и быстрые турнирные платформы к жёстким дедлайнам мероприятий.',
        solution: 'Свёл сборку веба и мобайла в одно монорепо с нативной криптографией, переделал SSR и кеширование до 220 мс TTFB и спроектировал облачную виртуальную сеть.',
        outcomes: [
          'Интегрировал криптографические модули в продакшен-приложение со 100 000+ скачиваний (Kernelics).',
          'Вышел на 220–250 мс TTFB и 1,7 с TTI и удвоил велосити: с 25 до 55 SP (BattlePro).',
          'Заложил full-stack архитектуру продукта, который привлёк более $10M инвестиций (ITechArt).'
        ],
        topology: [
          '[Shared Monorepo] ──► [Нативные крипто-модули (100K+ скачиваний)]',
          '[Edge SSR & Cache Layer (220 мс TTFB)] ──► [CMS-Driven UI Engine (1,7 с TTI)]',
          '[Virtual Networking Orchestrator] ──► [Архитектура под $10M+ инвестиций]'
        ]
      }
    }
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  // Version C integrated right here as the #1 Experience entry!
  {
    id: 'exp-yagni',
    cvHighlights: [
      'Built evaluation suites for changes to prompts, models and the agent runtime. Compared eight models on five merged pull requests using the production review pipeline.',
      'Found that the router silently substituted models and the parser discarded valid reviews. Added model identity checks. After we fixed the parser and clarified tool use, Opus and Sonnet completed every review in the rerun.',
      'Enforced tenant isolation in database queries and sandboxed code execution for agents working from human-approved plans.',
      'Fixed a routing bug that sent reviewers to the wrong issue when external trackers reused ticket keys.',
      'Added automatic recovery when pagination stalled during large workspace imports, with progress tracking and limits on long-running syncs.',
      'Built monitoring for stalled agent runs. Worked directly with pilot customers to debug live failures and turn recurring problems into engineering tasks.',
      'Prototyped an agent that reads failed runs, identifies a likely cause and drafts a fix for human review.'
    ],
    role: { en: 'Founding Engineer, AI Agents', ru: 'Founding Engineer, AI Agents' },
    company: 'YAGNI (yagni.app)',
    period: yagniPeriod,
    location: { en: 'Tbilisi, Georgia · Remote', ru: 'Тбилиси, Грузия · Удалённо' },
    domain: {
      en: 'Early-stage US startup building named AI agent teams that take engineering work from proposal to merged GitHub pull request under human-approved plans.',
      ru: 'Американский стартап ранней стадии: команды AI-агентов с ролями доводят задачу от предложения до смерженного PR в GitHub по утверждённому человеком плану.'
    },
    color: 'var(--lime)',
    metrics: ['Founding Team', 'Agent Benchmarks', 'Multi-Tenant Isolation', 'Self-Healing Syncs'],
    url: 'https://yagni.app',
    caseId: 'yagni',
    stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Claude / OpenAI', 'GitHub', 'Agent Evals', 'Sandboxed Runners'],
    highlights: {
      en: [
        'Scoped database queries by tenant and ran agent code in a sandbox.',
        'Added progress tracking, limits and automatic recovery when large workspace imports stalled.',
        'Code-review agent reliability: fixed ticket-key collisions between YAGNI and external trackers that sent the reviewer to the wrong issue.',
        'Built evaluation suites for changes to models, prompts and orchestration. Compared eight review models on five merged PRs.',
        'Built monitoring to flag stalled agent runs.',
        'Prototyped an agent that inspected failed runs and drafted fixes for human review.',
        'Monorepo build chain reduced to one command for fresh checkouts, worktrees and CI.',
        'Ran demos for pilot customers, debugged live runs and turned feedback into engineering tasks.'
      ],
      ru: [
        'Ограничил запросы к базе данных рамками одного тенанта и изолировал запуск кода агентов в песочнице.',
        'Добавил отслеживание прогресса и лимиты для крупных импортов. Настроил автоматическое восстановление при зависании.',
        'Надёжность агента код-ревью: устранил коллизии ключей тикетов между YAGNI и внешними трекерами, из-за которых ревьюер шёл не в ту задачу.',
        'Собрал тесты для проверки изменений в моделях, промптах и оркестрации. Сравнил восемь моделей на ревью пяти смерженных PR.',
        'Настроил мониторинг зависших прогонов агентов.',
        'Цикл самоулучшения (эксперимент): мета-агент разбирает упавшие прогоны, находит причину и готовит фикс на ревью команде.',
        'Сборка монорепо одной командой — для чистого checkout, worktree и CI.',
        'Вёл демо для пилотных клиентов, отлаживал прогоны и превращал обратную связь в инженерные задачи.'
      ]
    }
  },
  {
    id: 'exp-sully',
    cvHighlights: [
      'Led core engineering for the Middle East launch of a healthcare voice agent, including UAE infrastructure, regional configuration and Azure Blob Storage support.',
      'Designed fallback routing that kept speech recognition and synthesis within approved UAE providers when the primary service failed.',
      'Eliminated roughly 15 seconds of silence at pickup on outbound calls. The voice agent had been greeting patients while their phones were still ringing.',
      'Added retries and verification to LiveKit dispatch to prevent calls from starting with duplicate agents or no agent.',
      'Built load tests with headless LiveKit participants. Used logs, metrics and runtime health checks to isolate and fix a memory failure under bursts of simultaneous calls.'
    ],
    role: { en: 'Staff Harness Engineer, AI Voice Systems', ru: 'Staff Harness Engineer, AI Voice Systems' },
    company: 'Sully.ai',
    period: sullyPeriod,
    location: { en: 'Dubai, UAE', ru: 'Дубай, ОАЭ' },
    domain: {
      en: 'AI receptionist platform for healthcare: voice and text agents for scheduling, care coordination and clinic operations. Sully.ai serves 400+ healthcare organizations.',
      ru: 'Платформа AI-ресепшиониста для медицины: голосовые и текстовые агенты для записи, координации лечения и работы клиник. Sully.ai обслуживает 400+ медицинских организаций.'
    },
    color: 'var(--cyan)',
    metrics: ['15s → 0s Dead Air at Pickup', 'MENA Launch', 'Real-Time Voice AI'],
    url: 'https://www.sully.ai',
    caseId: 'sully',
    stack: ['LiveKit', 'Twilio', 'Speechmatics', 'OpenAI / Claude / Gemini', 'TypeScript', 'Node.js', 'Grafana / Loki / Mimir'],
    highlights: {
      en: [
        'Led core engineering for the MENA launch: UAE infrastructure, Azure Blob Storage support, regional configuration and production readiness.',
        'Removed ~15 s of dead air at pickup on outbound calls: the agent was greeting the caller while the line was still ringing.',
        'Made agent dispatch reliable on LiveKit: retry-and-verify, no more duplicate agents in one call, no more silent calls.',
        'Designed UAE audio-residency guardrails so TTS and STT fallbacks stay within approved regional providers instead of silently routing elsewhere.',
        'Built patient-data validation for outbound campaigns: local phone formats, customer-specific schemas, clinic rules.',
        'Built high-volume stress testing with headless LiveKit participants, Loki and Mimir validation, and runtime health checks; found and fixed the memory cascade behind burst failures.'
      ],
      ru: [
        'Вёл основную разработку для запуска в MENA: инфраструктура в ОАЭ, поддержка Azure Blob Storage, региональная конфигурация и готовность к продакшену.',
        'Убрал ~15 с тишины после ответа на исходящих звонках: агент здоровался, пока ещё шли гудки.',
        'Сделал диспетчеризацию агентов в LiveKit надёжной: retry-and-verify, без двойных агентов в одном звонке и без «немых» звонков.',
        'Спроектировал гардрейлы резидентности аудио в ОАЭ: фолбэки TTS и STT остаются у одобренных региональных провайдеров, а не уходят молча к другим.',
        'Сделал валидацию данных пациентов для исходящих кампаний: локальные форматы номеров, схемы клиентов, правила клиник.',
        'Построил нагрузочное тестирование с headless-участниками LiveKit, проверкой через Loki и Mimir и runtime health checks; нашёл и устранил каскад по памяти, из-за которого всё падало при всплесках.'
      ]
    }
  },
  {
    id: 'exp-kingpin',
    cvHighlights: [
      'Led a team of up to 12. My LLM workflow cut feedback analysis time by an estimated 80%.',
      'Defined an AI backend role with the CEO and led the search and interviews until the engineer joined. Built AI agents and estimated the cost of sourcing company and contact data.'
    ],
    role: { en: 'Engineering Manager / Senior Full-Stack', ru: 'Engineering Manager / Senior Full-Stack' },
    company: 'Kingpin',
    period: kingpinPeriod,
    location: { en: 'Dubai, UAE', ru: 'Дубай, ОАЭ' },
    domain: {
      en: 'AI-powered multi-tenant B2B SaaS platform for wholesale.',
      ru: 'Мультитенантная B2B SaaS-платформа с AI для оптовой торговли.'
    },
    color: 'var(--yellow)',
    metrics: ['Team of up to 12', '-80% Feedback Analysis Time (est.)', 'AI Hiring'],
    url: 'https://kingpin.ai',
    caseId: 'kingpin',
    stack: ['TypeScript', 'NestJS', 'React / Next.js', 'PostgreSQL', 'Redis', 'OpenAI / RAG', 'Grafana / Loki'],
    highlights: {
      en: [
        'Led a cross-functional team of up to 12. I stayed hands-on with the B2B platform, ERP and CRM integrations, and canary releases.',
        'Worked with our CEO to define an AI backend role, then led the search and interviews until the engineer joined.',
        'Built and registered AI agents. I estimated the cost of sourcing a company record and an individual contact to inform pricing decisions.',
        'Built an LLM workflow that turned sales and customer success calls into structured product requests in Notion. We estimated it cut feedback analysis time by 80%.'
      ],
      ru: [
        'Руководил кросс-функциональной командой до 12 человек. Сам работал над B2B-платформой, интеграциями с ERP и CRM и канареечными релизами.',
        'Вместе с CEO определил, какой backend-инженер нужен AI-направлению. Вёл поиск и интервью до выхода инженера в команду.',
        'Разрабатывал и регистрировал AI-агентов. Для обсуждения тарифов рассчитал, сколько стоит получить данные об одной компании и об одном контакте.',
        'Собрал LLM-пайплайн, который извлекал запросы клиентов из звонков Sales и Customer Success и записывал их в Notion. По нашей оценке, время разбора сократилось на 80%.'
      ]
    }
  },
  {
    id: 'exp-kernelics',
    cvHighlights: [
      'Led five engineers across web and mobile in a shared monorepo. Integrated native cryptography into an app with over 100,000 downloads.'
    ],
    role: { en: 'Lead React Native Developer', ru: 'Lead React Native Developer' },
    company: 'Kernelics',
    period: { en: 'Feb 2023 — Sep 2024', ru: 'фев 2023 — сен 2024' },
    location: { en: 'London, UK', ru: 'Лондон, Великобритания' },
    domain: {
      en: 'Product engineering across fintech, crypto, AI & healthcare.',
      ru: 'Продуктовая разработка в финтехе, крипто, AI и медицине.'
    },
    color: 'var(--orange)',
    metrics: ['100K+ Downloads', '5 Engineers Led', 'Unified Monorepo'],
    url: 'https://kernelics.com',
    stack: ['React Native', 'TypeScript', 'Native Crypto Modules', 'Monorepo', 'CI/CD'],
    highlights: {
      en: [
        'Led a 5-person team across web and mobile product delivery in a shared monorepo.',
        'Integrated native cryptographic modules into a flagship application with 100,000+ downloads.',
        'Hardened CI/CD build pipelines and production runtime stability.'
      ],
      ru: [
        'Руководил командой из 5 человек: веб и мобайл в общем монорепо.',
        'Интегрировал защищённые криптографические модули в приложение со 100 000+ скачиваний.',
        'Сделал CI/CD-пайплайны надёжнее и стабилизировал релизы в продакшене.'
      ]
    }
  },
  {
    id: 'exp-battlepro',
    cvHighlights: [
      'Owned frontend architecture and hiring for a five-engineer team at BattlePro. Achieved 220 ms time to first byte and 1.7 s time to interactive.',
      'Designed the full-stack architecture for a virtual networking platform at ITechArt.',
      'Taught 150+ React and JavaScript lectures at TeachMeSkills. The curriculum reached over 1,500 students per year.'
    ],
    role: { en: 'Frontend Team Lead · RN Manager · Full-Stack', ru: 'Frontend Team Lead · RN Manager · Full-Stack' },
    company: 'BattlePro & ITechArt',
    period: { en: 'Jan 2018 — Feb 2023', ru: 'янв 2018 — фев 2023' },
    location: { en: 'New York & New Jersey, US', ru: 'Нью-Йорк и Нью-Джерси, США' },
    domain: {
      en: 'Sports tournament platform, full-stack cloud architectures & technical mentorship.',
      ru: 'Турнирная платформа, full-stack облачные архитектуры и техническое менторство.'
    },
    color: 'var(--pink)',
    metrics: ['220ms TTFB (25→55 SP)', '$10M+ Raised Arch', '1,500+ Students/Yr'],
    // BattlePro is now ForgeHub.
    url: 'https://forgehub.com',
    caseId: 'battlepro',
    stack: ['React', 'Next.js', 'Node.js', 'TypeScript', 'AWS'],
    highlights: {
      en: [
        'Owned frontend architecture and hiring for a 5-engineer team at BattlePro; doubled velocity (25 → 55 SP) and hit 220ms TTFB / 1.7s TTI.',
        'Architected a full-stack virtual networking platform at ITechArt that subsequently attracted $10M+ in investment.',
        'Delivered 150+ advanced React/JS lectures at TeachMeSkills; curriculum adopted by 1,500+ students/year.'
      ],
      ru: [
        'В BattlePro отвечал за фронтенд-архитектуру и найм в команду из 5 инженеров: удвоил велосити (25 → 55 SP), вышел на 220 мс TTFB и 1,7 с TTI.',
        'В ITechArt спроектировал full-stack архитектуру платформы виртуального нетворкинга; позже продукт привлёк $10M+ инвестиций.',
        'Прочитал 150+ лекций по React/JS в TeachMeSkills; по моей программе учатся 1 500+ студентов в год.'
      ]
    }
  }
];

export const CAPABILITIES = [
  {
    id: 'ai',
    title: { en: 'AI AGENTS & VOICE SYSTEMS', ru: 'AI-АГЕНТЫ И ГОЛОСОВЫЕ СИСТЕМЫ' },
    color: 'var(--lime)',
    skills: [
      'Agent Teams & Harnesses', 'Agent Evaluation & Benchmarks', 'Self-Improving Loops',
      'Sandboxed Code Runners', 'OpenAI / Claude / Gemini', 'LiveKit', 'Twilio',
      'Speechmatics', 'MCP', 'RAG Pipelines'
    ]
  },
  {
    id: 'arch',
    title: { en: 'ARCHITECTURE & CLOUD', ru: 'АРХИТЕКТУРА И ОБЛАКА' },
    color: 'var(--cyan)',
    skills: [
      'Distributed Systems', 'Multi-Tenant Isolation', 'Backend Services',
      'GitHub & ERP/CRM Integrations', 'PostgreSQL', 'Redis',
      'Kubernetes', 'Docker', 'AWS', 'GCP'
    ]
  },
  {
    id: 'reliability',
    title: { en: 'RELIABILITY & OPS', ru: 'НАДЁЖНОСТЬ И OPS' },
    color: 'var(--yellow)',
    skills: [
      'Risk Radar & Early Warning', 'Observability', 'Incident Response',
      'Runtime Diagnostics', 'Grafana', 'Loki', 'Mimir',
      'Trunk-Based Delivery', 'Canary Releases', 'Feature Flags'
    ]
  },
  {
    id: 'eng',
    title: { en: 'FULL-STACK & MOBILE', ru: 'FULL-STACK И МОБАЙЛ' },
    color: 'var(--orange)',
    skills: [
      'TypeScript', 'Node.js', 'NestJS', 'React',
      'React Native', 'Next.js', 'PostgreSQL', 'MongoDB',
      'Playwright', 'Cypress', 'Jest', 'Monorepos'
    ]
  },
  {
    id: 'leadership',
    title: { en: 'LEADERSHIP', ru: 'ЛИДЕРСТВО' },
    color: 'var(--pink)',
    skills: [
      'Teams of 5–12 Engineers', 'Customer Pilots & Demos',
      'Technical Hiring', 'System Architecture',
      'Mentoring (150+ Lectures)', 'Product Strategy'
    ]
  }
];

// Where each toolbox skill was used, as EXPERIENCE ids (exp-battlepro covers
// ITechArt too). A skill with no entry renders as plain text, not a filter.
export const SKILL_USAGE: Record<string, string[]> = {
  'Agent Teams & Harnesses': ['exp-yagni', 'exp-sully'],
  'Agent Evaluation & Benchmarks': ['exp-yagni', 'exp-sully'],
  'Self-Improving Loops': ['exp-yagni'],
  'Sandboxed Code Runners': ['exp-yagni'],
  'OpenAI / Claude / Gemini': ['exp-yagni', 'exp-sully', 'exp-kingpin'],
  LiveKit: ['exp-sully'],
  Twilio: ['exp-sully'],
  Speechmatics: ['exp-sully'],
  'RAG Pipelines': ['exp-kingpin'],
  'Distributed Systems': ['exp-yagni', 'exp-sully', 'exp-kingpin'],
  'Multi-Tenant Isolation': ['exp-yagni', 'exp-kingpin'],
  'Backend Services': ['exp-yagni', 'exp-sully', 'exp-kingpin', 'exp-battlepro'],
  'GitHub & ERP/CRM Integrations': ['exp-yagni', 'exp-kingpin'],
  PostgreSQL: ['exp-yagni', 'exp-kingpin'],
  Redis: ['exp-kingpin'],
  AWS: ['exp-battlepro'],
  'Risk Radar & Early Warning': ['exp-yagni'],
  Observability: ['exp-yagni', 'exp-sully', 'exp-kingpin'],
  'Runtime Diagnostics': ['exp-sully'],
  Grafana: ['exp-sully', 'exp-kingpin'],
  Loki: ['exp-sully', 'exp-kingpin'],
  Mimir: ['exp-sully'],
  'Trunk-Based Delivery': ['exp-kingpin'],
  'Canary Releases': ['exp-kingpin'],
  'Feature Flags': ['exp-kingpin'],
  TypeScript: ['exp-yagni', 'exp-sully', 'exp-kingpin', 'exp-kernelics', 'exp-battlepro'],
  'Node.js': ['exp-yagni', 'exp-sully', 'exp-battlepro'],
  NestJS: ['exp-kingpin'],
  React: ['exp-kingpin', 'exp-battlepro'],
  'React Native': ['exp-kernelics'],
  'Next.js': ['exp-kingpin', 'exp-battlepro'],
  Monorepos: ['exp-yagni', 'exp-kernelics'],
  'Teams of 5–12 Engineers': ['exp-kingpin', 'exp-kernelics', 'exp-battlepro'],
  'Customer Pilots & Demos': ['exp-yagni'],
  'Technical Hiring': ['exp-kingpin', 'exp-battlepro'],
  'System Architecture': ['exp-yagni', 'exp-sully', 'exp-battlepro'],
  'Mentoring (150+ Lectures)': ['exp-battlepro'],
  MCP: ['exp-yagni', 'exp-sully', 'exp-kingpin'],
  Kubernetes: ['exp-sully', 'exp-kingpin', 'exp-kernelics'],
  Docker: ['exp-yagni', 'exp-sully', 'exp-kingpin', 'exp-kernelics', 'exp-battlepro'],
  GCP: ['exp-yagni', 'exp-sully', 'exp-kingpin', 'exp-kernelics', 'exp-battlepro'],
  'Incident Response': ['exp-yagni', 'exp-sully', 'exp-kingpin', 'exp-kernelics', 'exp-battlepro'],
  MongoDB: ['exp-sully', 'exp-kingpin', 'exp-kernelics', 'exp-battlepro'],
  Playwright: ['exp-kingpin', 'exp-kernelics', 'exp-battlepro'],
  Cypress: ['exp-kernelics', 'exp-battlepro'],
  Jest: ['exp-yagni', 'exp-sully', 'exp-kingpin', 'exp-kernelics', 'exp-battlepro'],
  'Product Strategy': ['exp-yagni', 'exp-kingpin']
};

// The posts themselves are files, one per post: BLOG_POSTS in ./posts.ts (server-side only).
