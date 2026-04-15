export default {
  id: 'promises',
  title: 'Promises & Async/Await',
  desc: 'Handling asynchronous operations cleanly',
  subtopics: [
    { id: 'creating-promises',    label: 'Creating Promises' },
    { id: 'chaining',             label: 'Chaining .then/.catch' },
    { id: 'async-await',          label: 'async / await' },
    { id: 'promise-combinators',  label: 'Promise Combinators' },
  ],
  notes: [
    {
      t: 'text',
      html: `<p>A <strong>Promise</strong> is an object representing the eventual completion or failure of an asynchronous operation. It has exactly three states: <strong>pending</strong>, <strong>fulfilled</strong>, or <strong>rejected</strong> — and it can only transition once. No going back.</p>`,
    },
    {
      t: 'code',
      id: 'creating-promises',
      label: 'Creating a Promise',
      lang: 'javascript',
      code: `const wait = (ms) => new Promise((resolve, reject) => {
  if (ms < 0) {
    reject(new Error('Duration cannot be negative'));
    return;
  }
  setTimeout(() => resolve('Done waiting ' + ms + 'ms'), ms);
});

// The executor runs synchronously. Resolve/reject settle the promise.
// Once settled, further calls to resolve/reject are silently ignored.`,
    },
    {
      t: 'code',
      id: 'chaining',
      label: 'Chaining — .then / .catch / .finally',
      lang: 'javascript',
      code: `wait(1000)
  .then(msg => {
    console.log(msg);          // "Done waiting 1000ms"
    return msg.toUpperCase();  // pass a value to the next .then
  })
  .then(upper => console.log(upper)) // "DONE WAITING 1000MS"
  .catch(err => console.error(err.message)) // catches any error above
  .finally(() => console.log('always runs'));

// Each .then returns a NEW Promise, enabling chaining.
// Returning a value wraps it in Promise.resolve(value).
// Throwing inside .then triggers the nearest .catch.`,
    },
    {
      t: 'text',
      html: `<p><code>async/await</code> is syntactic sugar over Promises. An <code>async</code> function always returns a Promise. <code>await</code> pauses execution inside the async function until the Promise settles, then resumes with the resolved value.</p>`,
    },
    {
      t: 'code',
      id: 'async-await',
      label: 'async/await — cleaner syntax for the same thing',
      lang: 'javascript',
      code: `async function loadUser(id) {
  try {
    const response = await fetch('/api/users/' + id);

    if (!response.ok) {
      throw new Error('HTTP ' + response.status);
    }

    const user = await response.json(); // await the second promise too
    return user;                        // returned value is auto-wrapped
  } catch (err) {
    console.error('Failed:', err.message);
    throw err;  // re-throw if callers need to handle it
  }
}

// Consuming it — it's still a Promise:
const user = await loadUser(42);`,
    },
    {
      t: 'callout',
      kind: 'warn',
      title: 'async functions always return a Promise',
      body: 'Even if you return a plain value from an async function, it gets wrapped in Promise.resolve(). Calling an async function without await gives you a Promise, not the value. This silent behavior is a very common source of bugs.',
    },
    {
      t: 'code',
      id: 'promise-combinators',
      label: 'Promise.all vs Promise.allSettled vs Promise.race',
      lang: 'javascript',
      code: `const p1 = fetch('/api/users');
const p2 = fetch('/api/posts');
const p3 = Promise.reject(new Error('server down'));

// Promise.all — fails fast. Rejects if ANY promise rejects.
try {
  const [users, posts] = await Promise.all([p1, p2]);
} catch (e) { /* fires even if only p2 failed */ }

// Promise.allSettled — waits for ALL, gives every outcome.
const results = await Promise.allSettled([p1, p2, p3]);
results.forEach(r => {
  if (r.status === 'fulfilled') console.log(r.value);
  else console.log(r.reason);
});

// Promise.race — resolves/rejects with whichever settles first.
const fastest = await Promise.race([p1, p2]);`,
    },
  ],
  interview: [
    {
      q: "What's the difference between Promise.all and Promise.allSettled?",
      a: "Promise.all rejects immediately when any input promise rejects (fail-fast) — you only get the rejection reason, not results from the others. Promise.allSettled waits for every promise to settle (regardless of outcome) and returns an array of result objects, each with a status of 'fulfilled' or 'rejected' and the corresponding value or reason. Use allSettled when you need all results even if some fail.",
    },
    {
      q: "What's the difference between .then(fn).catch(fn) and .then(fn, fn)?",
      a: ".then(onFulfilled, onRejected) catches upstream rejections but will NOT catch errors thrown inside onFulfilled — the rejection handler and fulfillment handler are siblings, not a chain. .then(fn).catch(fn) is a chain where .catch catches both upstream rejections AND any errors thrown inside .then. Prefer .then().catch() for broader error coverage.",
    },
    {
      q: 'Can you use await outside an async function?',
      a: "Yes, at the top level of ES modules (files with type='module'). This is called 'top-level await' and is supported in modern environments. Inside regular functions or scripts, await must be inside an async function — otherwise you get a SyntaxError.",
    },
  ],
  traps: [
    {
      label: 'Forgetting await — what does result hold?',
      tag: 'output',
      code: `async function getUser() {
  const result = fetch('/api/user'); // missing await!
  console.log(result);
  return result;
}

const user = getUser();
console.log(user);`,
      explanation: `result → Promise { <pending> }\nuser  → Promise { <pending> }\n\nWithout await, fetch() returns a Promise immediately and the code continues synchronously without waiting for the network. There's no error — just silent wrong data. Both result and user are unresolved Promises.\n\nFix:\n  const result = await fetch('/api/user');\n  const user = await getUser();`,
    },
    {
      label: 'async/await in forEach — tricky!',
      tag: 'pitfall',
      code: `async function processAll(items) {
  items.forEach(async (item) => {
    await processItem(item); // does this wait?
  });
  console.log('All done?'); // when does this run?
}`,
      explanation: `"All done?" logs BEFORE any items finish processing.\n\nWhy: forEach doesn't understand Promises. It fires each async callback and immediately moves on — it doesn't await the returned Promises. The forEach itself returns undefined, not a Promise.\n\nFix: Use for...of instead:\n  for (const item of items) {\n    await processItem(item);\n  }\nOr process in parallel with Promise.all:\n  await Promise.all(items.map(item => processItem(item)));`,
    },
  ],
};