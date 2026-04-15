# DevVault — JS & React Notes

A personal knowledge base for JavaScript and React concepts, built with Vite + React.

Each topic contains **interleaved notes** (text + code blocks + callouts), **interview Q&A**, and a **tricky traps** catalog.

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Project Structure

```
src/
├── data/
│   ├── js/           ← JavaScript topics
│   │   ├── closures.js
│   │   ├── hoisting.js
│   │   ├── promises.js
│   │   ├── this.js
│   │   └── index.js  ← barrel export
│   ├── react/        ← React topics
│   │   ├── useState.js
│   │   ├── useEffect.js
│   │   ├── useRef.js
│   │   └── index.js
│   └── index.js      ← combines all sections
├── components/
│   ├── Sidebar.jsx         — nav + fuzzy search
│   ├── NotesRenderer.jsx   — renders interleaved content
│   ├── CodeBlock.jsx       — syntax-highlighted code
│   ├── CalloutBlock.jsx    — tip / warn / danger callouts
│   ├── InterviewTab.jsx    — collapsible Q&A
│   └── TrapsTab.jsx        — trap catalog with explanations
├── pages/
│   └── TopicPage.jsx       — top-level page with tabs
├── App.jsx
└── main.jsx
```

## Adding a New Topic

1. Create a file `src/data/js/myTopic.js` (or in `react/`)
2. Export a topic object:

```js
export default {
  id: 'mytopic',
  title: 'My Topic',
  desc: 'Short subtitle',
  notes: [
    { t: 'text', html: '<p>Explanation here</p>' },
    { t: 'code', label: 'Example', lang: 'javascript', code: `// code here` },
    { t: 'callout', kind: 'tip', title: 'Tip title', body: 'Tip body' },
    // kind: 'tip' | 'warn' | 'danger'
  ],
  interview: [
    { q: 'Question?', a: 'Answer.' },
  ],
  traps: [
    {
      label: 'Trap description',
      tag: 'output',  // 'output' | 'pitfall' | 'warning' | 'infinite-loop'
      code: `// trap code`,
      explanation: `What happens and why, plus the fix.`,
    },
  ],
};
```

3. Import and add it to `src/data/js/index.js`:

```js
import myTopic from './myTopic.js';
export const jsTopics = [...existingTopics, myTopic];
```

The sidebar and search update automatically.

## Features

- **Fuzzy search** across all topics (powered by Fuse.js)
- **Bookmarkable URLs** — each topic has its own route `/js/closures`
- **Syntax highlighting** — JetBrains Mono + VS Code Dark+ theme
- **Three tabs** per topic: Notes / Interview Q&A / Tricky Traps
- **Responsive** — sidebar collapses on mobile
