import { useState, useEffect, useRef } from "react";

/* ─── design tokens matching the project's dark theme ─── */
const C = {
  bg:      "#0a0e1a",
  surface: "#0d1117",
  card:    "#0d1117",
  border:  "#1e2d3d",
  dim:     "#1a2332",
  muted:   "#4b5563",
  text:    "#e2e8f0",
  soft:    "#94a3b8",
  cyan:    "#22d3ee",
  green:   "#34d399",
  yellow:  "#fbbf24",
  red:     "#f87171",
  purple:  "#a78bfa",
  orange:  "#fb923c",
  pink:    "#f472b6",
  blue:    "#60a5fa",
};

let _uid = 0;
const uid = () => ++_uid;

const mkArr = (vals, color = C.cyan) =>
  vals.map((v) => ({ id: uid(), val: v, color, state: "normal", delay: 0 }));

/* ─── Animated Cell ─── */
function Cell({ val, color, state = "normal", index, delay = 0, size = 64 }) {
  const [alive, setAlive] = useState(false);
  const [glow, setGlow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAlive(true), delay + 20);
    return () => clearTimeout(t);
  }, [delay]);

  useEffect(() => {
    if (state === "new" || state === "highlight") {
      setGlow(true);
      const t = setTimeout(() => setGlow(false), 850);
      return () => clearTimeout(t);
    }
  }, [state]);

  const removing = state === "removing";
  const str = String(val);
  const display = str.length > 7 ? str.slice(0, 6) + "…" : str;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
      <div
        className="array-cell"
        style={{
          width: size,
          height: size,
          borderRadius: 10,
          border: `2px solid ${glow ? color : removing ? C.red : C.border}`,
          background: glow ? `${color}22` : removing ? `${C.red}15` : C.dim,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: glow ? color : removing ? C.red : C.text,
          fontFamily: "'Courier New', monospace",
          fontWeight: "bold",
          fontSize: size > 60 ? 17 : 14,
          boxShadow: glow ? `0 0 20px ${color}44` : "none",
          transform: alive
            ? removing
              ? "translateY(-12px) scale(0.72)"
              : "scale(1)"
            : "scale(0.82) translateY(8px)",
          opacity: alive ? (removing ? 0 : 1) : 0,
          transition: `all 0.38s cubic-bezier(0.34,1.56,0.64,1) ${delay}ms`,
          textAlign: "center",
          padding: "0 4px",
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        {display}
      </div>
      {index !== undefined && (
        <span style={{ fontSize: 11, color: C.muted, fontFamily: "monospace" }}>[{index}]</span>
      )}
    </div>
  );
}

/* ─── Array Row ─── */
function ArrRow({ items, color = C.cyan, label }) {
  return (
    <div>
      {label && (
        <div style={{ color: C.soft, fontSize: 13, fontFamily: "monospace", marginBottom: 8, fontWeight: "600" }}>
          {label}
        </div>
      )}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "flex-start", minHeight: 74, overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
        {items.length === 0 ? (
          <span style={{ color: C.muted, fontFamily: "monospace", lineHeight: "64px", fontSize: 14 }}>[ ] empty</span>
        ) : (
          items.map((it, i) => (
            <Cell
              key={it.id}
              val={it.val}
              color={it.color || color}
              state={it.state}
              index={i}
              delay={it.delay || 0}
            />
          ))
        )}
      </div>
    </div>
  );
}

/* ─── Object Row ─── */
function ObjProp({ label, val, color, state = "normal", delay = 0 }) {
  const [alive, setAlive] = useState(false);
  const [glow, setGlow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setAlive(true), delay + 20);
    return () => clearTimeout(t);
  }, [delay]);
  useEffect(() => {
    if (state === "new" || state === "highlight") {
      setGlow(true);
      const t = setTimeout(() => setGlow(false), 850);
      return () => clearTimeout(t);
    }
  }, [state]);
  const removing = state === "removing";
  return (
    <div
      style={{
        display: "flex",
        gap: 0,
        border: `2px solid ${glow ? color : removing ? C.red : C.border}`,
        borderRadius: 8,
        overflow: "hidden",
        transform: alive ? (removing ? "scale(0.88) translateY(-6px)" : "scale(1)") : "scale(0.85) translateY(6px)",
        opacity: alive ? (removing ? 0 : 1) : 0,
        transition: `all 0.38s cubic-bezier(0.34,1.56,0.64,1) ${delay}ms`,
        boxShadow: glow ? `0 0 16px ${color}44` : "none",
      }}
    >
      <div
        style={{
          padding: "9px 15px",
          background: glow ? `${color}22` : C.dim,
          color: glow ? color : C.soft,
          fontFamily: "monospace",
          fontSize: 14,
          fontWeight: "bold",
          borderRight: `2px solid ${glow ? color : C.border}`,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </div>
      <div
        style={{
          padding: "9px 15px",
          color: glow ? color : C.text,
          fontFamily: "monospace",
          fontSize: 14,
          minWidth: 60,
          display: "flex",
          alignItems: "center",
        }}
      >
        {JSON.stringify(val)}
      </div>
    </div>
  );
}

function ObjDisplay({ entries, label }) {
  return (
    <div>
      {label && (
        <div style={{ color: C.soft, fontSize: 13, fontFamily: "monospace", marginBottom: 8, fontWeight: "600" }}>
          {label}
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 6, minHeight: 40 }}>
        {entries.length === 0 ? (
          <span style={{ color: C.muted, fontFamily: "monospace", fontSize: 14 }}>{"{ } empty"}</span>
        ) : (
          entries.map((e) => (
            <ObjProp key={e.id} label={e.key} val={e.val} color={e.color || C.cyan} state={e.state || "normal"} delay={e.delay || 0} />
          ))
        )}
      </div>
    </div>
  );
}

/* ─── Result Badge ─── */
function RetBadge({ val, color = C.cyan }) {
  if (val === null || val === undefined) return null;
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        background: `${color}18`,
        border: `1.5px solid ${color}55`,
        borderRadius: 8,
        padding: "7px 18px",
        fontFamily: "monospace",
        fontSize: 14,
        color,
      }}
    >
      <span style={{ color: C.soft }}>returns →</span>
      <strong>{JSON.stringify(val)}</strong>
    </div>
  );
}

