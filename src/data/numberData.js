export const numberData = {
  id: "numbers",
  title: "Numbers in JavaScript",
  subtitle: "Number Methods & Properties",
  description: "JavaScript Number methods, properties, precision quirks, use cases, and tricky number challenges.",
  icon: "🔢",

  properties: [
    { name: "Number.MAX_SAFE_INTEGER", desc: "Largest safe integer (2^53 - 1).", code: `Number.MAX_SAFE_INTEGER; // 9007199254740991` },
    { name: "Number.MIN_SAFE_INTEGER", desc: "Smallest safe integer -(2^53 - 1).", code: `Number.MIN_SAFE_INTEGER; // -9007199254740991` },
    { name: "Number.MAX_VALUE", desc: "Largest positive finite float.", code: `Number.MAX_VALUE; // 1.7976931348623157e+308` },
    { name: "Number.MIN_VALUE", desc: "Smallest positive float (closest to 0).", code: `Number.MIN_VALUE; // 5e-324` },
    { name: "Number.POSITIVE_INFINITY", desc: "Positive infinity.", code: `1 / 0 === Number.POSITIVE_INFINITY; // true` },
    { name: "Number.NEGATIVE_INFINITY", desc: "Negative infinity.", code: `-1 / 0 === Number.NEGATIVE_INFINITY; // true` },
    { name: "Number.NaN", desc: "Not a Number value.", code: `Number.isNaN(Number.NaN); // true` },
    { name: "Number.EPSILON", desc: "Smallest difference between two floats.", code: `Number.EPSILON; // 2.220446049250313e-16\n// Used for float comparison:\nMath.abs(0.1+0.2-0.3) < Number.EPSILON; // true` },
  ],

  methods: [
    { name: "Number.isFinite(val)", desc: "Returns true if val is finite (no coercion).", code: `Number.isFinite(42);      // true\nNumber.isFinite(Infinity); // false\nNumber.isFinite("42");    // false (no coercion)` },
    { name: "Number.isNaN(val)", desc: "Returns true only if val is actually NaN.", code: `Number.isNaN(NaN);    // true\nNumber.isNaN("NaN");  // false (no coercion)\nisNaN("hello");       // true (global has coercion)` },
    { name: "Number.isInteger(val)", desc: "Returns true if val is an integer.", code: `Number.isInteger(42);    // true\nNumber.isInteger(42.0);  // true\nNumber.isInteger(42.5);  // false` },
    { name: "Number.isSafeInteger(val)", desc: "Returns true if val is within safe integer range.", code: `Number.isSafeInteger(9007199254740991); // true\nNumber.isSafeInteger(9007199254740992); // false` },
    { name: "Number.parseInt(str, radix)", desc: "Parses string to integer. Same as global parseInt.", code: `Number.parseInt("42px"); // 42\nNumber.parseInt("0xFF",16); // 255` },
    { name: "Number.parseFloat(str)", desc: "Parses string to float.", code: `Number.parseFloat("3.14abc"); // 3.14` },
    { name: "Number.from (no such method)", desc: "Use Number() constructor for conversion.", code: `Number("42");     // 42\nNumber(true);     // 1\nNumber(false);    // 0\nNumber(null);     // 0\nNumber(undefined); // NaN` },
    { name: "num.toFixed(digits)", desc: "Returns string with fixed decimal places.", code: `(3.14159).toFixed(2); // "3.14"\n(1.005).toFixed(2);   // "1.00" (floating point!)` },
    { name: "num.toPrecision(n)", desc: "Returns string with n significant digits.", code: `(123.456).toPrecision(5); // "123.46"` },
    { name: "num.toString(radix)", desc: "Converts number to string in given base.", code: `(255).toString(16); // "ff"\n(255).toString(2);  // "11111111"\n(10).toString(8);   // "12"` },
    { name: "num.toLocaleString(locale)", desc: "Returns locale-formatted number string.", code: `(1234567.89).toLocaleString("en-US");\n// "1,234,567.89"\n(1234567.89).toLocaleString("de-DE");\n// "1.234.567,89"` },
    { name: "num.valueOf()", desc: "Returns primitive numeric value.", code: `const n = new Number(42);\nn.valueOf(); // 42` },
    { name: "num.toExponential(n)", desc: "Returns exponential notation string.", code: `(12345).toExponential(2); // "1.23e+4"` },
  ],

  bigInt: [
    {
      name: "BigInt",
      desc: "For integers beyond Number.MAX_SAFE_INTEGER.",
      code: `const big = 9007199254740993n;\nconst also = BigInt("9007199254740993");\nbig + 1n; // 9007199254740994n\n// Cannot mix with regular numbers!\n// big + 1 => TypeError`,
    },
  ],

  useCases: [
    { title: "Currency formatting", code: `const formatCurrency = (amount, currency="USD") =>\n  new Intl.NumberFormat("en-US", { style: "currency", currency })\n    .format(amount);\nformatCurrency(1234.5); // "$1,234.50"` },
    { title: "Percentage display", code: `const pct = new Intl.NumberFormat("en-US", { style: "percent" }).format(0.85);\n// "85%"` },
    { title: "Safe integer check for IDs", code: `if (!Number.isSafeInteger(userId)) throw new Error("Unsafe ID");` },
    { title: "Float comparison", code: `function approxEqual(a, b) {\n  return Math.abs(a - b) < Number.EPSILON;\n}\napproxEqual(0.1+0.2, 0.3); // true` },
    { title: "Clamp a value", code: `const clamp = (val, min, max) =>\n  Math.min(Math.max(val, min), max);` },
    { title: "Random int in range", code: `const randInt = (min, max) =>\n  Math.floor(Math.random() * (max - min + 1)) + min;` },
  ],

  challenges: [
    {
      q: "Why does 0.1 + 0.2 !== 0.3 in JavaScript? How do you fix it?",
      solution: `// IEEE 754 floating point representation issue\n0.1 + 0.2; // 0.30000000000000004\n\n// Fix 1: toFixed\n+(0.1+0.2).toFixed(10) === 0.3; // true\n\n// Fix 2: EPSILON comparison\nMath.abs(0.1+0.2-0.3) < Number.EPSILON; // true\n\n// Fix 3: Work in integers\n(10 + 20) / 100 === 30 / 100; // true`,
    },
    {
      q: "Convert a number to binary, octal, and hex, then back.",
      solution: `const n = 255;\nn.toString(2);  // "11111111" (binary)\nn.toString(8);  // "377" (octal)\nn.toString(16); // "ff" (hex)\n\n// Back to decimal:\nparseInt("11111111", 2); // 255\nparseInt("ff", 16);       // 255`,
    },
    {
      q: "Generate a random integer between min and max (inclusive).",
      solution: `function randInt(min, max) {\n  return Math.floor(Math.random() * (max - min + 1)) + min;\n}`,
    },
    {
      q: "Check if a number is a perfect square without Math.sqrt.",
      solution: `function isPerfectSquare(n) {\n  if (n < 0) return false;\n  let i = 0;\n  while (i * i <= n) {\n    if (i * i === n) return true;\n    i++;\n  }\n  return false;\n}`,
    },
    {
      q: "Sum digits of a number without converting to string.",
      solution: `function sumDigits(n) {\n  n = Math.abs(n);\n  let sum = 0;\n  while (n > 0) {\n    sum += n % 10;\n    n = Math.floor(n / 10);\n  }\n  return sum;\n}\nsumDigits(1234); // 10`,
    },
  ],
};
