export default {
  id: 'usestate',
  title: 'useState',
  desc: 'Local state that triggers re-renders',
  subtopics: [
    { id: 'basic-usage', label: 'Basic Usage' },
    { id: 'functional-updates', label: 'Functional Updates' },
    { id: 'object-state', label: 'Object State' },
    { id: 'lazy-initialization', label: 'Lazy Initialization' },
  ],
  notes: [
    {
      t: 'text',
      html: `<p><code>useState</code> is React's primary hook for local component state. It returns a pair: the current state value and a setter function. Calling the setter tells React to re-render the component with the new value.</p>`,
    },
    {
      t: 'code',
      id: 'basic-usage',
      label: 'Basic usage — a counter',
      lang: 'jsx',
      code: `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0); // initial value = 0

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>−</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}`,
    },
    {
      t: 'callout',
      kind: 'warn',
      title: 'State updates are asynchronous',
      body: "Calling setState does not immediately update the variable — it schedules a re-render. Reading state right after calling setState still gives you the old value within the same event handler. Use the functional update form when the new value depends on the current value.",
    },
    {
      t: 'code',
      id: 'functional-updates',
      label: 'Functional update form — always use this when new state depends on old',
      lang: 'jsx',
      code: `// ❌ Risky — 'count' from the closure might be stale
setCount(count + 1);

// ✅ Safe — callback always receives the latest committed state
setCount(prev => prev + 1);

// Why it matters — rapid fire updates:
function handleTripleClick() {
  // All three capture the same stale 'count' → ends up as count + 1
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}

function handleTripleClickFixed() {
  // Each update builds on the result of the previous one → count + 3
  setCount(prev => prev + 1);
  setCount(prev => prev + 1);
  setCount(prev => prev + 1);
}`,
    },
    {
      t: 'code',
      id: 'object-state',
      label: 'Object state — always spread to preserve other fields',
      lang: 'jsx',
      code: `const [user, setUser] = useState({ name: 'Alice', age: 30, role: 'admin' });

// ❌ Replaces the ENTIRE object — age and role are lost!
setUser({ name: 'Bob' }); // { name: 'Bob' }

// ✅ Spread the previous state, then override specific fields
setUser(prev => ({ ...prev, name: 'Bob' })); // { name: 'Bob', age: 30, role: 'admin' }

// For nested objects, spread each level you touch:
setUser(prev => ({
  ...prev,
  address: { ...prev.address, city: 'Bangalore' },
}));`,
    },
    {
      t: 'callout',
      kind: 'tip',
      id: 'lazy-initialization',
      title: 'Lazy initialization for expensive defaults',
      body: "If computing the initial state is expensive, pass a function to useState instead of a value. The function runs only on the first render: useState(() => expensiveComputation()). This avoids re-running the computation on every re-render.",
    },
  ],
  interview: [
    {
      q: 'When does React re-render a component?',
      a: "React re-renders when: (1) its own state changes via a setState call, (2) its parent re-renders and passes new props (unless wrapped in React.memo), (3) a Context it subscribes to changes. React bails out (skips re-render) if the new state is the same as the old state, using Object.is comparison — which is why mutating state directly (instead of creating new objects) doesn't trigger re-renders.",
    },
    {
      q: "What's the difference between setCount(count + 1) and setCount(prev => prev + 1)?",
      a: "The direct form (count + 1) closes over the current count value from the render — which can be stale in async callbacks, batched updates, or rapid successive calls. The functional form always receives the latest committed state as an argument, making it safe regardless of timing. Rule of thumb: if your new state value depends on the current state, always use the functional form.",
    },
    {
      q: 'Does React batch setState calls?',
      a: "Since React 18, all setState calls are batched automatically — including those in async callbacks, timeouts, and native event handlers. Before React 18, only calls inside React event handlers were batched. Batching means multiple setState calls in the same synchronous block result in only one re-render. You can opt out with flushSync() if you need an immediate render.",
    },
  ],
  traps: [
    {
      label: 'Stale state in async callback — what is the final count?',
      tag: 'output',
      code: `function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    // User clicks button, waits 3s, then count = ?
    setTimeout(() => {
      setCount(count + 1); // which 'count' does this see?
    }, 3000);
  }

  // User clicks the button 3 times quickly
  return <button onClick={handleClick}>{count}</button>;
}`,
      explanation: `Result after 3s: count = 1, not 3!\n\nAll three setTimeout callbacks capture count = 0 from their closures at click time. After 3 seconds, all three run setCount(0 + 1), so count ends up as 1.\n\nFix: Use the functional update form:\nsetCount(prev => prev + 1);\nThis reads the latest committed state at execution time, giving count = 3.`,
    },
    {
      label: "Setting state on unmounted component",
      tag: 'warning',
      code: `function UserCard({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch('/api/users/' + userId)
      .then(r => r.json())
      .then(data => setUser(data)); // safe?
  }, [userId]);
}
// Component unmounts while fetch is in-flight`,
      explanation: `In React 18+: calling setState on an unmounted component is silently ignored (no warning, no crash).\n\nIn React 17 and earlier: this caused a warning — "Can't perform a React state update on an unmounted component."\n\nBest practice: still add a cancellation check to avoid unnecessary work:\nuseEffect(() => {\n  let cancelled = false;\n  fetch(...).then(data => { if (!cancelled) setUser(data); });\n  return () => { cancelled = true; };\n}, [userId]);`,
    },
  ],
};