/* ─── Animated Demo Card ─── */
function DemoCard({ title, color, desc, code, children, result, onRun, onReset, canRun }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      style={{
        background: "#080d16",
        borderRadius: 14,
        border: `1.5px solid ${color}33`,
        borderTop: `4px solid ${color}`,
        padding: "clamp(12px, 2.5vw, 24px)",
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
        <h3 style={{ margin: 0, color, fontFamily: "monospace", fontSize: "clamp(13px, 1.2vw + 4px, 17px)", letterSpacing: 0.5, wordBreak: "break-word" }}>{title}</h3>
        <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
          <button
            onClick={onRun}
            disabled={!canRun}
            onMouseEnter={() => setHov(true)}
            onMouseLeave={() => setHov(false)}
            style={{
              background: canRun ? (hov ? color : `${color}28`) : C.dim,
              border: `2px solid ${canRun ? color : C.muted}`,
              color: canRun ? (hov ? C.bg : color) : C.muted,
              padding: "6px 14px",
              borderRadius: 8,
              cursor: canRun ? "pointer" : "not-allowed",
              fontFamily: "monospace",
              fontSize: "clamp(11px, 0.9vw + 3px, 13px)",
              fontWeight: "bold",
              transition: "all 0.18s",
            }}
          >
            ▶ Run
          </button>
          <button
            onClick={onReset}
            style={{
              background: "transparent",
              border: `2px solid ${C.border}`,
              color: C.soft,
              padding: "6px 10px",
              borderRadius: 8,
              cursor: "pointer",
              fontFamily: "monospace",
              fontSize: "clamp(11px, 0.9vw + 3px, 13px)",
            }}
          >
            ↺
          </button>
        </div>
      </div>

      {/* Desc */}
      <p style={{ margin: 0, color: "#b0bec5", fontSize: "clamp(12px, 1vw + 3px, 14px)", lineHeight: 1.7 }}>{desc}</p>

      {/* Code */}
      <pre
        className="code-pre"
        style={{
          background: "#010409",
          border: `1.5px solid ${color}22`,
          borderLeft: `4px solid ${color}`,
          borderRadius: 10,
          fontFamily: "monospace",
          color: "#5af78e",
          margin: 0,
          overflowX: "auto",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
          lineHeight: 1.7,
          WebkitOverflowScrolling: "touch",
        }}
      >
        {code}
      </pre>

      {/* Visualization */}
      <div style={{ minWidth: 0, overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
        <div style={{ color: "#6b7280", fontSize: 12, fontFamily: "monospace", marginBottom: 10 }}>
          ▸ live demo:
        </div>
        {children}
      </div>

      {result !== null && result !== undefined && <RetBadge val={result} color={color} />}
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   ARRAYS demos
══════════════════════════════════════════════════════ */
function ArrayPushDemo() {
  const color = C.green;
  const init = () => mkArr([10, 20, 30], color);
  const [items, setItems] = useState(init);
  const [ret, setRet] = useState(null);
  const [ran, setRan] = useState(false);
  const reset = () => { setItems(init()); setRet(null); setRan(false); };
  const run = () => {
    if (ran) return;
    setRan(true);
    const ni = { id: uid(), val: 99, color, state: "adding", delay: 0 };
    setItems((p) => [...p, ni]);
    setRet(4);
    setTimeout(() => setItems((p) => p.map((x) => (x.id === ni.id ? { ...x, state: "new" } : x))), 60);
  };
  return (
    <DemoCard title="arr.push(99)" color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="Adds element to the END. Returns new length. Mutates original."
      code={`const arr = [10, 20, 30];\narr.push(99);\n// arr → [10, 20, 30, 99]  returns: 4`}
      result={ran ? ret : null}>
      <ArrRow items={items} color={color} />
    </DemoCard>
  );
}

function ArrayPopDemo() {
  const color = C.red;
  const init = () => mkArr([10, 20, 30, 40], color);
  const [items, setItems] = useState(init);
  const [ret, setRet] = useState(null);
  const [ran, setRan] = useState(false);
  const reset = () => { setItems(init()); setRet(null); setRan(false); };
  const run = () => {
    if (ran) return;
    setRan(true);
    setRet(items[items.length - 1].val);
    setItems((p) => p.map((x, i) => (i === p.length - 1 ? { ...x, state: "removing", color: C.red } : x)));
    setTimeout(() => setItems((p) => p.slice(0, -1)), 520);
  };
  return (
    <DemoCard title="arr.pop()" color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="Removes & returns the LAST element. Mutates original."
      code={`const arr = [10, 20, 30, 40];\nconst last = arr.pop();\n// last → 40 | arr → [10, 20, 30]`}
      result={ran ? ret : null}>
      <ArrRow items={items} color={color} />
    </DemoCard>
  );
}

function ArrayMapDemo() {
  const color = C.purple;
  const [orig] = useState(mkArr([1, 2, 3, 4, 5], color));
  const [mapped, setMapped] = useState(null);
  const [ran, setRan] = useState(false);
  const reset = () => { setMapped(null); setRan(false); };
  const run = () => {
    if (ran) return;
    setRan(true);
    const out = [];
    [1, 2, 3, 4, 5].forEach((v, i) => {
      setTimeout(() => {
        out.push({ id: uid(), val: v * v, color, state: "new", delay: 0 });
        setMapped([...out]);
      }, i * 230);
    });
  };
  return (
    <DemoCard title="arr.map(x => x²)" color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="Creates a NEW array transforming every element. Original untouched."
      code={`const arr = [1, 2, 3, 4, 5];\nconst squares = arr.map(x => x * x);\n// squares → [1, 4, 9, 16, 25]`}
      result={null}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <ArrRow items={orig} color={color} label="original:" />
        {mapped && <ArrRow items={mapped} color={color} label="✨ mapped (x²):" />}
      </div>
    </DemoCard>
  );
}

function ArrayFilterDemo() {
  const color = C.cyan;
  const vals = [3, 8, 1, 12, 5, 15, 2, 9];
  const init = () => mkArr(vals, color);
  const [items, setItems] = useState(init);
  const [filtered, setFiltered] = useState(null);
  const [ran, setRan] = useState(false);
  const reset = () => { setItems(init()); setFiltered(null); setRan(false); };
  const run = () => {
    if (ran) return;
    setRan(true);
    setItems(vals.map((v) => ({ id: uid(), val: v, delay: 0, color: v > 6 ? color : C.red, state: v > 6 ? "highlight" : "removing" })));
    setTimeout(() => {
      setFiltered(vals.filter((v) => v > 6).map((v, i) => ({ id: uid(), val: v, color, state: "new", delay: i * 90 })));
    }, 800);
  };
  return (
    <DemoCard title="arr.filter(x => x > 6)" color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="Returns NEW array keeping only elements that pass the test. 🔴=fails, 🟢=passes."
      code={`const arr = [3, 8, 1, 12, 5, 15, 2, 9];\nconst big = arr.filter(x => x > 6);\n// big → [8, 12, 15, 9]`}
      result={null}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <ArrRow items={items} color={color} label="original (🔴 fail / 🟢 pass):" />
        {filtered && <ArrRow items={filtered} color={color} label="✨ filtered:" />}
      </div>
    </DemoCard>
  );
}

function ArrayReduceDemo() {
  const color = C.orange;
  const vals = [10, 20, 30, 40];
  const [items] = useState(mkArr(vals, color));
  const [cur, setCur] = useState(null);
  const [ran, setRan] = useState(false);
  const reset = () => { setCur(null); setRan(false); };
  const run = () => {
    if (ran) return;
    setRan(true);
    let acc = 0;
    vals.forEach((v, i) => {
      setTimeout(() => { acc += v; setCur({ acc, i, v }); }, i * 700);
    });
  };
  const done = cur && cur.i === vals.length - 1;
  return (
    <DemoCard title="arr.reduce((acc,x) => acc+x, 0)" color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="Reduces entire array to ONE value. Watch the accumulator grow step by step."
      code={`const arr = [10, 20, 30, 40];\nconst sum = arr.reduce((acc, x) => acc + x, 0);\n// → 100`}
      result={done ? cur.acc : null}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <ArrRow items={items.map((x, i) => ({
          ...x,
          state: cur && i === cur.i ? "highlight" : "normal",
          color: cur && i === cur.i ? color : cur && i < cur.i ? C.border : C.soft,
        }))} color={color} />
        {cur && (
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <span style={{ color: C.soft, fontFamily: "monospace", fontSize: 14 }}>accumulator =</span>
            <div style={{ background: `${color}22`, border: `2px solid ${color}55`, borderRadius: 10, padding: "8px 22px", color: color, fontFamily: "monospace", fontSize: 22, fontWeight: "bold", transition: "all 0.3s" }}>
              {cur.acc}
            </div>
            <span style={{ color: C.soft, fontFamily: "monospace", fontSize: 12 }}>(added {cur.v} at [{cur.i}])</span>
          </div>
        )}
      </div>
    </DemoCard>
  );
}

function ArraySortDemo() {
  const color = C.yellow;
  const unsorted = [34, 7, 23, 1, 56, 12, 45];
  const init = () => mkArr(unsorted, color);
  const [items, setItems] = useState(init);
  const [ran, setRan] = useState(false);
  const reset = () => { setItems(init()); setRan(false); };
  const run = () => {
    if (ran) return;
    setRan(true);
    setItems((p) => p.map((x) => ({ ...x, state: "removing" })));
    setTimeout(() => {
      const sorted = [...unsorted].sort((a, b) => a - b);
      setItems(sorted.map((v, i) => ({ id: uid(), val: v, color, state: "new", delay: i * 80 })));
    }, 420);
  };
  return (
    <DemoCard title="arr.sort((a,b) => a - b)" color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="Sorts in-place (mutates!). Always pass comparator for numbers — without it, sorts as strings!"
      code={`const arr = [34, 7, 23, 1, 56, 12, 45];\narr.sort((a, b) => a - b);\n// → [1, 7, 12, 23, 34, 45, 56]`}
      result={null}>
      <ArrRow items={items} color={color} />
    </DemoCard>
  );
}

/* ══════════════════════════════════════════════════════
   OBJECTS demos
══════════════════════════════════════════════════════ */
function mkObjEntries(obj, color) {
  return Object.entries(obj).map(([k, v]) => ({ id: uid(), key: k, val: v, color, state: "normal", delay: 0 }));
}

function ObjAddPropDemo() {
  const color = C.orange;
  const init = () => mkObjEntries({ name: "Bob", age: 25 }, color);
  const [entries, setEntries] = useState(init);
  const [ran, setRan] = useState(false);
  const reset = () => { setEntries(init()); setRan(false); };
  const run = () => {
    if (ran) return;
    setRan(true);
    const ni = { id: uid(), key: "job", val: "Dev", color: C.yellow, state: "new", delay: 0 };
    setEntries((p) => [...p, ni]);
  };
  return (
    <DemoCard title="obj.job = 'Dev'" color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="Add properties dynamically using dot notation or bracket notation. Objects are mutable!"
      code={`const obj = { name: "Bob", age: 25 };\nobj.job = "Dev";        // dot notation\nobj["score"] = 100;     // bracket notation`}
      result={null}>
      <ObjDisplay entries={entries} />
    </DemoCard>
  );
}

function ObjDeletePropDemo() {
  const color = C.red;
  const init = () => mkObjEntries({ name: "Carol", age: 30, secret: "🔒hidden", city: "Rome" }, C.orange);
  const [entries, setEntries] = useState(init);
  const [ran, setRan] = useState(false);
  const reset = () => { setEntries(init()); setRan(false); };
  const run = () => {
    if (ran) return;
    setRan(true);
    setEntries((p) => p.map((e) => (e.key === "secret" ? { ...e, state: "removing", color: C.red } : e)));
    setTimeout(() => setEntries((p) => p.filter((e) => e.key !== "secret").map((e, i) => ({ ...e, state: "new", delay: i * 60 }))), 530);
  };
  return (
    <DemoCard title="delete obj.secret" color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="The delete operator removes a property entirely. Returns true on success."
      code={`const obj = { name:"Carol", age:30, secret:"🔒hidden", city:"Rome" };\ndelete obj.secret;\n// → { name:"Carol", age:30, city:"Rome" }`}
      result={null}>
      <ObjDisplay entries={entries} />
    </DemoCard>
  );
}

function ObjSpreadDemo() {
  const color = C.cyan;
  const aEnt = mkObjEntries({ x: 1, y: 2 }, C.yellow);
  const bEnt = mkObjEntries({ z: 3, w: 4 }, C.cyan);
  const [merged, setMerged] = useState(null);
  const [ran, setRan] = useState(false);
  const reset = () => { setMerged(null); setRan(false); };
  const run = () => {
    if (ran) return;
    setRan(true);
    setTimeout(() => {
      const m = [
        { id: uid(), key: "x", val: 1, color: C.yellow, state: "new", delay: 0 },
        { id: uid(), key: "y", val: 2, color: C.yellow, state: "new", delay: 100 },
        { id: uid(), key: "z", val: 3, color: C.cyan, state: "new", delay: 200 },
        { id: uid(), key: "w", val: 4, color: C.cyan, state: "new", delay: 300 },
      ];
      setMerged(m);
    }, 300);
  };
  return (
    <DemoCard title="{ ...a, ...b }" color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="Spread copies all properties into a new object. Perfect for merging or shallow-cloning objects."
      code={`const a = { x: 1, y: 2 };\nconst b = { z: 3, w: 4 };\nconst merged = { ...a, ...b };\n// → { x:1, y:2, z:3, w:4 }`}
      result={null}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
          <ObjDisplay entries={aEnt} label="object a:" />
          <ObjDisplay entries={bEnt} label="object b:" />
        </div>
        {merged && <ObjDisplay entries={merged} label="✨ merged { ...a, ...b }:" />}
      </div>
    </DemoCard>
  );
}

function ObjKeysDemo() {
  const color = C.blue;
  const obj = { brand: "Tesla", model: "S", year: 2024 };
  const [entries] = useState(mkObjEntries(obj, color));
  const [result, setResult] = useState(null);
  const [mode, setMode] = useState(null);
  const reset = () => { setResult(null); setMode(null); };
  return (
    <div style={{ background: "#080d16", borderRadius: 14, border: `1.5px solid ${color}33`, borderTop: `4px solid ${color}`, padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
        <h3 style={{ margin: 0, color, fontFamily: "monospace", fontSize: 17 }}>Object.keys() / .values()</h3>
        <div style={{ display: "flex", gap: 8 }}>
          {[["Keys", C.yellow, "keys"], ["Values", C.cyan, "vals"]].map(([l, c, m]) => (
            <button key={m} onClick={() => { setMode(m); setResult(m === "keys" ? Object.keys(obj) : Object.values(obj)); }}
              style={{ background: `${c}22`, border: `2px solid ${c}`, color: c, padding: "7px 14px", borderRadius: 8, cursor: "pointer", fontFamily: "monospace", fontSize: 13, fontWeight: "bold" }}>{l}</button>
          ))}
          <button onClick={reset} style={{ background: "transparent", border: `2px solid ${C.border}`, color: C.soft, padding: "7px 12px", borderRadius: 8, cursor: "pointer", fontFamily: "monospace", fontSize: 13 }}>↺</button>
        </div>
      </div>
      <p style={{ margin: 0, color: "#b0bec5", fontSize: 14, lineHeight: 1.7 }}>Extract all keys or values from an object as an array instantly.</p>
      <pre style={{ background: "#010409", border: `1.5px solid ${color}22`, borderLeft: `4px solid ${color}`, borderRadius: 10, padding: "12px 16px", fontFamily: "monospace", fontSize: 13, color: "#5af78e", margin: 0, whiteSpace: "pre-wrap", lineHeight: 1.7 }}>
        {`const car = { brand:"Tesla", model:"S", year:2024 };\nObject.keys(car)   → ["brand","model","year"]\nObject.values(car) → ["Tesla","S",2024]`}
      </pre>
      <ObjDisplay entries={entries} label="source object:" />
      {result && <ArrRow items={result.map((v, i) => ({ id: uid(), val: v, color: mode === "keys" ? C.yellow : C.cyan, state: "new", delay: i * 100 }))} label={`✨ Object.${mode === "keys" ? "keys" : "values"}():`} />}
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   STRINGS demos
══════════════════════════════════════════════════════ */
function StringSplitDemo() {
  const color = C.pink;
  const str = "Hello,World,JS";
  const [result, setResult] = useState(null);
  const [ran, setRan] = useState(false);
  const reset = () => { setResult(null); setRan(false); };
  const run = () => {
    if (ran) return;
    setRan(true);
    const parts = str.split(",");
    setTimeout(() => setResult(parts.map((v, i) => ({ id: uid(), val: v, color, state: "new", delay: i * 150 }))), 300);
  };
  return (
    <DemoCard title={`"${str}".split(",")`} color={color} canRun={!ran} onRun={run} onReset={reset}
      desc='Splits a string into an array at each separator. The separator is removed.'
      code={`const str = "Hello,World,JS";\nconst arr = str.split(",");\n// → ["Hello", "World", "JS"]`}
      result={null}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ background: C.dim, borderRadius: 10, padding: "12px 16px", fontFamily: "monospace", fontSize: 15, color: C.text, border: `1.5px solid ${C.border}` }}>
          "{str}"
        </div>
        {result && <ArrRow items={result} color={color} label="✨ split result:" />}
      </div>
    </DemoCard>
  );
}

function StringReplaceDemo() {
  const color = C.yellow;
  const original = "the cat sat on the mat";
  const [current, setCurrent] = useState(original);
  const [ran, setRan] = useState(false);
  const [step, setStep] = useState(0);
  const reset = () => { setCurrent(original); setRan(false); setStep(0); };
  const run = () => {
    if (ran) return;
    setRan(true);
    setTimeout(() => { setCurrent(original.replaceAll("at", "🌟")); setStep(1); }, 400);
  };
  const highlight = (text, target, col) => {
    const parts = text.split(target);
    return parts.reduce((acc, part, i) => {
      if (i === 0) return [part];
      return [...acc, <span key={i} style={{ color: col, fontWeight: "bold" }}>{target}</span>, part];
    }, []);
  };
  return (
    <DemoCard title={`str.replaceAll("at", "🌟")`} color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="replaceAll() replaces every occurrence. replace() only replaces the first match."
      code={`let s = "the cat sat on the mat";\ns.replaceAll("at", "🌟");\n// → "the c🌟 s🌟 on the m🌟"`}
      result={null}>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ background: C.dim, borderRadius: 10, padding: "12px 16px", fontFamily: "monospace", fontSize: 14, color: C.text, border: `1.5px solid ${C.border}`, lineHeight: 1.8 }}>
          <span style={{ color: C.soft, fontSize: 11 }}>before: </span>
          {highlight(original, "at", C.red)}
        </div>
        {step >= 1 && (
          <div style={{ background: C.dim, borderRadius: 10, padding: "12px 16px", fontFamily: "monospace", fontSize: 14, color: C.text, border: `1.5px solid ${color}55`, lineHeight: 1.8, boxShadow: `0 0 16px ${color}22` }}>
            <span style={{ color: color, fontSize: 11 }}>after: </span>
            {current}
          </div>
        )}
      </div>
    </DemoCard>
  );
}

function StringTemplateDemo() {
  const color = C.green;
  const [name, setName] = useState("Alice");
  const [age, setAge] = useState(30);
  const [output, setOutput] = useState(null);
  const [ran, setRan] = useState(false);
  const reset = () => { setOutput(null); setRan(false); };
  const run = () => {
    if (ran) return;
    setRan(true);
    setTimeout(() => setOutput(`Hi, I'm ${name} and I'm ${age} years old!`), 400);
  };
  return (
    <DemoCard title="Template Literals `${expr}`" color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="Template literals allow embedded expressions using ${...}. They also support multiline strings."
      code={"const name = \"Alice\", age = 30;\nconst msg = `Hi, I'm ${name} and I'm ${age} years old!`;\n// → \"Hi, I'm Alice and I'm 30 years old!\""}
      result={null}>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {[["name", name, setName], ["age", age, setAge]].map(([k, v, setter]) => (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: C.soft, fontFamily: "monospace", fontSize: 14 }}>{k} =</span>
              <input value={v} onChange={(e) => { setter(e.target.value); setOutput(null); setRan(false); }}
                style={{ background: C.dim, border: `1.5px solid ${C.border}`, borderRadius: 8, padding: "6px 12px", color: color, fontFamily: "monospace", fontSize: 14, width: 90 }} />
            </div>
          ))}
        </div>
        {output && (
          <div style={{ background: C.dim, border: `1.5px solid ${color}55`, borderRadius: 10, padding: "12px 16px", fontFamily: "monospace", fontSize: 14, color: color, boxShadow: `0 0 16px ${color}22` }}>
            "{output}"
          </div>
        )}
      </div>
    </DemoCard>
  );
}

/* ══════════════════════════════════════════════════════
   NUMBERS demos
══════════════════════════════════════════════════════ */
function NumberParseDemo() {
  const color = C.blue;
  const examples = [
    { input: "42.7",      int: 42,    float: 42.7, label: "parseInt / parseFloat" },
    { input: "  100  ",   int: 100,   float: 100,  label: "Leading spaces ok" },
    { input: "3px",       int: 3,     float: NaN,  label: "Stops at non-digit" },
    { input: "abc",       int: NaN,   float: NaN,  label: "NaN when can't parse" },
  ];
  const [step, setStep] = useState(-1);
  const [ran, setRan] = useState(false);
  const reset = () => { setStep(-1); setRan(false); };
  const run = () => {
    if (ran) return;
    setRan(true);
    examples.forEach((_, i) => setTimeout(() => setStep(i), i * 450));
  };
  return (
    <DemoCard title="parseInt() / parseFloat()" color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="parseInt extracts an integer from a string. parseFloat extracts a decimal. Both return NaN if parsing fails."
      code={`parseInt("42.7")   → 42\nparseFloat("42.7") → 42.7\nparseInt("3px")    → 3    // stops at "px"\nparseInt("abc")    → NaN`}
      result={null}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {examples.map((ex, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap",
            background: i <= step ? `${color}12` : C.dim,
            border: `1.5px solid ${i <= step ? color + "44" : C.border}`,
            borderRadius: 9, padding: "10px 14px",
            transition: "all 0.35s ease",
            opacity: i <= step ? 1 : 0.35,
          }}>
            <span style={{ fontFamily: "monospace", fontSize: 14, color: C.yellow, minWidth: 70 }}>"{ex.input}"</span>
            <span style={{ color: C.muted, fontSize: 13 }}>→</span>
            <span style={{ fontFamily: "monospace", fontSize: 14, color: color }}>int: {String(ex.int)}</span>
            <span style={{ fontFamily: "monospace", fontSize: 14, color: C.cyan }}>float: {String(ex.float)}</span>
          </div>
        ))}
      </div>
    </DemoCard>
  );
}

function NumberFormatDemo() {
  const color = C.green;
  const num = 1234567.891;
  const [results, setResults] = useState([]);
  const [ran, setRan] = useState(false);
  const reset = () => { setResults([]); setRan(false); };
  const run = () => {
    if (ran) return;
    setRan(true);
    const rows = [
      { label: "toFixed(2)",          val: num.toFixed(2) },
      { label: "toPrecision(6)",       val: num.toPrecision(6) },
      { label: "toLocaleString('en')", val: num.toLocaleString("en-US") },
      { label: "Math.floor()",         val: Math.floor(num) },
      { label: "Math.ceil()",          val: Math.ceil(num) },
      { label: "Math.round()",         val: Math.round(num) },
    ];
    rows.forEach((r, i) => setTimeout(() => setResults((p) => [...p, { ...r, id: uid() }]), i * 250));
  };
  return (
    <DemoCard title="Number Formatting" color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="Multiple ways to format numbers: fixed decimals, precision, locale-aware, rounding."
      code={`const n = 1234567.891;\nn.toFixed(2)          → "1234567.89"\nn.toLocaleString()    → "1,234,567.891"\nMath.floor(n)         → 1234567\nMath.ceil(n)          → 1234568`}
      result={null}>
      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
        {results.map((r) => (
          <div key={r.id} style={{ display: "flex", gap: 14, alignItems: "center", background: C.dim, border: `1.5px solid ${color}33`, borderRadius: 9, padding: "9px 14px", fontFamily: "monospace", fontSize: 14 }}>
            <span style={{ color: C.soft, minWidth: 170 }}>{r.label}</span>
            <span style={{ color: C.muted }}>→</span>
            <span style={{ color: color, fontWeight: "bold" }}>{String(r.val)}</span>
          </div>
        ))}
      </div>
    </DemoCard>
  );
}

/* ══════════════════════════════════════════════════════
   PROMISES demos
══════════════════════════════════════════════════════ */
function PromiseStateDemo() {
  const color = C.yellow;
  const [status, setStatus] = useState("pending");
  const [steps, setSteps] = useState([]);
  const [ran, setRan] = useState(false);
  const reset = () => { setStatus("pending"); setSteps([]); setRan(false); };
  const run = () => {
    if (ran) return;
    setRan(true);
    const logs = [
      { t: 0, text: "⏳ new Promise() created → state: PENDING", color: C.yellow },
      { t: 600, text: "🌐 async work running…", color: C.soft },
      { t: 1500, text: "✅ resolve() called → state: FULFILLED", color: C.green },
      { t: 2100, text: ".then(data => …) callback runs!", color: C.green },
    ];
    logs.forEach(({ t, text, color: c }) => setTimeout(() => {
      setSteps((p) => [...p, { id: uid(), text, color: c }]);
      if (text.includes("FULFILLED")) setStatus("fulfilled");
    }, t));
  };
  const stateColors = { pending: C.yellow, fulfilled: C.green, rejected: C.red };
  const c = stateColors[status];
  return (
    <DemoCard title="Promise States" color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="A Promise starts as PENDING and settles to FULFILLED (resolve) or REJECTED (reject). Settlement is permanent."
      code={`const p = new Promise((resolve, reject) => {\n  setTimeout(() => resolve("data!"), 1000);\n});\np.then(data => console.log(data)); // "data!"`}
      result={null}>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ border: `2px solid ${c}`, borderRadius: 12, padding: "12px 20px", background: `${c}15`, fontFamily: "monospace", fontSize: 14, color: c, transition: "all 0.4s", boxShadow: `0 0 16px ${c}33` }}>
          Promise {"{"} {"<"}{status}{">"} {"}"}
        </div>
        {steps.map((s) => (
          <div key={s.id} style={{ background: C.dim, border: `1.5px solid ${C.border}`, borderRadius: 8, padding: "9px 14px", fontFamily: "monospace", fontSize: 14, color: s.color }}>
            {s.text}
          </div>
        ))}
      </div>
    </DemoCard>
  );
}

