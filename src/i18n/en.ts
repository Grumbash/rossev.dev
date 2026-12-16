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
    hireTitle: 'Work with Gleb Rosev — Engineering and research',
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
    hire: 'Work with me',
    // The theme button names the mode it is in; AUTO follows the system (scripts/theme.ts).
    themeAuto: 'THEME: AUTO',
    themeLight: 'THEME: LIGHT',
    themeDark: 'THEME: DARK',
    themeTitle: 'Theme: auto (as your system), light or dark',
    bookCall: 'BOOK A CALL ↗',
    // Label of a link to this language, in this language (the switch on every other locale's pages).
    readIn: 'Read in English',
    current: 'Current language: English'
  },
  footer: {
    kicker: 'Contact',
    title: 'Let’s talk',
    lead: 'Always happy to connect with founders, engineering leaders, and builders working on production AI agents and distributed systems.',
    bookCall: 'BOOK A 30-MIN CALL ↗',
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
    advisory: 'Paid technical consultations',
    firstName: 'GLEB',
    lastName: 'ROSEV',
    bookIntro: '30-MIN INTRO CALL ↗',
    viewCv: 'VIEW CV ↗',
    viewCvLabel: 'View CV (PDF, opens in a new tab)',
    ctaNote: 'On a free intro call, we can discuss a role or how your team evaluates agents.',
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
    kicker: 'TRY IT // VOICE ACTIVITY DETECTION',
    lead:
      'At Sully the agent greeted callers while the line was still ringing, so they picked up to ~15 s of silence. The fix: wait until the person speaks, then greet. Here is that building block, running in your browser: Silero VAD v6, a 0.5 MB model that hears speech in 32 ms frames.',
    beforeValue: '~15 s',
    before: 'Sully, before the fix: dead air at pickup',
    afterLabel: 'This model, on your device: time to notice your voice',
    start: 'Say hello',
    privacy: 'Audio stays on your device; nothing is recorded or sent.',
    asking: 'Allow the microphone to start.',
    loading: 'Loading the model (0.5 MB):',
    calibrating: 'Measuring the room for a moment. Stay quiet…',
    listening: 'Listening. Say hello.',
    detected: 'Heard you after',
    quiet: "Didn't hear anything for 15 s: about as long as a Sully caller waited. Try again closer to the mic.",
    denied: 'Microphone access was blocked. Nothing was recorded. Allow it in the site settings to try.',
    nomic: 'No microphone found.',
    unsupported: "This browser can't run the demo: it needs microphone access and AudioWorklet.",
    savedata: 'Paused to save your data: the demo downloads a 0.5 MB model. On a faster connection it runs right here.',
    error: 'Something went wrong. Nothing was recorded.',
    ms: 'ms',
    compute: 'ms of compute for that frame on this device.',
    how:
      'Measured from the 32 ms frame where your voice rose above the room to the model’s decision, plus the compute time. Your voice can start anywhere in that first frame, so it may read up to 32 ms high; the look-back stops at about a second. Mic and OS buffering before the page gets the audio are not counted. At Sully the win was not a faster model but the agent waiting for a voice instead of a ringing line.'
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
    cta: 'Building agents that need to work in prod? 30-min intro call →'
  },
  blueprint: {
    header: 'SYSTEM ARCHITECTURE //',
    problem: 'PROBLEM & CONSTRAINTS',
    solution: 'ARCHITECTURAL SOLUTION',
    flow: 'PRODUCTION DATA & CONTROL FLOW:',
    outcomes: 'KEY PRODUCTION OUTCOMES:'
  },
  casePage: {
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
  advisory: {
    title: 'Technical advisory',
    description: 'Work with Gleb Rosev on a production voice issue or a coding agent workflow. Compare a live consultation with a written diagnostic review.',
    intro: 'I help teams find out why a voice agent goes silent, why a review bot adds work, or where the cost of a pull request comes from.',
    sample: 'Sully.ai / Voice AI',
    metric: 'Silence after pickup',
    finding: 'The agent played its greeting while the phone was still ringing.',
    sampleLink: 'See how I traced it',
    formats: 'Ways to work together',
    call: {
      title: 'Expert Call',
      label: '60 minutes · Live',
      scope: 'Bring one issue and share your screen. We’ll walk through a trace, a PR or an architecture decision together.',
      result: 'We’ll agree on what to test next and how to tell if it worked.',
      action: 'Request a call by email',
      body: 'Hi Gleb,\r\n\r\nWhat we expected: \r\nWhat happened instead: \r\nWhat we tried: \r\nMy time zone and availability: '
    },
    diagnostics: {
      title: 'Technical Diagnostics',
      label: 'Analysis + 60-minute call',
      scope: 'I review up to three redacted call traces or one coding workflow, then walk your team through the findings. One issue, up to six hours of my time in total.',
      result: 'Within 48 hours of our call, you get a written report with evidence, likely causes in order of priority and a test to verify the fix.',
      action: 'Request diagnostics by email',
      body: 'Hi Gleb,\r\n\r\nThe issue we want to investigate: \r\nHow often it happens: \r\nImpact on customers or reviewers: \r\nTypes of redacted evidence available: '
    },
    process: 'A short description is enough. I’ll confirm the scope and timing by email. Your team implements the changes.',
    privacy: 'Keep customer data, recordings and credentials out of the first email.',
    examples: 'Problems I work on',
    voice: 'Production voice AI',
    voiceDetail: 'For delays, cut-off greetings or interruptions, I compare the call events with what the caller actually heard. That helps isolate a timing issue before you change models or providers.',
    coding: 'Coding agents',
    codingDetail: 'For slow reviews or rising model bills, I follow a change from ticket to merge and separate model spend, retries and time spent checking the agent’s suggestions.',
    voiceProof: 'Voice AI at Sully',
    codingProof: 'Agent workflows at YAGNI',
    benchmark: '8 review models on 5 PRs',
    cost: 'Cost analysis of 950 PRs',
    voiceLink: 'Get help tracing a voice agent failure',
    codingLink: 'Get a review of your coding workflow'
  },
  hire: {
    home: '← Home',
    kicker: 'Work with me',
    title: 'Engineering and research',
    lead: 'I work on production AI systems and study what changes when teams delegate part of their work to agents.',
    cta: 'BOOK A 30-MIN CALL ↗',
    ctaLead: 'For hiring, research or speaking, book a free introduction or send me a note.',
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
    book: 'Book a 30-min call',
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
    cta: 'BOOK A 30-MIN CALL ↗'
  }
} as const;
