# Adding a project

All projects live in one place: the `PROJECTS` array at the top of `js/projects.js`.
Add one object and the card, the detail window, the prev/next navigation and the
`#projects/<id>` deep link all appear. No HTML or CSS changes are needed.

## The rules

1. **No source or live links.** Most work is private or client-owned, and internal apps have no usable demo. The detail footer already says so and offers a call.
2. **Client work is written as "Client project".** Never name the client unless Nabeel says so.
3. **No invented numbers.** Use a metric only if it is real and you can point to where it came from (a report, a dashboard, the repo). Otherwise leave `metrics` out.
4. **Describe what the code does, not what a README claims.** Check the repo (see below). Several old descriptions were wrong until they were checked.
5. **Be honest about status.** Delivered, live, in production, shelved: use the real one.
6. **Never copy secrets.** Some repos have `.env` files, keys or passwords committed. Read around them and do not paste them anywhere.

## Template

Copy this into the `PROJECTS` array. Fields marked optional can be deleted.

```js
{
  id: 'short-slug',                 // lowercase, a-z 0-9 and dashes; used in the URL hash
  tags: ['ai', 'web'],              // which tabs it appears in: 'ai' | 'web' | 'proto' (one or more)
  featured: false,                  // true = shown on the default Featured tab (see rubric below)
  title: 'Project Name',
  cat: 'AI / Computer Vision',      // short category label
  icon: 'fa-shield-alt',            // MUST be from the icon list below
  tone: 3,                          // 1 to 6: card header colour (see below)
  year: '2025',                     // or '2025 to 2026', '2025 to present'
  type: 'Client project',           // Client project | Final-year project | Co-founded product | Personal project | ...
  role: 'Built alone, end to end',  // your real role
  status: 'Delivered',              // Delivered | Live | In production | Launched, then shelved ...
  tagline: 'One sentence, about 12 to 16 words, shown on the card.',
  problem: 'One or two sentences on the problem being solved.',
  built: 'One paragraph on what you built and your part in it.',
  features: [                       // 4 to 6 bullets, concrete things that exist in the code
    'Feature one',
    'Feature two'
  ],
  flow: [                           // optional: 3 to 4 steps. [LABEL, text, optional 'core' | 'store']
    ['INPUT', 'What comes in'],
    ['PROCESS', 'What happens', 'core'],
    ['OUTPUT', 'What comes out']
  ],
  flowTitle: 'How it was built',    // optional: replaces "How it works" (e.g. for a static site)
  highlight: {                      // optional: one honest technical point
    h: 'Short heading',
    p: 'Two or three sentences on a decision, a trade-off or a limitation.'
  },
  metrics: {                        // optional: only with real, sourced numbers
    title: 'Per-class results (project report)',
    head: ['Class', 'Accuracy'],
    rows: [['Fire', '98.04%']],
    note: 'Where the numbers come from.'
  },
  stack: {                          // grouped; the first 4 items also show on the card
    'Backend': ['Laravel 12', 'MySQL'],
    'Frontend': ['Blade', 'Tailwind CSS']
  }
}
```

Order in the array is the order on the page, in every tab. Put the best and most
relevant work first, with a few web projects mixed in near the top so the first
screen is never all one kind. Featured projects come before the rest.

## Tabs and the Featured rubric

The projects section opens on **Featured**. The other tabs are **AI & Agents**
(`ai`), **Web & Mobile** (`web`), **Prototypes & experiments** (`proto`) and **All**.
A project can carry several tags, so it can show in more than one tab. Every
prototype, proof of concept or never-launched project gets `'proto'`.

There is no fixed limit on Featured. A project is `featured: true` when it passes
every gate and scores at least 5.

**Gates (all required)**
1. It reached real use: delivered, live, in production or in use. Not a prototype, proof of concept or never-launched project.
2. Nabeel's ownership was real: sole engineer, architect or lead.
3. The card has a genuine technical decision to show in its `highlight`, not filler.

**Score (add up)**

| Signal | Points |
|---|---|
| Live with real users, or in production | 2 |
| Delivered to a client or team | 1 |
| Non-trivial engineering (agents, RAG, vision pipeline, concurrency, payments) | 1 to 2 |
| Built in the last 18 months | 1 |
| Sole engineer or architect, from R&D to delivery | 1 |
| Fits what Nabeel wants to be hired for: AI engineering first, then full-stack delivery | 1 |