function AsyncAwaitDemo() {
  const color = C.pink;
  const [steps, setSteps] = useState([]);
  const [result, setResult] = useState(null);
  const [ran, setRan] = useState(false);
  const reset = () => { setSteps([]); setResult(null); setRan(false); };
  const run = () => {
    if (ran) return;
    setRan(true);
    const logs = [
      { t: 0,    text: "async function called → returns a Promise",           color: color },
      { t: 500,  text: "await fetch(url) ← pauses here, non-blocking",        color: C.yellow },
      { t: 1100, text: "⏳ waiting for server response…",                      color: C.muted },
      { t: 2000, text: "✅ Response received!",                                 color: C.green },
      { t: 2500, text: "await res.json() ← parsing body…",                    color: C.yellow },
      { t: 3000, text: 'data = { id:1, name:"Leanne Graham" }',               color: C.green },
    ];
    logs.forEach(({ t, text, color: c }) => setTimeout(() => {
      setSteps((p) => [...p, { id: uid(), text, color: c }]);
      if (t === 3000) setResult("Leanne Graham");
    }, t));
  };
  return (
    <DemoCard title="async / await" color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="async/await is syntactic sugar over Promises. await pauses execution until the Promise settles, without blocking the thread."
      code={`async function getUser() {\n  const res  = await fetch("/api/users/1");\n  const data = await res.json();\n  return data.name;\n}\ngetUser().then(name => console.log(name));`}
      result={result}>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {steps.map((s) => (
          <div key={s.id} style={{ background: C.dim, border: `1.5px solid ${C.border}`, borderRadius: 8, padding: "8px 14px", fontFamily: "monospace", fontSize: 14, color: s.color }}>
            {s.text}
          </div>
        ))}
      </div>
    </DemoCard>
  );
}

