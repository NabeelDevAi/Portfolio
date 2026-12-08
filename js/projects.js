/* ================================================
   PROJECTS: data + cards + detail window
   Single source of truth. To add a project, add one object to PROJECTS.
   Loaded BEFORE script.js / motion.js so the cards exist when their
   hover, tilt and reveal effects are attached.
   ================================================ */
(function () {
  'use strict';

  /* Array order = display order (best and most relevant first).
     tags: 'ai' | 'web' | 'proto' decide which tab a project appears in.
     featured: true shows it on the default tab. Rubric: see PROJECTS.md. */
  var PROJECTS = [
    {
      id: 'kpi-reporting-agent',
      tags: ['ai'],
      featured: true,
      title: 'KPI Reporting Agent',
      cat: 'Agentic AI',
      icon: 'fa-chart-bar',
      tone: 2,
      year: '2026',
      type: 'Work project',
      role: 'Sole engineer and decision-maker, from R&D to production',
      status: 'Delivered, production-ready',
      tagline: 'A LangGraph agent that answers KPI report questions in plain language, in Urdu or English.',
      problem: 'Staff needed KPI reports at the right place and time, and had to know which report to open, which period to pick and where they sat in the organisation. They wanted to ask in their own words and get the report back.',
      built: 'I built this alone, from R&D to a production-ready delivery, and made every design decision. It is the backend for an internal Angular app. A user types a question, and the agent works out whether it is a report request, a follow-up about a report already on screen or an Excel export. It asks for whatever is missing, fetches the live report from the KPI API and answers in the user\'s language.',
      features: [
        'Five compiled LangGraph state machines: one for a fresh request and four that resume a conversation exactly where it paused, for parameters, report frequency, KPI choice or a place in the hierarchy',
        'Strict parameter extraction: the model may only use what the user actually said, and the prompt forbids filling in dates from the system clock, so a missing value is asked for instead of guessed',
        'Drill-down by place name: a user anchored at one level of the organisation can ask for any level below it. Typed names such as "Ward 5" are fuzzy-matched, ambiguous ones are put back to the user, and the search can never go above their own level',
        'Follow-up questions answered from the report already fetched, a fetch followed by a question in one message, and a styled Excel export built from the report table',
        'Replies in the language the user writes in, or a fixed language when the client asks for one, including the guard and error messages',
        'Production plumbing: API key auth, structured agent and audit logs, and a login-protected log viewer that shows the trace of every request'
      ],
      flow: [
        ['QUESTION', 'Intent and report type worked out by the model'],
        ['RESOLVE', 'Parameters, period and place collected over turns', 'core'],
        ['FETCH', 'Live report pulled from the KPI API'],
        ['ANSWER', 'Report, answer or Excel file, in the user\'s language', 'store']
      ],
      highlight: {
        h: 'The server holds no session at all',
        p: 'The Angular client sends the full conversation state with every request, and the server rebuilds the agent state from it and sends it back updated. That is why there are separate resume graphs: each one starts from the node a paused question belongs to. Where the answer needs no judgement, such as an HTML report that is already formatted, the model is skipped to save tokens.'
      },
      stack: {
        'Agent': ['LangGraph', 'LangChain', 'OpenAI GPT-4.1'],
        'Backend': ['Django 6', 'Python', 'REST API'],
        'Output': ['openpyxl Excel export', 'HTML reports'],
        'Operations': ['API key auth', 'Structured audit logs', 'Trace viewer']
      }
    },

    {
      id: 'pms-policy-search',
      tags: ['ai'],
      featured: true,
      title: 'PMS Policy Search',
      cat: 'AI / RAG',
      icon: 'fa-building',
      tone: 4,
      year: '2026',
      type: 'Work project',
      role: 'Architect and sole developer, from R&D to production',
      status: 'Delivered',
      tagline: 'Role-aware semantic search over policy documents for a Performance Management System.',
      problem: 'Users of a Performance Management System (PMS) ask policy questions in their own words, and the answer a person may see depends on their role. Plain keyword search ignores both.',
      built: 'I designed and built this API alone, from R&D to production. The PMS sends policy text in with the roles allowed to see it. The server chunks it, embeds it and stores it in Qdrant. At search time it rewrites the question, searches only the chunks that role may see, and has an LLM drop weak matches before returning the rest.',
      features: [
        'Indexing endpoint that takes text, a language, a source id and a list of role ids, then chunks, embeds and upserts it in batches with a fallback when a batch fails',
        'Role-based access at the vector level: every chunk stores its role ids, and every search filters on language and on the caller\'s role',
        'A query rewrite step turns a long, personal question into one short policy question in the target language',
        'Search returns the top 50 matches, drops those under a score threshold, then an LLM filters them in batches of 10',
        'Chunking tuned for Urdu text, with newline-aware splitting, token-range merging and Urdu stop-word and stem lists',
        'Every endpoint needs an API key header, and queries are sanitised and length-capped before they reach the LLM'
      ],
      flow: [
        ['QUESTION', 'Sanitised, then rewritten as one policy question'],
        ['SEARCH', 'Qdrant search filtered by language and role', 'core'],
        ['FILTER', 'Score threshold, then an LLM relevance check'],
        ['RESULTS', 'Relevant policy chunks with scores', 'store']
      ],
      highlight: {
        h: 'Access control lives in the vector store',
        p: 'The role filter is part of the Qdrant query, so a chunk a role may not see is never retrieved, instead of being retrieved and hidden afterwards. The same service shape as AI Search Server was reused here, with role filtering added.'
      },
      stack: {
        'Backend': ['Django', 'Django REST Framework', 'Python'],
        'Search': ['Qdrant', 'OpenAI text-embedding-3-large', 'LangChain'],
        'AI': ['OpenAI GPT-4.1 mini'],
        'NLP': ['tiktoken', 'Urdu stop-word and stemming lists']
      }
    },

    {
      id: 'horizon',
      tags: ['web'],
      featured: true,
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
      id: 'ai-search-server',
      tags: ['ai'],
      featured: true,
      title: 'AI Search Server',
      cat: 'AI / Search API',
      icon: 'fa-layer-group',
      tone: 2,
      year: '2026',
      type: 'Work project',
      role: 'Architect and sole developer, from R&D to production',
      status: 'Delivered',
      tagline: 'The core API server behind our AI search systems, serving all our AI services and APIs.',
      problem: 'Keyword search over a large Urdu religious library misses questions that are worded differently from the text. The team also needed a way to index new documents and to turn their videos into transcripts.',
      built: 'I architected and built this alone, from the first R&D experiments to production. It is the core API server for our AI search systems, run as a microservice, which is why it is named for the whole family of AI services and APIs it backs. It is a Django REST backend with three parts: search endpoints, indexing endpoints and a video transcription endpoint. Documents live in a Qdrant vector database, with no relational models. The search went through three versions, from LLM-filtered dense search to hybrid dense and BM25 retrieval. Other services call it and authenticate with an API key header.',
      features: [
        'Three search versions side by side: v1 refines the query with an LLM and filters results in batches, v2 filters by a score threshold only, and v3 is hybrid',
        'Hybrid retrieval in v3: OpenAI dense vectors and BM25 sparse vectors, merged with reciprocal rank fusion in Qdrant',
        'Query clean-up before search: input is sanitised and length-capped, and the LLM strips names and stories and returns the query in the target language',
        'Load-more pagination that keeps no server state: the caller sends back the result set and the batch number',
        'Indexing API that chunks Urdu text by token range (300 to 500), embeds it and upserts it to Qdrant, and also deletes chunks',
        'Transcription endpoint: downloads an .mp4 after an address safety check, runs ElevenLabs speech-to-text with speaker labels, and posts the transcript to a callback URL'
      ],
      flow: [
        ['QUERY', 'Sanitised, then refined by an LLM (v1)'],
        ['RETRIEVE', 'Dense and BM25 search in Qdrant, fused with RRF', 'core'],
        ['FILTER', 'LLM or score threshold drops weak matches'],
        ['RESULTS', 'Ranked chunks with token counts, from Qdrant', 'store']
      ],
      highlight: {
        h: 'Token usage is returned with every search',
        p: 'Each response reports the query and prompt token counts, so the calling service can watch LLM cost per search. The v1 filter stops at the first batch of 10 that has any relevant result, which keeps cost down but can hide later matches. That is why v2 and v3 drop LLM filtering.'
      },
      stack: {
        'Backend': ['Django', 'Django REST Framework', 'Python'],
        'Search': ['Qdrant', 'OpenAI embeddings', 'FastEmbed BM25', 'LangChain'],
        'AI': ['OpenAI GPT-4.1 mini', 'ElevenLabs Scribe'],
        'NLP': ['urduhack', 'tiktoken']
      }
    },

    {
      id: 'gearflow',
      tags: ['web'],
      featured: true,
      title: 'GearFlow',
      cat: 'Operations / Inventory',
      icon: 'fa-layer-group',
      tone: 3,
      year: '2026',
      type: 'Client project',
      role: 'Lead developer, built end to end',
      status: 'Delivered, in production',
      tagline: 'Gear lending for a training organisation: check out, reserve, scan and inspect equipment.',
      problem: 'A training organisation tracked the safety gear its instructors take to courses through website forms and spreadsheets. Nobody could see who held what, what was overdue or what was due for inspection.',
      built: 'A server-rendered Laravel app with one sign-in for two roles. Instructors check gear out against a training event, reserve it and check it back in, mostly by scanning QR codes on a phone. Admins run the inventory, events, course gear requirements, accounts, imports, inspections and settings. I led it and built it end to end, from the database to the screens, through several rounds of client feedback.',
      features: [
        'Four inventory types: Components, Configurations and Kits, which nest inside each other, plus counted Consumables with a stock ledger',
        'Check-out, reserve and check-in wizards whose drafts are stored in the database, so an instructor can pick up on another device',
        'QR codes on every item, a camera scanner and typed IDs, with one search for every list (any word order, serials and ID shorthand)',
        'Annual inspections, lifespans and expiry, and nightly jobs that flag overdue items and release reservations once an event is over',
        'An Outstanding screen showing who holds what, overdue badges, check-in on an instructor\'s behalf, and a full audit log',
        'CSV and XLSX import and export for inventory and events, with about 1,090 feature tests guarding the business rules'
      ],
      flow: [
        ['SCAN', 'QR code, typed ID or search on a phone'],
        ['CHECK', 'Availability, nesting and inspection rules applied', 'core'],
        ['LEND', 'Checked out or reserved against an event'],
        ['RECORD', 'History, audit log and nightly status checks', 'store']
      ],
      highlight: {
        h: 'Nesting rules live in one place',
        p: 'A Component can sit in a Configuration or a Kit, and Kits can hold Kits, so a problem with one item affects everything above it. The containment rules live only in one service, with database unique indexes as a backstop. A parent keeps its own status and shows an effective status worked out from its children, so a child\'s fault is never written into the parent.'
      },
      stack: {
        'Backend': ['Laravel 13', 'PHP 8.3', 'MySQL 8', 'Scheduler'],
        'Frontend': ['Blade', 'Bootstrap 5', 'Vanilla JS'],
        'Scanning': ['jsQR camera scanner', 'bacon-qr-code'],
        'Data': ['PhpSpreadsheet import and export', 'PHPUnit']
      }
    },

    {
      id: 'kpi-chat-agent',
      tags: ['ai'],
      featured: true,
      title: 'KPI Chat Agent',
      cat: 'Agentic AI',
      icon: 'fa-robot',
      tone: 5,
      year: '2026',
      type: 'Work project',
      role: 'Sole engineer and decision-maker, from R&D to MVP',
      status: 'MVP delivered',
      tagline: 'An agent that collects KPI numbers from field reporters over WhatsApp, in Urdu or English.',
      problem: 'Field reporters send their weekly activity counts as free-form chat messages in Urdu script, Roman Urdu or English. Someone has to read them, pull out the numbers and chase whatever is missing.',
      built: 'I built this alone, from R&D to a delivered MVP, and made every design decision. A reporter messages a registered number. The agent works out which KPIs the message answers, saves them straight away, and asks for the next missing one, replying in the language the reporter used. It follows a written spec, and I built a dashboard that traces every turn so the agent can be inspected and debugged.',
      features: [
        'A LangGraph workflow of 11 nodes with conditional routing, covering four cases: a full report, a partial one, no data and an already complete one',
        'Two LLM calls per turn: JSON-mode extraction, then a reply written in the reporter\'s own language and script',
        'Guardrails on what the model returns: unknown KPI ids are dropped, Urdu and Arabic digits are converted, and negative or non-integer values are rejected and re-asked',
        'Values are saved as soon as they are extracted, and the pending list is always rebuilt from what is saved, so a crash resumes where it stopped',
        'A KPI the reporter dodges twice is deferred, and the agent circles back to it once after the first full pass',
        'A monitoring dashboard with a chat simulator and a full trace of each turn: node timings, both LLM calls with tokens, and every inbound and outbound request'
      ],
      flow: [
        ['MESSAGE', 'Webhook receives text from a registered number'],
        ['EXTRACT', 'LLM finds values, and code validates them', 'core'],
        ['SAVE', 'Values stored at once, pending list rebuilt'],
        ['REPLY', 'Next question or summary, in the reporter\'s language', 'store']
      ],
      highlight: {
        h: 'The model proposes, the code decides',
        p: 'The LLM only suggests values. Ordinary code checks each one against the list of KPIs still pending and against the rules for a valid count before anything is saved, and the prompt forbids inventing numbers. The 36 tests mock the LLM, and I checked live extraction quality by hand in the simulator. I did not measure an accuracy figure.'
      },
      stack: {
        'Agent': ['LangGraph', 'OpenAI GPT-4.1 mini'],
        'Backend': ['Django', 'Python', 'SQLite'],
        'Interface': ['Webhook API', 'Monitoring dashboard', 'Chat simulator'],
        'Quality': ['36 automated tests']
      }
    },

    {
      id: 'neohouse',
      tags: ['web'],
      featured: true,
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
      id: 'urdu-chunker',
      tags: ['ai'],
      featured: true,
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
      id: 'anpr-service',
      tags: ['ai'],
      featured: true,
      title: 'ANPR Plate Reader',
      cat: 'AI / Computer Vision',
      icon: 'fa-crosshairs',
      tone: 3,
      year: '2026',
      type: 'Work project',
      role: 'Built the plate-reading service',
      status: 'Delivered, in use',
      tagline: 'The number-plate reading service inside a parking entry and exit automation system.',
      problem: 'A parking system that logs vehicles in and out needs the plate number read reliably from a photo taken at the gate, on real plates that are dirty, faded, tilted or hand-painted.',
      built: 'The wider system is a parking automation product. My part was the licence-plate detection and reading service. It takes a photo from the web app over a REST API, finds the plate, reads it and returns the number with a confidence score. When the photo is not good enough it says what the operator should fix. It runs on CPU, in memory, and is in daily use.',
      features: [
        'A two-stage pipeline: a YOLO plate detector finds the plate, then a dedicated plate-OCR model reads the characters, both running on ONNX so the service needs no GPU and no PyTorch',
        'Quality gates before and after detection that reject blurry, dark, glared or too-small frames and answer with an instruction, such as moving the camera closer, instead of a wrong number',
        'Several image clean-up variants tried in turn for hard plates: deskewing, opposite-polarity, faded, marker-painted and hollow fonts. A valid, confident read stops the search so normal plates stay fast',
        'Two-line plates are split into rows and read separately, and the small province and year text is dropped by size',
        'Post-processing built for Pakistani plates: province and government words are stripped, and letter and digit look-alikes are corrected using the registration format',
        'A small API for the web team: shared-key auth, size and type limits, three plate fields for display and matching, and a "low confidence" flag that tells the operator to confirm. Photos are never written to disk, and each request is traceable by an id'
      ],
      flow: [
        ['PHOTO', 'Image sent by the web app over the API'],
        ['CHECK', 'Quality gates reject unusable frames with a clear message'],
        ['DETECT AND READ', 'Plate found, cleaned up and read, with variants for hard plates', 'core'],
        ['RESULT', 'Plate number, confidence and box, or what to fix', 'store']
      ],
      highlight: {
        h: 'A good read is never overridden',
        p: 'The extra clean-up variants exist for plates that are hard to read, but they could also flip a correct read to a wrong one that happens to look valid. So a read that already forms a valid plate is kept, and a later variant has to be clearly more confident to replace it. That keeps results repeatable from one frame to the next, which matters at a gate where the same car may be scanned twice.'
      },
      stack: {
        'Service': ['Django', 'Python', 'REST API'],
        'Vision': ['YOLOv9 plate detector', 'fast-plate-ocr', 'ONNX Runtime', 'OpenCV'],
        'Operations': ['Shared-key auth', 'Request tracing', 'In-memory processing']
      }
    },

    {
      id: 'urdu-ai-search',
      tags: ['ai'],
      featured: true,
      title: 'Urdu AI Search',
      cat: 'AI / RAG',
      icon: 'fa-comments',
      tone: 6,
      year: '2025',
      type: 'Work project',
      role: 'Designed and built alone, full stack',
      status: 'Delivered',
      tagline: 'A multi-source RAG app: chat with Urdu, English and Quran content, with a data-entry panel.',
      problem: 'Answers had to come from the organisation\'s own religious texts, not from a general chatbot, and each kind of source needed its own search and its own people using it.',
      built: 'A full Django web app, not only a backend. It has a chat page for each source, a login that sends each user to the chat they are allowed to use, and a panel where staff upload and edit the content that gets indexed. Each chat searches its own index, builds a prompt from the best matches and asks an LLM to answer from them only. I designed and built all of it myself.',
      features: [
        'Seven chat modes on one codebase: English, Urdu books, Urdu fatwa, Urdu muzakra, FOA, Quran tafseer and multilingual',
        'Each user profile has a role, and login sends the user to the chat for that role. Chat history is saved per user and per mode',
        'Retrieval from Elasticsearch indexes, one per source, using OpenAI 3072-dimension embeddings. The English and FOA chats use a local multilingual e5 model instead',
        'A separate fatwa search page on Pinecone, with an LLM relevance filter and a cross-encoder re-ranker in front of the results',
        'Urdu text is cleaned before embedding, with stop-word removal and a simple rule-based stemmer',
        'Staff panel to upload DOCX files, which are split by heading into chunks, embedded and indexed. Chunks can be viewed, edited and deleted'
      ],
      flow: [
        ['QUESTION', 'Cleaned, then turned into a vector'],
        ['SEARCH', 'Nearest chunks from the source\'s own index', 'core'],
        ['PROMPT', 'Matches packed into a token-limited prompt'],
        ['ANSWER', 'LLM answers only from the content, and the chat is saved', 'store']
      ],
      highlight: {
        h: 'Answer only from the content',
        p: 'The system prompt tells the model to answer only from the retrieved text and to say "I don\'t know" otherwise. Prompts are counted in tokens and trimmed to a limit per mode. This was my first RAG build, and its limits led to later work: one index and chat view per source became a shared search API, and fixed heading-based chunks became the meaning-based chunking in my Urdu RAG Chunker.'
      },
      stack: {
        'Backend': ['Django', 'Django REST Framework', 'SQLite', 'Python'],
        'Search': ['Elasticsearch', 'Pinecone', 'OpenAI embeddings', 'multilingual-e5', 'LangChain'],
        'AI': ['OpenAI GPT-4o mini', 'Cross-encoder re-ranker'],
        'NLP': ['urduhack', 'tiktoken']
      }
    },

    {
      id: 'aegiss',
      tags: ['ai'],
      featured: true,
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
      tags: ['ai', 'web'],
      featured: true,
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
      id: 'speechpro',
      tags: ['ai', 'web'],
      featured: false,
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
      id: 'seatsy',
      tags: ['web'],
      featured: false,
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
      id: 'snipeitnow',
      tags: ['web'],
      featured: false,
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
      id: 'viotrack',
      tags: ['web'],
      featured: false,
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
      id: 'pyranex',
      tags: ['web'],
      featured: false,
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
      tags: ['web'],
      featured: false,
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
      tags: ['web'],
      featured: false,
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
    },

    {
      id: 'info-extractor',
      tags: ['ai', 'proto'],
      featured: false,
      title: 'User Info Extractor',
      cat: 'AI / LLM',
      icon: 'fa-users',
      tone: 3,
      year: '2026',
      type: 'Work project',
      role: 'Built the prototype',
      status: 'Prototype for a work project',
      tagline: 'Paste a message in Roman Urdu or English and get the person\'s details back as structured JSON.',
      problem: 'People share their details in free-form messages: a name, a phone number, an address and their education, all mixed into sentences. Typing each one into a form by hand is slow.',
      built: 'A small Streamlit app that I built as a prototype for a work project. You paste a message, and an LLM returns the details in a fixed JSON schema. The app shows them as cards next to the cost of the request, and lets you download the JSON.',
      features: [
        'A fixed schema for name, phone, email, address and a list of education entries, with null for anything not found',
        'Details that do not fit the schema go into an "other" field instead of being dropped',
        'Phone numbers are normalised to digits and emails to lowercase',
        'JSON-only output with temperature 0, so the response can be parsed without clean-up',
        'Shows input and output tokens and the cost of every request, so the price per extraction is visible',
        'Clear messages for rate limits, configuration errors and bad JSON, with the raw JSON viewable and downloadable'
      ],
      flow: [
        ['MESSAGE', 'Free text pasted in'],
        ['EXTRACT', 'LLM returns JSON in a fixed schema', 'core'],
        ['CLEAN', 'Phone and email normalised, gaps left empty'],
        ['SHOW', 'Cards, request cost and a JSON download', 'store']
      ],
      highlight: {
        h: 'The cost is shown with every result',
        p: 'The prototype uses the smallest model, GPT-4.1 nano, and prints the token counts and the price of each extraction. That made it easy to judge whether the approach was cheap enough before building more around it. It is a prototype only: there is no evaluation of accuracy.'
      },
      stack: {
        'App': ['Python', 'Streamlit'],
        'AI': ['OpenAI GPT-4.1 nano', 'JSON-mode structured output']
      }
    },

    {
      id: 'content-verify',
      tags: ['ai', 'proto'],
      featured: false,
      title: 'Content Verify',
      cat: 'AI / Computer Vision',
      icon: 'fa-shield-alt',
      tone: 4,
      year: '2025',
      type: 'Work project',
      role: 'Designed and built alone, end to end',
      status: 'Early proof of concept',
      tagline: 'Checks whether an uploaded image or audio clip matches official content, by similarity.',
      problem: 'Images and recordings get re-shared and re-used, and there was no quick way to check whether a given file matches official material.',
      built: 'I built this alone as an early proof of concept. Official images and audio clips are uploaded once and turned into fingerprints. A file someone wants checked gets the same treatment, is compared against every stored fingerprint, and comes back as a ranked list of matches with similarity scores.',
      features: [
        'Image matching that combines two signals: a perceptual hash, which catches near-copies, and VGG16 deep features, which catch visual similarity',
        'The two image scores are blended 40% hash and 60% features, and anything at 80% or above is returned as a match, ranked by score',
        'Audio matching from MFCC and chroma features of the clip, compared by cosine similarity with an 80% threshold',
        'Admin pages to upload the official images and audio library, with the hash created automatically when an image is saved',
        'The image check can also search the profile pictures held in an existing member database, and shows each match next to its picture',
        'A results page for each check showing the score breakdown, so a match can be judged by eye'
      ],
      flow: [
        ['UPLOAD', 'Image or audio clip to be checked'],
        ['FINGERPRINT', 'Hash and deep features, or MFCC and chroma', 'core'],
        ['COMPARE', 'Similarity against every stored item'],
        ['RESULTS', 'Matches at 80% or above, ranked by score', 'store']
      ],
      highlight: {
        h: 'Two signals are better than one',
        p: 'A hash alone fails when an image is resized or recoloured, and deep features alone can match images that only look alike. Blending both was my attempt to get the best of each. The 40/60 weights and the 80% threshold are hand-picked, with no accuracy testing behind them. This was a proof of concept, and the next step would have been an index instead of comparing against every record, and a test set to tune the threshold.'
      },
      stack: {
        'Backend': ['Django', 'Python', 'MySQL'],
        'Vision': ['TensorFlow / Keras (VGG16)', 'ImageHash', 'scikit-learn'],
        'Audio': ['librosa (MFCC, chroma)']
      }
    },

    {
      id: 'dialogflow-chatbots',
      tags: ['ai', 'proto'],
      featured: false,
      title: 'Dialogflow Chatbot Prototypes',
      cat: 'Chatbots',
      icon: 'fa-comments',
      tone: 6,
      year: '2023 to 2024',
      type: 'Work project',
      role: 'Built the chatbot back ends alone',
      status: 'Early prototypes',
      tagline: 'Seven intent-based Dialogflow bots for donations, a book library and a school network.',
      problem: 'Several teams wanted a chatbot on their website or Telegram to answer common questions, take donation details and hand out links, without staff replying one message at a time.',
      built: 'These were my first chatbot builds, and I wrote the webhook back end for each. Dialogflow understands what the user means and picks an intent, and my server decides what to reply and what to save. The donation bot went through four versions: an FAQ-style information bot that I built in a week, a fuller one with Telegram, a bot that fills in a donation form in chat, and a Laravel rewrite. There are also a book-download bot, a school-network bot and an early skeleton for a publisher\'s ordering bot.',
      features: [
        'A webhook for each bot that routes on the intent name and returns rich replies: quick-reply chips, link buttons and cards',
        'A donation FAQ bot that walks the user through every payment route, with its own intent for card, QR code, microfinance and each bank, for two kinds of charity, plus a Ramadan section with books and audio, and a Telegram version',
        'A donation form filled in through chat: phone, name, email, donation type, amount and currency. Each answer is checked and saved against the Dialogflow session, and a payment link is built from the details',
        'Returning donors are recognised by phone number and asked to confirm their saved details instead of typing them again',
        'A book-download bot that fuzzy-matches what the user types against a catalogue by edit distance, asks them to confirm the title, and returns the download link, keeping the match in a Dialogflow context',
        'A school-network bot with about twenty intents: campuses by country, admission steps, age criteria, test syllabus, prospectus and contact details'
      ],
      flow: [
        ['MESSAGE', 'User writes on the website or Telegram'],
        ['INTENT', 'Dialogflow works out what the user means'],
        ['WEBHOOK', 'My server validates, saves and chooses the reply', 'core'],
        ['REPLY', 'Chips, buttons and links, with donor data in a database', 'store']
      ],
      flowTitle: 'How the bots worked',
      highlight: {
        h: 'Every reply was scripted by hand',
        p: 'These bots are predictable: each question maps to an intent and each intent to a block of code. That also made them rigid, because a new question meant a new intent and a code change. The limit pushed me towards the retrieval and agent projects that came later. These were prototypes, and there was no testing of how well the intent matching held up with real users.'
      },
      stack: {
        'Chatbot': ['Dialogflow', 'Telegram'],
        'Backend': ['Node.js', 'Express', 'Laravel', 'PHP'],
        'Data': ['MongoDB', 'MySQL'],
        'Hosting': ['Vercel']
      }
    },

    {
      id: 'bolta-risala',
      tags: ['ai', 'web', 'proto'],
      featured: false,
      title: 'Bolta Risala',
      cat: 'Web App / Speech',
      icon: 'fa-microchip',
      tone: 2,
      year: '2024',
      type: 'Work project',
      role: 'Designed and built alone, end to end',
      status: 'Early prototype',
      tagline: 'A text-to-speech web app that turns written Urdu and English into audio, using two voice engines.',
      problem: 'Written religious text had to be turned into spoken audio. The text mixes Urdu, English and Arabic script, and it was not clear which voice engine would sound right.',
      built: 'I built this alone as an early prototype. A signed-in user pastes text and picks a voice engine. The app generates an MP3, saves it with its text and lists every past generation, so the two engines can be compared on the same passages.',
      features: [
        'Two voice engines side by side: Google text-to-speech and ElevenLabs multilingual v2, each with its own button',
        'ElevenLabs voice settings fixed for stability and similarity, so the same text sounds consistent from run to run',
        'Every generated MP3 stored with its source text, in a history page that lists the newest first and plays back in the browser',
        'A live character count on the input, to keep passages within what the engines accept',
        'Login-protected pages for the converter, the history and the dictionary',
        'A data-dictionary page for pairs of an actual word and a replacement word, started as a way to fix how certain words are pronounced'
      ],
      flow: [
        ['TEXT', 'Passage pasted in, with a live character count'],
        ['ENGINE', 'Google TTS or ElevenLabs generates the audio', 'core'],
        ['SAVE', 'MP3 stored together with its text'],
        ['PLAY', 'History page to compare and replay', 'store']
      ],
      highlight: {
        h: 'Built to compare voices, and unfinished',
        p: 'Putting both engines next to each other made it easy to judge them on real passages. The pronunciation dictionary is the unfinished part: the pairs are stored and editable, but they are not yet applied to the text before it is spoken. It is a prototype, with no testing of voice quality beyond listening.'
      },
      stack: {
        'Backend': ['Django', 'Python'],
        'Voice': ['Google TTS (gTTS)', 'ElevenLabs'],
        'Frontend': ['HTML', 'JavaScript']
      }
    },

    {
      id: 'book-your-spot',
      tags: ['web', 'proto'],
      featured: false,
      title: 'BookYourSpot',
      cat: 'Web Platform',
      icon: 'fa-map-marked-alt',
      tone: 5,
      year: '2026',
      type: 'Personal project',
      role: 'Designed and built alone, end to end',
      status: 'Built as a startup idea, never launched',
      tagline: 'A booking platform for sports and gaming venues, with owner approval for every request.',
      problem: 'Snooker halls, futsal courts and gaming zones in Karachi take bookings by phone and message, with no shared view of prices or free slots. I wanted a place where players can see both and venue owners stay in control.',
      built: 'I wrote the full requirements document first, then built the whole platform from it: a three-role web app for customers, venue owners and an admin. A customer picks a spot, sees live slots and prices, and sends a request. The owner approves or rejects it, and a request that gets no answer expires by itself. Payment is at the venue, so there is no payment gateway. I built it as a startup idea and never took it live.',
      features: [
        'Three roles with their own areas: customers book, owners run venues, games and spots, and an admin approves venues and sees platform reports',
        'Search by category, area, price and availability. Guests can see real prices and free slots, and only sending a request needs an account',
        'Owner response deadline worked out from the booking time, so a request for Saturday night expires Saturday morning and a same-day one expires within hours',
        'When an owner approves a booking, every other overlapping pending request is rejected automatically, under a database row lock so two approvals cannot both win',
        'Conflict handling when an owner blocks or deactivates a spot over confirmed bookings: the owner settles each one by hand, while a venue suspension cancels them automatically',
        'Scheduled jobs every minute to expire, complete and remind bookings, plus an in-app notification centre and an audit log'
      ],
      flow: [
        ['REQUEST', 'Customer picks a spot and slot, and sends a request'],
        ['APPROVE', 'Owner approves or rejects before the deadline', 'core'],
        ['LIFECYCLE', 'Expire, remind, complete or flag a no-show on a schedule'],
        ['RECORD', 'Notifications, audit log and admin reports', 'store']
      ],
      highlight: {
        h: 'The requirements document contradicted itself',
        p: 'Three edge cases in my own spec disagreed on whether a confirmed booking is cancelled when its spot is blocked. I resolved them with one rule: the cause decides. An owner-made clash stays open for the owner to settle with the customer, and a venue suspension cancels automatically. The reasoning is written in the code.'
      },
      stack: {
        'Backend': ['Laravel 13', 'PHP 8.3', 'MySQL'],
        'Frontend': ['Blade', 'Custom CSS', 'Vanilla JavaScript'],
        'Jobs': ['Laravel scheduler', 'Queued notifications'],
        'Quality': ['PHPUnit feature tests', 'Concurrency tests']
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
      '<article class="proj-card reveal rd-' + ((i % 6) + 1) + '"' + (p.featured ? '' : ' hidden') + ' tabindex="0" role="button" aria-haspopup="dialog" data-id="' + p.id + '" aria-label="' + esc(p.title) + ': open case study">' +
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

  /* ---------- filter tabs ---------- */
  var TABS = [
    { key: 'featured', label: 'Featured', icon: 'fa-star', noun: 'featured projects',
      test: function (p) { return p.featured; } },
    { key: 'ai', label: 'AI & Agents', noun: 'AI and agent projects',
      test: function (p) { return p.tags.indexOf('ai') > -1; } },
    { key: 'web', label: 'Web & Mobile', noun: 'web and mobile projects',
      test: function (p) { return p.tags.indexOf('web') > -1; } },
    { key: 'proto', label: 'Prototypes & experiments', noun: 'prototypes and experiments',
      test: function (p) { return p.tags.indexOf('proto') > -1; } },
    { key: 'all', label: 'All', noun: 'projects',
      test: function () { return true; } }
  ];
  var tabsEl = document.getElementById('projTabs');
  var statusEl = document.getElementById('projStatus');
  var moreEl = document.getElementById('projMore');
  var cards = host.querySelectorAll('.proj-card');
  var view = 'featured';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var refreshTimer = null;

  function tabByKey(k) {
    for (var i = 0; i < TABS.length; i++) if (TABS[i].key === k) return TABS[i];
    return TABS[0];
  }
  function listFor(k) { return PROJECTS.filter(tabByKey(k).test); }
  /* the projects the detail window steps through: whatever is on screen */
  function navList(id) {
    var l = listFor(view);
    for (var i = 0; i < l.length; i++) if (l[i].id === id) return l;
    return PROJECTS;
  }

  function applyView(k, initial) {
    var tab = tabByKey(k);
    view = tab.key;
    var list = listFor(view);
    var shown = {};
    list.forEach(function (p, i) { shown[p.id] = i + 1; });

    var fresh = [];
    Array.prototype.forEach.call(cards, function (card) {
      var id = card.getAttribute('data-id');
      var on = !!shown[id];
      if (on && card.hidden) fresh.push(card);
      card.hidden = !on;
      if (on) {
        card.classList.add('visible', 'rv-done');
        var num = card.querySelector('.pv-num');
        if (num) num.textContent = pad(shown[id]);
      }
    });

    if (!initial && !reduceMotion && fresh.length && fresh[0].animate) {
      fresh.forEach(function (card, i) {
        card.animate(
          [{ opacity: 0, translate: '0 18px' }, { opacity: 1, translate: '0 0' }],
          { duration: 460, delay: Math.min(i, 10) * 45, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }
        );
      });
    }

    if (tabsEl) {
      Array.prototype.forEach.call(tabsEl.children, function (b) {
        var on = b.getAttribute('data-tab') === view;
        b.setAttribute('aria-selected', on ? 'true' : 'false');
        b.tabIndex = on ? 0 : -1;
      });
      host.setAttribute('aria-labelledby', 'ptab-' + view);
    }
    if (statusEl) {
      statusEl.textContent = view === 'all'
        ? 'Showing all ' + list.length + ' projects'
        : 'Showing ' + list.length + ' ' + tab.noun;
    }
    if (moreEl) {
      moreEl.innerHTML = view === 'featured'
        ? '<button type="button" class="btn-ghost-dark" data-view="all">Show all ' + PROJECTS.length + ' projects <i class="fas fa-arrow-right" aria-hidden="true"></i></button>'
        : '<button type="button" class="btn-ghost-dark" data-view="featured"><i class="fas fa-arrow-left" aria-hidden="true"></i> Back to featured</button>';
    }

    /* card heights changed, so scroll triggers further down the page must re-measure */
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(function () {
      if (window.ScrollTrigger && window.ScrollTrigger.refresh) window.ScrollTrigger.refresh();
    }, 80);
  }

  if (tabsEl) {
    host.setAttribute('role', 'tabpanel');
    tabsEl.innerHTML = TABS.map(function (t) {
      return '<button type="button" role="tab" class="proj-tab" id="ptab-' + t.key + '" data-tab="' + t.key + '" aria-controls="projGrid">' +
        (t.icon ? '<i class="fas ' + t.icon + '" aria-hidden="true"></i>' : '') +
        '<span>' + esc(t.label) + '</span><span class="pt-n">' + listFor(t.key).length + '</span></button>';
    }).join('');
    tabsEl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tab]');
      if (b) applyView(b.getAttribute('data-tab'));
    });
    tabsEl.addEventListener('keydown', function (e) {
      var keys = TABS.map(function (t) { return t.key; });
      var i = keys.indexOf(view), n = -1;
      if (e.key === 'ArrowRight') n = (i + 1) % keys.length;
      else if (e.key === 'ArrowLeft') n = (i + keys.length - 1) % keys.length;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = keys.length - 1;
      if (n < 0) return;
      e.preventDefault();
      applyView(keys[n]);
      document.getElementById('ptab-' + keys[n]).focus();
    });
  }
  if (moreEl) {
    moreEl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-view]');
      if (!b) return;
      applyView(b.getAttribute('data-view'));
      var top = document.getElementById('projTabs');
      if (top && top.scrollIntoView) top.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    });
  }
  applyView('featured', true);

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
        var nl = navList(openId);
        var i = nl.indexOf(byId(openId)) + parseInt(step.getAttribute('data-step'), 10);
        i = (i + nl.length) % nl.length;
        show(nl[i].id);
      }
    });
    return modal;
  }

  function show(id) {
    var p = byId(id);
    if (!p) return;
    var m = ensureModal();
    var nl = navList(id);
    var i = nl.indexOf(p);
    m.querySelector('#pm-title').textContent = p.id + '.case';
    m.querySelector('#pm-meta').textContent = '~/nabeel/projects/' + p.id;
    m.querySelector('#pm-body').innerHTML = detailHTML(p);
    m.querySelector('#pm-prev').textContent = nl[(i + nl.length - 1) % nl.length].title;
    m.querySelector('#pm-next').textContent = nl[(i + 1) % nl.length].title;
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
      var nl = navList(openId);
      var i = nl.indexOf(byId(openId)) + (e.key === 'ArrowRight' ? 1 : -1);
      show(nl[(i + nl.length) % nl.length].id);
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
      if (card && card.hidden) applyView('all');
      open(m[1], card);
    }
  }
  window.addEventListener('load', function () { setTimeout(fromHash, 60); });
})();
