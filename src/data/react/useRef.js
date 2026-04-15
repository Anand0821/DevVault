export default {
  id: 'useref',
  title: 'useRef',
  desc: 'Mutable values and DOM access without re-renders',
  subtopics: [
    { id: 'dom-access', label: 'DOM Access' },
    { id: 'mutable-values', label: 'Mutable Values' },
    { id: 'previous-value', label: 'Tracking Previous Values' },
    { id: 'ref-vs-state', label: 'useRef vs useState' },
  ],
  notes: [
    {
      t: 'text',
      html: `<p><code>useRef</code> returns a mutable object <code>{ current: initialValue }</code> that persists for the entire lifetime of the component. The critical difference from <code>useState</code>: <strong>mutating <code>ref.current</code> does NOT trigger a re-render</strong>.</p>
<p style="margin-top:8px">useRef has two primary use cases: (1) accessing DOM nodes imperatively, (2) storing mutable values that shouldn't cause re-renders.</p>`,
    },
    {
      t: 'code',
      id: 'dom-access',
      label: 'DOM ref — focus an input programmatically',
      lang: 'jsx',
      code: `import { useRef, useEffect } from 'react';

function SearchBox() {
  const inputRef = useRef(null); // will point to the <input> DOM node

  useEffect(() => {
    inputRef.current.focus(); // direct DOM access after mount
  }, []);

  function handleClear() {
    inputRef.current.value = ''; // direct DOM write
    inputRef.current.focus();
  }

  return (
    <div>
      <input ref={inputRef} placeholder="Search..." />
      <button onClick={handleClear}>Clear</button>
    </div>
  );
}`,
    },
    {
      t: 'code',
      id: 'mutable-values',
      label: 'Storing a timer ID — no re-render needed',
      lang: 'jsx',
      code: `function Stopwatch() {
  const [elapsed, setElapsed] = useState(0);
  const timerRef = useRef(null); // persists between renders, no re-render on change

  function start() {
    if (timerRef.current) return; // already running
    timerRef.current = setInterval(() => {
      setElapsed(s => s + 1);
    }, 1000);
  }

  function stop() {
    clearInterval(timerRef.current);
    timerRef.current = null;
  }

  return (
    <div>
      <p>{elapsed}s</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
    </div>
  );
}`,
    },
    {
      t: 'callout',
      kind: 'tip',
      id: 'ref-vs-state',
      title: 'useRef vs useState — how to choose',
      body: "Use useState when you need the UI to update when the value changes. Use useRef when you need a value to persist between renders but changing it should NOT cause a re-render: timer IDs, previous values, socket connections, DOM nodes, or any mutable container you want to share across renders.",
    },
    {
      t: 'code',
      id: 'previous-value',
      label: 'Tracking the previous value of a prop or state',
      lang: 'jsx',
      code: `function usePreivousValue(value) {
  const ref = useRef();

  useEffect(() => {
    // This runs AFTER render, so ref.current still holds
    // the value from the PREVIOUS render during render itself
    ref.current = value;
  });

  return ref.current; // returns the previous value
}

function Counter({ count }) {
  const prevCount = usePreivousValue(count);
  return <p>Now: {count} | Before: {prevCount}</p>;
}`,
    },
  ],
  interview: [
    {
      q: 'When would you use useRef instead of useState?',
      a: 'useRef when: (1) you need a value to persist across renders without causing re-renders — timer IDs, socket connections, scroll position, whether the component is mounted, (2) you need to access or manipulate a DOM element directly (focusing, measuring, animating), (3) you want to hold a mutable "instance variable" like in class components. Use useState when you need changes to trigger a UI update.',
    },
    {
      q: 'Can you read ref.current during the render phase?',
      a: "Technically yes, but it's not recommended. Refs are mutable and their reads are synchronous — reading a ref during render works, but in React's Concurrent Mode the render function may be called multiple times before committing. If you write to a ref in render and then read it in the same render pass, you may see inconsistent values. Keep ref reads/writes in event handlers or effects.",
    },
  ],
  traps: [
    {
      label: 'Accessing ref.current before the component mounts',
      tag: 'pitfall',
      code: `function AutoFocus() {
  const inputRef = useRef(null);

  // ❌ Called during render — DOM doesn't exist yet
  inputRef.current.focus();

  return <input ref={inputRef} />;
}`,
      explanation: `TypeError: Cannot read properties of null (reading 'focus')\n\nWhy: During the first render, the DOM node hasn't been created yet. inputRef.current is still null (the initial value). React attaches the ref AFTER the component renders and commits to the DOM.\n\nFix: Move DOM access into useEffect:\nuseEffect(() => {\n  inputRef.current.focus();\n}, []);`,
    },
    {
      label: 'Expecting ref change to re-render the component',
      tag: 'pitfall',
      code: `function NameDisplay() {
  const nameRef = useRef('Alice');

  function changeName() {
    nameRef.current = 'Bob'; // does this update the UI?
  }

  return (
    <div>
      <p>{nameRef.current}</p>
      <button onClick={changeName}>Change</button>
    </div>
  );
}`,
      explanation: `Clicking "Change" does NOT update the displayed name.\n\nWhy: Mutating ref.current never triggers a re-render. React has no way to detect ref mutations. The paragraph still shows "Alice" even though nameRef.current is now "Bob".\n\nFix: If you need the UI to update, use useState:\nconst [name, setName] = useState('Alice');\n// setName('Bob') triggers re-render`,
    },
  ],
};
