export const destructuringData = {
  id: "destructuring",
  title: "Destructuring in JavaScript",
  subtitle: "Object & Array Destructuring",
  description: "Complete guide to JavaScript destructuring — syntax, patterns, defaults, renaming, nested, rest, and real-world use cases.",
  icon: "🔓",

  objectDestructuring: [
    {
      name: "Basic Object Destructuring",
      code: `const user = { name: "Alice", age: 30, role: "admin" };\n\nconst { name, age } = user;\nconsole.log(name); // "Alice"\nconsole.log(age);  // 30`,
    },
    {
      name: "Renaming Variables",
      code: `const { name: userName, age: userAge } = user;\nconsole.log(userName); // "Alice"\nconsole.log(userAge);  // 30`,
    },
    {
      name: "Default Values",
      code: `const { name, theme = "dark", lang = "en" } = user;\nconsole.log(theme); // "dark" (if user.theme is undefined)`,
    },
    {
      name: "Rename + Default",
      code: `const { name: n = "Anonymous", score: s = 0 } = {};\nconsole.log(n); // "Anonymous"\nconsole.log(s); // 0`,
    },
    {
      name: "Nested Object Destructuring",
      code: `const user = {\n  name: "Alice",\n  address: { city: "NY", zip: "10001" }\n};\n\nconst { name, address: { city, zip } } = user;\nconsole.log(city); // "NY"`,
    },
    {
      name: "Rest in Object Destructuring",
      code: `const { role, ...rest } = { name:"Alice", age:30, role:"admin" };\nconsole.log(role); // "admin"\nconsole.log(rest); // { name:"Alice", age:30 }`,
    },
    {
      name: "Function Parameter Destructuring",
      code: `function greet({ name, age = 0, role = "user" }) {\n  return \`\${name} (\${role}), age \${age}\`;\n}\ngreet({ name: "Alice", age: 30 });`,
    },
    {
      name: "Computed Property Destructuring",
      code: `const key = "name";\nconst { [key]: value } = { name: "Alice" };\nconsole.log(value); // "Alice"`,
    },
  ],

  arrayDestructuring: [
    {
      name: "Basic Array Destructuring",
      code: `const [a, b, c] = [1, 2, 3];\nconsole.log(a); // 1\nconsole.log(b); // 2`,
    },
    {
      name: "Skip Elements",
      code: `const [first, , third] = [1, 2, 3];\nconsole.log(first); // 1\nconsole.log(third); // 3`,
    },
    {
      name: "Default Values",
      code: `const [x = 0, y = 0, z = 0] = [1, 2];\nconsole.log(z); // 0 (default)`,
    },
    {
      name: "Swap Variables",
      code: `let a = 1, b = 2;\n[a, b] = [b, a];\nconsole.log(a); // 2\nconsole.log(b); // 1`,
    },
    {
      name: "Rest in Array Destructuring",
      code: `const [head, ...tail] = [1, 2, 3, 4];\nconsole.log(head); // 1\nconsole.log(tail); // [2,3,4]`,
    },
    {
      name: "Nested Array Destructuring",
      code: `const [[a, b], [c, d]] = [[1,2],[3,4]];\nconsole.log(b); // 2\nconsole.log(c); // 3`,
    },
    {
      name: "From Function Return",
      code: `function getRange() { return [0, 100]; }\nconst [min, max] = getRange();\nconsole.log(min, max); // 0 100`,
    },
  ],

  mixedDestructuring: [
    {
      name: "Object + Array Mixed",
      code: `const { scores: [first, second] } = { scores: [95, 87] };\nconsole.log(first);  // 95\nconsole.log(second); // 87`,
    },
    {
      name: "Array of Objects",
      code: `const [{ name: n1 }, { name: n2 }] =\n  [{ name: "Alice" }, { name: "Bob" }];\nconsole.log(n1, n2); // "Alice" "Bob"`,
    },
  ],

  reactUseCases: [
    { title: "useState hook", code: `const [count, setCount] = useState(0);\nconst [user, setUser] = useState(null);` },
    { title: "Props destructuring", code: `function UserCard({ name, avatar, role = "user", onClick }) {\n  return <div onClick={onClick}>{name}</div>;\n}` },
    { title: "useReducer", code: `const [state, dispatch] = useReducer(reducer, initialState);` },
    { title: "Object.entries rendering", code: `Object.entries(errors).map(([field, msg]) => (\n  <p key={field} className="error">{field}: {msg}</p>\n))` },
    { title: "Custom hook return", code: `function useToggle(init=false) {\n  const [on, setOn] = useState(init);\n  return [on, () => setOn(v => !v)];\n}\nconst [isOpen, toggle] = useToggle();` },
    { title: "Context destructuring", code: `const { user, logout, isAuthenticated } = useContext(AuthContext);` },
    { title: "Event destructuring", code: `const handleChange = ({ target: { name, value } }) => {\n  setForm(prev => ({ ...prev, [name]: value }));\n};` },
    { title: "API response destructuring", code: `const { data: users, error, loading } = useFetch("/api/users");\nconst [{ id, name } = {}] = users ?? [];` },
  ],
};
