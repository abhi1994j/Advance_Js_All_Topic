export const mapData = {
  id: "map",
  title: "Map & WeakMap",
  subtitle: "Key-Value Collections in JS",
  description: "JavaScript Map and WeakMap with methods, examples, destructuring, and real-world use cases.",
  icon: "🗺️",

  mapIntro: `A Map is a key-value data structure like an object, but with important differences: any value can be a key (not just strings/symbols), it maintains insertion order, and has a built-in .size property.`,

  mapVsObject: [
    { feature: "Key types", map: "Any value (objects, functions, primitives)", obj: "String or Symbol only" },
    { feature: "Order", map: "Insertion order guaranteed", obj: "ES2015+ mostly ordered (but not spec-guaranteed)" },
    { feature: "Size", map: ".size property", obj: "Object.keys(o).length" },
    { feature: "Iteration", map: "Directly iterable (for...of)", obj: "Needs Object.keys/entries" },
    { feature: "Default keys", map: "No inherited keys", obj: "Has prototype keys" },
    { feature: "Performance", map: "Better for frequent add/remove", obj: "Better for one-time setup" },
  ],

  mapMethods: [
    { name: "new Map(entries?)", desc: "Creates a new Map, optionally from [key, value] pairs.", code: `const m = new Map([["a", 1], ["b", 2]]);\nconst empty = new Map();` },
    { name: "map.set(key, val)", desc: "Adds or updates key-value pair. Returns the Map (chainable).", code: `const m = new Map();\nm.set("name", "Alice").set("age", 30);` },
    { name: "map.get(key)", desc: "Returns value for key, or undefined.", code: `m.get("name"); // "Alice"\nm.get("missing"); // undefined` },
    { name: "map.has(key)", desc: "Returns true if key exists.", code: `m.has("name"); // true\nm.has("role"); // false` },
    { name: "map.delete(key)", desc: "Removes key-value pair. Returns boolean.", code: `m.delete("age"); // true` },
    { name: "map.clear()", desc: "Removes all entries.", code: `m.clear(); // Map {}` },
    { name: "map.size", desc: "Number of entries.", code: `new Map([["a",1],["b",2]]).size; // 2` },
    { name: "map.keys()", desc: "Iterator of all keys.", code: `[...m.keys()]; // ["name","age"]` },
    { name: "map.values()", desc: "Iterator of all values.", code: `[...m.values()]; // ["Alice",30]` },
    { name: "map.entries()", desc: "Iterator of [key, value] pairs.", code: `[...m.entries()]; // [["name","Alice"],["age",30]]` },
    { name: "map.forEach(fn)", desc: "Calls fn(value, key, map) for each entry.", code: `m.forEach((val, key) => console.log(key, val));` },
  ],

  mapExamples: [
    {
      title: "Object as key (impossible with plain object)",
      code: `const cache = new Map();\nconst keyObj = { id: 1 };\ncache.set(keyObj, { data: "cached result" });\ncache.get(keyObj); // { data: "cached result" }`,
    },
    {
      title: "Convert Map ↔ Object",
      code: `// Map to Object\nconst obj = Object.fromEntries(map);\n\n// Object to Map\nconst map = new Map(Object.entries(obj));`,
    },
    {
      title: "Frequency counter",
      code: `function frequency(arr) {\n  return arr.reduce((map, val) => {\n    map.set(val, (map.get(val) || 0) + 1);\n    return map;\n  }, new Map());\n}\nfrequency([1,2,2,3,3,3]); // Map{1:1, 2:2, 3:3}`,
    },
    {
      title: "Memoization with Map",
      code: `function memoize(fn) {\n  const cache = new Map();\n  return function(...args) {\n    const key = JSON.stringify(args);\n    if (cache.has(key)) return cache.get(key);\n    const result = fn.apply(this, args);\n    cache.set(key, result);\n    return result;\n  };\n}`,
    },
  ],

  mapDestructuring: [
    {
      title: "Destructuring Map entries",
      code: `const m = new Map([["a", 1], ["b", 2]]);\n\n// for...of with destructuring\nfor (const [key, value] of m) {\n  console.log(key, value);\n}\n\n// Spread and destructure\nconst [[k1, v1], [k2, v2]] = [...m];`,
    },
    {
      title: "Convert to destructurable format",
      code: `const m = new Map([["name","Alice"],["age",30]]);\nconst { name, age } = Object.fromEntries(m);\nconsole.log(name, age); // "Alice" 30`,
    },
  ],

  weakMap: {
    intro: `WeakMap is like Map but keys MUST be objects (or registered symbols). The key references are weak — if the key object has no other references, it can be garbage collected. WeakMap is NOT iterable and has NO .size.`,
    methods: [
      { name: "weakMap.set(objKey, val)", desc: "Set value for object key.", code: `const wm = new WeakMap();\nconst el = document.getElementById("btn");\nwm.set(el, { clicks: 0 });` },
      { name: "weakMap.get(objKey)", desc: "Get value for object key.", code: `wm.get(el); // { clicks: 0 }` },
      { name: "weakMap.has(objKey)", desc: "Check if key exists.", code: `wm.has(el); // true` },
      { name: "weakMap.delete(objKey)", desc: "Delete entry.", code: `wm.delete(el);` },
    ],
    useCases: [
      { title: "Private class data", code: `const _private = new WeakMap();\nclass Circle {\n  constructor(r) { _private.set(this, { radius: r }); }\n  area() { return Math.PI * _private.get(this).radius**2; }\n}` },
      { title: "DOM node metadata (auto-cleanup)", code: `const meta = new WeakMap();\nfunction trackClicks(el) {\n  const data = meta.get(el) || { count: 0 };\n  data.count++;\n  meta.set(el, data);\n}` },
      { title: "Caching computed values for objects", code: `const cache = new WeakMap();\nfunction getExpensive(obj) {\n  if (cache.has(obj)) return cache.get(obj);\n  const result = expensiveCompute(obj);\n  cache.set(obj, result);\n  return result;\n}` },
    ],
  },

  reactUseCases: [
    { title: "Normalize API data", code: `const byId = new Map(users.map(u => [u.id, u]));\nconst user = byId.get(selectedId); // O(1) lookup` },
    { title: "Track DOM refs", code: `const nodeMap = new WeakMap();\nref.current && nodeMap.set(ref.current, { measured: true });` },
    { title: "Memoize expensive transforms", code: `const memo = new Map();\nconst getProcessed = (raw) => {\n  if (!memo.has(raw)) memo.set(raw, process(raw));\n  return memo.get(raw);\n};` },
    { title: "Multi-key caching", code: `const cache = new Map();\nconst key = JSON.stringify([userId, postId]);\nif (!cache.has(key)) cache.set(key, fetchData(userId, postId));` },
  ],
};
