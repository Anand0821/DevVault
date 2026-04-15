export default {
  id: 'useeffect',
  title: 'useEffect',
  desc: 'Side effects after render: fetching, subscriptions, timers',
  subtopics: [
    { id: 'basic-effect', label: 'Basic Effect Pattern' },
    { id: 'dependency-array', label: 'Dependency Array' },
    { id: 'data-fetching', label: 'Data Fetching' },
    { id: 'cleanup', label: 'Cleanup Functions' },
  ],
  notes: [
    {
      t: 'text',
      html: `<p><code>useEffect</code> lets you synchronize your component with external systems — network requests, subscriptions, timers, DOM manipulation — things that can't (or shouldn't) happen during the render itself. It runs <strong>after</strong> the browser paints, not during render.</p>`,
    },
    {
      t: 'code',
      id: 'basic-effect',
      label: 'Full pattern — effect with cleanup',
      lang: 'jsx',
      code: `import { useState, useEffect } from 'react';

function WindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    // 1. Run the side effect
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handler);

    // 2. Return a cleanup function
    //    Runs before the NEXT effect AND on unmount
    return () => window.removeEventListener('resize', handler);

  }, []); // 3. Dependency array — [] means "run once on mount"

  return <p>Window width: {width}px</p>;
}`,
    },
    {
      t: 'text',
      id: 'dependency-array',
      html: `<p>The <strong>dependency array</strong> is the most important argument to get right:</p>
<ul style="padding-left:1.2em;margin-top:6px;line-height:2">
  <li><code>[]</code> — run once on mount; cleanup on unmount</li>
  <li><code>[dep1, dep2]</code> — run on mount + whenever any dep changes</li>
  <li><em>no array</em> — run after <strong>every</strong> render (rarely correct)</li>
</ul>`,
    },
    {
      t: 'callout',
      kind: 'danger',
      title: 'Missing dependencies → stale closures',
      body: "If your effect uses a state variable or prop but you omit it from the deps array, the effect closes over a stale value from the first render and never sees updates. React's ESLint plugin (react-hooks/exhaustive-deps) catches this. Don't suppress that warning — fix it.",
    },
    {
      t: 'code',
      id: 'data-fetching',
      label: 'Data fetching — cancellation to avoid race conditions',
      lang: 'jsx',
      code: `function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    async function load() {
      const res  = await fetch('/api/users/' + userId);
      const data = await res.json();
      if (!cancelled) {       // guard: don't set state after unmount/re-run
        setUser(data);
        setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; }; // cleanup when userId changes

  }, [userId]); // re-run whenever userId changes

  if (loading) return <p>Loading...</p>;
  return <h1>{user?.name}</h1>;
}`,
    },
    {
      t: 'callout',
      kind: 'warn',
      id: 'cleanup',
      title: "Don't make the useEffect callback itself async",
      body: "useEffect's callback must return either nothing or a cleanup function. An async function returns a Promise — React sees the Promise and ignores it, but you also can't return a cleanup function synchronously. Define an async function inside the effect and call it immediately (as shown above).",
    },
  ],
  interview: [
    {
      q: 'What is the cleanup function in useEffect and when does it run?',
      a: "The function returned from a useEffect callback is the cleanup function. It runs: (1) before the effect runs again due to a dependency change — React cleans up the old effect before starting the new one, and (2) when the component unmounts. It's essential for preventing memory leaks: always clean up event listeners, timers, WebSocket connections, and any subscriptions you set up.",
    },
    {
      q: "What's the difference between [], [dep], and no dependency array?",
      a: "No array: effect runs synchronously after every render — typically causes bugs or infinite loops. []: runs once after the initial render, cleanup runs once on unmount — equivalent to componentDidMount + componentWillUnmount. [dep]: runs after mount and whenever dep changes, with cleanup running before each re-run — equivalent to componentDidUpdate with an equality check on dep.",
    },
    {
      q: 'Why does useEffect run after the paint, not before?',
      a: "By default, useEffect is deferred — React waits for the browser to finish painting before running effects. This ensures the UI update (render) is never blocked by potentially slow side effects like network requests. If you need to run an effect synchronously before the paint (e.g. to measure DOM layout and then update state to avoid visual flicker), use useLayoutEffect instead.",
    },
  ],
  traps: [
    {
      label: 'Infinite re-render loop',
      tag: 'infinite-loop',
      code: `function BadComponent() {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData([1, 2, 3]); // ← no dependency array!
  }); // runs after EVERY render

  return <div>{data.length}</div>;
}`,
      explanation: `Infinite loop!\n1. Component renders\n2. useEffect runs (no deps = after every render)\n3. setData triggers a re-render\n4. useEffect runs again → infinite loop\n\nFix: Add [] to run only once on mount:\nuseEffect(() => { setData([1, 2, 3]); }, []);`,
    },
    {
      label: 'Object/array in deps causes re-runs every render',
      tag: 'pitfall',
      code: `function ProfileCard({ userId }) {
  const options = { id: userId, theme: 'dark' }; // new object each render

  useEffect(() => {
    loadProfile(options);
  }, [options]); // does this run only when userId changes?
}`,
      explanation: `No — it runs on every render!\n\nWhy: options is a new object literal created on every render. React compares deps with Object.is, and two different object references are never equal, so the effect re-runs every time.\n\nFix: List the actual primitive values you depend on:\nuseEffect(() => {\n  loadProfile({ id: userId, theme: 'dark' });\n}, [userId]); // only re-runs when userId changes`,
    },
  ],
};
