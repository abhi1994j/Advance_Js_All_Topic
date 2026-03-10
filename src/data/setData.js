export const setData = {
  id: "set",
  title: "Set & WeakSet",
  subtitle: "Unique Value Collections",
  description: "JavaScript Set and WeakSet with methods, examples, and practical use cases for managing unique values.",
  icon: "🔵",

  setIntro: `A Set is a collection of unique values. Unlike arrays, a Set cannot contain duplicate values. It maintains insertion order and is directly iterable.`,

  setVsArray: [
    { feature: "Duplicates", set: "Automatically removed", arr: "Allowed" },
    { feature: "Lookup (has/includes)", set: "O(1) average", arr: "O(n)" },
    { feature: "Indexed access", set: "No (no set[0])", arr: "Yes (arr[0])" },
    { feature: "Order", set: "Insertion order", arr: "Insertion order" },
    { feature: "Size", set: ".size", arr: ".length" },
    { feature: "Use case", set: "Unique values, membership test", arr: "Ordered, indexed data" },
  ],

  methods: [
    { name: "new Set(iterable?)", desc: "Creates a Set, optionally from iterable.", code: `const s = new Set([1, 2, 2, 3]);\n// Set { 1, 2, 3 }` },
    { name: "set.add(val)", desc: "Adds value. Returns the Set (chainable).", code: `s.add(4).add(5).add(4); // Set{1,2,3,4,5}` },
    { name: "set.has(val)", desc: "Returns true if value exists.", code: `s.has(3); // true\ns.has(99); // false` },
    { name: "set.delete(val)", desc: "Removes value. Returns boolean.", code: `s.delete(3); // true\ns.delete(99); // false` },
    { name: "set.clear()", desc: "Removes all values.", code: `s.clear(); // Set {}` },
    { name: "set.size", desc: "Number of values in Set.", code: `new Set([1,2,3]).size; // 3` },
    { name: "set.keys()", desc: "Iterator of values (same as values() for Set).", code: `[...s.keys()]; // [1,2,3]` },
    { name: "set.values()", desc: "Iterator of values.", code: `[...s.values()]; // [1,2,3]` },
    { name: "set.entries()", desc: "Iterator of [value, value] pairs (for Map compatibility).", code: `[...s.entries()]; // [[1,1],[2,2],[3,3]]` },
    { name: "set.forEach(fn)", desc: "Calls fn(value, value, set) for each value.", code: `s.forEach(v => console.log(v));` },
  ],

  examples: [
    {
      title: "Remove duplicates from array",
      code: `const arr = [1, 2, 2, 3, 3, 3];\nconst unique = [...new Set(arr)]; // [1, 2, 3]\n\n// Or with Array.from\nconst unique2 = Array.from(new Set(arr));`,
    },
    {
      title: "Set operations",
      code: `const a = new Set([1, 2, 3, 4]);\nconst b = new Set([3, 4, 5, 6]);\n\n// Union\nconst union = new Set([...a, ...b]);\n// Set{1,2,3,4,5,6}\n\n// Intersection\nconst inter = new Set([...a].filter(x => b.has(x)));\n// Set{3,4}\n\n// Difference\nconst diff = new Set([...a].filter(x => !b.has(x)));\n// Set{1,2}`,
    },
    {
      title: "Fast membership testing",
      code: `const blocklist = new Set(["spam", "bot", "fake"]);\nfunction isAllowed(name) {\n  return !blocklist.has(name); // O(1)\n}`,
    },
    {
      title: "Track visited items",
      code: `const visited = new Set();\nfunction visit(id) {\n  if (visited.has(id)) return;\n  visited.add(id);\n  processItem(id);\n}`,
    },
    {
      title: "Convert to/from Array",
      code: `// Set → Array\nconst arr = [...mySet];         // spread\nconst arr2 = Array.from(mySet); // Array.from\n\n// Array → Set\nconst set = new Set(myArray);`,
    },
  ],

  weakSet: {
    intro: `WeakSet is like Set but only stores objects (or registered symbols). References are weak — objects can be garbage collected if there are no other references. NOT iterable, NO .size.`,
    methods: [
      { name: "weakSet.add(obj)", desc: "Add an object.", code: `const ws = new WeakSet();\nws.add(myObj);` },
      { name: "weakSet.has(obj)", desc: "Check if object exists.", code: `ws.has(myObj); // true` },
      { name: "weakSet.delete(obj)", desc: "Remove an object.", code: `ws.delete(myObj);` },
    ],
    useCases: [
      {
        title: "Track processed DOM nodes",
        code: `const processed = new WeakSet();\nfunction processNode(el) {\n  if (processed.has(el)) return;\n  processed.add(el);\n  doWork(el);\n  // auto-cleaned when el is removed from DOM\n}`,
      },
      {
        title: "Circular reference detection",
        code: `function hasCircular(obj, seen = new WeakSet()) {\n  if (typeof obj !== "object" || !obj) return false;\n  if (seen.has(obj)) return true;\n  seen.add(obj);\n  return Object.values(obj).some(v => hasCircular(v, seen));\n}`,
      },
      {
        title: "Mark objects as handled",
        code: `const handled = new WeakSet();\nfunction handleEvent(target) {\n  if (handled.has(target)) return;\n  handled.add(target);\n  // process event...`,
      },
    ],
  },

  reactUseCases: [
    { title: "Selected items (multi-select)", code: `const [selected, setSelected] = useState(new Set());\nconst toggle = (id) => setSelected(prev => {\n  const next = new Set(prev);\n  next.has(id) ? next.delete(id) : next.add(id);\n  return next;\n});` },
    { title: "Unique tags", code: `const tags = [...new Set(posts.flatMap(p => p.tags))];` },
    { title: "Deduplication on fetch", code: `const [seen] = useState(new Set());\nconst addItems = (items) => {\n  const fresh = items.filter(i => !seen.has(i.id));\n  fresh.forEach(i => seen.add(i.id));\n  setList(prev => [...prev, ...fresh]);\n};` },
    { title: "Feature flags as Set", code: `const features = new Set(["darkMode","beta","analytics"]);\nif (features.has("beta")) return <BetaFeature />;` },
    { title: "Form dirty fields", code: `const [dirty, setDirty] = useState(new Set());\nconst markDirty = (field) =>\n  setDirty(prev => new Set([...prev, field]));\nconst isDirty = dirty.size > 0;` },
  ],
};
