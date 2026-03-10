export const promiseData = {
  id: "promises",
  title: "Promises & Async/Await",
  subtitle: "Asynchronous JavaScript",
  description: "Master Promises, Promise combinators, async/await patterns, and real React async use cases.",
  icon: "⚡",

  whyNeeded: `JavaScript is single-threaded. Without async patterns, network requests, timers, and I/O would freeze the UI. Callbacks led to "callback hell". Promises provide a cleaner, chainable API. Async/await makes async code look synchronous.`,

  promiseStates: [
    { state: "Pending", desc: "Initial state — neither fulfilled nor rejected." },
    { state: "Fulfilled", desc: "Operation completed successfully — .then() runs." },
    { state: "Rejected", desc: "Operation failed — .catch() runs." },
    { state: "Settled", desc: "Either fulfilled or rejected (not pending)." },
  ],

  basicPromise: [
    {
      name: "Creating a Promise",
      code: `const promise = new Promise((resolve, reject) => {\n  setTimeout(() => {\n    const success = true;\n    if (success) resolve({ data: "result" });\n    else reject(new Error("Something failed"));\n  }, 1000);\n});`,
    },
    {
      name: ".then() / .catch() / .finally()",
      code: `fetch("/api/user")\n  .then(res => res.json())\n  .then(data => console.log(data))\n  .catch(err => console.error(err))\n  .finally(() => setLoading(false));`,
    },
    {
      name: "Promise chaining",
      code: `fetchUser(id)\n  .then(user => fetchPosts(user.id))\n  .then(posts => fetchComments(posts[0].id))\n  .then(comments => setComments(comments))\n  .catch(err => setError(err.message));`,
    },
  ],

  promiseMethods: [
    {
      name: "Promise.all(promises)",
      desc: "Resolves when ALL promises resolve. Rejects if ANY rejects. Best for parallel independent requests.",
      code: `const [user, posts, settings] = await Promise.all([\n  fetchUser(id),\n  fetchPosts(id),\n  fetchSettings(id)\n]);\n// All three run in parallel`,
    },
    {
      name: "Promise.allSettled(promises)",
      desc: "Waits for ALL to settle (resolve or reject). Never short-circuits. Returns array of { status, value/reason }.",
      code: `const results = await Promise.allSettled([\n  fetchA(), fetchB(), fetchC()\n]);\nresults.forEach(r => {\n  if (r.status === "fulfilled") use(r.value);\n  else logError(r.reason);\n});`,
    },
    {
      name: "Promise.race(promises)",
      desc: "Resolves/rejects with the FIRST settled promise.",
      code: `// Timeout pattern\nconst withTimeout = (promise, ms) =>\n  Promise.race([\n    promise,\n    new Promise((_, reject) =>\n      setTimeout(() => reject(new Error("Timeout")), ms))\n  ]);`,
    },
    {
      name: "Promise.any(promises)",
      desc: "Resolves with first FULFILLED promise. Rejects only if ALL reject (AggregateError).",
      code: `// Try multiple sources, use first success\nconst data = await Promise.any([\n  fetchFromServer1(),\n  fetchFromServer2(),\n  fetchFromServer3()\n]);`,
    },
    {
      name: "Promise.resolve(val)",
      desc: "Returns a Promise resolved with the value.",
      code: `const p = Promise.resolve(42);\nawait p; // 42`,
    },
    {
      name: "Promise.reject(reason)",
      desc: "Returns a Promise rejected with the reason.",
      code: `const p = Promise.reject(new Error("fail"));\nawait p; // throws Error: fail`,
    },
  ],

  asyncAwait: [
    {
      name: "Basic async/await",
      code: `async function fetchUser(id) {\n  try {\n    const res = await fetch(\`/api/users/\${id}\`);\n    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n    const data = await res.json();\n    return data;\n  } catch (err) {\n    console.error("Failed:", err);\n    throw err;\n  }\n}`,
    },
    {
      name: "Parallel with await",
      code: `// Sequential (slow — 3s total)\nconst a = await fetchA(); // 1s\nconst b = await fetchB(); // 1s\nconst c = await fetchC(); // 1s\n\n// Parallel (fast — 1s total)\nconst [a, b, c] = await Promise.all([fetchA(), fetchB(), fetchC()]);`,
    },
    {
      name: "async in React (useEffect)",
      code: `useEffect(() => {\n  const load = async () => {\n    setLoading(true);\n    try {\n      const data = await fetchUsers();\n      setUsers(data);\n    } catch (e) {\n      setError(e.message);\n    } finally {\n      setLoading(false);\n    }\n  };\n  load();\n}, []);`,
    },
    {
      name: "Retry pattern",
      code: `async function withRetry(fn, retries = 3) {\n  for (let i = 0; i < retries; i++) {\n    try { return await fn(); }\n    catch (e) {\n      if (i === retries - 1) throw e;\n      await new Promise(r => setTimeout(r, 1000 * 2**i));\n    }\n  }\n}`,
    },
  ],

  reactUseCases: [
    { title: "Data fetching in useEffect", code: `useEffect(() => {\n  let cancelled = false;\n  fetchData().then(d => { if(!cancelled) setData(d); });\n  return () => { cancelled = true; };\n}, [id]);` },
    { title: "Custom useFetch hook", code: `function useFetch(url) {\n  const [state, setState] = useState({ data:null, loading:true, error:null });\n  useEffect(() => {\n    fetch(url).then(r=>r.json())\n      .then(data=>setState({data,loading:false,error:null}))\n      .catch(error=>setState({data:null,loading:false,error}));\n  }, [url]);\n  return state;\n}` },
    { title: "Form submission", code: `const handleSubmit = async (e) => {\n  e.preventDefault();\n  setSubmitting(true);\n  try {\n    await api.post("/users", formData);\n    toast.success("Saved!");\n  } catch(e) { toast.error(e.message); }\n  finally { setSubmitting(false); }\n};` },
    { title: "Optimistic updates", code: `const deleteItem = async (id) => {\n  setItems(prev => prev.filter(i=>i.id!==id)); // optimistic\n  try { await api.delete(\`/items/\${id}\`); }\n  catch(e) { setItems(original); toast.error("Failed"); }\n};` },
    { title: "React Query / TanStack", code: `const { data, isLoading, error } = useQuery({\n  queryKey: ["users"],\n  queryFn: () => fetch("/api/users").then(r=>r.json())\n});` },
  ],

  challenges: [
    {
      q: "Implement a promisified version of setTimeout.",
      solution: `const delay = ms => new Promise(resolve => setTimeout(resolve, ms));\n\n// Usage\nawait delay(1000);\nconsole.log("1 second passed");`,
    },
    {
      q: "Implement Promise.all from scratch.",
      solution: `function promiseAll(promises) {\n  return new Promise((resolve, reject) => {\n    const results = [];\n    let count = 0;\n    if (promises.length === 0) return resolve([]);\n    promises.forEach((p, i) => {\n      Promise.resolve(p)\n        .then(val => {\n          results[i] = val;\n          if (++count === promises.length) resolve(results);\n        })\n        .catch(reject);\n    });\n  });\n}`,
    },
    {
      q: "Execute promises sequentially (one after another, not parallel).",
      solution: `async function sequential(fns) {\n  const results = [];\n  for (const fn of fns)\n    results.push(await fn());\n  return results;\n}\n\n// With reduce\nconst runSeq = fns =>\n  fns.reduce((chain, fn) =>\n    chain.then(results =>\n      fn().then(r => [...results, r])\n    ), Promise.resolve([]));`,
    },
    {
      q: "Implement a Promise with cancellation support.",
      solution: `function cancellable(promise) {\n  let cancelled = false;\n  const wrapped = new Promise((resolve, reject) => {\n    promise\n      .then(v => cancelled ? reject({cancelled:true}) : resolve(v))\n      .catch(e => cancelled ? reject({cancelled:true}) : reject(e));\n  });\n  wrapped.cancel = () => { cancelled = true; };\n  return wrapped;\n}`,
    },
    {
      q: "Implement a rate-limited promise queue (max n concurrent).",
      solution: `async function limitConcurrency(fns, limit) {\n  const results = [];\n  const executing = new Set();\n  for (const fn of fns) {\n    const p = Promise.resolve().then(fn);\n    results.push(p);\n    executing.add(p);\n    const cleanup = () => executing.delete(p);\n    p.then(cleanup, cleanup);\n    if (executing.size >= limit)\n      await Promise.race(executing);\n  }\n  return Promise.all(results);\n}`,
    },
  ],
};
