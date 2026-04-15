export default {
  id: 'regex',
  title: 'Regular Expressions',
  desc: 'Complete reference for JavaScript regex patterns and methods',
  subtopics: [
    { id: 'syntax', label: 'Literal Syntax & Creation' },
    { id: 'flags', label: 'Flags' },
    { id: 'special', label: 'Special Characters' },
    { id: 'quantifiers', label: 'Quantifiers' },
    { id: 'classes', label: 'Character Classes' },
    { id: 'groups', label: 'Groups & Capturing' },
    { id: 'assertions', label: 'Assertions (Lookarounds)' },
    { id: 'string-methods', label: 'String Methods' },
    { id: 'regexp-methods', label: 'RegExp Methods' },
    { id: 'modern', label: 'Modern Additions' },
    { id: 'pitfalls', label: 'Common Pitfalls' },
    { id: 'validation', label: 'Validation Strategy' },
    { id: 'lookahead-deep', label: 'Lookahead Deep Dive' },
    { id: 'password', label: 'Password Regex' },
  ],
  notes: [
    {
      t: 'text',
      html: `<p>A thorough guide to JavaScript regex — syntax, methods, and real-world patterns. From literal syntax through ES2024 additions. Regular expressions are patterns used to match character combinations in strings.</p>`,
    },
    // ─── 01 LITERAL SYNTAX ───────────────────────────────────────────────────
    {
      t: 'code',
      id: 'syntax',
      label: 'Literal syntax vs constructor',
      lang: 'javascript',
      code: `// Literal form — compiled at load time (preferred)
const re  = /hello/gi;
const re2 = /^\\d{3}-\\d{4}$/;
const re3 = /(?<year>\\d{4})/u;

// Constructor form — evaluated at runtime
const word = "hello";
const re4  = new RegExp(word, "gi");

// escape special chars from user input:
const safe = word.replace(
  /[.*+?^$\${}()|[\\]\\\\]/g,
  '\\\\$&'
);
const re5 = new RegExp(safe, "gi");`,
    },
    {
      t: 'callout',
      kind: 'tip',
      title: 'Rule of thumb',
      body: 'Use the literal form whenever the pattern is known ahead of time. Switch to new RegExp() only when the pattern must be constructed dynamically — for example, a user-supplied search term or a config-driven list of forbidden words.',
    },
    // ─── 02 FLAGS ────────────────────────────────────────────────────────────
    {
      t: 'code',
      id: 'flags',
      label: 'Regex flags and their effects',
      lang: 'javascript',
      code: `// g — Global: find all matches, not just the first one
"aaa".match(/a/g); // ["a","a","a"]

// i — Case-insensitive: ignores upper/lower case distinction
/hello/i.test("HELLO"); // true

// m — Multiline: ^ and $ match start/end of each line, not just the string
/^hi/m.test("bye\\nhi"); // true

// s — Dot-All: . also matches newline characters (\\n)
/a.b/s.test("a\\nb"); // true

// u — Unicode: full Unicode support; enables \\p{} escapes and proper surrogate pair handling
/\\u{1F600}/u.test("😀"); // true

// v — Unicode Sets (ES2024): superset of u; enables set operations like && and -- inside [...]
/[\\p{Script=Greek}&&\\p{Letter}]/v

// y — Sticky: match only at lastIndex, no searching ahead. Useful for tokenizers and parsers
// re.lastIndex = 5; re.exec(str)
const re = /a/y;
re.lastIndex = 1;
re.exec("ba"); // ["a"] at position 1

// d — Indices (ES2022): adds indices property to match results
"hi".match(/h/d).indices; // [[0,1]]`,
    },
    // ─── 03 SPECIAL CHARACTERS ───────────────────────────────────────────────
    {
      t: 'code',
      id: 'special',
      label: 'Common special characters',
      lang: 'javascript',
      code: `.   // Any single character except \\n (use /s to include it)
\\d  // Digit — equivalent to [0-9]
\\D  // Non-digit — equivalent to [^0-9]
\\w  // Word character — [A-Za-z0-9_]
\\W  // Non-word character
\\s  // Whitespace — space, tab, newline, etc.
\\S  // Non-whitespace
\\b  // Word boundary (zero-width assertion)
\\B  // Non-word boundary
^   // Start of string (or line in /m mode)
$   // End of string (or line in /m mode)
\\n  // Newline character
\\t  // Tab character
|   // Alternation (OR)

// validate a simple email shape
/^\\w+@\\w+\\.\\w+$/.test("a@b.co") // true

// strip all whitespace
"h e l l o".replace(/\\s/g, "")
// → "hello"

// whole word match only — \\b matters
/\\bcat\\b/.test("concatenate") // false
/\\bcat\\b/.test("the cat sat") // true

// escape a literal dot with backslash
/3\\.14/.test("3.14") // true
/3\\.14/.test("3X14") // false

// alternation with |
/cat|dog|bird/.test("I have a dog") // true`,
    },
    // ─── 04 QUANTIFIERS ──────────────────────────────────────────────────────
    {
      t: 'code',
      id: 'quantifiers',
      label: 'Quantifiers and repetition',
      lang: 'javascript',
      code: `// Quantifiers define how many times the preceding element must appear.
// Greedy (default) — consume as many characters as possible.
// Lazy (append ?) — consume as few as possible.

*     // 0 or more times
+     // 1 or more times
?     // 0 or 1 times (optional)
{n}   // Exactly n times
{n,}  // n or more times
{n,m} // Between n and m times (inclusive)

// Lazy versions:
*?  +?  {n,}?  {n,m}?

// optional protocol in URL
/^(https?):\\/\\//   // matches "http://" and "https://"

// UK phone: 5-digit area + 6-digit number
/^0\\d{4}\\s?\\d{6}$/

// match an HTML tag (lazy — stops at first >)
/<[^>]+?>/g

// password: 8-20 chars
/^.{8,20}$/.test("mypassword") // true

// match 1+ whitespace sequences
"  hello   world  ".trim().replace(/\\s+/g, " ")`,
    },
    {
      t: 'callout',
      kind: 'tip',
      title: 'Greedy vs lazy',
      body: 'Given "<b>text</b>", the greedy pattern /<.+>/ matches the entire string from first < to last >. The lazy version /<.+?>/ matches only <b> — stopping at the earliest valid closing >. Lazy quantifiers are usually what you want when parsing delimited content like HTML tags.',
    },
    // ─── 05 CHARACTER CLASSES ────────────────────────────────────────────────
    {
      t: 'code',
      id: 'classes',
      label: 'Character classes and sets',
      lang: 'javascript',
      code: `[abc]        // a, b, or c
[^abc]       // any char except a, b, c
[a-z]        // any lowercase letter
[A-Z]        // any uppercase letter
[0-9]        // any digit (same as \\d)
[a-zA-Z0-9_] // same as \\w
[^\\s]         // non-whitespace (same as \\S)

// Unicode range example (Arabic script)
[\\u0600-\\u06FF]

// hex color code validation
/^#[0-9A-Fa-f]{6}$/.test("#1a2B3C") // true

// letters and spaces only (no numbers)
/^[A-Za-z\\s]+$/.test("John Doe") // true

// strip non-alphanumeric chars
"hi! there.".replace(/[^a-zA-Z0-9\\s]/g, "")
// → "hi there"

// vowels only
"hello".match(/[aeiou]/g) // ["e","o"]`,
    },
    {
      t: 'callout',
      kind: 'tip',
      title: 'Unicode property escapes (requires /u flag)',
      body: '\\p{Letter} — any Unicode letter (not just ASCII a–z)<br>\\p{Decimal_Number} — any Unicode digit including Arabic-Indic numerals<br>\\p{Script=Latin} — characters belonging to the Latin script<br>\\p{Emoji} — emoji characters<br>\\P{ASCII} — negated: non-ASCII characters',
    },
    // ─── 06 GROUPS & CAPTURING ───────────────────────────────────────────────
    {
      t: 'code',
      id: 'groups',
      label: 'Groups and capturing',
      lang: 'javascript',
      code: `// Capturing group (...) — saves the match
const m = "2024-04-07"
  .match(/(\\d{4})-(\\d{2})-(\\d{2})/);

m[1] // "2024" — year
m[2] // "04"   — month
m[3] // "07"   — day

// reformat: YYYY-MM-DD → DD/MM/YYYY
"2024-04-07".replace(
  /(\\d{4})-(\\d{2})-(\\d{2})/,
  "$3/$2/$1"
);
// → "07/04/2024"

// Named capturing group (?<n>...)
const re =
  /(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})/;

const { year, month, day }
  = re.exec("2024-04-07").groups;

// named backreference in replace
"2024-04-07".replace(
  re,
  "$<day>/$<month>/$<year>"
);
// → "07/04/2024"

// Non-capturing group (?:...) — groups without storing
/(?:ha){3}/.test("hahaha") // true — repeat "ha" 3 times
/(?:colour|color)/          // alternation without capturing
/https?:\\/\\/(?:www\\.)?/

// Backreferences — \\1 or \\k<name>
// detect doubled words
/\\b(\\w+)\\s+\\1\\b/.test("the the") // true

// named backreference: same opening/closing quote
const reQ = /(?<q>['"]).*?\\k<q>/;
reQ.test('"hello"') // true  (matched "...")
reQ.test('"hello\\'') // false (mismatched quotes)`,
    },
    // ─── 07 ASSERTIONS (LOOKAROUNDS) ─────────────────────────────────────────
    {
      t: 'code',
      id: 'assertions',
      label: 'Assertions (lookarounds)',
      lang: 'javascript',
      code: `// Lookarounds assert context without consuming characters.
// Zero-width — they don't become part of the match.

(?=...)   // Lookahead: match X only if followed by Y
(?!...)   // Negative lookahead: match X only if NOT followed by Y
(?<=...)  // Lookbehind: match X only if preceded by Y
(?<!...)  // Negative lookbehind: match X only if NOT preceded by Y

// ── Lookahead (?=...) ──
// digits followed by a currency symbol
"100€".match(/\\d+(?=€)/)[0] // "100"

// password validation: must contain a digit
/^(?=.*\\d)(?=.*[A-Z]).{8,}$/
  .test("Passw0rd") // true

// "foo" only when followed by "bar"
/foo(?=bar)/.test("foobar") // true

// ── Negative lookahead (?!...) ──
/foo(?!bar)/.test("foobar") // false
/foo(?!bar)/.test("foobaz") // true

// match .js files but not .test.js
/\\w+(?!\\.test)\\.js/

// digits not followed by px
/\\d+(?!px)/.exec("12px and 34em")
// matches "34" (the one before "em")

// ── Lookbehind (?<=...) ──
// extract number after "$" sign
"Price: $42".match(/(?<=\\$)\\d+/)[0]
// → "42"

// CSS value after colon-space
"color: red".match(/(?<=:\\s)\\w+/)[0]
// → "red"

// word after "un" prefix
/(?<=un)\\w+/.exec("unhappy")[0]
// → "happy"

// ── Negative lookbehind (?<!...) ──
// digits NOT preceded by "$"
"$42 and 99 items"
  .match(/(?<!\\$)\\d+/g)
// → ["99"]

/(?<!un)happy/.test("happy")   // true
/(?<!un)happy/.test("unhappy") // false`,
    },
    {
      t: 'callout',
      kind: 'tip',
      title: 'Key insight about lookarounds',
      body: 'Lookarounds are zero-width — they never become part of the matched text or advance the cursor. This makes them ideal for conditional validation (e.g., "must contain a number") and for extracting values from formatted strings without capturing the delimiter itself. You can stack multiple lookaheads to enforce independent rules simultaneously.',
    },
    // ─── 08 STRING METHODS ───────────────────────────────────────────────────
    {
      t: 'code',
      id: 'string-methods',
      label: 'String methods for regex',
      lang: 'javascript',
      code: `// ── str.match(regex) ──
// Without g: first match array (includes groups, index, input)
// With g: all matched strings as flat array (no group info)

// without g — rich result with groups and index
"cat bat sat".match(/([a-z])at/)
// → ["cat", "c", index: 0, input: "cat bat sat"]

// with g — just the strings, no groups
"cat bat sat".match(/[a-z]at/g)
// → ["cat", "bat", "sat"]

// null on no match — always check!
const m = "no digits".match(/\\d+/);
if (m) console.log(m[0]); // safe

// ── str.matchAll(regex) — ES2020, requires g flag ──
const re = /(\\d{4})-(\\d{2})/g;
const str = "2024-04 and 2025-01";

for (const m of str.matchAll(re)) {
  console.log(m[1], m[2]);
}
// 2024  04
// 2025  01

// collect into an array
const all = [...str.matchAll(re)];
all.map(m => ({ year: m[1], month: m[2] }));

// ── str.replace(regex, replacement) ──
// swap first and last name using group refs
"Smith, John".replace(/(\\w+), (\\w+)/, "$2 $1")
// → "John Smith"

// dynamic replacement with function
"a1 b2 c3".replace(/\\d+/g, n => n * 2)
// → "a2 b4 c6"

// special replacement tokens:
// $&  = the whole matched string
// $\`  = everything before the match
// $'  = everything after the match
"hello world".replace(/world/, "[$&]")
// → "hello [world]"

// capitalise first letter of each word
"hello world".replace(
  /\\b\\w/g,
  c => c.toUpperCase()
)
// → "Hello World"

// ── str.replaceAll(regex, replacement) — ES2021, requires g ──
"aabbcc".replaceAll(/b/g, "x")   // → "aaxxcc"
"1,2,3".replaceAll(/,/g, " | ") // → "1 | 2 | 3"

// ── str.search(regex) ──
"hello world".search(/world/)  // 6
"hello world".search(/xyz/)    // -1
// use > -1 as the truthy check
if (str.search(/pattern/) > -1) { /* found */ }

// ── str.split(regex) ──
// split on any run of whitespace
"one  two\\tthree".split(/\\s+/)
// → ["one", "two", "three"]

// split on comma or semicolon
"a,b;c,d".split(/[,;]/)
// → ["a", "b", "c", "d"]

// keep the delimiter in results (use a capturing group)
"one1two2three".split(/(\\d)/)
// → ["one", "1", "two", "2", "three"]`,
    },
    // ─── 09 REGEXP METHODS ───────────────────────────────────────────────────
    {
      t: 'code',
      id: 'regexp-methods',
      label: 'RegExp methods',
      lang: 'javascript',
      code: `// ── regex.test(str) — fastest boolean check ──
/^\\d{5}$/.test("90210")         // true  — US zip
/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/
  .test("user@example.com")       // true  — basic email
/^(?=.*\\d)(?=.*[A-Z]).{8,}$/
  .test("Passw0rd")               // true  — password rule

// ⚠️  The stateful g flag trap:
const re = /a/g;
re.test("aa"); // true  — lastIndex advances to 1
re.test("aa"); // true  — lastIndex advances to 2
re.test("aa"); // false — lastIndex wraps back to 0
// Fix: reset with  re.lastIndex = 0  before reuse

// ── regex.exec(str) — returns rich match array ──
const re2 = /(\\d+)/g;
let m;
while ((m = re2.exec("abc123def456")) !== null) {
  console.log(\`Found \${m[1]} at index \${m.index}\`);
}
// Found 123 at index 3
// Found 456 at index 9

// ── RegExp properties (read-only metadata) ──
const re3 = /hello/gi;

re3.source      // "hello"  — pattern without slashes
re3.flags       // "gi"     — flags as a string
re3.global      // true
re3.ignoreCase  // true
re3.multiline   // false
re3.sticky      // false
re3.unicode     // false
re3.lastIndex   // 0  — mutable; used by exec/test with g/y`,
    },
    {
      t: 'callout',
      kind: 'danger',
      title: 'The stateful g flag trap',
      body: 'When a regex with g (or y) is stored in a variable, test() and exec() advance lastIndex between calls. Calling the same regex in a loop or re-using it across different strings will give unexpected results. Always reset with re.lastIndex = 0, or use a fresh regex inside the loop.',
    },
    // ─── 10 MODERN ES2018–2024 ────────────────────────────────────────────────
    {
      t: 'code',
      id: 'modern',
      label: 'Modern ES2018–2024 additions',
      lang: 'javascript',
      code: `// ── Named capture groups — ES2018 ──
const re =
  /(?<y>\\d{4})-(?<m>\\d{2})-(?<d>\\d{2})/;
const { y, m, d } = re.exec("2024-04-07").groups;
// y="2024", m="04", d="07"

// ── Lookbehind assertions — ES2018 ──
/(?<=€)\\d+/.exec("€42")[0]   // "42"
/(?<!\\$)\\d+/g
  .exec("$5 and 10")[0]          // "10"

// ── Unicode property escapes — ES2018 (requires /u) ──
/\\p{Script=Greek}/u.test("α")    // true
/\\p{Emoji}/u.test("😀")           // true
/\\p{Uppercase_Letter}/u.test("É") // true
/\\P{ASCII}/u.test("ñ")            // true (negated)

// ── Dot-All flag /s — ES2018 ──
// before /s — ugly workaround
/begin[\\s\\S]+end/.test("begin\\nend") // true
// with /s — clean
/begin.+end/s.test("begin\\nend")    // true

// ── matchAll() — ES2020 (requires g flag) ──
const dates = [...
  "2024-01 and 2024-07"
  .matchAll(/(?<y>\\d{4})-(?<m>\\d{2})/g)
].map(m => m.groups);
// [{y:"2024",m:"01"}, {y:"2024",m:"07"}]

// ── Match indices flag /d — ES2022 ──
const mi = "hello".match(/e(ll)/d);
mi.indices[0]  // [1, 4] — whole match range
mi.indices[1]  // [2, 4] — group 1 range
// use case: syntax highlighting, text editors

// ── Unicode Sets flag /v — ES2024 ──
// intersection: Greek letters only
/[\\p{Script=Greek}&&\\p{Letter}]/v

// subtraction: letters excluding ASCII
/[\\p{Letter}--\\p{ASCII}]/v

// string literals in class
/[\\q{hello|world}]/v

// improved Unicode property support
/\\p{RGI_Emoji}/v  // emoji sequences

// ── Inline flags — ES2025 (Stage 4) ──
// "hello" is case-insensitive, "WORLD" is not
/(?i:hello) WORLD/

// turn off a flag for a sub-pattern
/(?-i:STRICT) (?i:flexible)/i`,
    },
    // ─── 11 COMMON PITFALLS ───────────────────────────────────────────────────
    {
      t: 'code',
      id: 'pitfalls',
      label: 'Common regex pitfalls',
      lang: 'javascript',
      code: `// 1. Always escape special sequences
// \\w → word characters  |  w → literally "w"
/\\w+/.test("hello")  // true  — matches word chars
/w+/.test("hello")   // false — looks for "w" chars

// \\d → digits  |  d → literally "d"
/\\d+/.test("42")     // true  — matches digits
/d+/.test("42")      // false — looks for "d" chars

// \\. → literal dot  |  . → any character
/3\\.14/.test("3X14") // false — dot is literal
/3.14/.test("3X14")  // true  — dot matches any char ⚠️

// Always escape these when you mean them literally:
// . * + ? ^ $ { } ( ) [ ] | \\

// 2. Use anchors for full-string validation
// WITHOUT anchors — partial match, passes validation!
/\\d{5}/.test("abc12345xyz")   // true ⚠️  — finds digits inside
/\\d{5}/.test("1234")          // false — 4 digits only

// WITH anchors — entire string must match
/^\\d{5}$/.test("abc12345xyz") // false — string has non-digits
/^\\d{5}$/.test("90210")       // true  — exactly 5 digits

// ^  → anchors to start of string (or line with /m)
// $  → anchors to end of string (or line with /m)
// Together: /^pattern$/ = whole string must match

// 3. Character classes vs quantifiers — don't mix them up
// ❌ Wrong — {4,} is inside [], treated as literal chars
/[\\w{4,}]/
// Matches: any word char, or literal "{", "4", ",", "}"
// Does NOT mean "4 or more word chars"

// ✔ Correct — quantifier is outside []
/\\w{4,}/
// Matches: 4 or more consecutive word characters

// More examples of the correct pattern:
/[a-z]{3}/   // ✔ exactly 3 lowercase letters
/\\d{2,4}/    // ✔ 2 to 4 digits
/[A-Z]{1,}/  // ✔ 1 or more uppercase letters

// 4. String vs regex in replace — behaviour differs
// String argument — replaces first match ONLY
"cats and cats".replace("cats", "dogs")
// → "dogs and cats"  ⚠️  second "cats" untouched

// Regex without g — also replaces first match only
"cats and cats".replace(/cats/, "dogs")
// → "dogs and cats"  ⚠️

// Regex with g — replaces ALL matches
"cats and cats".replace(/cats/g, "dogs")
// → "dogs and dogs"  ✔

// Regex with g + i — all matches, case-insensitive
"Cats and CATS".replace(/cats/gi, "dogs")
// → "dogs and dogs"  ✔`,
    },
    {
      t: 'callout',
      kind: 'warn',
      title: 'Validation rule',
      body: 'Any regex used for validation (email, zip code, password, phone number) should almost always start with ^ and end with $. If you forget them, malformed input like "not-an-email but contains@something.here and junk" will silently pass.',
    },
    // ─── 12 VALIDATION STRATEGY ───────────────────────────────────────────────
    {
      t: 'code',
      id: 'validation',
      label: 'Validation strategy — lookaheads',
      lang: 'javascript',
      code: `// ❌ Wrong approach — ordered sequence
/[a-z].*[A-Z].*\\d/

// Only passes if order is exactly:
// lowercase → anything → uppercase → anything → digit

"aB1"  // ✔ passes (lucky order)
"1Ba"  // ✘ fails  (digit comes first)
"aB1x" // ✔ passes
"a1B"  // ✘ fails  (digit before uppercase)

// ✔ Correct approach — independent lookaheads
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{8,}$/

// Each lookahead scans the whole string:
// (?=.*[a-z]) → contains a lowercase, anywhere
// (?=.*[A-Z]) → contains an uppercase, anywhere
// (?=.*\\d)    → contains a digit, anywhere
// .{8,}       → total length at least 8

"1Ba2xcde"  // ✔ passes — all rules met, any order
"alllower1" // ✘ fails  — no uppercase`,
    },
    {
      t: 'callout',
      kind: 'tip',
      title: 'Key principle',
      body: 'Use lookaheads at the start of the pattern for each independent requirement. The main pattern (.{8,}) handles the overall structure, while each (?=.*...) enforces a rule that must be satisfied somewhere in the string — completely order-independent.',
    },
    // ─── 13 LOOKAHEAD DEEP DIVE ───────────────────────────────────────────────
    {
      t: 'code',
      id: 'lookahead-deep',
      label: 'Lookahead deep dive — why .* is essential',
      lang: 'javascript',
      code: `// What lookahead does:
// (?=pattern) means: "From current position, check if this pattern can be found ahead"
// The cursor never moves — the pattern is not consumed

// Basic lookahead — checks from CURRENT position only
/a(?=b)/.test("ab")  // true  — "a" followed by "b"
/a(?=b)/.test("ac")  // false — "a" not followed by "b"

// The cursor never moves — "b" is not consumed
"ab".match(/a(?=b)/)[0]  // "a"  (not "ab")

// ❌ WITHOUT .* — only checks position 0
/^(?=[a-z])/.test("Hello")   // false — H is uppercase at pos 0
/^(?=[a-z])/.test("hello")   // true  — h is lowercase at pos 0
// Fails for "Hello1" even though it has a lowercase!

// ✔ WITH .* — scans the whole string
/^(?=.*[a-z])/.test("HELLO")  // false — no lowercase anywhere
/^(?=.*[a-z])/.test("HELLo")  // true  — "o" found at the end
/^(?=.*[a-z])/.test("1A2b3")  // true  — "b" found in the middle

// Tracing through "H3llo":
// .*  matches ""   → [a-z] checks "H" → fail → backtrack
// .*  matches "H"  → [a-z] checks "3" → fail → backtrack
// .*  matches "H3" → [a-z] checks "l" → ✔ SUCCESS
// Lookahead passes — there IS a lowercase somewhere

/^(?=.*[a-z])/.test("H3llo") // true

// Summary:
// (?=[a-z])   = "lowercase at THIS position"
// (?=.*[a-z]) = "lowercase ANYWHERE in the string"`,
    },
    {
      t: 'callout',
      kind: 'tip',
      title: 'Critical mental model',
      body: '.* inside a lookahead = "skip ahead to find this anywhere". Without .* → you only check one character at the current position. With .* → the regex engine searches the entire remaining input. This is why every rule in a multi-condition validation regex needs its own (?=.*condition) lookahead.',
    },
    // ─── 14 PASSWORD REGEX ────────────────────────────────────────────────────
    {
      t: 'code',
      id: 'password',
      label: 'Production-ready password regex',
      lang: 'javascript',
      code: `const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[\\W_]).{8,}$/;

// Breakdown of each part:
// ^              → start of string (anchor)
// (?=.*[a-z])    → must contain at least one lowercase letter
// (?=.*[A-Z])    → must contain at least one uppercase letter
// (?=.*\\d)       → must contain at least one digit
// (?=.*[\\W_])    → must contain at least one special char or _
// .{8,}          → total length must be 8 or more characters
// $              → end of string (anchor)

// Testing it:
passwordRegex.test("abc")          // ✘ too short, missing uppercase/digit/special
passwordRegex.test("alllowercase1") // ✘ no uppercase, no special char
passwordRegex.test("ALLUPPERCASE1!") // ✘ no lowercase
passwordRegex.test("NoDigitHere!")  // ✘ no digit
passwordRegex.test("Passw0rd")      // ✘ no special character
passwordRegex.test("Passw0rd!")     // ✔ lowercase + uppercase + digit + special + length
passwordRegex.test("1aB!xyzw")      // ✔ all rules met, any order
passwordRegex.test("correct_H0rse") // ✔ underscore counts as special via \\W_

// Extending the pattern:
// max length cap (e.g. 8–20 chars)
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[\\W_]).{8,20}$/

// require at least 2 digits
/^(?=.*[a-z])(?=.*[A-Z])(?=(?:.*\\d){2}).{8,}$/

// disallow spaces
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?!.*\\s).{8,}$/

// only allow certain special chars (! @ # $ % ^)
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^]).{8,}$/`,
    },
    {
      t: 'callout',
      kind: 'tip',
      title: 'Pattern to remember',
      body: 'Every independent validation rule gets its own (?=.*rule) lookahead at the front of the pattern. They all run from position 0 simultaneously, each scanning the whole string. The main body (.{8,}) only needs to check length and overall structure. Add or remove lookaheads freely without rewriting the whole pattern.',
    },
    {
      t: 'callout',
      kind: 'tip',
      title: 'Quick decision guide',
      body: 'Use regex.test() for boolean checks & validation.<br>Use str.match() for simple single-extraction (no g) or listing all matches (with g).<br>Use str.matchAll() when you need all matches with their captured groups.<br>Use str.replace(fn) when the replacement value needs to be computed dynamically.<br>Use str.search() when all you need is the position of the first match.<br>Always use ^...$ anchors in validation patterns to prevent partial matches.',
    },
  ],
  interview: [
    {
      q: 'What\'s the difference between literal regex (/pattern/) and new RegExp("pattern")?',
      a: 'Literal form is compiled at load time and preferred for static patterns - better performance and cleaner syntax. Constructor form is evaluated at runtime and essential when patterns come from variables or user input. With constructor, special characters in the variable must be escaped manually.',
    },
    {
      q: 'Explain the difference between greedy and lazy quantifiers.',
      a: 'Greedy quantifiers (*, +, {n,m}) consume as many characters as possible while still allowing the overall match to succeed. Lazy quantifiers (*?, +?, {n,m}?) consume as few characters as possible. For parsing delimited content like HTML tags, lazy quantifiers are usually what you want: /<.+?>/ matches only the first tag, while /<.+>/ matches from first opening to last closing tag.',
    },
    {
      q: 'What are lookarounds and why are they useful?',
      a: 'Lookarounds are zero-width assertions that check for patterns without consuming characters. Lookahead (?=...) checks what follows, negative lookahead (?!...) checks what doesn\'t follow, lookbehind (?<=...) checks what preceded, and negative lookbehind (?<!...) checks what didn\'t precede. They\'re essential for validation patterns where multiple independent rules must be satisfied, like password validation with (?=.*[a-z])(?=.*[A-Z])(?=.*\\d).',
    },
    {
      q: 'Why should validation regexes almost always use ^ and $ anchors?',
      a: 'Without anchors, regex matches anywhere inside the string, causing false positives. For example, /\\d{5}/.test("abc12345xyz") returns true because it finds digits inside, but /^\\d{5}$/.test("abc12345xyz") returns false because the entire string isn\'t exactly 5 digits. Anchors ensure the entire input matches the pattern, preventing malformed data from passing validation.',
    },
    {
      q: 'What\'s the "stateful g flag trap" and how do you avoid it?',
      a: 'When a regex with the g flag is stored in a variable, test() and exec() advance the lastIndex property between calls. Reusing the same regex can give unexpected results as it continues from where it left off. Fix by resetting re.lastIndex = 0 before reuse, or create a fresh regex inside loops. This is why regex.test() is often preferred over exec() for simple boolean checks.',
    },
    {
      q: 'How does the .* inside a lookahead make it scan the entire string?',
      a: 'Without .*, a lookahead like (?=[a-z]) only checks the current position. With .*, the pattern (?=.*[a-z]) means "starting from the current position, match zero or more characters (.*) and then check if the next character is a lowercase letter ([a-z])". The regex engine backtracks through every position in the string, effectively scanning the entire input. This is why validation patterns use multiple (?=.*rule) lookaheads - each scans independently for its requirement anywhere in the string.',
    },
  ],
  traps: [
    {
      label: 'Forgetting to escape special characters',
      tag: 'pitfall',
      code: `// ❌ Wrong - \\w becomes literal "w"
/w+/.test("hello"); // false - looking for "w" chars

// ✔ Correct - \\w is word character shorthand
/\\w+/.test("hello"); // true - matches word chars

// Common characters to escape when used literally:
. * + ? ^ $ { } ( ) [ ] | \\`,
      explanation: 'Backslash is what makes a shorthand a shorthand. Without it, you\'re matching a literal letter. Always escape these characters when you mean them literally.',
    },
    {
      label: 'Partial matches in validation',
      tag: 'pitfall',
      code: `// ❌ Wrong - no anchors, partial match passes
/\\d{5}/.test("abc12345xyz"); // true ⚠️ - finds digits inside

// ✔ Correct - anchors enforce full string match
/^\\d{5}$/.test("abc12345xyz"); // false - has non-digits
/^\\d{5}$/.test("90210");       // true  - exactly 5 digits`,
      explanation: 'Without ^ and $, patterns can match anywhere inside the string, causing false positives in validation. Always use anchors for validation patterns.',
    },
    {
      label: 'Character class quantifier confusion',
      tag: 'pitfall',
      code: `// ❌ Wrong - {4,} is inside [], treated as literal chars
/[\\w{4,}]/ // matches: word char OR literal "{", "4", ",", "}"

// ✔ Correct - quantifier outside []
/\\w{4,}/ // matches: 4 or more consecutive word characters`,
      explanation: 'Quantifiers like {4,} must appear outside square brackets. Inside [...], curly braces are treated as literal characters, not quantifiers.',
    },
    {
      label: 'Replace behavior confusion',
      tag: 'pitfall',
      code: `// String argument - replaces first match ONLY
"cats and cats".replace("cats", "dogs"); // "dogs and cats"

// Regex without g - also first match only
"cats and cats".replace(/cats/, "dogs"); // "dogs and cats"

// Regex with g - replaces ALL matches
"cats and cats".replace(/cats/g, "dogs"); // "dogs and dogs"`,
      explanation: 'Using a plain string in replace() only replaces the first occurrence. You need a regex with the g flag to replace all matches, regardless of whether you use a string or regex as the first argument.',
    },
    {
      label: 'Password validation order dependency',
      tag: 'pitfall',
      code: `// ❌ Wrong - enforces specific order
/[a-z].*[A-Z].*\\d/
// "aB1" passes (lucky order)
// "1Ba" fails (digit first)

// ✔ Correct - order-independent lookaheads
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{8,}$/`,
      explanation: 'Sequential patterns enforce character order. Real passwords never follow rigid sequences. Use multiple (?=.*rule) lookaheads at the start for order-independent validation where each rule is checked independently across the entire string.',
    },
  ],
};