function PromiseAllDemo() {
  const color = C.cyan;
  const tasks = [
    { name: "fetchUser(1)", time: 800 },
    { name: "fetchPosts(1)", time: 1400 },
    { name: "fetchSettings()", time: 600 },
  ];
  const [progress, setProgress] = useState(tasks.map(() => "pending"));
  const [done, setDone] = useState(false);
  const [ran, setRan] = useState(false);
  const reset = () => { setProgress(tasks.map(() => "pending")); setDone(false); setRan(false); };
  const run = () => {
    if (ran) return;
    setRan(true);
    tasks.forEach(({ time }, i) => {
      setTimeout(() => {
        setProgress((p) => p.map((s, j) => (j === i ? "fulfilled" : s)));
        if (i === tasks.length - 1) setTimeout(() => setDone(true), 100);
      }, time);
    });
  };
  const stateColor = { pending: C.yellow, fulfilled: C.green };
  return (
    <DemoCard title="Promise.all()" color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="Runs all Promises IN PARALLEL. Resolves when ALL settle. Short-circuits on any rejection."
      code={`const [user, posts, settings] = await Promise.all([\n  fetchUser(1),\n  fetchPosts(1),\n  fetchSettings()\n]);\n// All run simultaneously — much faster!`}
      result={done ? "All resolved! ✅" : null}>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {tasks.map((t, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, background: C.dim, border: `1.5px solid ${stateColor[progress[i]]}44`, borderRadius: 10, padding: "10px 16px", transition: "all 0.4s" }}>
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: stateColor[progress[i]], boxShadow: `0 0 10px ${stateColor[progress[i]]}`, transition: "all 0.4s" }} />
            <span style={{ fontFamily: "monospace", fontSize: 14, color: C.text }}>{t.name}</span>
            <span style={{ fontFamily: "monospace", fontSize: 13, color: stateColor[progress[i]], marginLeft: "auto" }}>{progress[i]}</span>
          </div>
        ))}
      </div>
    </DemoCard>
  );
}

