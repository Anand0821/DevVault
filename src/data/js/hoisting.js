export default {
  id: 'hoisting',
  title: 'Hoisting',
  desc: 'How declarations are moved to the top of scope',
  subtopics: [
    { id: 'var-hoisting',        label: 'var Hoisting' },
    { id: 'function-hoisting',   label: 'Function Declarations' },
    { id: 'tdz',                 label: 'Temporal Dead Zone' },
  ],
  notes: [
    {
      t: 'text',
      html: `<p><strong>Hoisting</strong> is JavaScript's behavior of processing declarations before any code executes within a scope. The engine does a first pass, registering all declarations — only declarations, not initializations.</p>
<p style="margin-top:8px">The effect is <strong>dramatically different</strong> between <code>var</code>, function declarations, and <code>let</code>/<code>const</code>.</p>`,
    },
    {
      t: 'code',
      id: 'var-hoisting',
      label: 'var — hoisted and initialized to undefined',
      lang: 'javascript',
      code: `console.log(x); // undefined  ← no error!
var x = 5;
console.log(x); // 5

// What the JavaScript engine actually processes:
var x;           // declaration hoisted, initialized to undefined
console.log(x);  // undefined
x = 5;           // assignment stays in place
console.log(x);  // 5`,
    },
    {
      t: 'code',
      id: 'function-hoisting',
      label: 'Function declarations — fully hoisted with their body',
      lang: 'javascript',
      code: `// Works perfectly! Called before it's defined.
greet('Alice'); // "Hello, Alice"

function greet(name) {
  console.log('Hello, ' + name);
}

// ⚠️ Function EXPRESSIONS are NOT the same:
sayBye('Bob'); // ❌ TypeError: sayBye is not a function

var sayBye = function(name) {
  console.log('Goodbye, ' + name);
};
// var sayBye is hoisted (as undefined), but the
// function value is assigned only at runtime.`,
    },
    {
      t: 'callout',
      kind: 'danger',
      title: 'let and const — the Temporal Dead Zone (TDZ)',
      body: 'let and const ARE hoisted to the top of their block scope, but they are NOT initialized. Accessing them before the declaration line throws a ReferenceError. This window is called the Temporal Dead Zone.',
    },
    {
      t: 'code',
      id: 'tdz',
      label: 'Temporal Dead Zone (TDZ) with let and const',
      lang: 'javascript',
      code: `{
  // TDZ begins for 'a' — it's hoisted but uninitialized
  console.log(a); // ❌ ReferenceError: Cannot access 'a' before initialization

  let a = 10;     // TDZ ends — 'a' is now usable
  console.log(a); // 10
}

// Same for const:
console.log(PI); // ❌ ReferenceError
const PI = 3.14;

// typeof doesn't help either:
console.log(typeof b); // ❌ ReferenceError (unlike var, which gives 'undefined')
let b = 'hi';`,
    },
    {
      t: 'text',
      html: `<p><strong>Rule of thumb:</strong> Use <code>const</code> by default, <code>let</code> when you need to reassign, and never use <code>var</code>. You will eliminate an entire class of hoisting-related bugs instantly.</p>`,
    },
  ],
  interview: [
    {
      q: 'Is let/const hoisted?',
      a: 'Yes — let and const are hoisted to the top of their block scope. However, unlike var, they are NOT initialized. They enter the Temporal Dead Zone (TDZ) and remain there until the engine reaches their declaration line. Any access in the TDZ throws a ReferenceError. So they are technically hoisted, but practically inaccessible before their declaration.',
    },
    {
      q: 'What is the Temporal Dead Zone?',
      a: 'The TDZ is the region of a scope from the beginning of the block to the point where a let or const variable is declared. During this window, the variable exists in scope (is hoisted) but cannot be read or written — doing so throws a ReferenceError. The TDZ exists to catch bugs where you use a variable before logically initializing it.',
    },
    {
      q: "What's the difference between var and function declaration hoisting?",
      a: "Both are hoisted to the top of their containing scope (function or global), but var is only partially hoisted — it's initialized to undefined. Function declarations are fully hoisted with their entire body, which is why you can call a function declaration before its line appears in the code. This is why function expressions assigned to var don't work the same way.",
    },
  ],
  traps: [
    {
      label: 'Function expression vs declaration — what happens?',
      tag: 'output',
      code: `sayHi();    // What happens here?

var sayHi = function() {
  console.log('Hi!');
};`,
      explanation: `TypeError: sayHi is not a function\n\nWhy: var sayHi is hoisted and initialized to undefined. When sayHi() is called, sayHi is still undefined (the assignment hasn't run yet), so calling undefined as a function throws a TypeError.\n\nIf this were a function declaration instead:\n  function sayHi() { console.log('Hi!'); }\nIt would work fine — function declarations are fully hoisted with their body.`,
    },
    {
      label: 'Class declaration and TDZ',
      tag: 'output',
      code: `const p = new Person('Alice'); // What happens?

class Person {
  constructor(name) {
    this.name = name;
  }
}`,
      explanation: `ReferenceError: Cannot access 'Person' before initialization\n\nWhy: Class declarations, like let/const, are hoisted but NOT initialized. They enter the Temporal Dead Zone until the class declaration is evaluated.\n\nUnlike function declarations (which are fully hoisted), you must define a class before using it.`,
    },
  ],
};