**Balance check.** The audience is employers and freelancers, with the weight on AI.
Featured should lean towards AI, with a good spread of web and mobile. Every domain
tab needs at least two featured projects. If one has none, promote its best.

**Overrides.** Two projects are featured on purpose even though they miss a gate:
EventBridge AI (launched, then shelved, but it shows founder-level work) and AEGiSS
(a final-year project, but a strong vision system). Record any new override here.

**Review.** When a project is more than about 24 months old and clearly beaten by newer
work, drop `featured` to `false`. It stays in All and its topic tab.

### Card colours (`tone`)

| tone | colour |
|---|---|
| 1 | blue |
| 2 | cyan |
| 3 | violet |
| 4 | green |
| 5 | orange |
| 6 | purple |

### Icons

The site ships a **subset** of Font Awesome (`css/icons.css`, `fonts/fa-solid-subset.woff2`).
An icon outside the subset renders as an empty box. Safe icons for projects:

`fa-shield-alt` `fa-network-wired` `fa-crosshairs` `fa-comments` `fa-home` `fa-file-alt`
`fa-plane` `fa-layer-group` `fa-map-marked-alt` `fa-coins` `fa-robot` `fa-microchip`
`fa-code` `fa-globe` `fa-chart-bar` `fa-briefcase` `fa-building` `fa-graduation-cap`
`fa-users` `fa-terminal` `fa-rocket` `fa-lightbulb` `fa-school` `fa-star`

Need another icon? It has to be added to the subset font first, so ask for that as a separate task.

## Finding the facts with `gh`

Repos live under `NabeelDevAi` (private ones are visible once `gh auth login` is done).
Co-owned repos, such as EventBridge AI, may sit under another account.

```bash
# See all repos, visibility, dates and main language
gh repo list NabeelDevAi --limit 100 --json nameWithOwner,isPrivate,createdAt,pushedAt,primaryLanguage

# What is in the repo root
gh api repos/NabeelDevAi/REPO/contents --jq '.[].name'

# The full file tree (find models, controllers, jobs, commands)
gh api "repos/NabeelDevAi/REPO/git/trees/BRANCH?recursive=1" --jq '.tree[].path'

# Read one file (change the path as needed)
gh api repos/NabeelDevAi/REPO/contents/composer.json --jq .content | base64 -d

# Number of commits and who made them
gh api "repos/NabeelDevAi/REPO/commits?per_page=100" --jq '[.[].commit.author.name] | group_by(.) | map("\(.[0]): \(length)")'

# First and latest commit dates (for the year and status)
gh api "repos/NabeelDevAi/REPO/commits?per_page=1" --jq '.[0].commit.author.date'
```

Look at these files, in roughly this order:

| Question | Where to look |
|---|---|
| Real stack and versions | `composer.json`, `package.json`, `requirements.txt` |
| Production database | `.env.example` and the deployment notes (the example file often shows SQLite) |
| What the app does | `routes/web.php`, `app/Models`, `app/Http/Controllers` |
| Background work | `app/Jobs`, `app/Console/Commands`, `app/Console/Kernel.php` |
| Integrations | `config/services.php`, controllers that call external APIs |
| Real scoring or logic | the controller or service that implements the feature |
| Existing docs | `README.md`, `CLAUDE.md`, any `docs/` folder |

Watch for traps: a commented-out scheduler, a README that is just the framework default, and
example config that differs from production.

## Questions only Nabeel can answer

Ask these one at a time before writing the entry:

1. Who was it for? (Client project, personal, final-year project, co-founded.)
2. What was your role, and was it built alone?
3. Is it live, delivered, in production, or shelved?
4. Which year or years?
5. Is the production database what the code suggests?
6. Are there any real numbers, and where do they come from?

## Checking your work

1. Run a local server and open the page: `python3 -m http.server 8765`, then `http://localhost:8765/`.
2. Check the card (icon shows, text fits), open the detail window, use the arrow keys and Esc.
3. Open `http://localhost:8765/#projects/YOUR-ID` to confirm the deep link works.
4. Check a narrow window (phone width): the detail window should fill the screen and stack to one column.
5. Check the browser console for errors.

## Committing

```bash
git add js/projects.js
git commit -m "Add <Project Name> to projects"
```