/* ══════════════════════════════════════════════════════
   MATH demos
══════════════════════════════════════════════════════ */
function MathRoundDemo() {
  const color = C.purple;
  const nums = [4.1, 4.5, 4.9, -4.5, 0.001];
  const [results, setResults] = useState([]);
  const [ran, setRan] = useState(false);
  const reset = () => { setResults([]); setRan(false); };
  const run = () => {
    if (ran) return;
    setRan(true);
    nums.forEach((n, i) => {
      setTimeout(() => {
        setResults((p) => [...p, { id: uid(), n, floor: Math.floor(n), ceil: Math.ceil(n), round: Math.round(n) }]);
      }, i * 350);
    });
  };
  return (
    <DemoCard title="Math.floor / ceil / round" color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="floor always rounds DOWN, ceil always rounds UP, round uses standard rounding (≥.5 rounds up)."
      code={`Math.floor(4.9) → 4\nMath.ceil(4.1)  → 5\nMath.round(4.5) → 5\nMath.round(4.4) → 4`}
      result={null}>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {results.length > 0 && (
          <div style={{ display: "flex", gap: 8, marginBottom: 4 }}>
            {["input", "floor", "ceil", "round"].map((h) => (
              <div key={h} style={{ minWidth: 72, fontFamily: "monospace", fontSize: 12, color: C.soft, textAlign: "center" }}>{h}</div>
            ))}
          </div>
        )}
        {results.map((r) => (
          <div key={r.id} style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <div style={{ minWidth: 72, textAlign: "center", fontFamily: "monospace", fontSize: 14, color: C.yellow, background: C.dim, borderRadius: 7, padding: "6px 0" }}>{r.n}</div>
            <div style={{ minWidth: 72, textAlign: "center", fontFamily: "monospace", fontSize: 14, color: C.blue, background: C.dim, borderRadius: 7, padding: "6px 0" }}>{r.floor}</div>
            <div style={{ minWidth: 72, textAlign: "center", fontFamily: "monospace", fontSize: 14, color: C.orange, background: C.dim, borderRadius: 7, padding: "6px 0" }}>{r.ceil}</div>
            <div style={{ minWidth: 72, textAlign: "center", fontFamily: "monospace", fontSize: 14, color: color, background: C.dim, borderRadius: 7, padding: "6px 0" }}>{r.round}</div>
          </div>
        ))}
      </div>
    </DemoCard>
  );
}

