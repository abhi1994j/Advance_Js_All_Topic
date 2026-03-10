export const stringData = {
  id: "strings",
  title: "Strings in JavaScript",
  subtitle: "Complete String Reference",
  description: "Every string method with examples, React patterns, string CRUD, and tricky string challenges.",
  icon: "📝",

  methods: [
    { name: "length", category: "Property", desc: "Number of characters in the string.", code: `"hello".length; // 5` },
    { name: "charAt(i)", category: "Access", desc: "Returns character at index i.", code: `"hello".charAt(1); // "e"` },
    { name: "charCodeAt(i)", category: "Access", desc: "Returns UTF-16 code of char at index.", code: `"A".charCodeAt(0); // 65` },
    { name: "codePointAt(i)", category: "Access", desc: "Returns Unicode code point at index.", code: `"😀".codePointAt(0); // 128512` },
    { name: "at(i)", category: "Access", desc: "Returns character at index. Negative from end.", code: `"hello".at(-1); // "o"` },
    { name: "indexOf(str)", category: "Search", desc: "Returns first occurrence index, -1 if not found.", code: `"hello".indexOf("l"); // 2` },
    { name: "lastIndexOf(str)", category: "Search", desc: "Returns last occurrence index.", code: `"hello".lastIndexOf("l"); // 3` },
    { name: "includes(str)", category: "Search", desc: "Returns true if string contains substring.", code: `"hello world".includes("world"); // true` },
    { name: "startsWith(str)", category: "Search", desc: "Returns true if string starts with given value.", code: `"hello".startsWith("he"); // true` },
    { name: "endsWith(str)", category: "Search", desc: "Returns true if string ends with given value.", code: `"hello".endsWith("lo"); // true` },
    { name: "search(regex)", category: "Search", desc: "Returns index of first regex match.", code: `"hello 123".search(/\\d+/); // 6` },
    { name: "match(regex)", category: "Search", desc: "Returns array of matches.", code: `"test 1 2 3".match(/\\d/g); // ["1","2","3"]` },
    { name: "matchAll(regex)", category: "Search", desc: "Returns iterator of all matches with groups.", code: `[..."a1b2".matchAll(/([a-z])(\\d)/g)].map(m=>m[0]); // ["a1","b2"]` },
    { name: "slice(start, end)", category: "Extract", desc: "Extracts part of string. Negative indexes from end.", code: `"hello".slice(1,3); // "el"\n"hello".slice(-2); // "lo"` },
    { name: "substring(start, end)", category: "Extract", desc: "Like slice but treats negatives as 0.", code: `"hello".substring(1,3); // "el"` },
    { name: "substr(start, length)", category: "Extract (deprecated)", desc: "Extracts length chars from start (deprecated).", code: `"hello".substr(1,3); // "ell"` },
    { name: "split(sep)", category: "Transform", desc: "Splits string into array.", code: `"a,b,c".split(","); // ["a","b","c"]\n"hi".split(""); // ["h","i"]` },
    { name: "replace(search, rep)", category: "Transform", desc: "Replaces first occurrence.", code: `"aabbcc".replace("bb","XX"); // "aaXXcc"` },
    { name: "replaceAll(search, rep)", category: "Transform", desc: "Replaces all occurrences.", code: `"aabba".replaceAll("a","X"); // "XXbbX"` },
    { name: "toUpperCase()", category: "Transform", desc: "Returns string in UPPERCASE.", code: `"hello".toUpperCase(); // "HELLO"` },
    { name: "toLowerCase()", category: "Transform", desc: "Returns string in lowercase.", code: `"HELLO".toLowerCase(); // "hello"` },
    { name: "toLocaleUpperCase()", category: "Transform", desc: "Uppercase with locale rules.", code: `"istanbul".toLocaleUpperCase("tr"); // "İSTANBUL"` },
    { name: "toLocaleLowerCase()", category: "Transform", desc: "Lowercase with locale rules.", code: `"İSTANBUL".toLocaleLowerCase("tr"); // "istanbul"` },
    { name: "trim()", category: "Whitespace", desc: "Removes leading and trailing whitespace.", code: `"  hello  ".trim(); // "hello"` },
    { name: "trimStart()", category: "Whitespace", desc: "Removes leading whitespace.", code: `"  hello  ".trimStart(); // "hello  "` },
    { name: "trimEnd()", category: "Whitespace", desc: "Removes trailing whitespace.", code: `"  hello  ".trimEnd(); // "  hello"` },
    { name: "padStart(len, pad)", category: "Padding", desc: "Pads string from start to target length.", code: `"5".padStart(3,"0"); // "005"` },
    { name: "padEnd(len, pad)", category: "Padding", desc: "Pads string from end to target length.", code: `"5".padEnd(3,"0"); // "500"` },
    { name: "repeat(n)", category: "Transform", desc: "Returns string repeated n times.", code: `"ab".repeat(3); // "ababab"` },
    { name: "concat(...strs)", category: "Transform", desc: "Concatenates strings.", code: `"hello".concat(" ", "world"); // "hello world"` },
    { name: "normalize(form)", category: "Unicode", desc: "Returns Unicode normalized form.", code: `"\\u00e9".normalize("NFD"); // "e\u0301"` },
    { name: "localeCompare(str)", category: "Compare", desc: "Locale-aware comparison. Returns -1, 0, or 1.", code: `"a".localeCompare("b"); // -1` },
    { name: "String.fromCharCode(n)", category: "Static", desc: "Creates string from char code(s).", code: `String.fromCharCode(65,66); // "AB"` },
    { name: "String.fromCodePoint(n)", category: "Static", desc: "Creates string from code point(s).", code: `String.fromCodePoint(128512); // "😀"` },
    { name: "String.raw`...`", category: "Static", desc: "Raw string template tag — no escape processing.", code: `String.raw\`Hello\\nWorld\`; // "Hello\\nWorld"` },
  ],

  reactUseCases: [
    { method: "trim()/toLowerCase()", use: "Form validation & normalization", code: `const clean = input.trim().toLowerCase();\nif (!clean) setError("Required");` },
    { method: "includes()", use: "Search filtering", code: `const results = items.filter(i =>\n  i.name.toLowerCase().includes(query.toLowerCase()));` },
    { method: "split()/join()", use: "Tag/chip inputs", code: `const tags = input.split(",").map(t => t.trim());\nsetTags(tags);` },
    { method: "replace()/replaceAll()", use: "Highlight text", code: `const highlighted = text.replace(\n  new RegExp(query, "gi"),\n  match => \`<mark>\${match}</mark>\`\n);` },
    { method: "padStart()", use: "Display formatting", code: `const time = \`\${h.toString().padStart(2,"0")}:\${m.toString().padStart(2,"0")}\`;` },
    { method: "slice()", use: "Truncate text", code: `const truncated = text.length > 100 ? text.slice(0,100) + "..." : text;` },
    { method: "template literals", use: "Dynamic class names / messages", code: `const cls = \`btn btn-\${variant} \${disabled ? "opacity-50" : ""}\`;` },
    { method: "toUpperCase()", use: "Display formatting", code: `<span className="label">{label.toUpperCase()}</span>` },
  ],

  crud: {
    create: {
      label: "Create",
      code: `// String creation\nconst s1 = "hello";\nconst s2 = String(42);        // "42"\nconst s3 = (42).toString();   // "42"\nconst s4 = \`Hello \${"World"}\`; // template literal\n\n// Concatenate / build\nconst full = "Hello" + " " + "World";\nconst arr = ["a","b","c"].join("-"); // "a-b-c"`,
    },
    read: {
      label: "Read",
      code: `const s = "Hello World";\n\ns[0];              // "H"\ns.charAt(0);       // "H"\ns.at(-1);          // "d"\ns.slice(6);        // "World"\ns.indexOf("o");    // 4\ns.includes("World"); // true\ns.length;          // 11`,
    },
    update: {
      label: "Update",
      code: `// Strings are IMMUTABLE — always returns new string\nconst s = "hello world";\n\nconst upper = s.toUpperCase();\nconst replaced = s.replace("world","JS");\nconst trimmed = "  hi  ".trim();\nconst padded = "5".padStart(3,"0"); // "005"`,
    },
    delete: {
      label: "Delete",
      code: `const s = "hello world";\n\n// Remove substring\nconst noWorld = s.replace(" world","");\n\n// Remove by regex\nconst noVowels = s.replace(/[aeiou]/gi,"");\n\n// Remove char at index\nconst removeAt = (str, i) =>\n  str.slice(0,i) + str.slice(i+1);`,
    },
  },

  challenges: [
    {
      q: "Reverse a string without using .split().reverse().join().",
      solution: `function reverse(str) {\n  let result = "";\n  for (let i = str.length - 1; i >= 0; i--)\n    result += str[i];\n  return result;\n}\n// or: [...str].reduce((acc,c) => c+acc, "")`,
    },
    {
      q: "Check if a string is a palindrome (ignoring spaces and case).",
      solution: `function isPalindrome(str) {\n  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g,"");\n  return cleaned === [...cleaned].reverse().join("");\n}`,
    },
    {
      q: "Find the longest substring without repeating characters.",
      solution: `function longestUnique(s) {\n  let map = new Map(), max = 0, left = 0;\n  for (let right = 0; right < s.length; right++) {\n    if (map.has(s[right])) left = Math.max(left, map.get(s[right])+1);\n    map.set(s[right], right);\n    max = Math.max(max, right-left+1);\n  }\n  return max;\n}`,
    },
    {
      q: "Convert a string to title case.",
      solution: `const titleCase = str =>\n  str.toLowerCase().replace(/\\b\\w/g, c => c.toUpperCase());\ntitleCase("hello world"); // "Hello World"`,
    },
    {
      q: "Count vowels in a string.",
      solution: `const countVowels = str =>\n  (str.match(/[aeiou]/gi) || []).length;\ncountVowels("hello world"); // 3`,
    },
  ],
};
