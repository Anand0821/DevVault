export default {
  id: 'eventloop',
  title: 'Event Loop',
  desc: 'How JS stays non-blocking on a single thread',
  subtopics: [
    { id: 'single-threaded', label: 'Single-Threaded Nature' },
    { id: 'call-stack', label: 'Call Stack' },
    { id: 'async-work', label: 'How Async Works' },
    { id: 'runtime-apis', label: 'Runtime APIs' },
    { id: 'settimeout', label: 'setTimeout Step-by-Step' },
    { id: 'event-loop', label: 'Event Loop' },
    { id: 'microtasks', label: 'Microtasks vs Macrotasks' },
    { id: 'blocking', label: 'Blocking the Call Stack' },
  ],
  notes: [
    {
      t: 'text',
      html: `<p>Picture a high-volume restaurant with a single chef. By all logic every customer should wait an hour — yet food arrives fast and the kitchen never jams. JavaScript works the same way: it is strictly <strong>single-threaded</strong>, yet it powers the most complex async applications on the web. The trick is not inside the language — it's in the <strong>runtime environment</strong> surrounding it.</p>`,
    },

    // ── SECTION 1: Single-threaded ──────────────────────────────
    {
      t: 'text',
      id: 'single-threaded',
      html: `<h3 style="font-size:15px;font-weight:500;color:#e6edf3;margin:4px 0 8px">What "Single-Threaded" Actually Means</h3>
<p><strong>Single thread = one call stack = one piece of JavaScript executing at a time.</strong></p>
<p style="margin-top:8px">The JavaScript engine has exactly one call stack. There is no parallel execution of JS functions inside the engine. At any given moment:</p>
<ul style="padding-left:1.2em;margin-top:6px;line-height:2.1">
  <li>Only <strong>one function</strong> is executing</li>
  <li>Only <strong>one frame</strong> is active on the CPU</li>
  <li>Everything runs <strong>synchronously by default</strong></li>
</ul>`,
    },

    // ── SECTION 2: Call Stack ───────────────────────────────────
    {
      t: 'text',
      id: 'call-stack',
      html: `<h3 style="font-size:15px;font-weight:500;color:#e6edf3;margin:4px 0 8px">The Call Stack — The Heart of Execution</h3>
<p>The call stack tracks function calls, executes code top-to-bottom, and <strong>must be empty before any async callbacks can run</strong>.</p>`,
    },
    {
      t: 'code',
      label: 'Call stack walkthrough — a() → b() → c()',
      lang: 'javascript',
      code: `function a() { b(); }
function b() { c(); }
function c() { console.log('Hello'); }

a();

// Stack at peak depth:
// ┌───────┐
// │  c()  │ ← executing right now
// │  b()  │
// │  a()  │
// └───────┘
//
// Execution order:
// 1. a() pushed onto stack
// 2. b() pushed onto stack
// 3. c() pushed onto stack
// 4. console.log('Hello') runs
// 5. c() popped
// 6. b() popped
// 7. a() popped
// 8. Stack is now empty ✓`,
    },
    {
      t: 'callout',
      kind: 'tip',
      title: '💡 Only the top frame executes',
      body: 'Everything below the top of the stack is paused and waiting. This is what "single-threaded" means in practice — all the other frames are frozen until the one above them finishes.',
    },

    // ── SECTION 3: How async works ──────────────────────────────
    {
      t: 'text',
      id: 'async-work',
      html: `<h3 style="font-size:15px;font-weight:500;color:#e6edf3;margin:4px 0 8px">So Then… How Does Async Work?</h3>
<p>Here is the key distinction:</p>
<ul style="padding-left:1.2em;margin-top:6px;line-height:2.1">
  <li><strong>JavaScript is single-threaded</strong> — one call stack, always</li>
  <li><strong>The runtime environment is not</strong> — the browser or Node.js runs many threads behind the scenes</li>
</ul>
<p style="margin-top:8px">The JS engine itself never does async work. Instead, it <strong>delegates</strong> that work to the runtime.</p>`,
    },

    // ── SECTION 4: What runs outside ────────────────────────────
    {
      t: 'text',
      id: 'runtime-apis',
      html: `<h3 style="font-size:15px;font-weight:500;color:#e6edf3;margin:4px 0 8px">What Runs Outside the Call Stack?</h3>
<p>The browser or Node.js runtime provides these capabilities outside the JS engine:</p>
<ul style="padding-left:1.2em;margin-top:6px;line-height:2.1">
  <li>Timers — <code>setTimeout</code>, <code>setInterval</code></li>
  <li>Network requests — <code>fetch</code>, HTTP calls</li>
  <li>File system operations (Node.js)</li>
  <li>DOM events — clicks, inputs, scroll</li>
</ul>
<p style="margin-top:8px">Think of it as: <strong>JavaScript = Manager, Runtime APIs = Workers</strong>. The manager delegates a task to a worker and immediately moves on. When the worker finishes, it places the result back in line for the manager to process.</p>`,
    },

    // ── SECTION 5: setTimeout step-by-step ─────────────────────
    {
      t: 'text',
      id: 'settimeout',
      html: `<h3 style="font-size:15px;font-weight:500;color:#e6edf3;margin:4px 0 8px">setTimeout — Step by Step</h3>`,
    },
    {
      t: 'code',
      label: 'What happens internally with setTimeout',
      lang: 'javascript',
      code: `console.log('Start');

setTimeout(() => {
  console.log('Inside timeout');
}, 2000);

console.log('End');

// Output:
// Start
// End
// Inside timeout   ← arrives ~2s later, never interrupts

// Internal sequence:
// 1. 'Start' → call stack → executes → popped
// 2. setTimeout → handed OFF to the browser timer API
//    JS engine moves on immediately — it does NOT wait
// 3. 'End' → call stack → executes → popped
// 4. Stack is now empty
// 5. After 2s, browser moves the callback → Callback Queue
// 6. Event loop sees: stack empty + queue has item
// 7. Callback pushed onto call stack → executes
// 8. 'Inside timeout' prints`,
    },
    {
      t: 'callout',
      kind: 'warn',
      title: '⚠️ The callback did not interrupt execution — it waited',
      body: "setTimeout doesn't pause your code or create a thread. It just registers a timer with the browser and moves on. The callback can only run once the call stack is completely empty.",
    },

    // ── SECTION 6: Event Loop diagram ───────────────────────────
    {
      t: 'text',
      id: 'event-loop',
      html: `<h3 style="font-size:15px;font-weight:500;color:#e6edf3;margin:4px 0 8px">The Event Loop — The Traffic Controller</h3>
<p>The event loop has exactly one job — it constantly checks:</p>
<ul style="padding-left:1.2em;margin-top:6px;line-height:2.1">
  <li>Is the call stack <strong>empty</strong>? → take the next callback from the queue and push it onto the stack</li>
  <li>Is the call stack <strong>busy</strong>? → wait</li>
</ul>
<p style="margin-top:8px">That's the entire algorithm. Async does not mean parallel JavaScript execution — it means: <strong>"run this later when the stack is free."</strong></p>`,
    },
    {
      t: 'image',
      src: '/images/singlethreaded_js.webp',
      alt: 'Animation showing the call stack, Web APIs, callback queue and event loop working together',
      caption: 'The event loop bridges the call stack, Web APIs, and the callback queue',
    },

    // ── SECTION 7: Clarification ────────────────────────────────
    {
      t: 'text',
      html: `<h3 style="font-size:15px;font-weight:500;color:#e6edf3;margin:4px 0 8px">Important Clarification</h3>
<p>JavaScript does <strong>NOT</strong>:</p>
<ul style="padding-left:1.2em;margin-top:6px;line-height:2.1">
  <li>Run two functions simultaneously</li>
  <li>Execute async callbacks in parallel on the stack</li>
  <li>Create extra threads for your JS code</li>
</ul>
<p style="margin-top:10px">What it <strong>DOES</strong>:</p>
<ul style="padding-left:1.2em;margin-top:6px;line-height:2.1">
  <li>Delegate async work to the runtime environment</li>
  <li>Queue callbacks when that work completes</li>
  <li>Execute them one at a time when the stack is clear</li>
</ul>`,
    },

    // ── SECTION 8: Why powerful ─────────────────────────────────
    {
      t: 'text',
      html: `<h3 style="font-size:15px;font-weight:500;color:#e6edf3;margin:4px 0 8px">Why This Design Is Powerful</h3>
<p>This single-threaded + event loop architecture gives you:</p>
<ul style="padding-left:1.2em;margin-top:6px;line-height:2.1">
  <li><strong>Non-blocking UI</strong> — the browser never freezes waiting for a network call</li>
  <li><strong>High scalability in Node.js</strong> — thousands of concurrent connections without threads</li>
  <li><strong>Predictable execution order</strong> — no race conditions between JS functions</li>
  <li><strong>Simpler concurrency model</strong> — no locks, no thread synchronization headaches</li>
</ul>`,
    },

    // ── SECTION 9: Microtasks ────────────────────────────────────
    {
      t: 'text',
      id: 'microtasks',
      html: `<h3 style="font-size:15px;font-weight:500;color:#e6edf3;margin:4px 0 8px">Microtasks vs Macrotasks</h3>
<p>There are actually <strong>two queues</strong>, not one, and they have different priorities:</p>
<ul style="padding-left:1.2em;margin-top:6px;line-height:2.1">
  <li><strong>Macrotask queue</strong> — <code>setTimeout</code>, <code>setInterval</code>, DOM events, I/O callbacks</li>
  <li><strong>Microtask queue</strong> — Promise <code>.then/.catch</code>, <code>async/await</code>, <code>queueMicrotask()</code></li>
</ul>
<p style="margin-top:8px">After every task, the event loop <strong>drains the entire microtask queue</strong> before picking up the next macrotask. Promises always run before the next <code>setTimeout</code> — even a 0ms one.</p>`,
    },
    {
      t: 'code',
      label: 'Microtasks always run before the next macrotask',
      lang: 'javascript',
      code: `console.log('1 — sync');

setTimeout(() => console.log('2 — macrotask'), 0);

Promise.resolve().then(() => console.log('3 — microtask'));

console.log('4 — sync');

// Output:
// 1 — sync
// 4 — sync
// 3 — microtask    ← microtask queue fully drained first
// 2 — macrotask    ← only then does setTimeout run`,
    },

    // ── SECTION 10: Blocking ────────────────────────────────────
    {
      t: 'callout',
      kind: 'danger',
      id: 'blocking',
      title: '🚨 Blocking the call stack freezes everything',
      body: "If synchronous JS runs for a long time (a heavy loop, large computation), the call stack is occupied and the event loop is stuck. No click handlers, no re-renders, no async callbacks can run. The page appears completely frozen. Keep the main thread free by offloading heavy work to Web Workers or splitting it into chunks with setTimeout.",
    },
    {
      t: 'code',
      label: 'Never block — break heavy work into chunks',
      lang: 'javascript',
      code: `// ❌ Blocks the browser for 3 full seconds
function heavySync() {
  const start = Date.now();
  while (Date.now() - start < 3000) { /* spinning */ }
  console.log('Done'); // no clicks/renders happened during this
}

// ✅ Yield between chunks — event loop can breathe
function processInChunks(items, index = 0) {
  const CHUNK_SIZE = 100;

  items.slice(index, index + CHUNK_SIZE).forEach(doWork);

  if (index + CHUNK_SIZE < items.length) {
    // setTimeout yields control back to the event loop
    // between each chunk — UI stays responsive
    setTimeout(() => processInChunks(items, index + CHUNK_SIZE), 0);
  }
}`,
    },
  ],

  interview: [
    {
      q: 'JavaScript is single-threaded — so how does async work without blocking?',
      a: "JavaScript has one call stack and executes one thing at a time. But it runs inside a runtime (browser or Node.js) that IS multi-threaded. Async tasks like setTimeout, fetch, and DOM events are handed off to the runtime, which handles them in the background without touching the JS thread. When a task completes, its callback is placed in the callback queue. The event loop monitors the call stack — when it's empty, it picks the next callback from the queue and pushes it on. JS itself is always single-threaded; the parallelism lives entirely in the runtime.",
    },
    {
      q: 'What exactly does the event loop do?',
      a: "The event loop has one job: it continuously checks whether the call stack is empty. If it is, it takes the next callback from the queue and pushes it onto the stack for execution. If the stack is busy, it waits. That's the complete algorithm. It's the bridge between the synchronous JS engine and the async runtime APIs.",
    },
    {
      q: "What's the difference between the microtask and macrotask queues?",
      a: "Macrotasks (setTimeout, setInterval, DOM events, I/O) are processed one per event loop turn. Microtasks (Promise .then/.catch, async/await, queueMicrotask) are processed with higher priority — after every task, the event loop drains the entire microtask queue before picking the next macrotask. This means a chain of .then() calls will all execute before any pending setTimeout, even a 0ms one.",
    },
    {
      q: 'Is setTimeout(fn, 0) guaranteed to run immediately after the current code?',
      a: "No. A 0ms timeout queues the callback as a macrotask — it still waits for: (1) the call stack to empty, and (2) all pending microtasks to drain. In practice it always runs after synchronous code and after any pending Promise callbacks. The 0 means 'as soon as possible after the stack is clear,' not 'right now.'",
    },
    {
      q: 'What happens if you block the call stack with a long synchronous operation?',
      a: "The event loop is completely stuck. Since it can only push callbacks when the stack is empty, and the stack is occupied, nothing else can run — no click handlers, no re-renders, no setTimeout callbacks, no Promise resolutions. The browser appears frozen. Fix: offload CPU-intensive work to a Web Worker (true parallel thread), or split the work into chunks using setTimeout between each chunk to yield control back to the event loop.",
    },
  ],

  traps: [
    {
      label: 'Promise vs setTimeout — what order do these print?',
      tag: 'output',
      code: `console.log('A');

setTimeout(() => console.log('B'), 0);

Promise.resolve().then(() => console.log('C'));

console.log('D');`,
      explanation: `Output: A → D → C → B

Why:
1. 'A' — synchronous, runs immediately
2. setTimeout(0) → macrotask queue
3. Promise.then → microtask queue
4. 'D' — synchronous, runs immediately
5. Stack empties → microtask queue drains → 'C'
6. Next macrotask runs → 'B'

Microtasks ALWAYS run before the next macrotask, even when setTimeout delay is 0.`,
    },
    {
      label: 'Infinite microtask loop — page freezes permanently',
      tag: 'infinite-loop',
      code: `// ❌ Hangs the browser forever
function loop() {
  Promise.resolve().then(loop);
}
loop();`,
      explanation: `This permanently freezes the page.

Why: The event loop must drain ALL microtasks before moving to the next macrotask. Each microtask here immediately queues another microtask — the queue never empties. Renders, clicks, and setTimeout callbacks are starved forever.

Safe equivalent (uses macrotask queue instead):
function loop() {
  setTimeout(loop, 0);
}
Each iteration is a macrotask, giving the event loop a chance to handle other work between iterations.`,
    },
    {
      label: 'async/await execution order — where does it pause?',
      tag: 'output',
      code: `async function fetchData() {
  console.log('B — inside async fn, before await');
  await Promise.resolve();
  console.log('D — after await');
}

console.log('A — sync');
fetchData();
console.log('C — still sync');`,
      explanation: `Output: A → B → C → D

Why: await is syntactic sugar over .then(). Everything after an await is a microtask callback.

1. 'A' — sync
2. fetchData() called → 'B' logs
3. await suspends fetchData, returns control to the caller
4. 'C' — sync (the caller continues)
5. Stack empties → microtask runs → fetchData resumes
6. 'D' logs

Key insight: await doesn't block the thread — it suspends only that async function and hands control back immediately.`,
    },
    {
      label: 'setTimeout inside a loop — all fire at the same time',
      tag: 'pitfall',
      code: `for (let i = 1; i <= 3; i++) {
  setTimeout(() => console.log('tick', i), i * 1000);
}
console.log('Loop done');`,
      explanation: `Output:
Loop done       ← immediately
tick 1          ← after ~1s
tick 2          ← after ~2s
tick 3          ← after ~3s

The loop completes synchronously in microseconds. All three setTimeout calls register timers with the browser and return immediately — they do NOT pause the loop. 'Loop done' prints before any timer fires.

Common misconception: thinking setTimeout(fn, 1000) means "wait 1 second then continue the loop." It means "hand this callback to the browser and move on; the browser will queue it in ~1s."`,
    },
  ],
};