function MathRandomDemo() {
  const color = C.green;
  const [values, setValues] = useState([]);
  const [ran, setRan] = useState(false);
  const reset = () => { setValues([]); setRan(false); };
  const run = () => {
    if (ran) return;
    setRan(true);
    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        const raw = Math.random();
        const range = Math.floor(raw * 100) + 1;
        setValues((p) => [...p, { id: uid(), raw: raw.toFixed(4), range, color }]);
      }, i * 200);
    }
  };
  return (
    <DemoCard title="Math.random()" color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="Returns a random float in [0, 1). Multiply and floor to get integers in a range."
      code={`Math.random();              // 0.0 – 0.9999\nMath.floor(Math.random()*100)+1  // 1 – 100\n\n// Random item from array:\nconst pick = arr[Math.floor(Math.random() * arr.length)];`}
      result={null}>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {values.map((v) => (
          <div key={v.id} style={{ display: "flex", alignItems: "center", gap: 14, background: C.dim, border: `1.5px solid ${color}33`, borderRadius: 9, padding: "8px 14px", fontFamily: "monospace", fontSize: 14 }}>
            <span style={{ color: C.soft }}>raw:</span>
            <span style={{ color: C.yellow }}>{v.raw}</span>
            <span style={{ color: C.muted }}>→</span>
            <span style={{ color: color }}>1–100: {v.range}</span>
          </div>
        ))}
      </div>
    </DemoCard>
  );
}

/* ══════════════════════════════════════════════════════
   DESTRUCTURING demos
══════════════════════════════════════════════════════ */
function ArrDestructDemo() {
  const color = C.purple;
  const [src] = useState(mkArr([100, 200, 300, 400, 500], color));
  const [vars, setVars] = useState([]);
  const [ran, setRan] = useState(false);
  const reset = () => { setVars([]); setRan(false); };
  const run = () => {
    if (ran) return;
    setRan(true);
    const fields = [
      { key: "const first", val: 100 }, { key: "const second", val: 200 },
      { key: "(skipped)", val: "—" }, { key: "const fourth", val: 400 },
    ];
    fields.forEach((f, i) => setTimeout(() => {
      setVars((p) => [...p, { id: uid(), key: f.key, val: f.val, color: f.key === "(skipped)" ? C.muted : color, state: "new", delay: 0 }]);
    }, i * 380));
  };
  return (
    <DemoCard title="Array Destructuring" color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="Pull array values into named variables by position. Skip items with commas. Use ...rest to capture remaining."
      code={`const arr = [100, 200, 300, 400, 500];\nconst [first, second, , fourth, ...rest] = arr;\n// first  → 100 | second → 200\n// fourth → 400 | rest   → [500]`}
      result={null}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <ArrRow items={src} color={color} label="source array:" />
        {vars.length > 0 && <ObjDisplay entries={vars} label="✨ destructured variables:" />}
      </div>
    </DemoCard>
  );
}

function ObjDestructDemo() {
  const color = C.orange;
  const [entries] = useState(mkObjEntries({ name: "Eve", age: 32, role: "Admin", city: "London" }, C.orange));
  const [pulled, setPulled] = useState([]);
  const [ran, setRan] = useState(false);
  const reset = () => { setPulled([]); setRan(false); };
  const run = () => {
    if (ran) return;
    setRan(true);
    [{ key: "const name", val: "Eve" }, { key: "const role", val: "Admin" }].forEach((f, i) => {
      setTimeout(() => setPulled((p) => [...p, { id: uid(), key: f.key, val: f.val, color, state: "new" }]), i * 450);
    });
  };
  return (
    <DemoCard title="Object Destructuring" color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="Extract named properties into variables in one line. You can rename keys and provide default values."
      code={`const user = { name:"Eve", age:32, role:"Admin", city:"London" };\nconst { name, role } = user;\n// name → "Eve" | role → "Admin"\n\n// Rename: const { age: years } = user; // years = 32`}
      result={null}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <ObjDisplay entries={entries} label="source object:" />
        {pulled.length > 0 && <ObjDisplay entries={pulled} label="✨ destructured:" />}
      </div>
    </DemoCard>
  );
}

function SwapDemo() {
  const color = C.cyan;
  const [a, setA] = useState(42);
  const [b, setB] = useState(99);
  const [swapping, setSwapping] = useState(false);
  const [done, setDone] = useState(false);
  const [ran, setRan] = useState(false);
  const reset = () => { setA(42); setB(99); setSwapping(false); setDone(false); setRan(false); };
  const run = () => {
    if (ran) return;
    setRan(true);
    setSwapping(true);
    setTimeout(() => { setA(99); setB(42); setSwapping(false); setDone(true); }, 700);
  };
  return (
    <DemoCard title="Variable Swap via Destructuring" color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="One-liner swap! No temp variable needed. Array destructuring assignment on the left side."
      code={`let a = 42, b = 99;\n[a, b] = [b, a];  // ✨ one-liner swap\n// a → 99 | b → 42`}
      result={null}>
      <div style={{ display: "flex", alignItems: "center", gap: 28, flexWrap: "wrap" }}>
        {[["a", a, C.blue], ["b", b, C.yellow]].map(([lbl, v, c]) => (
          <div key={lbl} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <div style={{ color: C.soft, fontFamily: "monospace", fontSize: 14 }}>let {lbl}</div>
            <div style={{ width: 90, height: 90, borderRadius: 14, border: `2.5px solid ${c}`, background: `${c}18`, display: "flex", alignItems: "center", justifyContent: "center", color: c, fontSize: 28, fontFamily: "monospace", fontWeight: "bold", transform: swapping ? "scale(1.15)" : "scale(1)", transition: "all 0.6s cubic-bezier(0.34,1.56,0.64,1)", boxShadow: done ? `0 0 26px ${c}55` : "none" }}>
              {v}
            </div>
          </div>
        ))}
        {swapping && <div style={{ color: color, fontSize: 32 }}>⇄</div>}
        {done && <div style={{ color: C.green, fontFamily: "monospace", fontSize: 15 }}>✅ Swapped!</div>}
      </div>
    </DemoCard>
  );
}

/* ══════════════════════════════════════════════════════
   MAP demos
══════════════════════════════════════════════════════ */
function MapSetGetDemo() {
  const color = C.cyan;
  const [entries, setEntries] = useState([]);
  const [step, setStep] = useState(0);
  const [ret, setRet] = useState(null);
  const reset = () => { setEntries([]); setStep(0); setRet(null); };
  const run = () => {
    if (step > 0) return;
    const ops = [
      { key: '"name"', val: "Alice" }, { key: '"age"', val: 28 }, { key: '"role"', val: "Admin" },
    ];
    ops.forEach((op, i) => {
      setTimeout(() => {
        setEntries((p) => [...p, { id: uid(), key: op.key, val: op.val, color, state: "new", delay: 0 }]);
        setStep(i + 1);
        if (i === 1) setTimeout(() => setRet("Alice"), 300);
      }, i * 450);
    });
  };
  return (
    <DemoCard title="map.set() / map.get()" color={color} canRun={step === 0} onRun={run} onReset={reset}
      desc="Map stores key-value pairs. Unlike objects, ANY type can be a key (objects, functions, primitives)."
      code={`const m = new Map();\nm.set("name", "Alice");\nm.set("age", 28);\nm.set("role", "Admin");\nm.get("name"); // → "Alice"`}
      result={step >= 2 ? ret : null}>
      <ObjDisplay entries={entries} label="Map contents:" />
    </DemoCard>
  );
}

