export default {
  id: 'closures',
  title: 'Closures',
  desc: 'Functions that remember their lexical scope',
  subtopics: [
    { id: 'basic-closure',  label: 'How Closures Work' },
    { id: 'data-privacy',   label: 'Data Privacy' },
    { id: 'loop-bug',       label: 'The Loop Pitfall' },
  ],
  notes: [
    {
      t: 'text',
      html: `<p>A <strong>closure</strong> is a function that retains access to its <strong>lexical scope</strong> — the variables of its outer function — even after that outer function has returned. Every time you define a function inside another function, a closure is created automatically.</p>`,
    },
    {
      t: 'code',
      id: 'basic-closure',
      label: 'Basic closure — persistent private state',
      lang: 'javascript',
      code: `function makeCounter() {
  let count = 0;            // private to makeCounter

  return function increment() {
    count++;                // inner fn can read & write count
    return count;
  };
}

const counter = makeCounter();
console.log(counter()); // 1
console.log(counter()); // 2  — count persists across calls!
console.log(counter()); // 3

// makeCounter's stack frame is gone, but 'count' lives on
// because the returned function holds a reference to it.`,
    },
    {
      t: 'text',
      html: `<p>The inner function keeps a <strong>live reference</strong> to <code>count</code>, not a copy. This is what makes closures powerful — and occasionally surprising.</p>
<p style="margin-top:8px">Closures are the engine behind <strong>data privacy</strong> in JavaScript: without <code>#</code> private class fields, the only true way to hide a variable is to close over it.</p>`,
    },
    {
      t: 'code',
      id: 'data-privacy',
      label: 'Data privacy — a bank account',
      lang: 'javascript',
      code: `function createAccount(initial) {
  let balance = initial;  // completely inaccessible from outside

  return {
    deposit:    (n) => { balance += n; },
    withdraw:   (n) => { if (n <= balance) balance -= n; },
    getBalance: ()  => balance,
  };
}

const acct = createAccount(100);
acct.deposit(50);
console.log(acct.getBalance()); // 150
console.log(acct.balance);      // undefined — truly private!`,
    },
    {
      t: 'callout',
      kind: 'warn',
      title: 'Closures capture references, not values',
      body: 'The closure holds a live reference to the variable, not a snapshot of its value at creation time. If that variable changes later, the closure sees the new value — which is the root cause of the classic var-in-loop bug.',
    },
    {
      t: 'code',
      id: 'loop-bug',
      label: 'The classic var-in-loop bug',
      lang: 'javascript',
      code: `// ❌ Bug: all callbacks share the same 'i' reference
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// Output: 3  3  3   (the loop finishes before any timeout fires)

// ✅ Fix 1 — let creates a new binding per iteration
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// Output: 0  1  2

// ✅ Fix 2 — IIFE to capture the current value by value
for (var i = 0; i < 3; i++) {
  (function(j) {
    setTimeout(() => console.log(j), 100);
  })(i);
}`,
    },
    {
      t: 'callout',
      kind: 'tip',
      title: 'Stale closures in React',
      body: 'React hooks (useEffect, useCallback, event handlers) are closures. If a hook captures a state variable but that variable isn\'t listed in the dependency array, the hook will see a stale value from the first render forever. The react-hooks/exhaustive-deps ESLint rule catches this automatically.',
    },
  ],
  interview: [
    {
      q: 'What is a closure in JavaScript?',
      a: 'A closure is a function that retains access to its outer lexical scope even after the outer function has returned. In practice: any time you define a function inside another function and the inner function references outer variables, you have a closure. The JavaScript engine keeps those outer variables alive in memory as long as the inner function exists.',
    },
    {
      q: 'Give a practical use case for closures.',
      a: 'Several common patterns rely on closures: (1) Data privacy — wrapping a private variable that only the returned API can access. (2) Factory functions — makeAdder(n) returns a function that closes over n. (3) Memoization — caching results in a variable the memoized function closes over. (4) Event handlers — capturing specific context or data when the handler is created.',
    },
    {
      q: 'How can closures cause memory leaks?',
      a: 'A closure keeps its entire outer scope alive in memory. If that scope holds large data structures or DOM elements and the closure itself is held indefinitely (e.g. an event listener that\'s never removed, or a timer that never clears), the memory can never be garbage collected. The fix: always clean up event listeners and timers, and avoid capturing large objects in long-lived closures.',
    },
  ],
  traps: [
    {
      label: 'var in for loop — what prints?',
      tag: 'output',
      code: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}`,
      explanation: `Output: 3  3  3\n\nWhy: var is function-scoped, so there is only ONE i shared by all three setTimeout callbacks. By the time the event loop runs the timeouts (after the synchronous loop finishes), i has already incremented to 3.\n\nFix: Replace var with let — it creates a separate binding for each loop iteration, so each closure captures its own copy of i.`,
    },
  ],
};