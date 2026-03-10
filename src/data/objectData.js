export const objectData = {
  id: "objects",
  title: "Objects in JavaScript",
  subtitle: "Mastering JS Objects",
  description: "Deep dive into JavaScript objects — creation, manipulation, methods, React patterns, and advanced concepts.",
  icon: "🧱",
  color: "cyan",

  waysToCreate: [
    {
      title: "Object Literal",
      code: `const person = { name: "Alice", age: 30 };`,
    },
    {
      title: "new Object()",
      code: `const person = new Object();\nperson.name = "Alice";`,
    },
    {
      title: "Object.create()",
      code: `const proto = { greet() { return "Hi " + this.name; } };\nconst person = Object.create(proto);\nperson.name = "Alice";`,
    },
    {
      title: "Constructor Function",
      code: `function Person(name, age) {\n  this.name = name;\n  this.age = age;\n}\nconst p = new Person("Alice", 30);`,
    },
    {
      title: "ES6 Class",
      code: `class Person {\n  constructor(name, age) {\n    this.name = name;\n    this.age = age;\n  }\n}\nconst p = new Person("Alice", 30);`,
    },
    {
      title: "Factory Function",
      code: `function createPerson(name, age) {\n  return { name, age };\n}\nconst p = createPerson("Alice", 30);`,
    },
  ],

  objectThis: [
    {
      name: "Global Context",
      desc: "In non-strict mode, 'this' refers to the global object (window in browsers).",
      code: `console.log(this); // window`,
    },
    {
      name: "Method Context",
      desc: "'this' inside a method refers to the object calling the method.",
      code: `const obj = {\n  name: "Alice",\n  getName() { return this.name; }\n};\nobj.getName(); // "Alice"`,
    },
    {
      name: "Arrow Function",
      desc: "Arrow functions do NOT have their own 'this' — they inherit from enclosing scope.",
      code: `const obj = {\n  name: "Alice",\n  getName: () => this.name // undefined (inherits outer this)\n};`,
    },
    {
      name: "call / apply / bind",
      desc: "Explicitly set 'this' with call, apply, or bind.",
      code: `function greet() { return "Hi " + this.name; }\nconst user = { name: "Alice" };\ngreet.call(user); // "Hi Alice"\ngreet.apply(user); // "Hi Alice"\nconst bound = greet.bind(user);\nbound(); // "Hi Alice"`,
    },
    {
      name: "Class Methods",
      desc: "'this' in class methods refers to the instance.",
      code: `class Counter {\n  count = 0;\n  increment() { this.count++; }\n}\nconst c = new Counter();\nc.increment();`,
    },
  ],

  generalMethods: [
    { name: "Object.keys(obj)", desc: "Returns array of own enumerable property names.", code: `Object.keys({ a: 1, b: 2 }); // ["a", "b"]` },
    { name: "Object.values(obj)", desc: "Returns array of own enumerable property values.", code: `Object.values({ a: 1, b: 2 }); // [1, 2]` },
    { name: "Object.entries(obj)", desc: "Returns array of [key, value] pairs.", code: `Object.entries({ a: 1, b: 2 }); // [["a",1],["b",2]]` },
    { name: "Object.assign(target, src)", desc: "Copies own enumerable properties from src to target (shallow).", code: `const merged = Object.assign({}, { a: 1 }, { b: 2 }); // {a:1, b:2}` },
    { name: "Object.freeze(obj)", desc: "Prevents adding/removing/modifying properties.", code: `const obj = Object.freeze({ x: 1 });\nobj.x = 2; // silently fails` },
    { name: "Object.seal(obj)", desc: "Prevents adding/removing properties but allows modifying.", code: `const obj = Object.seal({ x: 1 });\nobj.x = 2; // OK\nobj.y = 3; // fails` },
    { name: "Object.create(proto)", desc: "Creates a new object with specified prototype.", code: `const animal = { speak() { return this.sound; } };\nconst dog = Object.create(animal);\ndog.sound = "Woof";` },
    { name: "Object.defineProperty(obj, key, desc)", desc: "Defines or modifies a property with a descriptor.", code: `Object.defineProperty(obj, "id", {\n  value: 42, writable: false,\n  enumerable: true, configurable: false\n});` },
    { name: "Object.getOwnPropertyNames(obj)", desc: "Returns all own property names (including non-enumerable).", code: `Object.getOwnPropertyNames({ a: 1 }); // ["a"]` },
    { name: "Object.fromEntries(entries)", desc: "Converts array of [key, value] pairs to object.", code: `Object.fromEntries([["a", 1], ["b", 2]]); // {a:1, b:2}` },
    { name: "Object.hasOwn(obj, key)", desc: "Returns true if obj has property as its own (modern alternative).", code: `Object.hasOwn({ a: 1 }, "a"); // true` },
    { name: "Object.getPrototypeOf(obj)", desc: "Returns prototype of the object.", code: `Object.getPrototypeOf([]); // Array.prototype` },
    { name: "structuredClone(obj)", desc: "Creates a true deep clone of an object.", code: `const deep = structuredClone({ a: { b: 2 } });` },
  ],

  protectionMethods: [
    { name: "Object.freeze()", desc: "No changes allowed at all — immutable.", code: `const cfg = Object.freeze({ env: "prod" });\ncfg.env = "dev"; // ignored` },
    { name: "Object.seal()", desc: "Can't add/delete properties, but can modify existing.", code: `const user = Object.seal({ name: "Alice" });\nuser.name = "Bob"; // OK\nuser.age = 25;     // ignored` },
    { name: "Object.preventExtensions()", desc: "Cannot add new properties, but can modify or delete.", code: `const obj = Object.preventExtensions({ a: 1 });\nobj.b = 2; // ignored\nobj.a = 99; // OK` },
    { name: "Check frozen/sealed", desc: "Verify protection status of an object.", code: `Object.isFrozen(obj);\nObject.isSealed(obj);\nObject.isExtensible(obj);` },
  ],

  propertyManagement: [
    { name: "Property Shorthand", desc: "Use variable name as property key.", code: `const name = "Alice";\nconst user = { name }; // { name: "Alice" }` },
    { name: "Computed Properties", desc: "Dynamic property keys using [].", code: `const key = "score";\nconst obj = { [key]: 100 }; // { score: 100 }` },
    { name: "Property Descriptor", desc: "Control writability, enumerability, configurability.", code: `Object.defineProperty(obj, "id", {\n  value: 1, writable: false,\n  enumerable: false, configurable: false\n});` },
    { name: "Getters & Setters", desc: "Define computed properties with get/set.", code: `const user = {\n  _name: "Alice",\n  get name() { return this._name.toUpperCase(); },\n  set name(v) { this._name = v; }\n};` },
    { name: "Property Deletion", desc: "Remove a property from an object.", code: `const obj = { a: 1, b: 2 };\ndelete obj.a;\n// { b: 2 }` },
    { name: "in operator", desc: "Check if a property exists (own or inherited).", code: `"toString" in {}; // true (inherited)\n"a" in { a: 1 }; // true` },
    { name: "hasOwnProperty", desc: "Check own properties only.", code: `const obj = { a: 1 };\nobj.hasOwnProperty("a"); // true\nobj.hasOwnProperty("toString"); // false` },
  ],

  shallowDeepCopy: [
    {
      type: "Shallow Copy",
      methods: ["Object.assign({}, obj)", "Spread: { ...obj }"],
      desc: "Copies only top-level properties. Nested objects are still referenced.",
      code: `const orig = { a: 1, b: { c: 2 } };\nconst shallow = { ...orig };\nshallow.b.c = 99;\nconsole.log(orig.b.c); // 99 (same reference!)`,
    },
    {
      type: "Deep Copy",
      methods: ["structuredClone(obj)", "JSON.parse(JSON.stringify(obj))", "lodash _.cloneDeep(obj)"],
      desc: "Recursively copies all nested objects. JSON method loses functions/undefined/Date.",
      code: `const orig = { a: 1, b: { c: 2 } };\nconst deep = structuredClone(orig);\ndeep.b.c = 99;\nconsole.log(orig.b.c); // 2 (independent copy)`,
    },
  ],

  reactUseCases: [
    { title: "State Object Updates", code: `const [user, setUser] = useState({ name: "", age: 0 });\nsetUser(prev => ({ ...prev, name: "Alice" }));` },
    { title: "Props Spreading", code: `function Button({ label, ...rest }) {\n  return <button {...rest}>{label}</button>;\n}` },
    { title: "Merging Config", code: `const config = Object.assign({}, defaultConfig, userConfig);` },
    { title: "Computed Styles", code: `const styles = { color: isActive ? "cyan" : "gray" };\n<div style={styles}>...</div>` },
    { title: "Reduce to Object (normalization)", code: `const byId = users.reduce((acc, u) => {\n  acc[u.id] = u;\n  return acc;\n}, {});` },
    { title: "Object.entries for rendering", code: `Object.entries(errorMap).map(([field, msg]) => (\n  <p key={field}>{field}: {msg}</p>\n))` },
    { title: "Freeze for constants", code: `const ROLES = Object.freeze({ ADMIN: "admin", USER: "user" });` },
    { title: "Context value object", code: `<AuthContext.Provider value={{ user, login, logout }}>` },
  ],

  crud: {
    create: {
      label: "Create",
      code: `// Add new properties\nconst obj = {};\nobj.name = "Alice";        // dot notation\nobj["age"] = 30;          // bracket notation\n\n// Spread merge\nconst updated = { ...obj, role: "admin" };`,
    },
    read: {
      label: "Read",
      code: `const user = { name: "Alice", address: { city: "NY" } };\n\nuser.name;              // "Alice"\nuser["name"];           // "Alice"\nuser?.address?.city;   // "NY" (optional chaining)\n\nconst { name, address: { city } } = user; // destructuring`,
    },
    update: {
      label: "Update",
      code: `const user = { name: "Alice", age: 30 };\n\n// Direct mutation\nuser.age = 31;\n\n// Immutable update (React)\nconst updated = { ...user, age: 31 };\n\n// Nested update\nconst updated2 = { ...user, address: { ...user.address, city: "LA" } };`,
    },
    delete: {
      label: "Delete",
      code: `const user = { name: "Alice", age: 30, role: "admin" };\n\n// Delete property\ndelete user.role;\n\n// Immutable delete (React)\nconst { role, ...rest } = user;\n// rest = { name: "Alice", age: 30 }`,
    },
  },

  challenges: [
    {
      q: "Flatten a nested object into a single-level object with dot-notation keys.",
      solution: `function flatten(obj, prefix = "") {\n  return Object.entries(obj).reduce((acc, [k, v]) => {\n    const key = prefix ? \`\${prefix}.\${k}\` : k;\n    if (typeof v === "object" && v !== null && !Array.isArray(v))\n      return { ...acc, ...flatten(v, key) };\n    acc[key] = v;\n    return acc;\n  }, {});\n}\n// { "a.b.c": 1 }`,
    },
    {
      q: "Deep compare two objects for equality.",
      solution: `function deepEqual(a, b) {\n  if (a === b) return true;\n  if (typeof a !== "object" || typeof b !== "object") return false;\n  if (a === null || b === null) return false;\n  const ka = Object.keys(a), kb = Object.keys(b);\n  if (ka.length !== kb.length) return false;\n  return ka.every(k => deepEqual(a[k], b[k]));\n}`,
    },
    {
      q: "Group an array of objects by a specific property.",
      solution: `const users = [{role:"admin",name:"A"},{role:"user",name:"B"},{role:"admin",name:"C"}];\nconst grouped = users.reduce((acc, u) => {\n  (acc[u.role] ??= []).push(u);\n  return acc;\n}, {});\n// { admin: [...], user: [...] }`,
    },
    {
      q: "Implement a deep merge function that merges two objects recursively.",
      solution: `function deepMerge(target, source) {\n  const result = { ...target };\n  for (const key of Object.keys(source)) {\n    if (typeof source[key] === "object" && source[key] !== null\n        && typeof target[key] === "object" && target[key] !== null) {\n      result[key] = deepMerge(target[key], source[key]);\n    } else {\n      result[key] = source[key];\n    }\n  }\n  return result;\n}`,
    },
    {
      q: "Count the frequency of each character in a string using an object.",
      solution: `const freq = str => [...str].reduce((acc, ch) => {\n  acc[ch] = (acc[ch] || 0) + 1;\n  return acc;\n}, {});\nfreq("hello"); // { h:1, e:1, l:2, o:1 }`,
    },
  ],
};