function MapVsObjectDemo() {
  const color = C.orange;
  const [phase, setPhase] = useState(0);
  const [ran, setRan] = useState(false);
  const reset = () => { setPhase(0); setRan(false); };
  const run = () => {
    if (ran) return;
    setRan(true);
    [0, 1, 2, 3].forEach((i) => setTimeout(() => setPhase(i + 1), i * 500));
  };
  const features = [
    { feat: "Key types", map: "Any value (obj, fn…)", obj: "String/Symbol only" },
    { feat: "Size",      map: "map.size",             obj: "Object.keys(o).length" },
    { feat: "Iteration", map: "Directly iterable",    obj: "Needs Object.keys()" },
    { feat: "Order",     map: "Guaranteed insertion",  obj: "Mostly, not spec" },
  ];
  return (
    <DemoCard title="Map vs Object" color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="Maps are like objects but with superpowers — any key type, built-in size, direct iteration."
      code={`const m = new Map();\nconst objKey = { id: 1 };\nm.set(objKey, "cached result");  // object as key!\nm.size; // 1\n[...m.entries()]; // [[{id:1}, "cached result"]]`}
      result={null}>
      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
        <div style={{ display: "flex", gap: 0, fontFamily: "monospace", fontSize: 13 }}>
          <div style={{ flex: 1, color: C.muted, padding: "7px 14px" }}>Feature</div>
          <div style={{ flex: 1.2, color: C.cyan, padding: "7px 14px", background: `${C.cyan}10`, borderRadius: "6px 6px 0 0" }}>Map</div>
          <div style={{ flex: 1.2, color: C.yellow, padding: "7px 14px", background: `${C.yellow}10`, borderRadius: "6px 6px 0 0" }}>Object</div>
        </div>
        {features.map((f, i) => (
          <div key={i} style={{ display: "flex", gap: 0, opacity: i < phase ? 1 : 0.2, transition: "opacity 0.4s" }}>
            <div style={{ flex: 1, padding: "7px 14px", fontFamily: "monospace", fontSize: 13, color: C.soft, background: C.dim, borderRadius: 6 }}>{f.feat}</div>
            <div style={{ flex: 1.2, padding: "7px 14px", fontFamily: "monospace", fontSize: 13, color: C.cyan, background: `${C.cyan}08`, marginLeft: 4 }}>{f.map}</div>
            <div style={{ flex: 1.2, padding: "7px 14px", fontFamily: "monospace", fontSize: 13, color: C.yellow, background: `${C.yellow}08`, marginLeft: 4 }}>{f.obj}</div>
          </div>
        ))}
      </div>
    </DemoCard>
  );
}

/* ══════════════════════════════════════════════════════
   SET demos
══════════════════════════════════════════════════════ */
function SetDedupeDemo() {
  const color = C.blue;
  const withDupes = [1, 2, 2, 3, 3, 3, 4, 4, 4, 4];
  const [origItems] = useState(withDupes.map((v, i) => ({ id: uid(), val: v, color: [2, 2, 3, 3, 3, 4, 4, 4, 4].includes(v) && i > withDupes.indexOf(v) ? C.red : color, state: "normal", delay: 0 })));
  const [unique, setUnique] = useState(null);
  const [ran, setRan] = useState(false);
  const reset = () => { setUnique(null); setRan(false); };
  const run = () => {
    if (ran) return;
    setRan(true);
    setTimeout(() => {
      const u = [...new Set(withDupes)];
      setUnique(u.map((v, i) => ({ id: uid(), val: v, color, state: "new", delay: i * 100 })));
    }, 600);
  };
  return (
    <DemoCard title="new Set() — Remove Duplicates" color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="Set automatically discards duplicates. Spread it back to an array to get unique values. O(1) lookup!"
      code={`const arr = [1,2,2,3,3,3,4,4,4,4];\nconst unique = [...new Set(arr)];\n// → [1, 2, 3, 4]`}
      result={null}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <ArrRow items={origItems} color={color} label="original (🔴 = duplicate):" />
        {unique && <ArrRow items={unique} color={color} label="✨ Set → unique values:" />}
      </div>
    </DemoCard>
  );
}

