/* ================================================
   PROJECTS: data + cards + detail window
   Single source of truth. To add a project, add one object to PROJECTS.
   Loaded BEFORE script.js / motion.js so the cards exist when their
   hover, tilt and reveal effects are attached.
   ================================================ */
(function () {
  'use strict';

  var PROJECTS = [
    {
      id: 'urdu-chunker',
      title: 'Urdu RAG Chunker',
      cat: 'AI / RAG',
      icon: 'fa-file-alt',
      tone: 1,
      year: '2026',
      type: 'Work project',
      role: 'Designed and built alone',
      status: 'Delivered, in use',
      tagline: 'Claude splits Urdu religious texts into meaningful chunks for a RAG app.',
      problem: 'Fixed-size chunking cuts Urdu religious texts mid-ruling or mid-story, so a RAG app retrieves fragments that make no sense on their own.',
      built: 'A chunking pipeline where Claude, working as a cowork agent, reads each book page by page and decides the chunk boundaries itself. I wrote the segmentation rules and a small resume-safe Python runner. The runner never decides anything. It only moves text in and out of files and checks what Claude returns.',
      features: [
        'Chunks follow meaning: a complete masla, a question with its answer, a hadees with its explanation, or a whole story',
        'Target of 150 to 400 words, a hard limit of 600, and never a cut in the middle of a sentence',
        'Headings stay with the chunk they introduce. Poetry, Arabic quotes with their translation, and Q&A pairs stay together',
        'Passages that run across page breaks are carried forward, so a page break is never a boundary by itself',
        'Contents pages, title pages, adverts and publisher notes are tagged as garbage, so they never reach the index',
        'Resumes after a dropped session from a small state file, with the batch size set by an environment variable'
      ],
      flow: [
        ['PAGES', 'Book pages as JSON, one or a few per turn'],
        ['SEGMENT', 'Claude applies the rules and returns boundaries', 'core'],
        ['VERIFY', 'Python finds each snippet in the source by exact match'],
        ['CHUNKS', 'Append-only log, then a final output.json', 'store']
      ],
      highlight: {
        h: 'Claude never retypes the text',
        p: 'For each chunk Claude returns only the page range, a topic and a short verbatim snippet from the start and the end. The runner locates those snippets in the original by exact string match. If one does not match, nothing is written and the turn is retried, so a misquoted word cannot slip into the corpus. The runbook is also honest about scale: for thousands of pages this agent loop is the wrong tool, and the same rules are better run through the API with parallel workers.'
      },
      metrics: {
        title: 'Results from my own testing',
        head: ['Measure', 'Result'],
        rows: [
          ['Test corpus', '100 Urdu books, 1,000 fatawa, 1 para of Tafseer, 500 ahadees'],
          ['Chunk quality', '98% well-formed, semantically meaningful chunks'],
          ['RAG accuracy', '70% to 85% overall after switching to these chunks']
        ],
        note: 'Reported from my own test runs. These figures are not stored in the repo.'
      },
      stack: {
        'AI': ['Claude (cowork agent)', 'Prompted segmentation rules'],
        'Pipeline': ['Python 3', 'JSON and JSONL state files'],
        'Language': ['Urdu', 'Arabic quotations']
      }
    },

    {
      id: 'aegiss',
      title: 'AEGiSS',
      cat: 'AI / Computer Vision',
      icon: 'fa-shield-alt',
      tone: 3,
      year: '2025',
      type: 'Final-year project',
      role: 'Designed and built end to end',
      status: 'Completed',
      tagline: 'Real-time crowd, fire and weapon detection on live and uploaded video.',
      problem: 'Spotting crowds, fire and weapons on camera feeds normally needs a person watching every stream.',
      built: 'A surveillance platform that analyses uploaded videos and live webcam feeds with a YOLO detection model, and pushes alerts to a real-time dashboard. I trained three detectors separately (crowd, fire and smoke, handguns) on roughly 20,000 images in total, then merged them into one model that runs in the app.',
      features: [
        'Upload analysis in background threads, so the UI never blocks',
        'Live webcam analysis streamed to the browser as MJPEG through OpenCV',
        'Separate confidence thresholds: 75% on uploads, 85% on live feeds',
        'Alerts pushed over WebSockets (Django Channels) to a live dashboard',
        'Every detection stored in SQLite for later review'
      ],
      flow: [
        ['INPUT', 'Uploaded video or live webcam feed'],
        ['DETECT', 'One merged YOLO model: crowd, fire and smoke, handgun', 'core'],
        ['STREAM', 'Django Channels (ASGI) over WebSockets'],
        ['ALERT', 'Dashboard notifications, stored in SQLite']
      ],
      highlight: {
        h: 'Honest results, including the weak spots',
        p: 'Fire and crowd detection performed well. Handgun detection was the weakest class, catching about 81% of guns. The fire model also raised false alarms on background scenes, which the project report flagged as the next thing to fix with more negative samples.'
      },
      metrics: {
        title: 'Per-class results (project report)',
        head: ['Class', 'Accuracy', 'Precision', 'Inference'],
        rows: [
          ['Fire', '98.04%', '98.51%', '26.9 ms'],
          ['Mob gathering', '93.80%', '99.24%', '29.1 ms'],
          ['Handgun', '70.65%', '80.68%', '28.4 ms']
        ],
        note: 'Each detector trained for 100 epochs. Dataset: about 20k images in total.'
      },
      stack: {
        'AI / Vision': ['YOLO (Ultralytics)', 'OpenCV'],
        'Backend': ['Django', 'Django Channels (ASGI)', 'SQLite'],
        'Frontend': ['Bootstrap 5', 'WebSockets']
      }
    },

    {
      id: 'eventbridge',
      title: 'EventBridge AI',
      cat: 'AI / Platform',
      icon: 'fa-network-wired',
      tone: 2,
      year: '2025 to 2026',
      type: 'Co-founded product',
      role: 'Co-founder, system architect and AI engineer',
      status: 'Launched, then shelved (funding)',
      tagline: 'One place for a city\'s community events, with AI-powered discovery.',
      problem: 'Community-led events across a city are scattered, so communities struggle to run them and people struggle to find the right ones.',
      built: 'A platform where communities such as IEEE, GDSC and ACM manage the full event lifecycle, and users get an AI-powered feed. I led the product and architecture, and built the AI engine and most of the platform. My co-founder worked on the web interface and testing. We launched it, then had to shelve it because of funding.',
      features: [
        'Three kinds of account (users, communities, admins) with separate guards',
        'Event lifecycle for communities: create, publish, attendance, feedback',
        'Semantic search on vector embeddings instead of keyword matching',
        'Personalised recommendations, recomputed on a schedule from user activity',
        'Follower notifications and an admin panel for approvals and moderation'
      ],
      flow: [
        ['EVENTS', 'Communities publish events (Laravel + MySQL)'],
        ['EMBED', 'Django AI service creates OpenAI embeddings'],
        ['VECTOR STORE', 'Qdrant powers semantic search', 'store'],
        ['FEED', 'Ranked results, recommendations and notifications']
      ],
      highlight: {
        h: 'Keeping the AI service separate',
        p: 'Search and recommendations run in a separate Django service called over an authenticated HTTP API. Indexing runs as queued jobs with retries, so a slow or unavailable AI service never breaks event creation on the main app.'
      },
      stack: {
        'Web app': ['Laravel 12', 'Blade', 'MySQL'],
        'AI service': ['Python', 'Django', 'OpenAI embeddings', 'LangChain', 'Qdrant'],
        'Hosting': ['cPanel (GoDaddy)', 'Cron jobs', 'Database queue']
      }
    },

    {
      id: 'snipeitnow',
      title: 'SnipeItNow',
      cat: 'PropTech / SaaS',
      icon: 'fa-crosshairs',
      tone: 6,
      year: '2025 to 2026',
      type: 'Client project',
      role: 'Built alone, end to end',
      status: 'Delivered',
      tagline: 'AI-assisted Dubai property discovery that surfaces undervalued listings.',
      problem: 'Finding underpriced property in a large market means comparing hundreds of listings by hand.',
      built: 'A subscription platform that pulls live listings from the Bayut API, scores each one for undervaluation against its community average, and uses OpenAI to write a pros and cons analysis on every property page.',
      features: [
        'Undervaluation score from price per square foot against the community average',
        'Deal score normalised to a simple 1 to 10 scale',
        'OpenAI-generated pros and cons for each property',
        'Favourites, plus Free and Pro plans with monthly and yearly billing',
        'Stripe subscriptions through Laravel Cashier, including plan swaps and cancellation'
      ],
      flow: [
        ['FETCH', 'Live listings from the Bayut API'],
        ['SCORE', 'Price per sqft against community average', 'core'],
        ['ANALYSE', 'OpenAI pros and cons per property'],
        ['SUBSCRIBE', 'Free and Pro tiers through Stripe']
      ],
      stack: {
        'Backend': ['Laravel 12', 'MySQL', 'Queues'],
        'Frontend': ['Blade', 'Tailwind CSS', 'Alpine.js', 'Vite'],
        'Integrations': ['Bayut API (RapidAPI)', 'OpenAI API', 'Stripe + Cashier']
      }
    },

    {
      id: 'horizon',
      title: 'Horizon',
      cat: 'FinTech / Mobile',
      icon: 'fa-coins',
      tone: 4,
      year: '2026',
      type: 'Client project',
      role: 'Led the project and built the backend; a Flutter developer built the app with me',
      status: 'Delivered, live in public use',
      tagline: 'A personal-finance app that forecasts your balance up to ten years ahead.',
      problem: 'Budgeting apps show where money went. People planning a big change, such as a move or a house, need to see where their balance is heading.',
      built: 'A Flutter app for Android and iOS on a Python backend with PostgreSQL. Users set a balance and recurring income and expenses, and the app projects their cash forward month by month. They can then create what-if plans and compare them with their base plan. I led the project, designed the architecture and built the whole backend and database. The app was built with a Flutter developer, and I worked on its structure, fixes and API integration.',
      features: [
        'Forecasts up to 10 years, with income, expenses and net flow broken down by month',
        'What-if plans that inherit the base plan, then override, remove or add transactions',
        'Side-by-side plan comparison, with a list of what is driving the difference',
        'Recurring items on any schedule, including custom ones such as every 4 months',
        'English and Arabic, with full right-to-left layout',
        'Free and Pro plans, CSV data export, profile photo and account deletion'
      ],
      flow: [
        ['APP', 'Flutter on Android and iOS (Riverpod, Dio)'],
        ['API', 'FastAPI over HTTPS, JWT access and refresh tokens'],
        ['ENGINE', 'Pure forecast and compare code, no framework imports', 'core'],
        ['DATABASE', 'PostgreSQL, schema managed by Alembic migrations', 'store']
      ],
      highlight: {
        h: 'Keeping the forecast maths pure',
        p: 'The forecast engine takes plain values and returns plain values, with no database or web framework code inside it, so it can be tested on its own. Monthly items always count from the original start date. A bill on the 31st lands on the last day of shorter months and then goes back to the 31st, instead of drifting to the 28th for good.'
      },
      stack: {
        'Mobile': ['Flutter', 'Dart', 'Riverpod', 'Dio', 'GoRouter'],
        'Backend': ['Python', 'FastAPI', 'SQLAlchemy 2', 'Alembic', 'Argon2'],
        'Database': ['PostgreSQL'],
        'Hosting': ['DigitalOcean droplet', 'Managed Postgres', 'Nginx', 'systemd']
      }
    },

    {
      id: 'speechpro',
      title: 'Speech Pro',
      cat: 'HealthTech',
      icon: 'fa-comments',
      tone: 4,
      year: '2025',
      type: 'Client project',
      role: 'Built alone, end to end',
      status: 'Delivered, with doctors onboarded',
      tagline: 'Guided speech therapy: speak an exercise, get instant feedback, move on.',
      problem: 'Speech therapy practice needs structure and quick feedback between sessions with a therapist.',
      built: 'A therapy platform where patients enrol in programmes made of sequential exercises. They listen to a prompt, speak it, and are scored on how closely they match the expected text. Passing unlocks the next exercise. Built from the client\'s idea and data, for therapy practices.',
      features: [
        'Sequential exercises that unlock one at a time, with full programme completion',
        'Spoken answers captured in the browser and compared to the expected text (85% match to pass)',
        'Exercise audio generated by admins with Google Cloud TTS and ElevenLabs',
        'Doctor directory with appointment booking',
        'Separate login areas for patients and admins, plus a contact inbox'
      ],
      flow: [
        ['PROMPT', 'Pre-generated audio (Google Cloud TTS, ElevenLabs)'],
        ['SPEAK', 'Browser speech recognition turns speech into text'],
        ['SCORE', 'Server compares to the expected text, 85% to pass', 'core'],
        ['PROGRESS', 'Next exercise unlocks; programme completes']
      ],
      highlight: {
        h: 'Where the speech work happens',
        p: 'Recognition runs in the browser through the Web Speech API, so no audio has to be uploaded or transcribed server-side. The server only receives text and does the scoring. Prompt audio is generated once by admins and stored, which keeps the patient experience fast.'
      },
      stack: {
        'Backend': ['Laravel 12', 'MySQL', 'Queues'],
        'Frontend': ['Blade', 'Tailwind CSS', 'Web Speech API'],
        'Voice': ['Google Cloud Text-to-Speech', 'ElevenLabs']
      }
    },

    {
      id: 'neohouse',
      title: 'NeoHouse',
      cat: 'Enterprise / Real Estate',
      icon: 'fa-home',
      tone: 2,
      year: '2025 to present',
      type: 'Client project',
      role: 'Built alone, from research to maintenance',
      status: 'In production, actively maintained',
      tagline: 'Internal property management platform that covers a property\'s whole lifecycle.',
      problem: 'A property portfolio spreads across ownership records, tenants, payments and expenses, usually in separate spreadsheets.',
      built: 'An internal platform that brings it together: ownership and valuation tracking, tenant rentals with payment schedules, running fees, repair and maintenance expenses, documents, and management firms and agents. I handled everything from requirements to deployment, and I still maintain it.',
      features: [
        'About 35 data models covering properties, tenants, rentals and fees',
        'Rent payment schedules and recurring payments',
        'Running fees: body corporate, council rates, insurance, service charges, mortgage',
        'Repair and maintenance expense tracking and document management',
        'Management firm and agent assignment per property',
        'Configurable lookup tables for types, periods and payment methods'
      ],
      flow: [
        ['PROPERTY', 'Ownership records and valuation tracking'],
        ['TENANCY', 'Tenants, rentals and payment schedules', 'core'],
        ['COSTS', 'Running fees, repairs and maintenance expenses'],
        ['RECORDS', 'Documents, firms and agents per property']
      ],
      highlight: {
        h: 'Built to be maintained',
        p: 'The project has run for over a year with continuous changes. Strict naming conventions, audit columns on every table and a single documented architecture keep new features quick to add without breaking existing workflows.'
      },
      stack: {
        'Backend': ['Laravel 12', 'MySQL', 'Laravel Breeze'],
        'Frontend': ['Blade', 'Tailwind CSS', 'Alpine.js', 'Bootstrap 5', 'Vite']
      }
    },

    {
      id: 'viotrack',
      title: 'VioTrack NYC',
      cat: 'GovTech / Automation',
      icon: 'fa-file-alt',
      tone: 5,
      year: '2025 to 2026',
      type: 'Client project',
      role: 'Built alone, end to end',
      status: 'Delivered, ran in production',
      tagline: 'Automated NYC building violation handling, from data fetch to physical mail.',
      problem: 'Tracking building violations across city data sources, and notifying property owners by post, is slow and manual.',
      built: 'An automated pipeline that fetches violation records from external APIs, verifies and enriches addresses and owners, generates PDF notices, and submits mail jobs through Click2Mail on a schedule. An admin dashboard manages users, roles and the pipeline.',
      features: [
        'Scheduled commands for fetch, address verification, job creation, submission and status checks',
        'Owner and building identifier enrichment from NYC PLUTO data',
        'PDF notice generation, batched into print-ready mail jobs',
        'Role-based access control for admin users',
        'Large record tables with server-side search and sorting'
      ],
      flow: [
        ['FETCH', 'Weekly pull from violation APIs'],
        ['VERIFY', 'Address validation and owner enrichment'],
        ['GENERATE', 'PDF notices, batched into mail jobs', 'core'],
        ['MAIL', 'Click2Mail submission and status polling']
      ],
      stack: {
        'Backend': ['Laravel 8', 'MySQL', 'Spatie Permission'],
        'Frontend': ['Blade', 'Vue 2', 'Bootstrap 5', 'Yajra DataTables'],
        'Output': ['DOMPDF', 'Browsershot', 'Click2Mail API']
      }
    },

    {
      id: 'seatsy',
      title: 'Seatsy',
      cat: 'Travel Tech / P2P',
      icon: 'fa-plane',
      tone: 2,
      year: '2025 to 2026',
      type: 'Client project',
      role: 'Built alone, end to end',
      status: 'Live',
      tagline: 'Airline passengers on the same flight swap seats with each other.',
      problem: 'Passengers who want a different seat usually have to pay the airline or ask strangers in the aisle.',
      built: 'A peer-to-peer seat exchange. Users list their seat and what they want, send swap requests to other passengers on the same flight, and accept or decline requests they receive. A points system keeps swaps fair.',
      features: [
        'Flight, seat and swap-request lifecycle with accept and decline',
        'Points ledger recording every transaction',
        'OTP email verification for signup and login',
        'Public waitlist for launch',
        'Admin panel for airlines and cities'
      ],
      flow: [
        ['LIST', 'A passenger lists their seat and what they want'],
        ['REQUEST', 'Another passenger on the flight sends a swap request'],
        ['CONFIRM', 'The owner accepts or declines', 'core'],
        ['SETTLE', 'Points transfer and confirmation email is sent']
      ],
      stack: {
        'Backend': ['Laravel 12', 'MySQL', 'Queues'],
        'Frontend': ['Blade', 'Tailwind CSS 4', 'Vite'],
        'Email': ['SendGrid', 'OTP verification']
      }
    },

    {
      id: 'pyranex',
      title: 'Pyranex',
      cat: 'EdTech / Assessment',
      icon: 'fa-layer-group',
      tone: 4,
      year: '2025',
      type: 'Client project',
      role: 'Built alone, end to end',
      status: 'Delivered',
      tagline: 'Pyramid-based growth assessments: find your WHY, HOW and WHAT.',
      problem: 'People looking to grow personally or professionally rarely know which of their foundations is weakest.',
      built: 'An assessment platform built on a three-layer pyramid model (WHY, HOW, WHAT). Users take a scored quiz, see a breakdown that points at their weakest layer, and receive a PDF report by email.',
      features: [
        'Scored quizzes mapped to the three pyramid layers',
        'Per-layer results, with a focus on the weakest area',
        'PDF report generated and emailed automatically',
        'Personal dashboard with attempt history, streaks and insights',
        'Admin area for quizzes, insights and users'
      ],
      flow: [
        ['CHOOSE', 'User picks a category'],
        ['ANSWER', 'Quiz scored per WHY, HOW and WHAT layer', 'core'],
        ['REPORT', 'PDF generated with DomPDF'],
        ['DELIVER', 'Emailed through a queued mailable']
      ],
      stack: {
        'Backend': ['Laravel 12', 'MySQL', 'Queues'],
        'Frontend': ['Blade', 'Tailwind CSS 4', 'Vanilla JS'],
        'Reports': ['DomPDF', 'Laravel Mail']
      }
    },

    {
      id: 'dominica',
      title: 'Explore Dominica',
      cat: 'Travel & Tourism / CMS',
      icon: 'fa-map-marked-alt',
      tone: 5,
      year: '2024 to 2025',
      type: 'Client project',
      role: 'Built alone, end to end',
      status: 'Live',
      tagline: 'Content dashboard for a tourism app about the Caribbean\'s nature island.',
      problem: 'A tourism app needs a simple back office for the team to keep hikes, listings and notifications up to date.',
      built: 'An admin dashboard that manages the tourism content behind the app: menus, attraction listings and details, hike trails with GPS tracking data, galleries, user achievements, ratings and push notifications.',
      features: [
        'Listings and detail pages with image galleries',
        'Hike trails with location tracking data',
        'User achievements and ratings',
        'Push notifications',
        'Menu and about content management'
      ],
      flow: [
        ['CONTENT', 'Admins manage menus, listings and galleries'],
        ['TRAILS', 'Hikes with GPS location tracking data', 'core'],
        ['ENGAGE', 'Achievements, ratings and push notifications']
      ],
      stack: {
        'Backend': ['Laravel 11', 'MySQL'],
        'Frontend': ['Blade', 'Tailwind CSS', 'Vanilla JS', 'Axios', 'Vite']
      }
    },

    {
      id: 'zetpay',
      title: 'ZetPayOffers',
      cat: 'Static Web / FinTech',
      icon: 'fa-coins',
      tone: 6,
      year: '2024',
      type: 'Client project',
      role: 'Built alone, from the client\'s Figma design',
      status: 'Live',
      tagline: 'A fast, dependency-free offers site for crypto and gaming.',
      problem: 'The client needed a fast offers site that is cheap to host and easy to hand over.',
      built: 'I turned the client\'s Figma design into a static website with plain HTML, CSS and vanilla JavaScript. No framework and no build step, deployed through cPanel.',
      features: [
        'Pages for casinos, bonuses, bookmakers, faucets, tips, deals and promotions',
        'Layered CSS: global tokens, shared components and per-page styles',
        'Small focused scripts for navigation, accordions and a tab switcher',
        'Responsive dark theme faithful to the supplied design'
      ],
      flowTitle: 'How it was built',
      flow: [
        ['DESIGN', 'Client\'s Figma design as the source of truth'],
        ['BUILD', 'Static HTML with layered CSS: tokens, components, pages', 'core'],
        ['ENHANCE', 'Three small scripts: navigation, accordion, tabs'],
        ['DEPLOY', 'Uploaded to cPanel, no build step']
      ],
      stack: {
        'Frontend': ['HTML5', 'CSS3', 'Vanilla JavaScript'],
        'Hosting': ['cPanel']
      }
    }
  ];

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function topStack(p) {
    var all = [];
    Object.keys(p.stack).forEach(function (k) { all = all.concat(p.stack[k]); });
    return all.slice(0, 4);
  }
  function byId(id) {
    for (var i = 0; i < PROJECTS.length; i++) if (PROJECTS[i].id === id) return PROJECTS[i];
    return null;
  }

  /* ---------- cards ---------- */
  var host = document.getElementById('projGrid');
  if (!host) return;

  host.innerHTML = PROJECTS.map(function (p, i) {
    return '' +
      '<article class="proj-card reveal rd-' + ((i % 6) + 1) + '" tabindex="0" role="button" aria-haspopup="dialog" data-id="' + p.id + '" aria-label="' + esc(p.title) + ': open case study">' +
        '<div class="proj-vis pvis-' + p.tone + '">' +
          '<div class="pv-gridlines"></div>' +
          '<div class="pv-num">' + pad(i + 1) + '</div>' +
          '<span class="pv-badge">' + esc(p.type) + '</span>' +
          '<div class="pv-icon"><i class="fas ' + p.icon + '" aria-hidden="true"></i></div>' +
          '<div class="proj-hover"><span class="btn-proj">Case study <i class="fas fa-arrow-right" aria-hidden="true"></i></span></div>' +
        '</div>' +
        '<div class="proj-info">' +
          '<div class="pi-meta"><span class="pi-cat">' + esc(p.cat) + '</span><span class="pi-yr">' + esc(p.year) + '</span></div>' +
          '<h3>' + esc(p.title) + '</h3>' +
          '<p>' + esc(p.tagline) + '</p>' +
          '<div class="pi-tags">' + topStack(p).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' +
        '</div>' +
        '<div class="cborder"></div>' +
      '</article>';
  }).join('');

  /* ---------- detail window ---------- */
  var modal, lastFocus = null, openId = null;

  function detailHTML(p) {
    var flow = p.flow ? '' +
      '<div class="pd-block"><h4>' + esc(p.flowTitle || 'How it works') + '</h4><ol class="mini-pipe" aria-label="' + esc(p.title) + ' flow">' +
        p.flow.map(function (n) {
          return '<li class="node' + (n[2] ? ' node--' + n[2] : '') + '"><span class="node-k">' + esc(n[0]) + '</span><span class="node-t">' + esc(n[1]) + '</span></li>';
        }).join('') +
      '</ol></div>' : '';

    var metrics = p.metrics ? '' +
      '<div class="pd-block"><h4>' + esc(p.metrics.title) + '</h4>' +
      '<table class="pd-table"><thead><tr>' + p.metrics.head.map(function (h) { return '<th scope="col">' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      p.metrics.rows.map(function (r) {
        return '<tr>' + r.map(function (c, i) { return i === 0 ? '<th scope="row">' + esc(c) + '</th>' : '<td>' + esc(c) + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table>' +
      '<p class="pd-note">' + esc(p.metrics.note) + '</p></div>' : '';

    var highlight = p.highlight ? '' +
      '<div class="pd-block pd-callout"><h4>' + esc(p.highlight.h) + '</h4><p>' + esc(p.highlight.p) + '</p></div>' : '';

    var stack = '<div class="pd-block"><h4>Stack</h4><dl class="pd-stack">' +
      Object.keys(p.stack).map(function (k) {
        return '<div><dt>' + esc(k) + '</dt><dd>' + p.stack[k].map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</dd></div>';
      }).join('') + '</dl></div>';

    return '' +
      '<header class="pd-head">' +
        '<span class="pd-cat">' + esc(p.cat) + '</span>' +
        '<h2 id="pd-title">' + esc(p.title) + '</h2>' +
        '<p class="pd-tag">' + esc(p.tagline) + '</p>' +
        '<dl class="pd-meta">' +
          '<div><dt>Type</dt><dd>' + esc(p.type) + '</dd></div>' +
          '<div><dt>My role</dt><dd>' + esc(p.role) + '</dd></div>' +
          '<div><dt>Year</dt><dd>' + esc(p.year) + '</dd></div>' +
          '<div><dt>Status</dt><dd>' + esc(p.status) + '</dd></div>' +
        '</dl>' +
      '</header>' +
      '<div class="pd-grid">' +
        '<div class="pd-main">' +
          '<div class="pd-block"><h4>The problem</h4><p>' + esc(p.problem) + '</p></div>' +
          '<div class="pd-block"><h4>What I built</h4><p>' + esc(p.built) + '</p></div>' +
          '<div class="pd-block"><h4>Key features</h4><ul class="pd-list">' + p.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul></div>' +
          highlight +
        '</div>' +
        '<aside class="pd-side">' + flow + metrics + stack + '</aside>' +
      '</div>' +
      '<footer class="pd-foot"><p>' +
        (p.type === 'Client project'
          ? 'Client work, so the source and live system are private. '
          : 'The source is private. ') +
        'I\'m happy to walk through the architecture and decisions on a call.</p>' +
        '<a href="#contactForm" class="btn-ghost-dark" data-close-and-go data-project="' + esc(p.title) + '">Ask me about this <i class="fas fa-arrow-right" aria-hidden="true"></i></a>' +
      '</footer>';
  }

  function ensureModal() {
    if (modal) return modal;
    modal = document.createElement('div');
    modal.className = 'pmodal';
    modal.hidden = true;
    modal.innerHTML =
      '<div class="pmodal-scrim" data-close></div>' +
      '<div class="win pmodal-win" role="dialog" aria-modal="true" aria-labelledby="pd-title">' +
        '<div class="win-bar">' +
          '<span class="win-dots" aria-hidden="true"><button type="button" class="wd wd-r" data-close tabindex="-1" aria-label="Close"></button><span class="wd wd-y"></span><span class="wd wd-g"></span></span>' +
          '<span class="win-title" id="pm-title"></span><span class="win-meta" id="pm-meta"></span>' +
          '<button type="button" class="pm-close" data-close aria-label="Close case study"><i class="fas fa-xmark" aria-hidden="true"></i></button>' +
        '</div>' +
        '<div class="pm-body" id="pm-body" tabindex="-1"></div>' +
        '<nav class="pm-nav" aria-label="Project navigation">' +
          '<button type="button" class="pm-step" data-step="-1"><i class="fas fa-arrow-left" aria-hidden="true"></i> <span id="pm-prev"></span></button>' +
          '<button type="button" class="pm-step" data-step="1"><span id="pm-next"></span> <i class="fas fa-arrow-right" aria-hidden="true"></i></button>' +
        '</nav>' +
      '</div>';
    document.body.appendChild(modal);

    modal.addEventListener('click', function (e) {
      var go = e.target.closest('[data-close-and-go]');
      if (go) {
        close(true);
        var sel = document.getElementById('cf-subject');
        var msg = document.getElementById('cf-message');
        if (sel) sel.value = 'Other';
        if (msg && !msg.value) msg.value = 'Hi Nabeel, I had a question about ' + go.getAttribute('data-project') + ': ';
        setTimeout(function () { var n = document.getElementById('cf-name'); if (n) n.focus({ preventScroll: true }); }, 500);
        return;
      }
      if (e.target.closest('[data-close]')) { close(); return; }
      var step = e.target.closest('[data-step]');
      if (step) {
        var i = PROJECTS.indexOf(byId(openId)) + parseInt(step.getAttribute('data-step'), 10);
        i = (i + PROJECTS.length) % PROJECTS.length;
        show(PROJECTS[i].id);
      }
    });
    return modal;
  }

  function show(id) {
    var p = byId(id);
    if (!p) return;
    var m = ensureModal();
    var i = PROJECTS.indexOf(p);
    m.querySelector('#pm-title').textContent = p.id + '.case';
    m.querySelector('#pm-meta').textContent = '~/nabeel/projects/' + p.id;
    m.querySelector('#pm-body').innerHTML = detailHTML(p);
    m.querySelector('#pm-prev').textContent = PROJECTS[(i + PROJECTS.length - 1) % PROJECTS.length].title;
    m.querySelector('#pm-next').textContent = PROJECTS[(i + 1) % PROJECTS.length].title;
    m.querySelector('#pm-body').scrollTop = 0;
    openId = id;
    try { history.replaceState(null, '', '#projects/' + id); } catch (e) {}
  }

  function open(id, trigger) {
    var m = ensureModal();
    lastFocus = trigger || document.activeElement;
    show(id);
    m.hidden = false;
    requestAnimationFrame(function () { m.classList.add('is-open'); });
    document.documentElement.classList.add('pm-lock');
    m.querySelector('#pm-body').focus({ preventScroll: true });
  }

  function close(keepHash) {
    if (!modal || modal.hidden) return;
    modal.classList.remove('is-open');
    document.documentElement.classList.remove('pm-lock');
    var done = function () { modal.hidden = true; };
    setTimeout(done, 220);
    openId = null;
    if (!keepHash) { try { history.replaceState(null, '', '#projects'); } catch (e) {} }
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
  }

  host.addEventListener('click', function (e) {
    var card = e.target.closest('.proj-card');
    if (card) open(card.getAttribute('data-id'), card);
  });
  host.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var card = e.target.closest('.proj-card');
    if (card) { e.preventDefault(); open(card.getAttribute('data-id'), card); }
  });

  document.addEventListener('keydown', function (e) {
    if (!modal || modal.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
      var i = PROJECTS.indexOf(byId(openId)) + (e.key === 'ArrowRight' ? 1 : -1);
      show(PROJECTS[(i + PROJECTS.length) % PROJECTS.length].id);
      return;
    }
    if (e.key === 'Tab') {
      var f = modal.querySelectorAll('button:not([tabindex="-1"]), a[href], [tabindex="0"]');
      var list = Array.prototype.filter.call(f, function (n) { return n.offsetParent !== null; });
      list.push(modal.querySelector('#pm-body'));
      var first = list[0], last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* deep link: #projects/<id> */
  function fromHash() {
    var m = /^#projects\/([a-z0-9-]+)$/.exec(location.hash);
    if (m && byId(m[1])) {
      var card = host.querySelector('[data-id="' + m[1] + '"]');
      open(m[1], card);
    }
  }
  window.addEventListener('load', function () { setTimeout(fromHash, 60); });
})();
