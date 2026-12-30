// UI strings, English. This file is the source of the key set: every other locale must have exactly
// these keys (the `Dict` type in ./index.ts, plus a check at build time). Content with its own
// {en, ru} pairs (posts, cases, jobs) stays in src/data/profile.ts. Keys ending in `Html` hold
// inline markup and are rendered with set:html.
export const en = {
  meta: {
    ogLocale: 'en_US',
    name: 'Gleb Rosev',
    homeTitle: 'Gleb Rosev — AI Engineer & Applied AI Research',
    homeDescription: 'Gleb Rosev builds production voice and coding agents. Explore code review benchmarks, agent costs, system design and research on engineering teams.',
    homeOgTitle: 'Gleb Rosev — AI Engineer & Applied AI Research',
    homeOgDescription: 'Production voice and coding agents, an eight-model review benchmark and a cost analysis of 950 pull requests.',
    homeTwitterDescription: 'Production voice and coding agents, an eight-model review benchmark and a cost analysis of 950 pull requests.',
    writingTitle: 'Writing — Gleb Rosev',
    writingDescription:
      'Field notes by Gleb Rosev on production AI agents, systems and engineering leadership: every post in full, with a 30-second brief.',
    bookedTitle: 'Booked — Gleb Rosev',
    bookedDescription: 'Your call with Gleb Rosev is booked. A calendar invite from cal.com is on its way.',
    buildTitle: 'How this site was built — Gleb Rosev',
    buildDescription:
      'Every merged PR of rossev.dev with its receipts: the test committed red first (all but the first PR), what was caught before merge, what Gleb decided, and links to the commits.',
    buildHeadline: 'How this site was built',
    hireTitle: 'Hire Gleb Rosev — AI engineering',
    hireDescription: 'Contact Gleb Rosev about engineering roles, technical advisory, applied AI research and workshops.',
    caseDescription: (company: string, period: string, summary: string) => `Architecture breakdown, ${company} (${period}): ${summary}`
  },
  nav: {
    advisory: 'Advisory',
    research: 'Research',
    sections: 'Sections',
    experience: 'Experience',
    writing: 'Writing',
    contact: 'Contact',
    hire: 'Hire me',
    // The theme button names the mode it is in; AUTO follows the system (scripts/theme.ts).
    themeAuto: 'THEME: AUTO',
    themeLight: 'THEME: LIGHT',
    themeDark: 'THEME: DARK',
    themeTitle: 'Theme: auto (as your system), light or dark',
    bookCall: '20-MIN INTRO ↗',
    // Label of a link to this language, in this language (the switch on every other locale's pages).
    readIn: 'Read in English',
    current: 'Current language: English'
  },
  footer: {
    kicker: 'Contact',
    title: 'Let’s talk',
    lead: 'Always happy to connect with founders, engineering leaders, and builders working on production AI agents and distributed systems.',
    bookCall: 'BOOK A 20-MIN INTRO ↗',
    copyEmail: 'COPY EMAIL',
    cv: 'CV (PDF) ↓',
    howBuilt: 'How this site was built',
    hire: 'Work with me',
    education: 'Education',
    educationValue: 'Belarusian State University — Coursework in medicine (2015 — 2019)',
    languages: 'Languages',
    based: 'Based',
    remote: 'Remote',
    cvBuiltFrom: 'CV auto-built from'
  },
  toast: {
    copied: 'Copied: ',
    copyFailed: 'Could not copy to clipboard.',
    copiedDefault: 'COPIED TO CLIPBOARD'
  },
  hero: {
    advisory: 'Technical advisory',
    firstName: 'GLEB',
    lastName: 'ROSEV',
    hire: 'HIRE ME',
    viewCv: 'VIEW CV ↗',
    viewCvLabel: 'View CV (PDF, opens in a new tab)',
    study: 'Where does work queue up when agents write the code?',
    join: 'Join the interview study →',
    copy: 'copy',
    remote: 'Remote',
    caseLink: 'See the fix →',
  },
  topology: {
    title: 'How agents built this site',
    controlsHint: 'DRAG · CTRL/⌘+SCROLL · CLICK A NODE',
    canvasLabel: 'Interactive 3D System Architecture Topology. Use Left and Right arrow keys to cycle nodes, Enter to explode node layers, F to simulate fault.',
    scenario: 'Try your own scenario',
    replayBadge: 'REPLAY · PR #11',
    yourRun: 'YOUR RUN',
    simulated: 'simulated',
    toyService: 'toy service',
    policyLabel: (n: number) => `A learned policy (${n.toLocaleString('en')} params), trained offline — not scripted`,
    faultMenu: 'Pick a fault for the learned policy',
    faultKinds: {
      latency: 'Slow dependency',
      node_down: 'Node down',
      bad_deploy: 'Bad deploy',
      surge: 'Traffic surge'
    },
    // Drawn on the canvas during a run of the learned policy on the toy service.
    policyCanvas: {
      policy: 'policy',
      loading: 'Loading the policy…',
      run: {
        latency: 'A dependency is getting slow. The policy sees only the dashboard, not the cause.',
        node_down: 'A node is failing. The policy sees only the dashboard, not the cause.',
        bad_deploy: 'A change the tests do not catch is on its way to main.',
        surge: 'Traffic is climbing. The policy sees only the dashboard, not the cause.'
      },
      recovered: 'Recovered: back within the SLO after {n} ticks, decided from the dashboard alone.',
      recoveredPaged: 'Recovered: back within the SLO after {n} ticks, after the policy paged a human.',
      caught: 'Caught before merge: the policy blocked it on the judge’s risk signal. The change goes back to the builder.',
      shipped: 'It shipped: the change passed the tests and, with the judge off, nothing flagged it. This is why the judge exists.',
      loadFailed: 'The policy did not load, so nothing ran. Try again.',
      lastAction: 'Last action',
      rolledBack: 'It shipped, then the policy rolled it back: within the SLO again after {n} ticks.',
      failed: 'Failed: the policy could not keep up and the service stayed outside its SLO.',
      recoveredStamp: 'RECOVERED',
      failedStamp: 'FAILED',
      drained: 'drained',
      queue: 'queue',
      errors: 'errors',
      nodes: 'nodes'
    },
    injectFault: 'Inject a fault',
    judge: 'Judge',
    judgeOn: 'on',
    judgeOff: 'off',
    resume: '▶ Resume replay',
    pause: 'Pause the replay',
    timeline: 'Replay timeline: one stop per event of the run',
    // Drawn on the canvas by src/scripts/replay/player.ts; {mse} is the regrown GR's error.
    replayCanvas: {
      approved: 'HUMAN ✓ APPROVED',
      caught: 'CAUGHT BEFORE MERGE',
      merged: 'MERGED · PR #11',
      shipped: 'SHIPPED',
      shippedWhy: 'It shipped: the tests were green and the person approving saw nothing wrong. This is why the judge exists.',
      faultRun: 'A bug the tests do not cover is on its way to main.',
      testsGreen: 'TESTS ✓ GREEN',
      caughtLive: 'The judge caught it before merge. The change goes back to the builder.',
      cutHint: 'Drag across the GR to cut it',
      cutHealing: 'Regrowing on the model this site ships, in your browser…',
      healed: 'Healed: the G stays a G (error {mse}).',
      unhealed: 'Not healed this time (error {mse}).',
      step: 'step',
      nodes: [
        'A person approves the plan here. Nothing merges without it.',
        'The agent team splits the work: plan, build, review.',
        'Writes the code and the tests for it.',
        'A second model checks the work with fresh eyes before a person sees it.',
        'Runs the code and its tests in isolation, away from anything real.',
        "Keeps each customer's data and keys apart.",
        'Studies failed runs and proposes fixes. People approve them.',
        'Spots stuck or failing runs before a customer does.'
      ]
    },
    caseLink: 'YAGNI case study →',
    explore: 'Explore',
    domainYagni: 'AGENT TEAMS (YAGNI)',
    domainVoice: 'VOICE AI (SULLY)',
    domainSaas: 'B2B SAAS & OPS',
    fault: 'INJECT FAULT',
    xray: 'CAD X-RAY',
    overview: 'OVERVIEW',
    trace: 'TRACE',
    play: '▶ Play',
    strataAll: 'ALL 3 DECKS',
    stratumTop: 'L+1 · ORBITAL RADAR',
    stratumCore: 'L0 · CORE DECK',
    stratumVault: 'L-1 · SUB-VAULT',
    prevNode: '‹ PREV NODE',
    faultHeal: 'BREAK & HEAL',
    nextNode: 'NEXT NODE ›',
    blueprint: 'BLUEPRINT ↘'
  },
  experience: {
    kicker: 'Experience · 2018 — 2026',
    title: '8+ years in production',
    stack: 'Stack',
    breakdown: 'ARCHITECTURE BREAKDOWN',
    openBreakdown: (company: string) => `Open the ${company} breakdown →`
  },
  toolbox: {
    find: 'Find experience by technology',
    sullyCase: 'Sully.ai — why patients heard silence when they picked up',
    yagniCase: 'YAGNI — why a review agent picked up the wrong ticket',
    label: 'Toolbox · for skimmers and screeners',
    lead: 'Every keyword in one place, for recruiters who skim and the ATS and LLMs that parse. Click a skill to see where I used it. The same list lives in',
    copy: 'COPY AS TEXT',
    usedAt: '— used at',
    clear: 'clear ×'
  },
  nca: {
    heading: 'Self-healing GR monogram',
    label: 'GR monogram grown by a neural cellular automaton.',
    labelLive: ' Press Enter or Space to take a bite out of it and watch it heal.',
    caption:
      'An 8,320-parameter neural cellular automaton, trained from scratch, running in your browser. Every pixel runs the same tiny network and only sees its neighbours.',
    captionLive: 'Damage it: drag across the letters (or Tab + Enter).',
    captionPaused: 'Paused to save your data: on a faster connection this monogram grows and heals itself.',
    bridge: 'Same idea I apply to production:',
    bridgeLink: 'systems that notice damage and repair themselves →',
    howHtml:
      'How it works: each cell holds 16 numbers, reads its 3×3 neighbourhood through Sobel filters and updates through one 128-unit hidden layer. Trained to grow from a single cell and to heal after cuts and bites, after <a class="text-link" href="https://distill.pub/2020/growing-ca/" target="_blank" rel="noopener noreferrer">Mordvintsev et al., Distill 2020 ↗</a>',
    reset: 'Reset',
    regrowing: "Couldn't heal this one — regrowing from a single cell."
  },
  vad: {
    kicker: 'BROWSER DEMO // VOICE ACTIVITY DETECTION',
    lead:
      'How quickly can a model tell when you start speaking? Say “hello” to measure how long Silero VAD v6 takes to detect speech in your browser.',
    frameLabel: 'Duration of one audio frame',
    latencyLabel: 'Time to detect speech',
    start: 'Say hello',
    privacy: 'Audio stays on your device; nothing is recorded or sent.',
    asking: 'Allow the microphone to start.',
    loading: 'Loading the model (0.5 MB):',
    calibrating: 'Measuring the room for a moment. Stay quiet…',
    listening: 'Listening. Say hello.',
    detected: 'Heard you after',
    quiet: 'No speech detected in 15 seconds. Try again closer to the mic.',
    denied: 'Microphone access was blocked. Nothing was recorded. Allow it in the site settings to try.',
    nomic: 'No microphone found.',
    unsupported: "This browser can't run the demo: it needs microphone access and AudioWorklet.",
    savedata: 'Paused to save your data: the demo downloads a 0.5 MB model. On a faster connection it runs right here.',
    error: 'Something went wrong. Nothing was recorded.',
    ms: 'ms',
    compute: 'ms of compute for that frame on this device.',
    how:
      'The timer counts audio frames from the first rise above background noise through the frame where the model detects speech, then adds processing time for that last frame. It looks back up to one second. Frame boundaries can add up to 32 ms. The estimate excludes microphone and operating system buffering.'
  },
  writing: {
    beyond: 'Beyond the CV',
    kicker: 'Writing',
    title: 'Field notes on AI, systems & leadership',
    follow: 'FOLLOW ON LINKEDIN ↗',
    filterLabel: 'Filter essays by topic',
    filterAll: 'All',
    filterAi: 'AI systems',
    filterLeadership: 'Leadership',
    filterSystems: 'Reliability',
    filterDelivery: 'Delivery',
    allPosts: (n: number) => `ALL ${n} POSTS →`,
    readBrief: 'READ BRIEF',
    readBriefLink: 'Read brief →',
    allWriting: '← All writing',
    // /writing/ in pages (src/data/writing-pages.ts)
    topicsLabel: 'Topics',
    more: 'Show more',
    pagerLabel: 'Pages',
    page: (n: number) => `Page ${n}`,
    pageTitle: (topic: string | null, n: number) =>
      `${topic ? `${topic} — ` : ''}Writing${n > 1 ? `, page ${n}` : ''} — Gleb Rosev`,
    topicDescription: (topic: string, count: number) =>
      `${count} posts by Gleb Rosev on ${topic.toLowerCase()}: field notes from building AI agents and running engineering teams.`
  },
  // The tab title while the page is hidden; the favicon wilts meanwhile (scripts/tab.ts).
  tab: {
    wait: 'I’ll wait…'
  },
  // The insiders' layer (scripts/insiders.ts): the console greeting and the ? shortcuts.
  keys: {
    hello: 'Hi, fellow engineer.',
    built: 'How this site is built:',
    hint: 'Press ? on the page for shortcuts.',
    title: 'Shortcuts',
    posts: 'next / previous post',
    source: 'this block’s source on GitHub',
    help: 'this list',
    close: 'close'
  },
  // The footer line that says how fast this page opened for this visitor (scripts/speed.ts).
  speed: {
    opened: 'This page opened for you in {s}',
    server: 'server {ms}',
    paint: 'first paint {s}',
    net: '{kb} over the network',
    cache: 'from this browser’s cache',
    instant: 'This page was restored from this browser’s memory instantly',
    s: '{n} s',
    ms: '{n} ms',
    kb: '{n} KB'
  },
  // Print (public/print.css): the one-page CV on /hire and a post's newspaper masthead.
  print: {
    experience: 'Experience',
    skills: 'Skills',
    languages: 'Languages',
    cvFoot: 'Printed from rossev.dev/hire · compiled from the same profile.ts as the PDF CV',
    masthead: 'rossev.dev · writing'
  },
  // The letter on /hire that starts itself from what this browser read (scripts/letter.ts).
  letter: {
    write: 'WRITE ME AN EMAIL',
    subject: 'From rossev.dev',
    hello: 'Hi Gleb,',
    readOne: 'I’m writing after reading {posts} on your site.',
    readMany: 'I’m writing after reading {posts} on your site.',
    and: ' and ',
    open: '“',
    close: '”',
    offer: 'I’m interested in: {offer}.',
    preview: 'The letter already starts:',
    note: 'Nothing leaves this browser until you send it.'
  },
  // "Gleb now" in the footer (scripts/now.ts): his time and the site's last commit.
  now: {
    label: 'Gleb now',
    time: '{t} in Tbilisi',
    night: '{t} in Tbilisi, probably asleep',
    commit: 'last commit {ago}:',
    justNow: 'just now'
  },
  // How the visitor came (scripts/arrival.ts): the case QR, LinkedIn, or /hire to the home page.
  arrival: {
    case: 'Looks like we just met. Here is the longer version.',
    linkedin: 'Hello from LinkedIn: here is what does not fit in a profile.',
    linkedinPost: 'From LinkedIn? Here is the full text.',
    hire: 'Start with the cases below: they show how I work.'
  },
  // What changed since the last visit (scripts/changes.ts): the card and the tag on new cards.
  changes: {
    title: 'WHILE YOU WERE AWAY',
    postOne: '{n} new post',
    postFew: '{n} new posts',
    postMany: '{n} new posts',
    postOther: '{n} new posts',
    more: '+{n} more',
    updated: 'Updated:',
    tag: 'NEW',
    close: 'Close'
  },
  // Offline (src/sw/sw.ts, scripts/offline.ts): the page for a page not stored yet, and the toast.
  offline: {
    kicker: 'Offline',
    title: 'No network right now',
    lead: 'These posts are already in this browser and open without it:',
    empty: 'Nothing here yet. Open a post while you are online, and it stays with you.',
    home: '← Home',
    toast: 'NO NETWORK: SHOWING WHAT IS SAVED'
  },
  // What the site remembers of your reading, in this browser only (scripts/reading.ts).
  reading: {
    continue: 'YOU STOPPED AT {n}% ↓',
    here: 'YOU STOPPED HERE',
    read: 'READ ✓',
    part: '{n}% READ',
    note: 'Your reading progress stays in this browser only.',
    forget: 'Forget it'
  },
  // The bar over a passage selected on a post page (scripts/quote.ts).
  quote: {
    card: 'QUOTE CARD',
    link: 'LINK TO HERE',
    copied: 'LINK TO THIS PASSAGE COPIED'
  },
  // The depth dial on a technical post: the same post in plain language or as written.
  depth: {
    label: 'WRITTEN FOR:',
    plain: 'PEOPLE',
    engineers: 'ENGINEERS'
  },
  reader: {
    costReview: 'Estimate the cost of a merged PR with me',
    reviewBenchmark: 'Review your agent’s findings with me',
    historical: 'I wrote this while working at YAGNI. My role there ended on December 11, 2026.',
    header: '// ENGINEERING NOTE BRIEF //',
    close: 'CLOSE ×',
    next: 'NEXT:',
    copyLink: 'COPY LINK',
    follow: 'Follow on LinkedIn ↗',
    cta: 'Building agents that need to work in prod? 20-min intro call →'
  },
  blueprint: {
    header: 'SYSTEM ARCHITECTURE //',
    problem: 'PROBLEM & CONSTRAINTS',
    solution: 'ARCHITECTURAL SOLUTION',
    flow: 'PRODUCTION DATA & CONTROL FLOW:',
    outcomes: 'KEY PRODUCTION OUTCOMES:'
  },
  casePage: {
    prCost: 'What 950 AI pull requests cost across eight repositories',
    pilotChecklist: 'Can a customer run the first ticket? An AI pilot checklist',
    kicker: (company: string) => `Architecture breakdown · ${company}`,
    back: (company: string) => `← ${company} in the experience timeline`
  },
  booked: {
    kicker: 'Booked',
    title: 'Booked — talk soon.',
    lead: 'A calendar invite from cal.com is on its way. Before we talk:',
    yagni: 'How I built agent workflows at YAGNI →',
    reply: 'Reply to the invite with what your team is working on — I’ll come prepared.'
  },
  technicalHiring: {
    kicker: 'Technical hiring',
    title: 'Can your Applied AI finalist handle a production incident?',
    description: 'An independent technical interview for one Applied AI finalist. See a sample report that separates unaided decisions from answers given after a prompt.',
    lead: 'Tell me which decision you’re still unsure about handing over. I’ll test it in a 60-minute interview and send a one-page report within 24 hours. You make the hiring decision.',
    action: 'Send the role and one question',
    sampleLink: 'Read a sample report',
    privacy: 'A role description and your deadline are enough to start. Please leave out names, CVs and interview recordings.',
    subject: 'Applied AI finalist review',
    body: 'Role and level\r\n\r\nWhat decision would this person own?\r\n\r\nWhat are you still unsure about?\r\n\r\nWhen do you need the report?',
    method: 'What I’ll check',
    steps: [
      [
        'Before the interview',
        'We agree on what a strong answer would demonstrate. Your team sources the finalists and schedules the interviews.'
      ],
      [
        'During the interview',
        'I give each finalist for the role the same incident, logs and follow-up prompts. I record what they establish on their own.'
      ],
      [
        'After the interview',
        'You get the evidence, what needed prompting and one question for your final conversation.'
      ]
    ],
    sample: 'Fictional example / Senior Applied AI Engineer',
    incident: 'One call, two bookings',
    task: 'A caller requested one visit. The voice agent confirmed it once. Two appointments appeared in the calendar. The finalist got the transcript, the model output and the tool log.',
    recommendation: 'Advance to the final conversation. Before handing over releases, check whether the finalist can set a stop condition without prompting.',
    observations: [
      [
        'Diagnosis',
        'Independent',
        'Matched one model request to two writes. The first succeeded after the client timed out. The retry used a new request ID.'
      ],
      [
        'Safe retries',
        'Independent',
        'Proposed a stable key for each confirmed booking, enforced by the calendar service. Checked for an existing booking before retrying.'
      ],
      [
        'Regression test',
        'Independent',
        'Compared the final calendar state with the caller’s intent. Included an interrupted call, a timeout and a deliberate request for two visits.'
      ],
      [
        'Release decision',
        'After a prompt',
        'Suggested a limited rollout. Only when asked what would halt it did the finalist name a confirmed duplicate as the trigger and identify who would disable writes.'
      ]
    ],
    follow: 'Ask in the final round',
    question: 'Walk me through a release you personally stopped. Which signal changed your mind, who took action, and what had to be true before you resumed?',
    limit: 'This exercise leaves past ownership, implementation quality and leadership across teams unverified. I use a different scenario in live interviews.',
    basis: 'I led the search and interviews for an AI backend hire at Kingpin, worked on healthcare voice agents at Sully.ai and evaluated code review models at YAGNI.',
    approach: 'How I design interviews',
    link: 'Get an independent technical interview for your finalist'
  },
  kingpinDecision: {
    title: 'What should a customer spend a credit on?',
    text: 'Sales demos surfaced objections to the price. I estimated how much it cost us to source a company record and an individual contact. I proposed focusing on the mid-tier plan. The CEO and I agreed to charge credits separately for companies and contacts.'
  },
  advisory: {
    title: 'AI evaluation and reliability',
    description: 'Compare two agent releases on the same tasks, investigate a voice or code review failure, or get an independent technical diagnosis from Gleb Rosev.',
    intro: 'When an agent fails, what should you change first? I help your engineers reproduce the failure, choose a fix and check it before release.',
    guide: 'How to debug silence after pickup',
    voiceAction: 'Plan a debugging session for one call failure',
    evidence: 'Engineering case studies',
    decision: 'Should we ship this version?',
    isolate: 'How can we isolate one failure?',
    priority: 'Which fix should we try first?',
    comparison: 'Agent evaluation your team can repeat',
    session: 'Debugging plan within 24 hours',
    report: 'Diagnostic report within 48 hours',
    quote: 'Custom quote',
    hiring: 'Assessing an Applied AI finalist? See a sample interview report',
    evaluation: {
      nav: 'Agent evaluation',
      title: 'Which version should you ship?',
      label: 'One workflow · Two versions · A test your team can rerun',
      lead: 'Bring a real task and a proposed change. We’ll define the failure that would block a release before we score either version.',
      subject: 'Agent evaluation pilot',
      body: 'Which release decision are you making?\r\n\r\nWhat changes between versions?\r\n\r\nWhich failure would stop the release?\r\n\r\nWhat examples can your team run?',
      action: 'Discuss a pilot',
      scope: 'Start with a description, without customer data. I quote the work separately from model usage and expert review costs.',
      deliverable: 'What you get',
      result: 'Your team runs both versions on identical inputs. I verify which model ran, have reviewers score the outputs without version labels and investigate disagreements.',
      handoff: 'Your team can repeat the decision on the next release. I leave you the test cases, scoring guide, recommendation and cost per run.',
      example: 'Sample report / Fictional data',
      caption: 'More bugs found, one blocker missed',
      rule: 'Ten pull requests, each with one known defect. To ship, the reviewer must catch all four critical defects.',
      columns: [
        'Version',
        'All bugs',
        'Critical'
      ],
      versions: [
        'Current',
        'Proposed'
      ],
      outcome: 'Keep the current reviewer.',
      why: 'A checkout request timed out after the order was saved. Retrying created another order. Only the current reviewer flagged the duplicate.',
      report: 'How to retest and what it costs',
      retest: 'Add two patches with different retry logic. Check that the proposed version flags both duplicates and still catches the original four blockers.',
      cost: 'In this example, repeating the comparison takes one hour of expert review and $8 in model usage. Ten selected cases are too few to rank the models in general.'
    },
    voiceProof: 'Sully.ai · Traced a 15-second silence to a greeting that played before pickup',
    reviewProof: 'YAGNI · My benchmark of eight code review models exposed a bug in my own parser',
    reply: 'I’ll reply within one business day. I work from Tbilisi (UTC+4).',
    sendEmail: 'Use email instead',
    storage: 'I save your email, answers, entry page and traffic source in a private Google Workspace to reply and see how you found me.',
    requestTitle: 'Tell me about the issue',
    address: 'Your work email',
    optional: 'optional',
    send: 'Send request',
    pending: 'Sending…',
    success: 'Request received. I’ll reply to your email within one business day.',
    failure: 'I couldn’t confirm delivery. Your text is still here. Try again or send it by email.',
    copy: 'Copy request',
    copied: 'Request copied',
    copyFail: 'Select the text below and copy it into your email.',
    record: 'Example action plan',
    checks: ['Test', 'Pass criteria'],
    formats: 'Choose a format',
    call: {
      title: 'Technical Debugging Session',
      label: '60-minute working session · One technical problem · Written action plan',
      scope: 'Is the first word missing because the voice agent spoke too soon or because audio arrived late? Bring one symptom like this. Together we’ll design a test that tells the two causes apart.',
      result: 'Within 24 hours I’ll send a one-page plan with a test your team can rerun and a next step for each possible result.',
      action: 'Submit your problem',
      start: 'I’ll assess the issue for free. We’ll agree on the outcome in writing before you pay.',
      body: 'What is happening?\r\n\r\nWhat did you expect to happen?\r\n\r\nWhat have you already tried?\r\n\r\nWhat outcome would make this session valuable?\r\n\r\nWhat technical evidence is available?',
      time: 'Up to 15 minutes of preparation, 60 minutes together on Google Meet and a written plan. Up to 90 minutes in total.',
      before: 'Before the session',
      steps: [
        'Describe the issue, what you’ve tried and what evidence is available. We’ll decide what to redact and share. I’ll check the fit for free and tell you upfront if it needs a deeper investigation.',
        'We’ll agree in writing on one measurable technical outcome and the criteria for success. Only then will I send a private link to book and pay. I confirm each booking manually.'
      ],
      during: 'During the session',
      work: [
        'Walk through your architecture, traces, logs or code.',
        'Test assumptions and rule out unlikely causes.',
        'Compare potential fixes and engineering trade-offs.',
        'Design an experiment to verify the proposed change.'
      ],
      plan: 'What you receive',
      items: [
        'Key findings and the evidence behind them',
        'Root-cause hypotheses in priority order',
        'Recommended technical changes',
        'Verification steps and success criteria',
        'Risks and possible regressions'
      ],
      guarantee: 'Outcome guarantee',
      refund: 'If we miss the outcome agreed in writing before payment, you’ll receive a full refund of $300.',
      limit: 'For example, we could agree on a test that distinguishes a late audio response from a greeting played too early. The plan must name the events to compare, the expected order and the next step for each result.',
      cancellation: 'The guarantee covers only the agreed outcome of the $300 session. Finding the root cause or fixing a bug may take further work. Your team owns implementation and deployment. Booking cancellations follow a separate policy.'
    },
    example: 'See an example deliverable',
    voice: {
      title: 'Voice AI · Silence after pickup',
      source: 'An illustrative plan based on a production incident I investigated at Sully.ai. This was not a paid session. The checks below show how a team could verify the fix.',
      entries: [
        ['Reported issue', 'Patients heard up to 15 seconds of silence after answering an outbound call.'],
        ['Evidence', 'Playback began while the phone was still ringing. A patient who picked up late missed the greeting.'],
        ['Ranked hypotheses', '1. Playback starts before answer. Check event order first. 2. Speech synthesis or the language model is slow. Check generation time if playback starts late.'],
        ['Root cause', 'When the agent started before the SIP participant joined the LiveKit room, it skipped the check for a confirmed answer.'],
        ['Recommended change', 'Wait for a confirmed answer. Play the greeting once per call and ignore duplicate answer events.'],
        ['Risks', 'A missing answer event could leave the agent waiting. Flag that state and cancel pending playback on hangup.']
      ],
      tests: [
        ['Answer immediately, then repeat with delayed pickup', 'Compare answer and playback timestamps. The complete greeting plays once, after pickup, at every delay.'],
        ['Repeat the answer event', 'The greeting does not restart.'],
        ['Hang up while ringing', 'No audio plays and no greeting remains queued.']
      ],
      outcome: 'Historical production outcome',
      metric: 'of silence caused by the missed greeting',
      link: 'Read the Sully.ai case study'
    },
    review: {
      title: 'AI code review · Missing reviews',
      source: 'An illustrative plan based on my YAGNI benchmark of eight models on five merged PRs. The measured results come from that research.',
      entries: [
        ['Reported issue', 'The pipeline discarded reviews as parse failures, distorting model comparisons.'],
        ['Evidence', 'Opus returned valid JSON after prose containing { db }. Sonnet was asked to call tools during a tool-free pass. One earlier Sonnet response was not retained.'],
        ['Ranked hypotheses', '1. The parser selects the wrong braces. Replay a saved response. 2. The prompt requires unavailable tools. Compare runs with and without those instructions.'],
        ['Recommended change', 'Check the entire response and alternative JSON boundaries before trying the last fenced block. State explicitly when tools are unavailable.'],
        ['Risks', 'An example JSON block can be mistaken for the final review. Track parse failures separately from precision and recall.'],
        ['Replay', 'Keep the model fixed and repeat the same five PRs three times. Inspect failures against the original response.']
      ],
      tests: [
        ['Prose with braces before a valid review', 'The parser returns the review.'],
        ['Example in a code block, real answer below', 'Only the final answer is scored.'],
        ['Run without tools', 'The reviewer can return a complete review without requesting a tool.']
      ],
      outcome: 'Measured in the benchmark',
      metric: 'Failed reviews fell from 3/15 to 0/15 for Opus and from 2/15 to 0/15 for Sonnet. These counts do not measure review accuracy.',
      link: 'Read the benchmark'
    },
    diagnostics: {
      title: 'Technical Diagnostics',
      label: 'Independent investigation · One failure mode · Up to six hours total',
      scope: 'I investigate one failure using up to three redacted call traces or one stage of an engineering workflow, such as model routing, review parsing or evaluation.',
      start: 'Before we start, we’ll agree in writing on the question, available evidence, scope and payment terms. The six hours cover analysis, a 60-minute team meeting and the report.',
      result: 'Within 48 hours of the meeting, I’ll send a report showing which change to try first, how to measure the effect and what could still go wrong. Implementation is scoped separately.',
      plan: 'Investigation report',
      items: [
        'Evidence for and against each likely cause',
        'Findings, open questions and limits of the data',
        'Prioritized recommendations and engineering trade-offs',
        'A baseline from the available evidence and regression checks your team can repeat'
      ],
      action: 'Request a technical investigation',
      body: 'What should I investigate?\r\n\r\nHow often does it happen?\r\n\r\nWho is affected and how?\r\n\r\nWhich redacted traces or workflow details can you share?'
    },
    free: 'Free 20-minute introduction',
    fit: 'We can get to know each other, discuss working together and check whether my experience fits your problem. This call excludes technical investigation.',
    book: 'Book a 20-minute introduction',
    privacy: 'Describe the evidence only. Leave out personal data, recordings, credentials, source code and raw logs.',
    related: 'Related work',
    codingProof: 'Agent workflows at YAGNI',
    cost: 'Cost analysis of 950 PRs',
    voiceLink: 'Get help tracing a voice agent failure',
    codingLink: 'Investigate your coding workflow'
  },
  hire: {
    home: '← Home',
    title: 'Interested in hiring me?',
    cta: 'Book a 30-minute interview ↗',
    format: 'Free · Google Meet',
    email: 'Email me',
    other: 'Other ways to work together',
    ctaLead: 'Select a topic above to start an email about a consultation, a research project or a talk.',
    qrCaption: 'On a laptop? Scan with your phone to save my contact or book from there.',
    qrLabel: 'QR code: rossev.dev/c, my contact card'
  },
  // /404.html: one page for every locale, the script shows the visitor's language
  notFound: {
    pageTitle: '404 — Gleb Rosev',
    kicker: '404 · red test',
    title: 'This page is still a failing test',
    lead: 'On this site every feature starts as a test that fails, then an agent writes the code that makes it pass. This page never got its agent.',
    healCaption: 'The link is broken. The logo heals itself: a neural cellular automaton, running in your browser. Break it some more.',
    healLabel: 'GR monogram grown by a neural cellular automaton. Press Enter or Space to take a bite out of it.',
    home: '← Home',
    hire: 'Work with me',
    writing: 'Writing',
    built: 'How this site was built'
  },
  // /c: the card behind the QR code on the phone case
  card: {
    title: 'Gleb Rosev — contact card',
    role: 'AI engineer working on production agents, evaluation and reliability.',
    book: 'Book a 20-min introduction',
    save: 'Save contact',
    saveHint: 'Adds my name, phone and email to your contacts (vCard).',
    email: 'Email',
    phone: 'Phone',
    hire: 'Ways to work together →',
    site: 'Full site →'
  },
  build: {
    home: '← Home',
    kicker: 'Receipts',
    title: 'How this site was built',
    lead: 'Agents wrote the code, I did the planning. That is easy to say, so here are the receipts: every merged PR of this site except data refreshes and bot PRs, with the test committed red before the code (a card without one says why, or that the reason is still to come), what was caught before merge, and what I decided.',
    scopeHtml: (homeHref: string) =>
      `These examples come from the public repository for <a class="text-link" href="${homeHref}">rossev.dev</a>. Follow a PR to inspect the tests and the decisions behind it.`,
    loopTitle: 'How the loop runs now',
    loopFraming: 'Framing',
    loopFramingNote: 'the job to be done, with me',
    loopRed: 'Red test',
    loopRedNote: 'committed first, failing',
    loopWriter: 'Writer agent',
    loopWriterNote: 'an independent agent makes it pass',
    loopJudge: 'Judge',
    loopJudgeNote: 'independent LLM passes on the diff',
    loopFix: 'Fix',
    loopFixNote: 'then browser and perf checks',
    loopMerge: 'Merge',
    loopMergeNote: 'by me, the human',
    loopNote:
      'Judge and fix repeat until every confirmed finding is fixed. Highlighted steps are mine. The loop grew over these PRs: a card mentions a review only where its PR says one ran.',
    statPrs: 'Merged PRs',
    statRedFirst: 'Red test first',
    statFindings: 'Findings highlighted',
    statCommits: 'Commits, no merges',
    prsTitle: 'Every PR, newest first',
    // Pages 2+ of the PR list (src/data/build-pages.ts).
    pageTitle: (n: number) => `Every PR, page ${n} — How this site was built — Gleb Rosev`,
    pageHeading: (n: number) => `Every PR · page ${n}`,
    pageDescription: (n: number, total: number) => `Page ${n} of the ${total} merged pull requests behind rossev.dev: the red test, what review caught and what I decided for each.`,
    backToStory: '← How this site was built',
    more: 'Show more PRs',
    pagerLabel: 'Pages',
    page: (n: number) => `Page ${n}`,
    merged: 'merged',
    forVisitors: 'For visitors',
    redGreen: 'Red → green',
    redTest: 'Red test',
    noRedTest: 'No red test first — reason still to come',
    pending: 'My notes on this PR are still to come: for now the card shows only what git and GitHub record.',
    review: 'Review',
    caught: 'Caught before merge',
    decided: 'What I decided',
    onGithub: (n: number) => `PR #${n} on GitHub ↗`,
    files: 'files',
    commits: 'commits',
    ctaLead: 'If you build with agents and want a loop like this on your repo, happy to talk it through.',
    cta: 'BOOK A 20-MIN INTRO ↗'
  }
} as const;