function SetOperationsDemo() {
  const color = C.purple;
  const setA = new Set([1, 2, 3, 4]);
  const setB = new Set([3, 4, 5, 6]);
  const [result, setResult] = useState(null);
  const [mode, setMode] = useState(null);
  const reset = () => { setResult(null); setMode(null); };
  const ops = [
    { label: "Union", m: "union", fn: () => [...new Set([...setA, ...setB])], color: C.cyan },
    { label: "Intersect", m: "inter", fn: () => [...setA].filter((x) => setB.has(x)), color: C.green },
    { label: "Difference", m: "diff", fn: () => [...setA].filter((x) => !setB.has(x)), color: C.yellow },
  ];
  return (
    <div style={{ background: "#080d16", borderRadius: 14, border: `1.5px solid ${color}33`, borderTop: `4px solid ${color}`, padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
        <h3 style={{ margin: 0, color, fontFamily: "monospace", fontSize: 17 }}>Set Operations</h3>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {ops.map((op) => (
            <button key={op.m} onClick={() => { setMode(op.m); setResult(op.fn().map((v, i) => ({ id: uid(), val: v, color: op.color, state: "new", delay: i * 100 }))); }}
              style={{ background: `${op.color}22`, border: `2px solid ${op.color}`, color: op.color, padding: "7px 12px", borderRadius: 8, cursor: "pointer", fontFamily: "monospace", fontSize: 13, fontWeight: "bold" }}>
              {op.label}
            </button>
          ))}
          <button onClick={reset} style={{ background: "transparent", border: `2px solid ${C.border}`, color: C.soft, padding: "7px 12px", borderRadius: 8, cursor: "pointer", fontFamily: "monospace", fontSize: 13 }}>↺</button>
        </div>
      </div>
      <p style={{ margin: 0, color: "#b0bec5", fontSize: 14, lineHeight: 1.7 }}>Union = all elements, Intersection = shared, Difference = in A but not B.</p>
      <pre style={{ background: "#010409", border: `1.5px solid ${color}22`, borderLeft: `4px solid ${color}`, borderRadius: 10, padding: "12px 16px", fontFamily: "monospace", fontSize: 13, color: "#5af78e", margin: 0, whiteSpace: "pre-wrap", lineHeight: 1.7 }}>
        {`const A = new Set([1,2,3,4]);\nconst B = new Set([3,4,5,6]);\nUnion:     [...new Set([...A,...B])] → [1,2,3,4,5,6]\nIntersect: [...A].filter(x=>B.has(x)) → [3,4]\nDifference:[...A].filter(x=>!B.has(x))→ [1,2]`}
      </pre>
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
        <ArrRow items={[1, 2, 3, 4].map((v) => ({ id: uid(), val: v, color: C.cyan, state: "normal", delay: 0 }))} label="Set A:" />
        <ArrRow items={[3, 4, 5, 6].map((v) => ({ id: uid(), val: v, color: C.purple, state: "normal", delay: 0 }))} label="Set B:" />
      </div>
      {result && <ArrRow items={result} label={`✨ ${mode}:`} />}
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   TEMPORAL demos
══════════════════════════════════════════════════════ */
function TemporalDemo() {
  const color = C.green;
  const [steps, setSteps] = useState([]);
  const [ran, setRan] = useState(false);
  const reset = () => { setSteps([]); setRan(false); };
  const now = new Date();
  const run = () => {
    if (ran) return;
    setRan(true);
    const examples = [
      { label: "Temporal.Now.plainDateISO()", val: `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`, color: color },
      { label: "Temporal.Now.instant()",      val: `${now.toISOString()}`,  color: C.cyan },
      { label: "PlainDate.from('2025-01-15')", val: "PlainDate { year:2025, month:1, day:15 }", color: C.yellow },
      { label: ".add({ days: 10 })",           val: "PlainDate { year:2025, month:1, day:25 }", color: C.orange },
      { label: "Duration.from('P1Y2M')",        val: "Duration { years:1, months:2 }",           color: C.purple },
    ];
    examples.forEach((e, i) => setTimeout(() => setSteps((p) => [...p, { id: uid(), ...e }]), i * 450));
  };
  return (
    <DemoCard title="Temporal API (Stage 3)" color={color} canRun={!ran} onRun={run} onReset={reset}
      desc="The Temporal API replaces the buggy Date object. Immutable, timezone-aware, nanosecond precision. Now in Stage 3!"
      code={`// No more Date bugs!\nconst today = Temporal.Now.plainDateISO();\n// "2025-01-15"\n\nconst future = today.add({ days: 10 });\n// PlainDate { 2025-01-25 }\n\nconst diff = today.until(future);\n// Duration { days: 10 }`}
      result={null}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {steps.map((s) => (
          <div key={s.id} style={{ background: C.dim, border: `1.5px solid ${s.color}33`, borderRadius: 9, padding: "10px 14px", fontFamily: "monospace", fontSize: 13 }}>
            <span style={{ color: C.soft }}>{s.label}</span>
            <span style={{ color: C.muted }}> → </span>
            <span style={{ color: s.color }}>{s.val}</span>
          </div>
        ))}
      </div>
    </DemoCard>
  );
}

/* ══════════════════════════════════════════════════════
   TOPIC → DEMOS REGISTRY
══════════════════════════════════════════════════════ */
const DEMOS = {
  arrays: [
    { id: "push",   label: "push()",   color: C.green,  Comp: ArrayPushDemo },
    { id: "pop",    label: "pop()",    color: C.red,    Comp: ArrayPopDemo },
    { id: "map",    label: "map()",    color: C.purple, Comp: ArrayMapDemo },
    { id: "filter", label: "filter()", color: C.cyan,   Comp: ArrayFilterDemo },
    { id: "reduce", label: "reduce()", color: C.orange, Comp: ArrayReduceDemo },
    { id: "sort",   label: "sort()",   color: C.yellow, Comp: ArraySortDemo },
  ],
  objects: [
    { id: "add",     label: "Add Prop",   color: C.orange, Comp: ObjAddPropDemo },
    { id: "delete",  label: "delete",     color: C.red,    Comp: ObjDeletePropDemo },
    { id: "spread",  label: "Spread",     color: C.cyan,   Comp: ObjSpreadDemo },
    { id: "keys",    label: "keys/values",color: C.blue,   Comp: ObjKeysDemo },
    { id: "destruct",label: "Destructure",color: C.orange, Comp: ObjDestructDemo },
  ],
  strings: [
    { id: "split",    label: "split()",    color: C.pink,   Comp: StringSplitDemo },
    { id: "replace",  label: "replaceAll", color: C.yellow, Comp: StringReplaceDemo },
    { id: "template", label: "Literals",   color: C.green,  Comp: StringTemplateDemo },
  ],
  numbers: [
    { id: "parse",  label: "parseInt/Float", color: C.blue,  Comp: NumberParseDemo },
    { id: "format", label: "Formatting",     color: C.green, Comp: NumberFormatDemo },
  ],
  promises: [
    { id: "states", label: "States",      color: C.yellow, Comp: PromiseStateDemo },
    { id: "async",  label: "async/await", color: C.pink,   Comp: AsyncAwaitDemo },
    { id: "all",    label: "Promise.all", color: C.cyan,   Comp: PromiseAllDemo },
  ],
  math: [
    { id: "round",  label: "Rounding",    color: C.purple, Comp: MathRoundDemo },
    { id: "random", label: "random()",    color: C.green,  Comp: MathRandomDemo },
  ],
  destructuring: [
    { id: "arr",  label: "Array",  color: C.purple, Comp: ArrDestructDemo },
    { id: "obj",  label: "Object", color: C.orange, Comp: ObjDestructDemo },
    { id: "swap", label: "Swap",   color: C.cyan,   Comp: SwapDemo },
  ],
  map: [
    { id: "setget", label: "set/get",  color: C.cyan,   Comp: MapSetGetDemo },
    { id: "vsobj",  label: "vs Object",color: C.orange, Comp: MapVsObjectDemo },
  ],
  set: [
    { id: "dedupe", label: "Dedupe",     color: C.blue,   Comp: SetDedupeDemo },
    { id: "ops",    label: "Operations", color: C.purple, Comp: SetOperationsDemo },
  ],
  temporal: [
    { id: "basics", label: "Basics", color: C.green, Comp: TemporalDemo },
  ],
};

/* ══════════════════════════════════════════════════════
   MAIN EXPORT
══════════════════════════════════════════════════════ */
export default function AnimatedSection({ topic }) {
  const demos = DEMOS[topic];
  if (!demos || demos.length === 0) return null;

  const [active, setActive] = useState(demos[0].id);
  const cur = demos.find((d) => d.id === active);
  const Comp = cur?.Comp;

  return (
    <div
      style={{
        marginBottom: 36,
        background: "#08101e",
        borderRadius: 18,
        border: "1.5px solid #1e2d3d",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "clamp(12px, 2.5vw, 18px) clamp(12px, 2.5vw, 24px) 0",
          background: "#060c18",
          borderBottom: "1.5px solid #1e2d3d",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: C.cyan,
              boxShadow: `0 0 10px ${C.cyan}`,
              flexShrink: 0,
            }}
          />
          <span
            style={{
              color: C.cyan,
              fontFamily: "monospace",
              fontSize: "clamp(11px, 1vw + 3px, 14px)",
              letterSpacing: 2,
              textTransform: "uppercase",
              fontWeight: "bold",
            }}
          >
            Interactive Demos
          </span>
          <span style={{ color: "#6b7280", fontFamily: "monospace", fontSize: "clamp(10px, 0.8vw + 3px, 13px)" }}>
            — click ▶ Run
          </span>
        </div>

        {/* Tabs — horizontally scrollable */}
        <div
          className="viz-tab-bar"
          style={{
            display: "flex",
            gap: 4,
            overflowX: "auto",
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none",
            paddingBottom: 2,
          }}
        >
          {demos.map((d) => (
            <button
              key={d.id}
              onClick={() => setActive(d.id)}
              style={{
                background: active === d.id ? `${d.color}20` : "transparent",
                border: `2px solid ${active === d.id ? d.color : C.border}`,
                borderBottom: active === d.id ? `2px solid ${d.color}` : `2px solid ${C.border}`,
                borderRadius: "8px 8px 0 0",
                color: active === d.id ? d.color : "#94a3b8",
                padding: "clamp(5px, 1vw, 8px) clamp(8px, 1.5vw, 18px)",
                cursor: "pointer",
                fontFamily: "monospace",
                fontSize: "clamp(10px, 0.8vw + 3px, 13px)",
                fontWeight: active === d.id ? "bold" : "normal",
                transition: "all 0.15s",
                marginBottom: -2,
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Demo panel */}
      <div style={{ padding: "clamp(12px, 2.5vw, 24px)" }}>
        {Comp && <Comp key={`${topic}-${active}`} />}
      </div>

      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
