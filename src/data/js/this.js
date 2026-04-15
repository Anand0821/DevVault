export default {
  id: 'this',
  title: 'The `this` Keyword',
  desc: 'How context binding works in JavaScript',
  subtopics: [
    { id: 'default-binding',   label: 'Default Binding' },
    { id: 'implicit-binding',  label: 'Implicit Binding' },
    { id: 'explicit-binding',  label: 'Explicit Binding' },
    { id: 'arrow-this',        label: 'Arrow Functions & this' },
  ],
  notes: [
    {
      t: 'text',
      html: `<p>In JavaScript, <code>this</code> is determined at <strong>call time</strong>, not at definition time (the exception is arrow functions). There are four binding rules, applied in order of precedence: <strong>new</strong> → <strong>explicit</strong> → <strong>implicit</strong> → <strong>default</strong>.</p>`,
    },
    {
      t: 'code',
      id: 'default-binding',
      label: 'Default binding — standalone function call',
      lang: 'javascript',
      code: `function showThis() {
  console.log(this);
}

showThis(); // window (browser non-strict) or global (Node)

// In strict mode:
'use strict';
function showThisStrict() {
  console.log(this); // undefined
}
showThisStrict();`,
    },
    {
      t: 'code',
      id: 'implicit-binding',
      label: 'Implicit binding — method call via object',
      lang: 'javascript',
      code: `const user = {
  name: 'Alice',
  greet() {
    console.log('Hello, ' + this.name);
  },
};

user.greet(); // "Hello, Alice" — this = user (left of the dot)

// ⚠️ Implicit binding is LOST when a method is extracted:
const fn = user.greet;
fn(); // "Hello, undefined" — this = global/undefined
      // The 'dot' is gone, so the binding is gone.`,
    },
    {
      t: 'code',
      id: 'explicit-binding',
      label: 'Explicit binding — call, apply, bind',
      lang: 'javascript',
      code: `function greet(greeting, punctuation) {
  console.log(greeting + ', ' + this.name + punctuation);
}

const user = { name: 'Bob' };

greet.call(user, 'Hello', '!');      // "Hello, Bob!" — args spread
greet.apply(user, ['Hi', '?']);      // "Hi, Bob?"    — args as array

const boundGreet = greet.bind(user); // returns a new, permanently bound fn
boundGreet('Hey', '.');              // "Hey, Bob."
boundGreet.call({ name: 'Eve' }, 'Yo', '!'); // "Hey, Bob." — bind wins`,
    },
    {
      t: 'callout',
      kind: 'tip',
      title: 'Arrow functions inherit this — no own binding',
      body: "Arrow functions do not have their own this. They capture this from the enclosing lexical scope at the time they are defined. This makes them ideal for callbacks, but they cannot be used as constructors and you can't change their this with call/apply/bind.",
    },
    {
      t: 'code',
      id: 'arrow-this',
      label: 'Arrow functions solve the this-in-callback problem',
      lang: 'javascript',
      code: `class Timer {
  constructor() {
    this.count = 0;
  }

  start() {
    // ❌ Regular function — 'this' in callback is NOT the Timer
    setInterval(function() {
      this.count++; // TypeError or NaN — 'this' is global/undefined
    }, 1000);

    // ✅ Arrow function — inherits 'this' from start()
    setInterval(() => {
      this.count++; // correctly refers to the Timer instance
    }, 1000);
  }
}`,
    },
  ],
  interview: [
    {
      q: "What does 'this' refer to in an arrow function?",
      a: "Arrow functions don't have their own this binding. They inherit this from the enclosing lexical scope where they were defined — whatever this was in the outer function or class at the moment the arrow was created. This value is fixed and cannot be overridden with call, apply, or bind.",
    },
    {
      q: 'How do you permanently fix the this binding of a method?',
      a: "Three approaches: (1) .bind(context) — greet.bind(user) returns a new function with this permanently set to user. (2) Arrow function as class field — name = () => {} captures this lexically in the constructor. (3) Store this in a variable — const self = this in the outer function, then use self in callbacks. In modern code, arrow class fields are cleanest.",
    },
    {
      q: 'What does new do to this?',
      a: "When a function is called with new: (1) a brand new empty object is created, (2) its prototype is linked to the constructor's prototype, (3) this inside the constructor refers to that new object, (4) unless the constructor explicitly returns an object, the new object is returned. new binding has the highest precedence — it overrides even bind.",
    },
  ],
  traps: [
    {
      label: 'this lost in setTimeout — what prints?',
      tag: 'output',
      code: `const obj = {
  name: 'Alice',
  greet() {
    setTimeout(function() {
      console.log('Hello, ' + this.name);
    }, 100);
  },
};

obj.greet();`,
      explanation: `Prints: "Hello, undefined" (or "Hello, " in browsers)\n\nWhy: The setTimeout callback is a regular function. When the timer fires, it's called by the browser's timer mechanism — not by obj. So 'this' defaults to the global object (window.name is "" in browsers, not "Alice").\n\nFix: Use an arrow function:\nsetTimeout(() => console.log('Hello, ' + this.name), 100);\nArrow inherits 'this' from greet(), which is obj.`,
    },
    {
      label: 'Method extracted — this disappears',
      tag: 'output',
      code: `const counter = {
  value: 0,
  increment() { this.value++; },
};

const inc = counter.increment;
inc();
console.log(counter.value); // What prints?`,
      explanation: `Prints: 0\n\nWhy: When increment is extracted into inc and called without a receiver (inc()), this inside the function is the global object (or undefined in strict mode), not counter. So this.value++ increments window.value, not counter.value.\n\nFix:\n  const inc = counter.increment.bind(counter);\nor call it as counter.increment() directly.`,
    },
  ],
};