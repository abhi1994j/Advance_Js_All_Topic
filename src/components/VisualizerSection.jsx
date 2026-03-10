import { useState, useEffect, useCallback } from 'react';

/* ─── Design tokens ─── */
const C = {
  bg: '#0a0e1a',
  surface: '#0d1117',
  dim: '#111827',
  card: '#0f1623',
  border: '#1e2d3d',
  muted: '#374151',
  soft: '#94a3b8',
  text: '#e2e8f0',
  cyan: '#22d3ee',
  green: '#34d399',
  yellow: '#fbbf24',
  red: '#f87171',
  purple: '#a78bfa',
  orange: '#fb923c',
  pink: '#f472b6',
  blue: '#60a5fa',
  teal: '#2dd4bf',
  lime: '#a3e635',
  amber: '#fcd34d',
};

let _uid = 0;
const uid = () => ++_uid;

/* ─── Shared UI primitives ─── */
function Badge({ children, color = C.cyan }) {
  return (
    <span
      style={{
        background: `${color}18`,
        border: `1px solid ${color}44`,
        borderRadius: 6,
        padding: '2px 10px',
        fontFamily: 'monospace',
        fontSize: 12,
        color,
        fontWeight: 'bold',
      }}
    >
      {children}
    </span>
  );
}

function RunBtn({ onRun, onReset, canRun, label = '▶ Run' }) {
  const [hov, setHov] = useState(false);
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <button
        onClick={onRun}
        disabled={!canRun}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          background: canRun ? (hov ? C.cyan : `${C.cyan}25`) : C.dim,
          border: `2px solid ${canRun ? C.cyan : C.muted}`,
          color: canRun ? (hov ? C.bg : C.cyan) : C.muted,
          padding: '6px 18px',
          borderRadius: 8,
          cursor: canRun ? 'pointer' : 'not-allowed',
          fontFamily: 'monospace',
          fontSize: 13,
          fontWeight: 'bold',
          transition: 'all 0.18s',
        }}
      >
        {label}
      </button>
      <button
        onClick={onReset}
        style={{
          background: 'transparent',
          border: `2px solid ${C.border}`,
          color: C.soft,
          padding: '6px 10px',
          borderRadius: 8,
          cursor: 'pointer',
          fontFamily: 'monospace',
          fontSize: 13,
        }}
      >
        ↺
      </button>
    </div>
  );
}

function CodePre({ code, color = C.cyan }) {
  return (
    <pre
      className="code-pre"
      style={{
        background: '#010409',
        border: `1.5px solid ${color}28`,
        borderLeft: `4px solid ${color}`,
        borderRadius: 10,
        fontFamily: 'monospace',
        color: '#5af78e',
        margin: 0,
        overflowX: 'auto',
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
        lineHeight: 1.7,
        WebkitOverflowScrolling: 'touch',
      }}
    >
      {code}
    </pre>
  );
}

function ResultBadge({ val, color = C.cyan }) {
  if (val === null || val === undefined) return null;
  return (
    <div
      className="result-badge"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 8,
        background: `${color}18`,
        border: `1.5px solid ${color}55`,
        borderRadius: 8,
        padding: '8px 14px',
        fontFamily: 'monospace',
        color,
        wordBreak: 'break-all',
        overflowWrap: 'anywhere',
      }}
    >
      <span style={{ color: C.soft, flexShrink: 0 }}>→ result:</span>
      <strong style={{ wordBreak: 'break-all' }}>{JSON.stringify(val)}</strong>
    </div>
  );
}

/* Animated array cell */
function ACell({
  val,
  color = C.cyan,
  state = 'normal',
  idx,
  delay = 0,
  size = 58,
}) {
  const [alive, setAlive] = useState(false);
  const [glow, setGlow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setAlive(true), delay + 20);
    return () => clearTimeout(t);
  }, [delay]);
  useEffect(() => {
    if (state === 'new' || state === 'highlight') {
      setGlow(true);
      const t = setTimeout(() => setGlow(false), 900);
      return () => clearTimeout(t);
    }
  }, [state]);
  const removing = state === 'removing';
  const s = String(val);
  const d = s.length > 8 ? s.slice(0, 7) + '…' : s;
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
      }}
    >
      <div
        className="array-cell"
        style={{
          width: size,
          height: size,
          borderRadius: 10,
          fontFamily: 'monospace',
          fontWeight: 'bold',
          fontSize: 14,
          border: `2px solid ${glow ? color : removing ? C.red : C.border}`,
          background: glow ? `${color}22` : removing ? `${C.red}15` : C.dim,
          color: glow ? color : removing ? C.red : C.text,
          boxShadow: glow ? `0 0 20px ${color}44` : 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: alive
            ? removing
              ? 'translateY(-10px) scale(0.7)'
              : 'scale(1)'
            : 'scale(0.8) translateY(8px)',
          opacity: alive ? (removing ? 0 : 1) : 0,
          transition: `all 0.38s cubic-bezier(0.34,1.56,0.64,1) ${delay}ms`,
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        {d}
      </div>
      {idx !== undefined && (
        <span style={{ fontSize: 10, color: C.muted, fontFamily: 'monospace' }}>
          [{idx}]
        </span>
      )}
    </div>
  );
}

function ArrViz({ items, label, color = C.cyan }) {
  return (
    <div style={{ marginBottom: 6 }}>
      {label && (
        <div
          style={{
            color: C.soft,
            fontSize: 12,
            fontFamily: 'monospace',
            marginBottom: 6,
            fontWeight: 600,
          }}
        >
          {label}
        </div>
      )}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, minHeight: 68, overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
        {items.length === 0 ? (
          <span
            style={{
              color: C.muted,
              fontFamily: 'monospace',
              fontSize: 13,
              lineHeight: '58px',
            }}
          >
            [ ] empty
          </span>
        ) : (
          items.map((it, i) => (
            <ACell
              key={it.id}
              val={it.val}
              color={it.color || color}
              state={it.state}
              idx={i}
              delay={it.delay || 0}
            />
          ))
        )}
      </div>
    </div>
  );
}

const mkItems = (vals, color) =>
  vals.map((v) => ({ id: uid(), val: v, color, state: 'normal', delay: 0 }));

/* Card wrapper */
function VizCard({
  title,
  color = C.cyan,
  desc,
  code,
  children,
  result,
  controls,
}) {
  return (
    <div
      className="viz-card"
      style={{
        background: C.card,
        borderRadius: 14,
        border: `1.5px solid ${color}33`,
        borderTop: `4px solid ${color}`,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 8,
        }}
      >
        <h3
          style={{
            margin: 0,
            color,
            fontFamily: 'monospace',
            fontSize: 'clamp(13px, 1.2vw + 4px, 16px)',
            letterSpacing: 0.3,
            wordBreak: 'break-word',
          }}
        >
          {title}
        </h3>
        {controls}
      </div>
      {desc && (
        <p
          style={{ margin: 0, color: '#b0bec5', fontSize: 'clamp(12px, 1vw + 4px, 14px)', lineHeight: 1.7 }}
        >
          {desc}
        </p>
      )}
      {code && <CodePre code={code} color={color} />}
      <div style={{ marginTop: 2, minWidth: 0, overflowX: 'auto' }}>
        <div
          style={{
            color: '#4b5563',
            fontSize: 11,
            fontFamily: 'monospace',
            marginBottom: 8,
          }}
        >
          ▸ live visualization:
        </div>
        {children}
      </div>
      {result !== null && result !== undefined && (
        <ResultBadge val={result} color={color} />
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   ARRAYS VISUALIZER
═══════════════════════════════════════════════════════════ */

function ArrayMethodViz({ method, color, desc, initVals, code }) {
  const [items, setItems] = useState(() => mkItems(initVals, color));
  const [result, setResult] = useState(null);
  const [extra, setExtra] = useState(null);
  const [ran, setRan] = useState(false);

  const reset = () => {
    setItems(mkItems(initVals, color));
    setResult(null);
    setExtra(null);
    setRan(false);
  };
  const arr = [...initVals];
  const run = useCallback(() => {
    if (ran) return;
    setRan(true);

    if (method === 'push') {
      const ni = { id: uid(), val: 99, color, state: 'new', delay: 0 };
      setItems((p) => [...p, ni]);
      setResult(arr.length + 1);
    } else if (method === 'pop') {
      setResult(arr[arr.length - 1]);
      setItems((p) =>
        p.map((x, i) =>
          i === p.length - 1 ? { ...x, state: 'removing', color: C.red } : x
        )
      );
      setTimeout(() => setItems((p) => p.slice(0, -1)), 520);
    } else if (method === 'shift') {
      setResult(arr[0]);
      setItems((p) =>
        p.map((x, i) =>
          i === 0 ? { ...x, state: 'removing', color: C.red } : x
        )
      );
      setTimeout(() => setItems((p) => p.slice(1)), 520);
    } else if (method === 'unshift') {
      const ni = { id: uid(), val: 0, color, state: 'new', delay: 0 };
      setItems((p) => [ni, ...p]);
      setResult(arr.length + 1);
    } else if (method === 'splice') {
      setItems((p) =>
        p.map((x, i) =>
          i === 1 || i === 2 ? { ...x, state: 'removing', color: C.red } : x
        )
      );
      setTimeout(() => {
        setItems((p) => {
          const filtered = p.filter((_, i) => i !== 1 && i !== 2);
          const inserted = {
            id: uid(),
            val: 'X',
            color: C.yellow,
            state: 'new',
            delay: 0,
          };
          return [filtered[0], inserted, ...filtered.slice(1)];
        });
      }, 540);
    } else if (method === 'reverse') {
      setItems((p) => p.map((x) => ({ ...x, state: 'removing' })));
      setTimeout(
        () =>
          setItems(
            mkItems([...arr].reverse(), color).map((x, i) => ({
              ...x,
              state: 'new',
              delay: i * 80,
            }))
          ),
        420
      );
    } else if (method === 'sort') {
      setItems((p) => p.map((x) => ({ ...x, state: 'removing' })));
      setTimeout(
        () =>
          setItems(
            mkItems(
              [...arr].sort((a, b) => a - b),
              color
            ).map((x, i) => ({ ...x, state: 'new', delay: i * 80 }))
          ),
        420
      );
    } else if (method === 'fill') {
      setItems((p) =>
        p.map((x, i) =>
          i >= 1 && i < 3 ? { ...x, val: 0, state: 'new', color: C.yellow } : x
        )
      );
    } else if (method === 'map') {
      const out = arr.map((x) => x * 2);
      setExtra(null);
      setTimeout(() => {
        let built = [];
        out.forEach((v, i) =>
          setTimeout(() => {
            built = [
              ...built,
              { id: uid(), val: v, color, state: 'new', delay: 0 },
            ];
            setExtra([...built]);
          }, i * 220)
        );
      }, 200);
    } else if (method === 'filter') {
      setItems(
        arr.map((v, i) => ({
          id: uid(),
          val: v,
          color: v % 2 === 0 ? color : C.red,
          state: v % 2 === 0 ? 'highlight' : 'removing',
          delay: i * 60,
        }))
      );
      setTimeout(
        () =>
          setExtra(
            mkItems(
              arr.filter((x) => x % 2 === 0),
              color
            ).map((x, i) => ({ ...x, state: 'new', delay: i * 100 }))
          ),
        900
      );
    } else if (method === 'reduce') {
      let acc = 0;
      arr.forEach((v, i) =>
        setTimeout(() => {
          acc += v;
          setResult(acc);
          setItems((p) =>
            p.map((x, j) => ({
              ...x,
              state: j === i ? 'highlight' : j < i ? 'normal' : 'normal',
              color: j === i ? C.yellow : color,
            }))
          );
        }, i * 600)
      );
    } else if (method === 'find') {
      arr.forEach((v, i) =>
        setTimeout(() => {
          setItems((p) =>
            p.map((x, j) => ({
              ...x,
              state: j === i ? 'highlight' : 'normal',
              color: j === i ? (v > 15 ? C.green : C.yellow) : color,
            }))
          );
          if (v > 15) {
            setResult(v);
          }
        }, i * 500)
      );
    } else if (method === 'some') {
      arr.forEach((v, i) =>
        setTimeout(() => {
          setItems((p) =>
            p.map((x, j) => ({ ...x, state: j === i ? 'highlight' : 'normal' }))
          );
          if (v > 10) setResult(true);
        }, i * 500)
      );
    } else if (method === 'every') {
      arr.forEach((v, i) =>
        setTimeout(() => {
          const ok = v % 2 === 0;
          setItems((p) =>
            p.map((x, j) => ({
              ...x,
              state: j === i ? 'highlight' : 'normal',
              color: j === i ? (ok ? C.green : C.red) : color,
            }))
          );
          if (!ok) setResult(false);
          if (i === arr.length - 1 && ok) setResult(true);
        }, i * 500)
      );
    } else if (method === 'flat') {
      setExtra(
        mkItems([1, 2, 3, 4, 5], C.teal).map((x, i) => ({
          ...x,
          state: 'new',
          delay: i * 120,
        }))
      );
    } else if (method === 'concat') {
      const extra2 = mkItems([...arr, 5, 6, 7], color);
      setExtra(extra2.map((x, i) => ({ ...x, state: 'new', delay: i * 80 })));
    } else if (method === 'slice') {
      setItems((p) =>
        p.map((x, i) => ({
          ...x,
          state: i >= 1 && i < 3 ? 'highlight' : 'normal',
          color: i >= 1 && i < 3 ? C.yellow : C.muted,
        }))
      );
      setTimeout(
        () =>
          setExtra(
            mkItems(arr.slice(1, 3), C.yellow).map((x, i) => ({
              ...x,
              state: 'new',
              delay: i * 120,
            }))
          ),
        800
      );
    } else if (method === 'includes') {
      arr.forEach((v, i) =>
        setTimeout(() => {
          setItems((p) =>
            p.map((x, j) => ({
              ...x,
              state: j === i ? 'highlight' : 'normal',
              color: j === i ? (v === 3 ? C.green : C.yellow) : color,
            }))
          );
          if (v === 3) setResult(true);
        }, i * 500)
      );
    } else if (method === 'indexOf') {
      arr.forEach((v, i) =>
        setTimeout(() => {
          setItems((p) =>
            p.map((x, j) => ({
              ...x,
              state: j === i ? 'highlight' : 'normal',
              color: j === i ? (v === 3 ? C.green : C.yellow) : color,
            }))
          );
          if (v === 3) setResult(i);
        }, i * 500)
      );
    } else if (method === 'join') {
      setResult(arr.join('-'));
    } else if (method === 'at') {
      setItems((p) =>
        p.map((x, i) => ({
          ...x,
          state: i === p.length - 1 ? 'highlight' : 'normal',
          color: i === p.length - 1 ? C.yellow : color,
        }))
      );
      setTimeout(() => setResult(arr[arr.length - 1]), 400);
    } else if (method === 'toSorted') {
      setExtra(
        mkItems(
          [...arr].sort((a, b) => a - b),
          C.teal
        ).map((x, i) => ({ ...x, state: 'new', delay: i * 80 }))
      );
      setResult('original unchanged');
    } else if (method === 'toReversed') {
      setExtra(
        mkItems([...arr].reverse(), C.teal).map((x, i) => ({
          ...x,
          state: 'new',
          delay: i * 80,
        }))
      );
      setResult('original unchanged');
    } else if (method === 'flatMap') {
      const out = arr.flatMap((x) => [x, x * 2]);
      setExtra(
        out.map((v, i) => ({
          id: uid(),
          val: v,
          color: i % 2 === 0 ? color : C.yellow,
          state: 'new',
          delay: i * 80,
        }))
      );
    }
  }, [ran, method, initVals, color]);

  return (
    <VizCard
      title={method + '()'}
      color={color}
      desc={desc}
      code={code}
      controls={<RunBtn onRun={run} onReset={reset} canRun={!ran} />}
      result={result}
    >
      <ArrViz items={items} label="array:" color={color} />
      {extra && <ArrViz items={extra} label="→ result:" color={color} />}
    </VizCard>
  );
}

/* ═══════════════════════════════════════════════════════════
   STRINGS VISUALIZER
═══════════════════════════════════════════════════════════ */

function StringViz({ method, color, desc, code, str = 'Hello World JS' }) {
  const [result, setResult] = useState(null);
  const [highlight, setHighlight] = useState(null);
  const [ran, setRan] = useState(false);
  const reset = () => {
    setResult(null);
    setHighlight(null);
    setRan(false);
  };

  // Map each method to its actual input string shown in viz
  const INPUT_STRINGS = {
    trim: '  hello world  ',
    trimStart: '   hello',
    trimEnd: 'hello   ',
    replaceAll: 'a-b-a-b',
    padStart: '"42"',
    padEnd: '"hi"',
    repeat: '"ab"',
    fromCharCode: 'charCode(72,101,108,108,111)',
  };
  const displayStr = INPUT_STRINGS[method] || str;

  const run = () => {
    if (ran) return;
    setRan(true);
    if (method === 'length') {
      setResult(str.length);
    } else if (method === 'toUpperCase') {
      setResult(str.toUpperCase());
    } else if (method === 'toLowerCase') {
      setResult(str.toLowerCase());
    } else if (method === 'trim') {
      setResult('  hello world  '.trim());
    } else if (method === 'split') {
      setResult(str.split(' '));
    } else if (method === 'includes') {
      setResult(str.includes('World'));
    } else if (method === 'startsWith') {
      setResult(str.startsWith('Hello'));
    } else if (method === 'endsWith') {
      setResult(str.endsWith('JS'));
    } else if (method === 'indexOf') {
      setResult(str.indexOf('World'));
      setHighlight({ start: 6, end: 11 });
    } else if (method === 'slice') {
      setResult(str.slice(6, 11));
      setHighlight({ start: 6, end: 11 });
    } else if (method === 'replace') {
      setResult(str.replace('World', '🌍'));
    } else if (method === 'replaceAll') {
      setResult('a-b-a-b'.replaceAll('-', '•'));
    } else if (method === 'padStart') {
      setResult('42'.padStart(6, '0'));
    } else if (method === 'padEnd') {
      setResult('hi'.padEnd(6, '!'));
    } else if (method === 'repeat') {
      setResult('ab'.repeat(4));
    } else if (method === 'charAt') {
      setResult(str.charAt(0));
      setHighlight({ start: 0, end: 1 });
    } else if (method === 'charCodeAt') {
      setResult(str.charCodeAt(0));
    } else if (method === 'at') {
      setResult(str.at(-1));
      setHighlight({ start: str.length - 1, end: str.length });
    } else if (method === 'match') {
      setResult(['Hello', 'World', 'JS']);
    } else if (method === 'search') {
      setResult(str.search(/World/));
    } else if (method === 'concat') {
      setResult(str.concat('!'));
    } else if (method === 'substring') {
      setResult(str.substring(0, 5));
      setHighlight({ start: 0, end: 5 });
    } else if (method === 'trimStart') {
      setResult('   hello'.trimStart());
    } else if (method === 'trimEnd') {
      setResult('hello   '.trimEnd());
    } else if (method === 'fromCharCode') {
      setResult(String.fromCharCode(72, 101, 108, 108, 111));
    }
  };

  return (
    <VizCard
      title={method + '()'}
      color={color}
      desc={desc}
      code={code}
      controls={<RunBtn onRun={run} onReset={reset} canRun={!ran} />}
      result={result}
    >
      <div
        style={{
          background: C.dim,
          border: `1.5px solid ${C.border}`,
          borderRadius: 10,
          padding: '12px 16px',
          fontFamily: 'monospace',
          fontSize: 15,
        }}
      >
        {highlight ? (
          <>
            <span style={{ color: C.text }}>
              {displayStr.slice(0, highlight.start)}
            </span>
            <span
              style={{
                color: C.yellow,
                background: `${C.yellow}22`,
                borderRadius: 4,
                padding: '0 2px',
              }}
            >
              {displayStr.slice(highlight.start, highlight.end)}
            </span>
            <span style={{ color: C.text }}>
              {displayStr.slice(highlight.end)}
            </span>
          </>
        ) : (
          <span style={{ color: C.text }}>"{displayStr}"</span>
        )}
      </div>
    </VizCard>
  );
}

/* ═══════════════════════════════════════════════════════════
   OBJECTS VISUALIZER
═══════════════════════════════════════════════════════════ */

function ObjEntry({ k, v, color = C.cyan, state = 'normal', delay = 0 }) {
  const [alive, setAlive] = useState(false);
  const [glow, setGlow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setAlive(true), delay + 20);
    return () => clearTimeout(t);
  }, [delay]);
  useEffect(() => {
    if (state === 'new' || state === 'highlight') {
      setGlow(true);
      const t = setTimeout(() => setGlow(false), 900);
      return () => clearTimeout(t);
    }
  }, [state]);
  const removing = state === 'removing';
  return (
    <div
      style={{
        display: 'flex',
        overflow: 'hidden',
        borderRadius: 8,
        border: `2px solid ${glow ? color : removing ? C.red : C.border}`,
        boxShadow: glow ? `0 0 16px ${color}44` : 'none',
        transform: alive
          ? removing
            ? 'scale(0.85) translateY(-6px)'
            : 'scale(1)'
          : 'scale(0.85) translateY(6px)',
        opacity: alive ? (removing ? 0 : 1) : 0,
        transition: `all 0.38s cubic-bezier(0.34,1.56,0.64,1) ${delay}ms`,
      }}
    >
      <div
        style={{
          padding: '8px 14px',
          background: glow ? `${color}22` : C.dim,
          color: glow ? color : C.soft,
          fontFamily: 'monospace',
          fontSize: 13,
          fontWeight: 'bold',
          borderRight: `2px solid ${glow ? color : C.border}`,
        }}
      >
        {k}
      </div>
      <div
        style={{
          padding: '8px 14px',
          color: glow ? color : C.text,
          fontFamily: 'monospace',
          fontSize: 13,
          minWidth: 60,
        }}
      >
        {JSON.stringify(v)}
      </div>
    </div>
  );
}

function ObjViz({ entries, label }) {
  return (
    <div style={{ marginBottom: 6 }}>
      {label && (
        <div
          style={{
            color: C.soft,
            fontSize: 12,
            fontFamily: 'monospace',
            marginBottom: 6,
            fontWeight: 600,
          }}
        >
          {label}
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {entries.length === 0 ? (
          <span
            style={{ color: C.muted, fontFamily: 'monospace', fontSize: 13 }}
          >
            {'{ } empty'}
          </span>
        ) : (
          entries.map((e) => (
            <ObjEntry
              key={e.id}
              k={e.key}
              v={e.val}
              color={e.color}
              state={e.state}
              delay={e.delay || 0}
            />
          ))
        )}
      </div>
    </div>
  );
}

const mkObj = (obj, color) =>
  Object.entries(obj).map(([k, v]) => ({
    id: uid(),
    key: k,
    val: v,
    color,
    state: 'normal',
  }));

function ObjectMethodViz({ method, color, desc, code }) {
  const initObj = { name: 'Alice', age: 30, role: 'Dev' };
  const [entries, setEntries] = useState(() => mkObj(initObj, color));
  const [extra, setExtra] = useState(null);
  const [result, setResult] = useState(null);
  const [ran, setRan] = useState(false);
  const reset = () => {
    setEntries(mkObj(initObj, color));
    setExtra(null);
    setResult(null);
    setRan(false);
  };

  const run = () => {
    if (ran) return;
    setRan(true);
    if (method === 'keys') {
      setResult(Object.keys(initObj));
    } else if (method === 'values') {
      setResult(Object.values(initObj));
    } else if (method === 'entries') {
      setResult(Object.entries(initObj));
    } else if (method === 'assign') {
      const merged = { ...initObj, city: 'NYC', score: 99 };
      setEntries(
        mkObj(merged, color).map((e, i) =>
          i >= 3 ? { ...e, color: C.yellow, state: 'new', delay: i * 100 } : e
        )
      );
    } else if (method === 'freeze') {
      setEntries((p) =>
        p.map((e) => ({ ...e, color: C.blue, state: 'highlight' }))
      );
      setTimeout(
        () => setResult('Object is now immutable — no changes allowed'),
        600
      );
    } else if (method === 'seal') {
      setEntries((p) =>
        p.map((e) => ({ ...e, color: C.purple, state: 'highlight' }))
      );
      setTimeout(
        () => setResult('Can update values, cannot add/delete properties'),
        600
      );
    } else if (method === 'create') {
      const child = {
        id: uid(),
        key: 'own',
        val: 'childProp',
        color: C.yellow,
        state: 'new',
        delay: 0,
      };
      setEntries((p) => [...p.map((e) => ({ ...e, color: C.muted })), child]);
      setTimeout(() => setResult('child.__proto__ === parent'), 800);
    } else if (method === 'spread') {
      const merged = [
        {
          id: uid(),
          key: 'x',
          val: 1,
          color: C.yellow,
          state: 'new',
          delay: 0,
        },
        {
          id: uid(),
          key: 'y',
          val: 2,
          color: C.yellow,
          state: 'new',
          delay: 100,
        },
        {
          id: uid(),
          key: 'z',
          val: 3,
          color: C.teal,
          state: 'new',
          delay: 200,
        },
      ];
      setExtra(merged);
    } else if (method === 'delete') {
      setEntries((p) =>
        p.map((e) =>
          e.key === 'role' ? { ...e, state: 'removing', color: C.red } : e
        )
      );
      setTimeout(
        () => setEntries((p) => p.filter((e) => e.key !== 'role')),
        540
      );
    } else if (method === 'hasOwn') {
      setEntries((p) =>
        p.map((e) => ({
          ...e,
          state: e.key === 'age' ? 'highlight' : 'normal',
          color: e.key === 'age' ? C.green : C.muted,
        }))
      );
      setTimeout(() => setResult(true), 600);
    } else if (method === 'defineProperty') {
      const ni = {
        id: uid(),
        key: 'id',
        val: 42,
        color: C.purple,
        state: 'new',
        delay: 0,
      };
      setEntries((p) => [...p, ni]);
      setResult('writable: false, enumerable: true');
    } else if (method === 'fromEntries') {
      setResult({ name: 'Alice', age: 30 });
    } else if (method === 'getPrototypeOf') {
      setResult('Object.prototype');
    }
  };

  return (
    <VizCard
      title={`Object.${method}()`}
      color={color}
      desc={desc}
      code={code}
      controls={<RunBtn onRun={run} onReset={reset} canRun={!ran} />}
      result={result}
    >
      <ObjViz entries={entries} label="object:" />
      {extra && <ObjViz entries={extra} label="→ merged:" />}
    </VizCard>
  );
}

/* ═══════════════════════════════════════════════════════════
   NUMBERS VISUALIZER
═══════════════════════════════════════════════════════════ */

function NumberViz({ method, color, desc, code }) {
  const [result, setResult] = useState(null);
  const [steps, setSteps] = useState([]);
  const [ran, setRan] = useState(false);
  const reset = () => {
    setResult(null);
    setSteps([]);
    setRan(false);
  };

  const run = () => {
    if (ran) return;
    setRan(true);
    if (method === 'isFinite') {
      const cases = [
        { v: 42, r: true },
        { v: Infinity, r: false },
        { v: -Infinity, r: false },
        { v: NaN, r: false },
        { v: '42', r: false },
      ];
      cases.forEach((c, i) =>
        setTimeout(
          () => setSteps((p) => [...p, { input: String(c.v), result: c.r }]),
          i * 300
        )
      );
    } else if (method === 'isNaN') {
      const cases = [
        { v: 'NaN', r: true },
        { v: '42', r: false },
        { v: 'undefined', r: false },
        { v: 'hello', r: false },
      ];
      cases.forEach((c, i) =>
        setTimeout(
          () => setSteps((p) => [...p, { input: c.v, result: c.r }]),
          i * 300
        )
      );
    } else if (method === 'isInteger') {
      [
        { v: '42', r: true },
        { v: '42.0', r: true },
        { v: '42.5', r: false },
        { v: 'Infinity', r: false },
      ].forEach((c, i) =>
        setTimeout(
          () => setSteps((p) => [...p, { input: c.v, result: c.r }]),
          i * 300
        )
      );
    } else if (method === 'parseInt') {
      [
        { v: '42px', r: 42 },
        { v: '  100  ', r: 100 },
        { v: '0xFF', r: 255 },
        { v: 'abc', r: 'NaN' },
      ].forEach((c, i) =>
        setTimeout(
          () => setSteps((p) => [...p, { input: `"${c.v}"`, result: c.r }]),
          i * 350
        )
      );
    } else if (method === 'parseFloat') {
      [
        { v: '3.14abc', r: 3.14 },
        { v: '1e3', r: 1000 },
        { v: '.5', r: 0.5 },
        { v: 'abc', r: 'NaN' },
      ].forEach((c, i) =>
        setTimeout(
          () => setSteps((p) => [...p, { input: `"${c.v}"`, result: c.r }]),
          i * 350
        )
      );
    } else if (method === 'toFixed') {
      [
        { v: '(3.14159).toFixed(2)', r: '3.14' },
        { v: '(1.005).toFixed(2)', r: '1.00' },
        { v: '(100).toFixed(4)', r: '100.0000' },
      ].forEach((c, i) =>
        setTimeout(
          () => setSteps((p) => [...p, { input: c.v, result: c.r }]),
          i * 350
        )
      );
    } else if (method === 'toString') {
      [
        (255).toString(2),
        (255).toString(8),
        (255).toString(16),
        (255).toString(10),
      ].forEach((r, i) =>
        setTimeout(
          () =>
            setSteps((p) => [
              ...p,
              { input: `255.toString(${[2, 8, 16, 10][i]})`, result: r },
            ]),
          i * 300
        )
      );
    } else if (method === 'toLocaleString') {
      [
        (1234567.89).toLocaleString('en-US'),
        (1234567.89).toLocaleString('de-DE'),
      ].forEach((r, i) =>
        setTimeout(
          () =>
            setSteps((p) => [
              ...p,
              { input: ['en-US', 'de-DE'][i], result: r },
            ]),
          i * 400
        )
      );
    } else if (method === 'EPSILON') {
      setResult(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON);
    } else if (method === 'MAX_SAFE_INTEGER') {
      setResult(Number.MAX_SAFE_INTEGER);
    } else if (method === 'toPrecision') {
      [
        (123.456).toPrecision(5),
        (0.00123).toPrecision(2),
        (999.99).toPrecision(4),
      ].forEach((r, i) =>
        setTimeout(
          () =>
            setSteps((p) => [
              ...p,
              { input: `toPrecision(${[5, 2, 4][i]})`, result: r },
            ]),
          i * 300
        )
      );
    } else if (method === 'Number()') {
      [
        { v: '"42"', r: 42 },
        { v: 'true', r: 1 },
        { v: 'false', r: 0 },
        { v: 'null', r: 0 },
        { v: '"abc"', r: 'NaN' },
      ].forEach((c, i) =>
        setTimeout(
          () =>
            setSteps((p) => [...p, { input: `Number(${c.v})`, result: c.r }]),
          i * 300
        )
      );
    }
  };

  const stepColor = (r) =>
    typeof r === 'boolean' ? (r ? C.green : C.red) : C.cyan;

  return (
    <VizCard
      title={method}
      color={color}
      desc={desc}
      code={code}
      controls={<RunBtn onRun={run} onReset={reset} canRun={!ran} />}
      result={result}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {steps.map((s, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              background: C.dim,
              border: `1.5px solid ${stepColor(s.result)}44`,
              borderRadius: 8,
              padding: '8px 14px',
              fontFamily: 'monospace',
              fontSize: 13,
            }}
          >
            <span style={{ color: C.yellow, minWidth: 160 }}>{s.input}</span>
            <span style={{ color: C.muted }}>→</span>
            <span style={{ color: stepColor(s.result), fontWeight: 'bold' }}>
              {String(s.result)}
            </span>
          </div>
        ))}
      </div>
    </VizCard>
  );
}

/* ═══════════════════════════════════════════════════════════
   MATH VISUALIZER
═══════════════════════════════════════════════════════════ */

function MathViz({ method, color, desc, code }) {
  const [result, setResult] = useState(null);
  const [steps, setSteps] = useState([]);
  const [ran, setRan] = useState(false);
  const reset = () => {
    setResult(null);
    setSteps([]);
    setRan(false);
  };
  const run = () => {
    if (ran) return;
    setRan(true);
    if (method === 'floor/ceil/round/trunc') {
      [4.1, 4.5, 4.9, -4.5].forEach((n, i) =>
        setTimeout(
          () =>
            setSteps((p) => [
              ...p,
              {
                n,
                floor: Math.floor(n),
                ceil: Math.ceil(n),
                round: Math.round(n),
                trunc: Math.trunc(n),
              },
            ]),
          i * 350
        )
      );
    } else if (method === 'min/max') {
      const arr = [3, 1, 7, 2, 8, 4];
      setResult({ min: Math.min(...arr), max: Math.max(...arr) });
    } else if (method === 'pow/sqrt/cbrt') {
      [
        { n: 4, fn: 'sqrt', r: Math.sqrt(4) },
        { n: 27, fn: 'cbrt', r: Math.cbrt(27) },
        { n: '2^10', fn: 'pow', r: Math.pow(2, 10) },
      ].forEach((c, i) =>
        setTimeout(
          () =>
            setSteps((p) => [
              ...p,
              { input: c.fn + '(' + c.n + ')', result: c.r },
            ]),
          i * 350
        )
      );
    } else if (method === 'random') {
      for (let i = 0; i < 8; i++)
        setTimeout(() => {
          const r = Math.random();
          setSteps((p) => [
            ...p,
            { input: 'Math.random()', result: r.toFixed(4) },
          ]);
        }, i * 150);
    } else if (method === 'abs/sign') {
      [-5, 0, 5, -3.14].forEach((n, i) =>
        setTimeout(
          () =>
            setSteps((p) => [
              ...p,
              {
                input: `abs(${n})`,
                result: Math.abs(n),
                input2: `sign(${n})`,
                result2: Math.sign(n),
              },
            ]),
          i * 300
        )
      );
    } else if (method === 'log') {
      [Math.E, 10, 1, 100].forEach((n, i) =>
        setTimeout(
          () =>
            setSteps((p) => [
              ...p,
              {
                input: `log(${n.toFixed(0)})`,
                result: Math.log(n).toFixed(4),
                input2: `log10(${n.toFixed(0)})`,
                result2: Math.log10(n).toFixed(4),
              },
            ]),
          i * 350
        )
      );
    } else if (method === 'PI/E') {
      setSteps([
        { input: 'Math.PI', result: Math.PI.toFixed(10) },
        { input: 'Math.E', result: Math.E.toFixed(10) },
        { input: 'Math.SQRT2', result: Math.SQRT2.toFixed(10) },
      ]);
    } else if (method === 'hypot') {
      [
        [3, 4],
        [5, 12],
        [8, 15],
      ].forEach((args, i) =>
        setTimeout(
          () =>
            setSteps((p) => [
              ...p,
              {
                input: `hypot(${args.join(',')})`,
                result: Math.hypot(...args),
              },
            ]),
          i * 350
        )
      );
    }
  };

  return (
    <VizCard
      title={`Math.${method}`}
      color={color}
      desc={desc}
      code={code}
      controls={<RunBtn onRun={run} onReset={reset} canRun={!ran} />}
      result={result}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {method === 'floor/ceil/round/trunc' && steps.length > 0 && (
          <div style={{ display: 'flex', gap: 8, marginBottom: 4 }}>
            {['n', 'floor', 'ceil', 'round', 'trunc'].map((h) => (
              <div
                key={h}
                style={{
                  minWidth: 64,
                  textAlign: 'center',
                  fontSize: 11,
                  color: C.muted,
                  fontFamily: 'monospace',
                }}
              >
                {h}
              </div>
            ))}
          </div>
        )}
        {method === 'floor/ceil/round/trunc'
          ? steps.map((s, i) => (
              <div key={i} style={{ display: 'flex', gap: 8 }}>
                {[
                  { v: s.n, c: C.text },
                  { v: s.floor, c: C.blue },
                  { v: s.ceil, c: C.orange },
                  { v: s.round, c: color },
                  { v: s.trunc, c: C.teal },
                ].map((cell, j) => (
                  <div
                    key={j}
                    style={{
                      minWidth: 64,
                      textAlign: 'center',
                      fontFamily: 'monospace',
                      fontSize: 13,
                      color: cell.c,
                      background: C.dim,
                      borderRadius: 7,
                      padding: '6px 0',
                    }}
                  >
                    {String(cell.v)}
                  </div>
                ))}
              </div>
            ))
          : steps.map((s, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  background: C.dim,
                  border: `1.5px solid ${color}33`,
                  borderRadius: 8,
                  padding: '8px 14px',
                  fontFamily: 'monospace',
                  fontSize: 13,
                }}
              >
                <span style={{ color: C.yellow, minWidth: 140 }}>
                  {s.input}
                </span>
                <span style={{ color: C.muted }}>→</span>
                <span style={{ color, fontWeight: 'bold' }}>
                  {String(s.result)}
                </span>
                {s.input2 && (
                  <>
                    <span
                      style={{ color: C.soft, minWidth: 120, marginLeft: 10 }}
                    >
                      {s.input2}
                    </span>
                    <span style={{ color: C.muted }}>→</span>
                    <span style={{ color: C.teal }}>{String(s.result2)}</span>
                  </>
                )}
              </div>
            ))}
      </div>
    </VizCard>
  );
}

/* ═══════════════════════════════════════════════════════════
   PROMISES VISUALIZER
═══════════════════════════════════════════════════════════ */

function PromiseViz({ method, color, desc, code }) {
  const [steps, setSteps] = useState([]);
  const [status, setStatus] = useState('idle');
  const [ran, setRan] = useState(false);
  const reset = () => {
    setSteps([]);
    setStatus('idle');
    setRan(false);
  };

  const run = () => {
    if (ran) return;
    setRan(true);
    setStatus('running');

    if (method === 'basic') {
      [
        { t: 0, text: 'new Promise() created', c: C.yellow },
        { t: 500, text: 'executor function runs...', c: C.soft },
        { t: 1200, text: 'async work in progress ⏳', c: C.muted },
        { t: 2200, text: "✅ resolve('data') called", c: C.green },
        { t: 2800, text: '.then(data => ...) fires!', c: C.green },
      ].forEach(({ t, text, c }) =>
        setTimeout(() => {
          setSteps((p) => [...p, { text, c }]);
          if (t === 2200) setStatus('fulfilled');
        }, t)
      );
    } else if (method === 'catch') {
      [
        { t: 0, text: 'Promise started...', c: C.yellow },
        { t: 800, text: '❌ reject(error) called', c: C.red },
        { t: 1400, text: '.catch(err => ...) fires!', c: C.red },
        { t: 2000, text: '.finally() always runs ✅', c: C.teal },
      ].forEach(({ t, text, c }) =>
        setTimeout(() => {
          setSteps((p) => [...p, { text, c }]);
          if (t === 800) setStatus('rejected');
        }, t)
      );
    } else if (method === 'all') {
      const tasks = [
        { name: 'fetchUser', time: 800 },
        { name: 'fetchPosts', time: 1400 },
        { name: 'fetchConfig', time: 600 },
      ];
      setSteps(tasks.map((t) => ({ text: `⏳ ${t.name}...`, c: C.yellow })));
      tasks.forEach(({ name, time }, i) =>
        setTimeout(() => {
          setSteps((p) =>
            p.map((s, j) =>
              j === i ? { text: `✅ ${name} done`, c: C.green } : s
            )
          );
          if (i === 1)
            setTimeout(() => {
              setSteps((p) => [
                ...p,
                { text: 'All resolved! → [user, posts, config]', c: C.cyan },
              ]);
              setStatus('fulfilled');
            }, 100);
        }, time)
      );
    } else if (method === 'allSettled') {
      const tasks = [
        { name: 'fetchUser', time: 600, ok: true },
        { name: 'fetchData', time: 900, ok: false },
        { name: 'fetchConfig', time: 400, ok: true },
      ];
      setSteps(tasks.map((t) => ({ text: `⏳ ${t.name}...`, c: C.yellow })));
      tasks.forEach(({ name, time, ok }, i) =>
        setTimeout(() => {
          setSteps((p) =>
            p.map((s, j) =>
              j === i
                ? {
                    text: `${ok ? '✅ fulfilled' : '❌ rejected'}: ${name}`,
                    c: ok ? C.green : C.red,
                  }
                : s
            )
          );
          if (i === 1)
            setTimeout(() => {
              setSteps((p) => [
                ...p,
                {
                  text: 'allSettled resolves with ALL results (even rejections)',
                  c: C.cyan,
                },
              ]);
              setStatus('fulfilled');
            }, 100);
        }, time)
      );
    } else if (method === 'race') {
      const tasks = [
        { name: 'slow (1.5s)', time: 1500 },
        { name: 'fast (400ms)', time: 400 },
        { name: 'medium (900ms)', time: 900 },
      ];
      setSteps(
        tasks.map((t) => ({ text: `🏃 ${t.name} started`, c: C.yellow }))
      );
      tasks.forEach(({ name, time }, i) =>
        setTimeout(() => {
          setSteps((p) =>
            p.map((s, j) =>
              j === i
                ? {
                    text: `${i === 1 ? '🏆 WINNER' : '⏹ stopped'}: ${name}`,
                    c: i === 1 ? C.green : C.muted,
                  }
                : s
            )
          );
          if (i === 1) setStatus('fulfilled');
        }, time)
      );
    } else if (method === 'async') {
      [
        { t: 0, text: 'async function called', c: color },
        { t: 400, text: 'await pauses execution (non-blocking)', c: C.yellow },
        { t: 1200, text: '⏳ awaiting response...', c: C.muted },
        { t: 2000, text: '✅ response received', c: C.green },
        { t: 2500, text: 'await res.json() — parsing...', c: C.yellow },
        { t: 3000, text: 'return { id: 1, name: "Alice" }', c: C.green },
      ].forEach(({ t, text, c }) =>
        setTimeout(() => {
          setSteps((p) => [...p, { text, c }]);
          if (t === 3000) setStatus('fulfilled');
        }, t)
      );
    } else if (method === 'chaining') {
      [
        { t: 0, text: "fetch('/api/user') started", c: C.yellow },
        { t: 700, text: '.then(res => res.json()) ✅', c: C.green },
        { t: 1300, text: '.then(user => fetchPosts(user.id)) ✅', c: C.green },
        { t: 2100, text: '.then(posts => render(posts)) ✅', c: C.green },
        { t: 2600, text: '.finally(() => setLoading(false)) ✅', c: C.teal },
      ].forEach(({ t, text, c }) =>
        setTimeout(() => {
          setSteps((p) => [...p, { text, c }]);
          if (t === 2600) setStatus('fulfilled');
        }, t)
      );
    }
  };

  const statusColors = {
    idle: C.muted,
    running: C.yellow,
    fulfilled: C.green,
    rejected: C.red,
  };

  return (
    <VizCard
      title={
        method === 'basic'
          ? 'new Promise()'
          : method === 'async'
            ? 'async/await'
            : `Promise.${method}()`
      }
      color={color}
      desc={desc}
      code={code}
      controls={<RunBtn onRun={run} onReset={reset} canRun={!ran} />}
    >
      <div
        style={{
          border: `2px solid ${statusColors[status]}`,
          borderRadius: 10,
          padding: '10px 16px',
          background: `${statusColors[status]}10`,
          fontFamily: 'monospace',
          fontSize: 13,
          color: statusColors[status],
          marginBottom: 10,
          transition: 'all 0.4s',
        }}
      >
        Promise {'<'}
        {status}
        {'>'}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {steps.map((s, i) => (
          <div
            key={i}
            style={{
              background: C.dim,
              borderRadius: 7,
              padding: '7px 12px',
              fontFamily: 'monospace',
              fontSize: 13,
              color: s.c,
              border: `1px solid ${s.c}33`,
            }}
          >
            {s.text}
          </div>
        ))}
      </div>
    </VizCard>
  );
}

/* ═══════════════════════════════════════════════════════════
   DESTRUCTURING VISUALIZER
═══════════════════════════════════════════════════════════ */

function DestructViz({ method, color, desc, code }) {
  const [result, setResult] = useState(null);
  const [steps, setSteps] = useState([]);
  const [ran, setRan] = useState(false);
  const reset = () => {
    setResult(null);
    setSteps([]);
    setRan(false);
  };

  const run = () => {
    if (ran) return;
    setRan(true);
    if (method === 'array') {
      const items = [
        [0, 'first', 100],
        [1, 'second', 200],
        [2, '(skipped)', '—'],
        [3, 'fourth', 400],
        ['rest', '...rest', [500]],
      ];
      items.forEach(([idx, name, val], i) =>
        setTimeout(
          () =>
            setSteps((p) => [
              ...p,
              {
                idx,
                name,
                val: JSON.stringify(val),
                skip: name === '(skipped)',
              },
            ]),
          i * 380
        )
      );
    } else if (method === 'object') {
      const picks = [
        ['name', 'Alice'],
        ['age', 30],
        ['role', 'Dev'],
      ];
      picks.forEach(([k, v], i) =>
        setTimeout(
          () => setSteps((p) => [...p, { k, v: JSON.stringify(v) }]),
          i * 400
        )
      );
    } else if (method === 'defaults') {
      [
        ['name', 'Bob (from obj)'],
        ['age', '25 (default used!)'],
        ['role', '"Guest" (default used!)'],
      ].forEach(([k, v], i) =>
        setTimeout(() => setSteps((p) => [...p, { k, v }]), i * 380)
      );
    } else if (method === 'rename') {
      [
        ['name → n', '"Bob"'],
        ['age → years', '30'],
      ].forEach(([k, v], i) =>
        setTimeout(() => setSteps((p) => [...p, { k, v }]), i * 380)
      );
    } else if (method === 'nested') {
      [
        ['address.city', '"NYC"'],
        ['address.zip', '"10001"'],
      ].forEach(([k, v], i) =>
        setTimeout(() => setSteps((p) => [...p, { k, v }]), i * 380)
      );
    } else if (method === 'swap') {
      setSteps([{ k: 'before', v: 'a=42, b=99' }]);
      setTimeout(() => {
        setSteps((p) => [...p, { k: '[a,b] = [b,a]', v: 'swap!' }]);
      }, 600);
      setTimeout(() => {
        setSteps((p) => [...p, { k: 'after', v: 'a=99, b=42' }]);
      }, 1200);
    } else if (method === 'params') {
      setResult('greet({ name: "Alice", age: 30 }) → "Hi Alice, age 30"');
    } else if (method === 'rest') {
      setSteps([
        { k: 'first', v: '1' },
        { k: 'second', v: '2' },
        { k: '...rest', v: '[3,4,5]' },
      ]);
    }
  };

  return (
    <VizCard
      title={method + ' destructuring'}
      color={color}
      desc={desc}
      code={code}
      controls={<RunBtn onRun={run} onReset={reset} canRun={!ran} />}
      result={result}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {steps.map((s, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              background: C.dim,
              border: `1.5px solid ${s.skip ? C.muted : color}44`,
              borderRadius: 8,
              padding: '8px 14px',
              fontFamily: 'monospace',
              fontSize: 13,
              opacity: s.skip ? 0.4 : 1,
            }}
          >
            {s.idx !== undefined && (
              <span style={{ color: C.muted, minWidth: 28 }}>[{s.idx}]</span>
            )}
            <span style={{ color: s.skip ? C.muted : C.yellow, minWidth: 120 }}>
              {s.name || s.k}
            </span>
            <span style={{ color: C.muted }}>→</span>
            <span
              style={{ color: s.skip ? C.muted : color, fontWeight: 'bold' }}
            >
              {s.val !== undefined ? s.val : s.v}
            </span>
          </div>
        ))}
      </div>
    </VizCard>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAP VISUALIZER
═══════════════════════════════════════════════════════════ */

function MapViz({ method, color, desc, code }) {
  const [entries, setEntries] = useState([]);
  const [result, setResult] = useState(null);
  const [ran, setRan] = useState(false);
  const reset = () => {
    setEntries([]);
    setResult(null);
    setRan(false);
  };

  const run = () => {
    if (ran) return;
    setRan(true);
    if (method === 'set/get') {
      [
        ['name', 'Alice'],
        ['age', 28],
        ['role', 'Admin'],
      ].forEach(([k, v], i) =>
        setTimeout(() => {
          setEntries((p) => [
            ...p,
            { id: uid(), key: k, val: v, color, state: 'new', delay: 0 },
          ]);
          if (i === 0) setTimeout(() => setResult('Alice'), 200);
        }, i * 450)
      );
    } else if (method === 'has/delete') {
      setEntries([
        { id: uid(), key: 'a', val: 1, color, state: 'normal' },
        { id: uid(), key: 'b', val: 2, color, state: 'normal' },
      ]);
      setTimeout(() => setResult(true), 400);
      setTimeout(
        () =>
          setEntries((p) =>
            p.map((e) =>
              e.key === 'a' ? { ...e, state: 'removing', color: C.red } : e
            )
          ),
        800
      );
      setTimeout(() => setEntries((p) => p.filter((e) => e.key !== 'a')), 1350);
    } else if (method === 'iteration') {
      [
        ['name', 'Alice'],
        ['age', 28],
        ['role', 'Dev'],
      ].forEach(([k, v], i) =>
        setTimeout(
          () =>
            setEntries((p) => [
              ...p,
              { id: uid(), key: k, val: v, color, state: 'new', delay: 0 },
            ]),
          i * 300
        )
      );
      setTimeout(() => setResult(['name', 'age', 'role']), 1400);
    } else if (method === 'size') {
      [
        ['x', 1],
        ['y', 2],
        ['z', 3],
      ].forEach(([k, v], i) =>
        setTimeout(() => {
          setEntries((p) => [
            ...p,
            { id: uid(), key: k, val: v, color, state: 'new', delay: 0 },
          ]);
          setResult(i + 1);
        }, i * 400)
      );
    } else if (method === 'clear') {
      setEntries([
        { id: uid(), key: 'a', val: 1, color, state: 'normal' },
        { id: uid(), key: 'b', val: 2, color, state: 'normal' },
      ]);
      setTimeout(
        () =>
          setEntries((p) =>
            p.map((e) => ({ ...e, state: 'removing', color: C.red }))
          ),
        600
      );
      setTimeout(() => {
        setEntries([]);
        setResult('Map { }');
      }, 1150);
    } else if (method === 'objectKey') {
      const keyLabel = '{id:1}';
      setEntries([
        {
          id: uid(),
          key: keyLabel,
          val: 'cached!',
          color: C.yellow,
          state: 'new',
          delay: 0,
        },
      ]);
      setTimeout(() => setResult('cached!'), 600);
    } else if (method === 'fromEntries') {
      setEntries([
        { id: uid(), key: 'name', val: 'Alice', color, state: 'new', delay: 0 },
        { id: uid(), key: 'age', val: 30, color, state: 'new', delay: 200 },
      ]);
      setTimeout(() => setResult({ name: 'Alice', age: 30 }), 800);
    } else if (method === 'frequency') {
      const input = [1, 2, 2, 3, 3, 3];
      const freq = {};
      input.forEach((v) => {
        freq[v] = (freq[v] || 0) + 1;
      });
      Object.entries(freq).forEach(([k, v], i) =>
        setTimeout(
          () =>
            setEntries((p) => [
              ...p,
              { id: uid(), key: k, val: v, color, state: 'new', delay: 0 },
            ]),
          i * 350
        )
      );
    }
  };

  return (
    <VizCard
      title={`Map.${method}`}
      color={color}
      desc={desc}
      code={code}
      controls={<RunBtn onRun={run} onReset={reset} canRun={!ran} />}
      result={result}
    >
      <ObjViz entries={entries} label="Map contents:" />
    </VizCard>
  );
}

/* ═══════════════════════════════════════════════════════════
   SET VISUALIZER
═══════════════════════════════════════════════════════════ */

function SetViz({ method, color, desc, code }) {
  const [items, setItems] = useState([]);
  const [extra, setExtra] = useState(null);
  const [result, setResult] = useState(null);
  const [ran, setRan] = useState(false);
  const reset = () => {
    setItems([]);
    setExtra(null);
    setResult(null);
    setRan(false);
  };

  const run = () => {
    if (ran) return;
    setRan(true);
    if (method === 'add/has') {
      [1, 2, 3, 2, 1].forEach((v, i) =>
        setTimeout(() => {
          const isDupe = [1, 2].includes(v) && i > [1, 2, 3, 2, 1].indexOf(v);
          setItems((p) => {
            const exists = p.some((x) => x.val === v);
            return exists
              ? p.map((x) =>
                  x.val === v ? { ...x, state: 'highlight', color: C.red } : x
                )
              : [...p, { id: uid(), val: v, color, state: 'new', delay: 0 }];
          });
        }, i * 420)
      );
      setTimeout(() => setResult('set.has(3) → true'), 3000);
    } else if (method === 'delete/clear') {
      setItems(
        [1, 2, 3, 4].map((v) => ({
          id: uid(),
          val: v,
          color,
          state: 'normal',
          delay: 0,
        }))
      );
      setTimeout(
        () =>
          setItems((p) =>
            p.map((x) =>
              x.val === 2 ? { ...x, state: 'removing', color: C.red } : x
            )
          ),
        600
      );
      setTimeout(() => setItems((p) => p.filter((x) => x.val !== 2)), 1150);
      setTimeout(() => setResult('delete(2) → true; delete(99) → false'), 1500);
    } else if (method === 'dedupe') {
      const input = [1, 2, 2, 3, 3, 3, 4];
      setItems(
        input.map((v, i) => {
          const isDupe = input.indexOf(v) !== i;
          return {
            id: uid(),
            val: v,
            color: isDupe ? C.red : color,
            state: 'normal',
            delay: i * 80,
          };
        })
      );
      setTimeout(() => {
        setExtra(
          [...new Set(input)].map((v, i) => ({
            id: uid(),
            val: v,
            color,
            state: 'new',
            delay: i * 100,
          }))
        );
      }, 900);
    } else if (method === 'union') {
      const A = [1, 2, 3, 4],
        B = [3, 4, 5, 6];
      setItems(
        A.map((v) => ({ id: uid(), val: v, color: C.cyan, state: 'normal' }))
      );
      setExtra(
        B.map((v) => ({ id: uid(), val: v, color: C.purple, state: 'normal' }))
      );
      setTimeout(() => setResult([1, 2, 3, 4, 5, 6]), 800);
    } else if (method === 'intersection') {
      const A = [1, 2, 3, 4],
        B = [3, 4, 5, 6];
      setItems(
        A.map((v) => ({
          id: uid(),
          val: v,
          color: B.includes(v) ? C.green : C.muted,
          state: B.includes(v) ? 'highlight' : 'normal',
        }))
      );
      setTimeout(() => setResult([3, 4]), 800);
    } else if (method === 'difference') {
      const A = [1, 2, 3, 4],
        B = [3, 4, 5, 6];
      setItems(
        A.map((v) => ({
          id: uid(),
          val: v,
          color: !B.includes(v) ? color : C.muted,
          state: !B.includes(v) ? 'highlight' : 'removing',
        }))
      );
      setTimeout(() => setResult([1, 2]), 800);
    } else if (method === 'size') {
      [10, 20, 20, 30, 30, 30].forEach((v, i) =>
        setTimeout(() => {
          setItems((p) =>
            p.some((x) => x.val === v)
              ? p
              : [...p, { id: uid(), val: v, color, state: 'new', delay: 0 }]
          );
          setResult(new Set([10, 20, 20, 30, 30, 30].slice(0, i + 1)).size);
        }, i * 400)
      );
    } else if (method === 'forEach') {
      const vals = [1, 2, 3];
      setItems(
        vals.map((v) => ({ id: uid(), val: v, color, state: 'normal' }))
      );
      vals.forEach((v, i) =>
        setTimeout(
          () =>
            setItems((p) =>
              p.map((x) =>
                x.val === v ? { ...x, state: 'highlight', color: C.yellow } : x
              )
            ),
          i * 500
        )
      );
    }
  };

  return (
    <VizCard
      title={`Set.${method}`}
      color={color}
      desc={desc}
      code={code}
      controls={<RunBtn onRun={run} onReset={reset} canRun={!ran} />}
      result={result}
    >
      <ArrViz
        items={items}
        label={
          method === 'union' ||
          method === 'intersection' ||
          method === 'difference'
            ? 'Set A:'
            : 'set:'
        }
        color={color}
      />
      {extra && (
        <ArrViz
          items={extra}
          label={
            method === 'union' ||
            method === 'intersection' ||
            method === 'difference'
              ? 'Set B:'
              : '→ unique:'
          }
          color={color}
        />
      )}
    </VizCard>
  );
}

/* ═══════════════════════════════════════════════════════════
   TEMPORAL VISUALIZER
═══════════════════════════════════════════════════════════ */

function TemporalViz({ method, color, desc, code }) {
  const [steps, setSteps] = useState([]);
  const [ran, setRan] = useState(false);
  const reset = () => {
    setSteps([]);
    setRan(false);
  };
  const now = new Date();

  const run = () => {
    if (ran) return;
    setRan(true);
    if (method === 'Now') {
      [
        {
          label: 'plainDateISO()',
          val: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`,
          c: color,
        },
        {
          label: 'plainTimeISO()',
          val: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`,
          c: C.cyan,
        },
        { label: 'instant()', val: now.toISOString(), c: C.yellow },
        {
          label: 'zonedDateTimeISO()',
          val: now.toISOString().slice(0, 16) + '[local]',
          c: C.purple,
        },
      ].forEach((s, i) =>
        setTimeout(() => setSteps((p) => [...p, s]), i * 450)
      );
    } else if (method === 'PlainDate') {
      [
        {
          label: "PlainDate.from('2025-06-15')",
          val: 'PlainDate { year:2025, month:6, day:15 }',
          c: color,
        },
        {
          label: '.add({ days: 7 })',
          val: 'PlainDate { 2025-06-22 }',
          c: C.green,
        },
        {
          label: '.subtract({ months: 1 })',
          val: 'PlainDate { 2025-05-15 }',
          c: C.yellow,
        },
        { label: '.until(future)', val: 'Duration { days: 7 }', c: C.teal },
        { label: '.dayOfWeek', val: '6 (Saturday)', c: C.purple },
      ].forEach((s, i) =>
        setTimeout(() => setSteps((p) => [...p, s]), i * 420)
      );
    } else if (method === 'Duration') {
      [
        {
          label: 'Duration.from({ hours:2, mins:30 })',
          val: 'PT2H30M',
          c: color,
        },
        { label: ".total({ unit: 'minutes' })", val: '150', c: C.cyan },
        {
          label: "Duration.from('P1Y2M3D')",
          val: '1 year, 2 months, 3 days',
          c: C.yellow,
        },
        {
          label: 'date.add(duration)',
          val: 'PlainDate shifted forward',
          c: C.green,
        },
      ].forEach((s, i) =>
        setTimeout(() => setSteps((p) => [...p, s]), i * 420)
      );
    } else if (method === 'ZonedDateTime') {
      [
        {
          label: 'NY time',
          val: '2025-06-15T14:30:00-04:00[America/New_York]',
          c: C.blue,
        },
        {
          label: ".withTimeZone('Asia/Tokyo')",
          val: '2025-06-16T03:30:00+09:00[Asia/Tokyo]',
          c: C.yellow,
        },
        {
          label: ".withTimeZone('Europe/London')",
          val: '2025-06-15T19:30:00+01:00[Europe/London]',
          c: C.green,
        },
      ].forEach((s, i) =>
        setTimeout(() => setSteps((p) => [...p, s]), i * 500)
      );
    } else if (method === 'PlainTime') {
      [
        {
          label: "PlainTime.from('14:30:00')",
          val: '{ hour:14, minute:30, second:0 }',
          c: color,
        },
        {
          label: '.add({ hours: 2 })',
          val: 'PlainTime { 16:30:00 }',
          c: C.green,
        },
        { label: '.hour / .minute', val: '14 / 30', c: C.yellow },
      ].forEach((s, i) =>
        setTimeout(() => setSteps((p) => [...p, s]), i * 420)
      );
    } else if (method === 'Instant') {
      [
        { label: 'Temporal.Now.instant()', val: now.toISOString(), c: color },
        { label: '.epochMilliseconds', val: String(Date.now()), c: C.cyan },
        {
          label: 'Instant.fromEpochMilliseconds()',
          val: 'converts back to Instant',
          c: C.yellow,
        },
      ].forEach((s, i) =>
        setTimeout(() => setSteps((p) => [...p, s]), i * 420)
      );
    } else if (method === 'compare') {
      [
        {
          label: 'PlainDate.compare(d1, d2)',
          val: '-1 (d1 is earlier)',
          c: C.yellow,
        },
        { label: 'd1.equals(d2)', val: 'false', c: C.red },
        {
          label: 'd1.until(d2)',
          val: 'Duration { months:3, days:5 }',
          c: C.green,
        },
        {
          label: 'd1.since(d2)',
          val: 'Duration { months:-3, days:-5 }',
          c: C.purple,
        },
      ].forEach((s, i) =>
        setTimeout(() => setSteps((p) => [...p, s]), i * 400)
      );
    }
  };

  return (
    <VizCard
      title={`Temporal.${method}`}
      color={color}
      desc={desc}
      code={code}
      controls={<RunBtn onRun={run} onReset={reset} canRun={!ran} />}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {steps.map((s, i) => (
          <div
            key={i}
            style={{
              background: C.dim,
              border: `1.5px solid ${s.c}33`,
              borderRadius: 9,
              padding: '10px 14px',
              fontFamily: 'monospace',
              fontSize: 13,
            }}
          >
            <span
              style={{
                color: C.soft,
                display: 'block',
                fontSize: 11,
                marginBottom: 3,
              }}
            >
              {s.label}
            </span>
            <span style={{ color: s.c, fontWeight: 'bold' }}>→ {s.val}</span>
          </div>
        ))}
      </div>
    </VizCard>
  );
}

/* ═══════════════════════════════════════════════════════════
   TOPIC CONFIGS — all demos per topic
═══════════════════════════════════════════════════════════ */

const TOPIC_DEMOS = {
  arrays: {
    color: C.green,
    tabs: [
      {
        id: 'push',
        label: 'push()',
        render: () => (
          <ArrayMethodViz
            method="push"
            color={C.green}
            desc="Adds elements to end. Returns new length. Mutates original."
            code={`const arr = [1, 2, 3];\narr.push(99);\n// arr → [1, 2, 3, 99]  length: 4`}
            initVals={[1, 2, 3]}
          />
        ),
      },
      {
        id: 'pop',
        label: 'pop()',
        render: () => (
          <ArrayMethodViz
            method="pop"
            color={C.red}
            desc="Removes & returns the last element. Mutates original."
            code={`[1,2,3,4].pop(); // returns 4, arr=[1,2,3]`}
            initVals={[1, 2, 3, 4]}
          />
        ),
      },
      {
        id: 'shift',
        label: 'shift()',
        render: () => (
          <ArrayMethodViz
            method="shift"
            color={C.orange}
            desc="Removes & returns the first element. All elements shift left."
            code={`[1,2,3].shift(); // returns 1, arr=[2,3]`}
            initVals={[1, 2, 3]}
          />
        ),
      },
      {
        id: 'unshift',
        label: 'unshift()',
        render: () => (
          <ArrayMethodViz
            method="unshift"
            color={C.yellow}
            desc="Adds elements to the beginning. Returns new length."
            code={`[2,3].unshift(0); // returns 3, arr=[0,2,3]`}
            initVals={[2, 3, 4]}
          />
        ),
      },
      {
        id: 'splice',
        label: 'splice()',
        render: () => (
          <ArrayMethodViz
            method="splice"
            color={C.pink}
            desc="Remove/replace/add elements at index. Mutates. Returns removed items."
            code={`const arr=[1,2,3,4,5];\narr.splice(1,2,"X"); // removes [2,3], inserts "X"\n// arr → [1,"X",4,5]`}
            initVals={[1, 2, 3, 4, 5]}
          />
        ),
      },
      {
        id: 'reverse',
        label: 'reverse()',
        render: () => (
          <ArrayMethodViz
            method="reverse"
            color={C.purple}
            desc="Reverses array in-place. Mutates original."
            code={`[1,2,3,4,5].reverse(); // [5,4,3,2,1]`}
            initVals={[1, 2, 3, 4, 5]}
          />
        ),
      },
      {
        id: 'sort',
        label: 'sort()',
        render: () => (
          <ArrayMethodViz
            method="sort"
            color={C.yellow}
            desc="Sorts in-place. Always use compareFn for numbers!"
            code={`[3,1,4,1,5,9].sort((a,b)=>a-b);\n// [1,1,3,4,5,9]`}
            initVals={[3, 1, 4, 1, 5, 9]}
          />
        ),
      },
      {
        id: 'fill',
        label: 'fill()',
        render: () => (
          <ArrayMethodViz
            method="fill"
            color={C.teal}
            desc="Fills elements with a static value from start to end index."
            code={`[1,2,3,4,5].fill(0,1,3);\n// [1,0,0,4,5]`}
            initVals={[1, 2, 3, 4, 5]}
          />
        ),
      },
      {
        id: 'map',
        label: 'map()',
        render: () => (
          <ArrayMethodViz
            method="map"
            color={C.purple}
            desc="Creates NEW array by transforming each element. Original untouched."
            code={`[1,2,3,4].map(x => x * 2);\n// [2,4,6,8]`}
            initVals={[1, 2, 3, 4]}
          />
        ),
      },
      {
        id: 'filter',
        label: 'filter()',
        render: () => (
          <ArrayMethodViz
            method="filter"
            color={C.cyan}
            desc="Creates NEW array with only elements passing the test. 🔴 = rejected."
            code={`[1,2,3,4,5,6].filter(x => x % 2 === 0);\n// [2,4,6]`}
            initVals={[1, 2, 3, 4, 5, 6]}
          />
        ),
      },
      {
        id: 'reduce',
        label: 'reduce()',
        render: () => (
          <ArrayMethodViz
            method="reduce"
            color={C.orange}
            desc="Reduces array to single value. Watch the accumulator build up."
            code={`[10,20,30,40].reduce((acc,x)=>acc+x, 0);\n// → 100`}
            initVals={[10, 20, 30, 40]}
          />
        ),
      },
      {
        id: 'find',
        label: 'find()',
        render: () => (
          <ArrayMethodViz
            method="find"
            color={C.blue}
            desc="Returns FIRST element passing the test. Stops scanning early."
            code={`[5,12,20,3].find(x => x > 15);\n// → 20`}
            initVals={[5, 12, 20, 3]}
          />
        ),
      },
      {
        id: 'some',
        label: 'some()',
        render: () => (
          <ArrayMethodViz
            method="some"
            color={C.yellow}
            desc="Returns true if AT LEAST ONE element passes. Short-circuits."
            code={`[1,5,8,3].some(x => x > 6);\n// → true (found 8)`}
            initVals={[1, 5, 8, 3]}
          />
        ),
      },
      {
        id: 'every',
        label: 'every()',
        render: () => (
          <ArrayMethodViz
            method="every"
            color={C.green}
            desc="Returns true only if ALL elements pass. 🔴 stops early."
            code={`[2,4,6,8].every(x => x % 2 === 0);\n// → true`}
            initVals={[2, 4, 6, 8]}
          />
        ),
      },
      {
        id: 'flat',
        label: 'flat()',
        render: () => (
          <ArrayMethodViz
            method="flat"
            color={C.teal}
            desc="Flattens nested arrays. flat(Infinity) for deep nesting."
            code={`[1,[2,[3,[4]]]].flat(Infinity);\n// [1,2,3,4]`}
            initVals={[1, 2, 3, 4, 5]}
          />
        ),
      },
      {
        id: 'concat',
        label: 'concat()',
        render: () => (
          <ArrayMethodViz
            method="concat"
            color={C.purple}
            desc="Merges arrays into a new array without mutation."
            code={`[1,2].concat([3,4],[5]); // [1,2,3,4,5]`}
            initVals={[1, 2, 3, 4]}
          />
        ),
      },
      {
        id: 'slice',
        label: 'slice()',
        render: () => (
          <ArrayMethodViz
            method="slice"
            color={C.orange}
            desc="Returns a shallow copy of portion. Non-mutating, end is exclusive."
            code={`[10,20,30,40,50].slice(1,3);\n// [20,30]`}
            initVals={[10, 20, 30, 40, 50]}
          />
        ),
      },
      {
        id: 'includes',
        label: 'includes()',
        render: () => (
          <ArrayMethodViz
            method="includes"
            color={C.pink}
            desc="Checks if array contains a value. Returns boolean."
            code={`[1,2,3,4,5].includes(3); // true`}
            initVals={[1, 2, 3, 4, 5]}
          />
        ),
      },
      {
        id: 'indexOf',
        label: 'indexOf()',
        render: () => (
          <ArrayMethodViz
            method="indexOf"
            color={C.blue}
            desc="Returns first index of value, or -1 if not found."
            code={`[1,2,3,4,5].indexOf(3); // → 2`}
            initVals={[1, 2, 3, 4, 5]}
          />
        ),
      },
      {
        id: 'join',
        label: 'join()',
        render: () => (
          <ArrayMethodViz
            method="join"
            color={C.yellow}
            desc="Joins all elements into a string with separator."
            code={`[1,2,3].join("-"); // "1-2-3"`}
            initVals={[1, 2, 3]}
          />
        ),
      },
      {
        id: 'at',
        label: 'at()',
        render: () => (
          <ArrayMethodViz
            method="at"
            color={C.green}
            desc="Returns element at index. Negative indexes from end."
            code={`[10,20,30].at(-1); // 30\n[10,20,30].at(0);  // 10`}
            initVals={[10, 20, 30]}
          />
        ),
      },
      {
        id: 'flatMap',
        label: 'flatMap()',
        render: () => (
          <ArrayMethodViz
            method="flatMap"
            color={C.teal}
            desc="Maps then flattens one level — more efficient than map().flat()."
            code={`[1,2,3].flatMap(x=>[x, x*2]);\n// [1,2,2,4,3,6]`}
            initVals={[1, 2, 3]}
          />
        ),
      },
      {
        id: 'toSorted',
        label: 'toSorted() ES2023',
        render: () => (
          <ArrayMethodViz
            method="toSorted"
            color={C.lime}
            desc="Like sort() but returns NEW array — original untouched."
            code={`const arr = [3,1,4,1,5];\nconst sorted = arr.toSorted((a,b)=>a-b);\n// arr unchanged!`}
            initVals={[3, 1, 4, 1, 5]}
          />
        ),
      },
      {
        id: 'toReversed',
        label: 'toReversed() ES2023',
        render: () => (
          <ArrayMethodViz
            method="toReversed"
            color={C.amber}
            desc="Like reverse() but returns NEW array — original untouched."
            code={`const arr=[1,2,3,4,5];\nconst rev = arr.toReversed();\n// arr unchanged!`}
            initVals={[1, 2, 3, 4, 5]}
          />
        ),
      },
    ],
  },

  strings: {
    color: C.pink,
    tabs: [
      {
        id: 'length',
        label: 'length',
        render: () => (
          <StringViz
            method="length"
            color={C.pink}
            desc="Returns the number of characters (UTF-16 code units)."
            code={`"Hello World JS".length; // 14`}
          />
        ),
      },
      {
        id: 'toUpperCase',
        label: 'toUpperCase()',
        render: () => (
          <StringViz
            method="toUpperCase"
            color={C.yellow}
            desc="Returns a new string with all characters uppercased."
            code={`"Hello World JS".toUpperCase();\n// "HELLO WORLD JS"`}
          />
        ),
      },
      {
        id: 'toLowerCase',
        label: 'toLowerCase()',
        render: () => (
          <StringViz
            method="toLowerCase"
            color={C.blue}
            desc="Returns a new string with all characters lowercased."
            code={`"Hello World JS".toLowerCase();\n// "hello world js"`}
          />
        ),
      },
      {
        id: 'trim',
        label: 'trim()',
        render: () => (
          <StringViz
            method="trim"
            color={C.teal}
            desc="Removes leading and trailing whitespace."
            code={`"  hello world  ".trim(); // "hello world"`}
          />
        ),
      },
      {
        id: 'trimStart',
        label: 'trimStart()',
        render: () => (
          <StringViz
            method="trimStart"
            color={C.teal}
            desc="Removes only leading whitespace."
            code={`"   hello".trimStart(); // "hello"`}
          />
        ),
      },
      {
        id: 'trimEnd',
        label: 'trimEnd()',
        render: () => (
          <StringViz
            method="trimEnd"
            color={C.teal}
            desc="Removes only trailing whitespace."
            code={`"hello   ".trimEnd(); // "hello"`}
          />
        ),
      },
      {
        id: 'split',
        label: 'split()',
        render: () => (
          <StringViz
            method="split"
            color={C.green}
            desc="Splits string by separator into an array."
            code={`"Hello World JS".split(" ");\n// ["Hello","World","JS"]`}
          />
        ),
      },
      {
        id: 'includes',
        label: 'includes()',
        render: () => (
          <StringViz
            method="includes"
            color={C.cyan}
            desc="Checks if string contains substring. Case-sensitive."
            code={`"Hello World JS".includes("World"); // true`}
          />
        ),
      },
      {
        id: 'startsWith',
        label: 'startsWith()',
        render: () => (
          <StringViz
            method="startsWith"
            color={C.purple}
            desc="Checks if string starts with given value."
            code={`"Hello World JS".startsWith("Hello"); // true`}
          />
        ),
      },
      {
        id: 'endsWith',
        label: 'endsWith()',
        render: () => (
          <StringViz
            method="endsWith"
            color={C.orange}
            desc="Checks if string ends with given value."
            code={`"Hello World JS".endsWith("JS"); // true`}
          />
        ),
      },
      {
        id: 'indexOf',
        label: 'indexOf()',
        render: () => (
          <StringViz
            method="indexOf"
            color={C.yellow}
            desc="Returns index of first occurrence. -1 if not found."
            code={`"Hello World JS".indexOf("World"); // 6`}
          />
        ),
      },
      {
        id: 'slice',
        label: 'slice()',
        render: () => (
          <StringViz
            method="slice"
            color={C.pink}
            desc="Extracts part of string by start/end index. Negative counts from end."
            code={`"Hello World JS".slice(6,11); // "World"`}
          />
        ),
      },
      {
        id: 'substring',
        label: 'substring()',
        render: () => (
          <StringViz
            method="substring"
            color={C.blue}
            desc="Like slice but treats negatives as 0."
            code={`"Hello World JS".substring(0,5); // "Hello"`}
          />
        ),
      },
      {
        id: 'replace',
        label: 'replace()',
        render: () => (
          <StringViz
            method="replace"
            color={C.orange}
            desc="Replaces first occurrence of a match."
            code={`"Hello World JS".replace("World","🌍");\n// "Hello 🌍 JS"`}
          />
        ),
      },
      {
        id: 'replaceAll',
        label: 'replaceAll()',
        render: () => (
          <StringViz
            method="replaceAll"
            color={C.red}
            desc="Replaces ALL occurrences."
            code={`"a-b-a-b".replaceAll("-","•");\n// "a•b•a•b"`}
          />
        ),
      },
      {
        id: 'padStart',
        label: 'padStart()',
        render: () => (
          <StringViz
            method="padStart"
            color={C.teal}
            desc="Pads start of string to target length."
            code={`"42".padStart(6,"0"); // "000042"`}
          />
        ),
      },
      {
        id: 'padEnd',
        label: 'padEnd()',
        render: () => (
          <StringViz
            method="padEnd"
            color={C.lime}
            desc="Pads end of string to target length."
            code={`"hi".padEnd(6,"!"); // "hi!!!!"`}
          />
        ),
      },
      {
        id: 'repeat',
        label: 'repeat()',
        render: () => (
          <StringViz
            method="repeat"
            color={C.purple}
            desc="Returns the string repeated n times."
            code={`"ab".repeat(4); // "abababab"`}
          />
        ),
      },
      {
        id: 'charAt',
        label: 'charAt()',
        render: () => (
          <StringViz
            method="charAt"
            color={C.cyan}
            desc="Returns character at given index."
            code={`"Hello World JS".charAt(0); // "H"`}
          />
        ),
      },
      {
        id: 'charCodeAt',
        label: 'charCodeAt()',
        render: () => (
          <StringViz
            method="charCodeAt"
            color={C.yellow}
            desc="Returns UTF-16 code of character at index."
            code={`"Hello World JS".charCodeAt(0); // 72 ("H")`}
          />
        ),
      },
      {
        id: 'at',
        label: 'at()',
        render: () => (
          <StringViz
            method="at"
            color={C.green}
            desc="Returns character. Negative indexes from end."
            code={`"Hello World JS".at(-1); // "S"`}
          />
        ),
      },
      {
        id: 'match',
        label: 'match()',
        render: () => (
          <StringViz
            method="match"
            color={C.pink}
            desc="Returns array of regex matches."
            code={`"Hello World JS".match(/[A-Z][a-z]+/g);\n// ["Hello","World"]`}
          />
        ),
      },
      {
        id: 'search',
        label: 'search()',
        render: () => (
          <StringViz
            method="search"
            color={C.orange}
            desc="Returns index of first regex match. -1 if no match."
            code={`"Hello World JS".search(/World/); // 6`}
          />
        ),
      },
      {
        id: 'concat',
        label: 'concat()',
        render: () => (
          <StringViz
            method="concat"
            color={C.blue}
            desc="Concatenates strings. Usually + or template literals preferred."
            code={`"Hello World JS".concat("!"); // "Hello World JS!"`}
          />
        ),
      },
      {
        id: 'fromCharCode',
        label: 'String.fromCharCode()',
        render: () => (
          <StringViz
            method="fromCharCode"
            color={C.amber}
            desc="Creates string from UTF-16 code unit values."
            code={`String.fromCharCode(72,101,108,108,111);\n// "Hello"`}
          />
        ),
      },
    ],
  },

  objects: {
    color: C.cyan,
    tabs: [
      {
        id: 'keys',
        label: 'Object.keys()',
        render: () => (
          <ObjectMethodViz
            method="keys"
            color={C.cyan}
            desc="Returns array of own enumerable property names."
            code={`Object.keys({name:"Alice",age:30,role:"Dev"});\n// ["name","age","role"]`}
          />
        ),
      },
      {
        id: 'values',
        label: 'Object.values()',
        render: () => (
          <ObjectMethodViz
            method="values"
            color={C.yellow}
            desc="Returns array of own enumerable property values."
            code={`Object.values({name:"Alice",age:30,role:"Dev"});\n// ["Alice",30,"Dev"]`}
          />
        ),
      },
      {
        id: 'entries',
        label: 'Object.entries()',
        render: () => (
          <ObjectMethodViz
            method="entries"
            color={C.purple}
            desc="Returns array of [key, value] pairs."
            code={`Object.entries({name:"Alice",age:30});\n// [["name","Alice"],["age",30]]`}
          />
        ),
      },
      {
        id: 'assign',
        label: 'Object.assign()',
        render: () => (
          <ObjectMethodViz
            method="assign"
            color={C.orange}
            desc="Copies own enumerable properties from sources to target. Shallow merge."
            code={`Object.assign(obj, {city:"NYC",score:99});\n// merges city & score into obj`}
          />
        ),
      },
      {
        id: 'spread',
        label: 'Spread {...}',
        render: () => (
          <ObjectMethodViz
            method="spread"
            color={C.teal}
            desc="Spread syntax for shallow cloning or merging objects."
            code={`const merged = { ...{x:1,y:2}, ...{z:3} };\n// {x:1, y:2, z:3}`}
          />
        ),
      },
      {
        id: 'freeze',
        label: 'Object.freeze()',
        render: () => (
          <ObjectMethodViz
            method="freeze"
            color={C.blue}
            desc="Makes object immutable — no add, delete, or modify."
            code={`const obj = Object.freeze({a:1});\nobj.a = 99; // silently ignored!\nobj.a; // still 1`}
          />
        ),
      },
      {
        id: 'seal',
        label: 'Object.seal()',
        render: () => (
          <ObjectMethodViz
            method="seal"
            color={C.purple}
            desc="Prevents adding/deleting properties. Values CAN be modified."
            code={`const obj = Object.seal({a:1,b:2});\nobj.a = 99;  // ✅ ok\nobj.c = 3;   // ❌ ignored`}
          />
        ),
      },
      {
        id: 'create',
        label: 'Object.create()',
        render: () => (
          <ObjectMethodViz
            method="create"
            color={C.pink}
            desc="Creates a new object with specified prototype."
            code={`const proto = { greet() { return "Hi " + this.name; } };\nconst child = Object.create(proto);\nchild.name = "Alice";\nchild.greet(); // "Hi Alice"`}
          />
        ),
      },
      {
        id: 'delete',
        label: 'delete operator',
        render: () => (
          <ObjectMethodViz
            method="delete"
            color={C.red}
            desc="Removes a property from an object. Returns true on success."
            code={`const obj = {name:"Alice",age:30,role:"Dev"};\ndelete obj.role;\n// obj → {name:"Alice", age:30}`}
          />
        ),
      },
      {
        id: 'hasOwn',
        label: 'Object.hasOwn()',
        render: () => (
          <ObjectMethodViz
            method="hasOwn"
            color={C.green}
            desc="Checks if object has the property as its own (not inherited)."
            code={`Object.hasOwn({name:"Alice",age:30}, "age");\n// true`}
          />
        ),
      },
      {
        id: 'defineProperty',
        label: 'defineProperty()',
        render: () => (
          <ObjectMethodViz
            method="defineProperty"
            color={C.amber}
            desc="Defines/modifies a property with precise descriptor settings."
            code={`Object.defineProperty(obj,"id",{\n  value:42, writable:false, enumerable:true\n});`}
          />
        ),
      },
      {
        id: 'fromEntries',
        label: 'Object.fromEntries()',
        render: () => (
          <ObjectMethodViz
            method="fromEntries"
            color={C.teal}
            desc="Creates object from [key,value] pairs. Inverse of Object.entries()."
            code={`const map = new Map([["name","Alice"],["age",30]]);\nObject.fromEntries(map); // {name:"Alice",age:30}`}
          />
        ),
      },
      {
        id: 'getPrototypeOf',
        label: 'getPrototypeOf()',
        render: () => (
          <ObjectMethodViz
            method="getPrototypeOf"
            color={C.soft}
            desc="Returns the prototype of an object."
            code={`Object.getPrototypeOf([]); // Array.prototype\nObject.getPrototypeOf({}); // Object.prototype`}
          />
        ),
      },
    ],
  },

  numbers: {
    color: C.blue,
    tabs: [
      {
        id: 'isFinite',
        label: 'isFinite()',
        render: () => (
          <NumberViz
            method="isFinite"
            color={C.blue}
            desc="Returns true only for finite numbers. No type coercion unlike global isFinite()."
            code={`Number.isFinite(42);       // true\nNumber.isFinite(Infinity);  // false\nNumber.isFinite("42");     // false (no coercion!)`}
          />
        ),
      },
      {
        id: 'isNaN',
        label: 'isNaN()',
        render: () => (
          <NumberViz
            method="isNaN"
            color={C.red}
            desc="True only if value IS NaN. Unlike global isNaN(), has no coercion."
            code={`Number.isNaN(NaN);    // true\nNumber.isNaN("NaN");  // false (no coercion!)\nisNaN("hello");       // true (global coerces)`}
          />
        ),
      },
      {
        id: 'isInteger',
        label: 'isInteger()',
        render: () => (
          <NumberViz
            method="isInteger"
            color={C.green}
            desc="Returns true if value is an integer (no fractional part)."
            code={`Number.isInteger(42);   // true\nNumber.isInteger(42.0); // true\nNumber.isInteger(42.5); // false`}
          />
        ),
      },
      {
        id: 'parseInt',
        label: 'parseInt()',
        render: () => (
          <NumberViz
            method="parseInt"
            color={C.yellow}
            desc="Parses a string and returns an integer. Stops at non-numeric chars."
            code={`parseInt("42px");     // 42\nparseInt("0xFF",16);  // 255\nparseInt("abc");      // NaN`}
          />
        ),
      },
      {
        id: 'parseFloat',
        label: 'parseFloat()',
        render: () => (
          <NumberViz
            method="parseFloat"
            color={C.orange}
            desc="Parses string and returns a floating-point number."
            code={`parseFloat("3.14abc"); // 3.14\nparseFloat("1e3");     // 1000\nparseFloat("abc");     // NaN`}
          />
        ),
      },
      {
        id: 'toFixed',
        label: 'toFixed()',
        render: () => (
          <NumberViz
            method="toFixed"
            color={C.teal}
            desc="Returns string with fixed decimal places. Rounds if needed."
            code={`(3.14159).toFixed(2); // "3.14"\n(1.005).toFixed(2);   // "1.00" (float quirk!)`}
          />
        ),
      },
      {
        id: 'toString',
        label: 'toString(radix)',
        render: () => (
          <NumberViz
            method="toString"
            color={C.purple}
            desc="Converts number to string in given base (2=binary, 16=hex)."
            code={`(255).toString(2);  // "11111111"\n(255).toString(8);  // "377"\n(255).toString(16); // "ff"`}
          />
        ),
      },
      {
        id: 'toLocaleString',
        label: 'toLocaleString()',
        render: () => (
          <NumberViz
            method="toLocaleString"
            color={C.pink}
            desc="Formats number according to locale conventions."
            code={`(1234567.89).toLocaleString("en-US");\n// "1,234,567.89"\n(1234567.89).toLocaleString("de-DE");\n// "1.234.567,89"`}
          />
        ),
      },
      {
        id: 'EPSILON',
        label: 'Number.EPSILON',
        render: () => (
          <NumberViz
            method="EPSILON"
            color={C.yellow}
            desc="Smallest float difference. Solve the classic 0.1+0.2 !== 0.3 problem!"
            code={`// Classic float bug:\n0.1 + 0.2 === 0.3; // false!\n\n// Fix with EPSILON:\nMath.abs(0.1+0.2-0.3) < Number.EPSILON; // true`}
          />
        ),
      },
      {
        id: 'MAX_SAFE_INTEGER',
        label: 'MAX_SAFE_INTEGER',
        render: () => (
          <NumberViz
            method="MAX_SAFE_INTEGER"
            color={C.cyan}
            desc="Largest integer guaranteed to be represented exactly: 2^53 - 1."
            code={`Number.MAX_SAFE_INTEGER; // 9007199254740991\nNumber.isSafeInteger(9007199254740991); // true\nNumber.isSafeInteger(9007199254740992); // false`}
          />
        ),
      },
      {
        id: 'toPrecision',
        label: 'toPrecision()',
        render: () => (
          <NumberViz
            method="toPrecision"
            color={C.green}
            desc="Returns string with specified number of significant digits."
            code={`(123.456).toPrecision(5); // "123.46"\n(0.00123).toPrecision(2); // "0.0012"`}
          />
        ),
      },
      {
        id: 'Number()',
        label: 'Number() conversion',
        render: () => (
          <NumberViz
            method="Number()"
            color={C.amber}
            desc="Converts values to numbers. Shows what JS coerces."
            code={`Number("42");     // 42\nNumber(true);     // 1\nNumber(null);     // 0\nNumber("abc");    // NaN`}
          />
        ),
      },
    ],
  },

  math: {
    color: C.purple,
    tabs: [
      {
        id: 'round',
        label: 'floor/ceil/round/trunc',
        render: () => (
          <MathViz
            method="floor/ceil/round/trunc"
            color={C.purple}
            desc="Four rounding functions with different behaviors."
            code={`Math.floor(4.9);  // 4 (always down)\nMath.ceil(4.1);   // 5 (always up)\nMath.round(4.5);  // 5 (standard)\nMath.trunc(4.9);  // 4 (towards zero)`}
          />
        ),
      },
      {
        id: 'minmax',
        label: 'min / max',
        render: () => (
          <MathViz
            method="min/max"
            color={C.cyan}
            desc="Returns minimum or maximum value. Use spread for arrays."
            code={`Math.min(3,1,7,2,8); // 1\nMath.max(3,1,7,2,8); // 8\nMath.min(...myArr);  // spread array`}
          />
        ),
      },
      {
        id: 'pow',
        label: 'pow/sqrt/cbrt',
        render: () => (
          <MathViz
            method="pow/sqrt/cbrt"
            color={C.yellow}
            desc="Power, square root, and cube root operations."
            code={`Math.pow(2, 10); // 1024\nMath.sqrt(16);   // 4\nMath.cbrt(27);   // 3\n2 ** 10;         // 1024 (ES2016)`}
          />
        ),
      },
      {
        id: 'random',
        label: 'random()',
        render: () => (
          <MathViz
            method="random"
            color={C.green}
            desc="Returns pseudo-random float in [0,1). Use Math.floor() for integers."
            code={`Math.random();               // 0.0 to 0.999\nMath.floor(Math.random()*10); // 0 to 9\n// Rand int in [min,max]:\nMath.floor(Math.random()*(max-min+1))+min`}
          />
        ),
      },
      {
        id: 'abs',
        label: 'abs / sign',
        render: () => (
          <MathViz
            method="abs/sign"
            color={C.orange}
            desc="Absolute value and sign (-1, 0, or 1)."
            code={`Math.abs(-5);  // 5\nMath.abs(5);   // 5\nMath.sign(-5); // -1\nMath.sign(0);  // 0\nMath.sign(5);  // 1`}
          />
        ),
      },
      {
        id: 'log',
        label: 'log / log2 / log10',
        render: () => (
          <MathViz
            method="log"
            color={C.pink}
            desc="Natural log and base-2/base-10 logarithms."
            code={`Math.log(Math.E); // 1\nMath.log2(8);     // 3\nMath.log10(1000); // 3`}
          />
        ),
      },
      {
        id: 'pi',
        label: 'PI / E / SQRT2',
        render: () => (
          <MathViz
            method="PI/E"
            color={C.teal}
            desc="Important mathematical constants."
            code={`Math.PI;    // 3.141592653589793\nMath.E;     // 2.718281828459045\nMath.SQRT2; // 1.4142135623730951`}
          />
        ),
      },
      {
        id: 'hypot',
        label: 'hypot()',
        render: () => (
          <MathViz
            method="hypot"
            color={C.amber}
            desc="Hypotenuse of a right triangle: √(a² + b²). Great for distances."
            code={`Math.hypot(3,4);   // 5\nMath.hypot(5,12);  // 13\n// Pythagorean triples!`}
          />
        ),
      },
    ],
  },

  promises: {
    color: C.yellow,
    tabs: [
      {
        id: 'basic',
        label: 'new Promise()',
        render: () => (
          <PromiseViz
            method="basic"
            color={C.yellow}
            desc="A Promise represents a value that will be available in the future."
            code={`const p = new Promise((resolve, reject) => {\n  setTimeout(() => resolve("data!"), 1000);\n});\np.then(data => console.log(data));`}
          />
        ),
      },
      {
        id: 'catch',
        label: '.then/.catch/.finally',
        render: () => (
          <PromiseViz
            method="catch"
            color={C.red}
            desc="Handle resolve with .then(), rejection with .catch(), cleanup with .finally()."
            code={`fetch("/api")\n  .then(res => res.json())\n  .catch(err => console.error(err))\n  .finally(() => setLoading(false));`}
          />
        ),
      },
      {
        id: 'chaining',
        label: 'Promise Chaining',
        render: () => (
          <PromiseViz
            method="chaining"
            color={C.orange}
            desc="Chain .then() calls — each returns a new Promise."
            code={`fetchUser(id)\n  .then(user => fetchPosts(user.id))\n  .then(posts => render(posts))\n  .finally(() => setLoading(false));`}
          />
        ),
      },
      {
        id: 'all',
        label: 'Promise.all()',
        render: () => (
          <PromiseViz
            method="all"
            color={C.cyan}
            desc="Runs ALL promises in parallel. Resolves when all settle. Rejects if any reject."
            code={`const [user, posts, config] = await Promise.all([\n  fetchUser(id),\n  fetchPosts(id),\n  fetchConfig()\n]);`}
          />
        ),
      },
      {
        id: 'allSettled',
        label: 'Promise.allSettled()',
        render: () => (
          <PromiseViz
            method="allSettled"
            color={C.teal}
            desc="Like .all() but NEVER rejects. Always resolves with all results."
            code={`const results = await Promise.allSettled([p1,p2,p3]);\nresults.forEach(r => {\n  if(r.status==="fulfilled") use(r.value);\n  else logError(r.reason);\n});`}
          />
        ),
      },
      {
        id: 'race',
        label: 'Promise.race()',
        render: () => (
          <PromiseViz
            method="race"
            color={C.pink}
            desc="Resolves/rejects as soon as the FIRST promise settles — winner takes all."
            code={`const result = await Promise.race([\n  fetch("/api/fast"),\n  timeout(5000)  // reject after 5s\n]);`}
          />
        ),
      },
      {
        id: 'async',
        label: 'async / await',
        render: () => (
          <PromiseViz
            method="async"
            color={C.purple}
            desc="async/await is syntactic sugar over Promises. Makes async code look synchronous."
            code={`async function getUser() {\n  const res = await fetch("/api/user");\n  const data = await res.json();\n  return data.name;\n}`}
          />
        ),
      },
    ],
  },

  destructuring: {
    color: C.purple,
    tabs: [
      {
        id: 'array',
        label: 'Array Destructuring',
        render: () => (
          <DestructViz
            method="array"
            color={C.purple}
            desc="Extract array values into variables by position. Skip with commas."
            code={`const arr = [100,200,300,400,500];\nconst [first, second, , fourth, ...rest] = arr;\n// first=100, second=200, fourth=400, rest=[500]`}
          />
        ),
      },
      {
        id: 'object',
        label: 'Object Destructuring',
        render: () => (
          <DestructViz
            method="object"
            color={C.cyan}
            desc="Extract object properties into variables by name."
            code={`const {name, age, role} = {name:"Alice",age:30,role:"Dev"};\n// name="Alice", age=30, role="Dev"`}
          />
        ),
      },
      {
        id: 'defaults',
        label: 'Default Values',
        render: () => (
          <DestructViz
            method="defaults"
            color={C.green}
            desc="Provide fallback values if property is undefined."
            code={`const obj = { name: "Bob", age: 25 };\nconst { name, age = 0, role = "Guest" } = obj;\n// role = "Guest" (default used!)`}
          />
        ),
      },
      {
        id: 'rename',
        label: 'Rename on Destructure',
        render: () => (
          <DestructViz
            method="rename"
            color={C.orange}
            desc="Rename while destructuring using colon syntax."
            code={`const { name: n, age: years } = { name:"Bob", age:30 };\n// n = "Bob", years = 30`}
          />
        ),
      },
      {
        id: 'nested',
        label: 'Nested Destructuring',
        render: () => (
          <DestructViz
            method="nested"
            color={C.yellow}
            desc="Destructure deeply nested properties in one line."
            code={`const { address: { city, zip } } = {\n  name:"Alice",\n  address: { city:"NYC", zip:"10001" }\n};`}
          />
        ),
      },
      {
        id: 'swap',
        label: 'Variable Swap',
        render: () => (
          <DestructViz
            method="swap"
            color={C.teal}
            desc="Swap two variables without a temp variable — one liner!"
            code={`let a = 42, b = 99;\n[a, b] = [b, a];\n// a=99, b=42`}
          />
        ),
      },
      {
        id: 'rest',
        label: 'Rest Pattern',
        render: () => (
          <DestructViz
            method="rest"
            color={C.pink}
            desc="Collect remaining elements with the rest (...) operator."
            code={`const [first, second, ...rest] = [1,2,3,4,5];\n// first=1, second=2, rest=[3,4,5]`}
          />
        ),
      },
      {
        id: 'params',
        label: 'Function Params',
        render: () => (
          <DestructViz
            method="params"
            color={C.blue}
            desc="Destructure directly in function parameters."
            code={`function greet({ name, age = 0 }) {\n  return \`Hi \${name}, age \${age}\`;\n}\ngreet({ name: "Alice", age: 30 });`}
          />
        ),
      },
    ],
  },

  map: {
    color: C.cyan,
    tabs: [
      {
        id: 'setget',
        label: 'set / get',
        render: () => (
          <MapViz
            method="set/get"
            color={C.cyan}
            desc="Set key-value pairs and retrieve by key. Any type can be a key."
            code={`const m = new Map();\nm.set("name","Alice").set("age",28);\nm.get("name"); // "Alice"`}
          />
        ),
      },
      {
        id: 'hasdel',
        label: 'has / delete',
        render: () => (
          <MapViz
            method="has/delete"
            color={C.red}
            desc="Check existence with has(), remove entries with delete()."
            code={`m.has("a");    // true\nm.delete("a"); // true, removes it\nm.has("a");    // false`}
          />
        ),
      },
      {
        id: 'iter',
        label: 'Iteration',
        render: () => (
          <MapViz
            method="iteration"
            color={C.purple}
            desc="Map is directly iterable. Iterate keys, values, or entries."
            code={`for (const [key, val] of map) { ... }\n[...map.keys()];\n[...map.values()];\n[...map.entries()];`}
          />
        ),
      },
      {
        id: 'size',
        label: 'size property',
        render: () => (
          <MapViz
            method="size"
            color={C.green}
            desc="Built-in .size property — no need for Object.keys().length."
            code={`const m = new Map();\nm.set("x",1).set("y",2).set("z",3);\nm.size; // 3`}
          />
        ),
      },
      {
        id: 'clear',
        label: 'clear()',
        render: () => (
          <MapViz
            method="clear"
            color={C.orange}
            desc="Removes all entries from the Map instantly."
            code={`m.clear(); // Map {}`}
          />
        ),
      },
      {
        id: 'objkey',
        label: 'Object as Key',
        render: () => (
          <MapViz
            method="objectKey"
            color={C.yellow}
            desc="Unlike plain objects, Map accepts any value as a key — even objects!"
            code={`const cache = new Map();\nconst key = { id: 1 };\ncache.set(key, "cached!");\ncache.get(key); // "cached!"`}
          />
        ),
      },
      {
        id: 'froment',
        label: 'fromEntries',
        render: () => (
          <MapViz
            method="fromEntries"
            color={C.teal}
            desc="Convert Map to plain object using Object.fromEntries()."
            code={`const m = new Map([["name","Alice"],["age",30]]);\nconst obj = Object.fromEntries(m);\n// { name:"Alice", age:30 }`}
          />
        ),
      },
      {
        id: 'freq',
        label: 'Frequency Counter',
        render: () => (
          <MapViz
            method="frequency"
            color={C.pink}
            desc="Classic Map pattern: count occurrences of values."
            code={`function frequency(arr) {\n  return arr.reduce((map,val) => {\n    map.set(val, (map.get(val)||0)+1);\n    return map;\n  }, new Map());\n}`}
          />
        ),
      },
    ],
  },

  set: {
    color: C.blue,
    tabs: [
      {
        id: 'add',
        label: 'add / has',
        render: () => (
          <SetViz
            method="add/has"
            color={C.blue}
            desc="Add values (duplicates ignored!) and check membership with has()."
            code={`const s = new Set();\ns.add(1).add(2).add(2).add(3);\n// Set { 1, 2, 3 } — duplicate 2 ignored!\ns.has(3); // true`}
          />
        ),
      },
      {
        id: 'del',
        label: 'delete / clear',
        render: () => (
          <SetViz
            method="delete/clear"
            color={C.red}
            desc="Remove specific values or clear all at once."
            code={`const s = new Set([1,2,3,4]);\ns.delete(2); // true\ns.delete(99); // false\ns.size; // 3`}
          />
        ),
      },
      {
        id: 'dedupe',
        label: 'Deduplicate Array',
        render: () => (
          <SetViz
            method="dedupe"
            color={C.cyan}
            desc="Classic trick: use Set to remove duplicates from an array."
            code={`const arr = [1,2,2,3,3,3,4];\nconst unique = [...new Set(arr)];\n// [1, 2, 3, 4]`}
          />
        ),
      },
      {
        id: 'union',
        label: 'Union',
        render: () => (
          <SetViz
            method="union"
            color={C.teal}
            desc="Union: all elements from both sets (no duplicates)."
            code={`const A = new Set([1,2,3,4]);\nconst B = new Set([3,4,5,6]);\nconst union = new Set([...A,...B]);\n// Set{1,2,3,4,5,6}`}
          />
        ),
      },
      {
        id: 'inter',
        label: 'Intersection',
        render: () => (
          <SetViz
            method="intersection"
            color={C.green}
            desc="Intersection: elements that exist in BOTH sets."
            code={`const inter = new Set([...A].filter(x=>B.has(x)));\n// Set{3,4}`}
          />
        ),
      },
      {
        id: 'diff',
        label: 'Difference',
        render: () => (
          <SetViz
            method="difference"
            color={C.orange}
            desc="Difference: elements in A but NOT in B."
            code={`const diff = new Set([...A].filter(x=>!B.has(x)));\n// Set{1,2}`}
          />
        ),
      },
      {
        id: 'size',
        label: 'size property',
        render: () => (
          <SetViz
            method="size"
            color={C.purple}
            desc="Set.size auto-ignores duplicates — always reflects unique count."
            code={`const s = new Set();\ns.add(10).add(20).add(20).add(30);\ns.size; // 3 (not 4 — duplicate ignored)`}
          />
        ),
      },
      {
        id: 'forEach',
        label: 'forEach / iteration',
        render: () => (
          <SetViz
            method="forEach"
            color={C.pink}
            desc="Sets are directly iterable with for...of and forEach."
            code={`const s = new Set([1,2,3]);\ns.forEach(v => console.log(v));\n[...s]; // [1,2,3]`}
          />
        ),
      },
    ],
  },

  temporal: {
    color: C.green,
    tabs: [
      {
        id: 'now',
        label: 'Temporal.Now',
        render: () => (
          <TemporalViz
            method="Now"
            color={C.green}
            desc="Get current date/time in various formats — no timezone ambiguity."
            code={`Temporal.Now.plainDateISO();      // "2025-06-15"\nTemporal.Now.plainTimeISO();      // "14:30:00"\nTemporal.Now.instant();           // exact timestamp\nTemporal.Now.zonedDateTimeISO();  // with TZ`}
          />
        ),
      },
      {
        id: 'plaindate',
        label: 'PlainDate',
        render: () => (
          <TemporalViz
            method="PlainDate"
            color={C.cyan}
            desc="Calendar date without time or timezone. Immutable arithmetic."
            code={`const d = Temporal.PlainDate.from("2025-06-15");\nd.add({ days: 7 });          // 2025-06-22\nd.subtract({ months: 1 });   // 2025-05-15\nd.until(future);             // Duration`}
          />
        ),
      },
      {
        id: 'plaintime',
        label: 'PlainTime',
        render: () => (
          <TemporalViz
            method="PlainTime"
            color={C.yellow}
            desc="Wall-clock time without date or timezone."
            code={`const t = Temporal.PlainTime.from("14:30:00");\nt.add({ hours: 2 });   // 16:30:00\nt.hour;   // 14\nt.minute; // 30`}
          />
        ),
      },
      {
        id: 'zoned',
        label: 'ZonedDateTime',
        render: () => (
          <TemporalViz
            method="ZonedDateTime"
            color={C.orange}
            desc="Full date/time with timezone — the richest Temporal type."
            code={`const zdt = Temporal.ZonedDateTime.from({\n  year:2025, month:6, day:15,\n  hour:14, timeZone:"America/New_York"\n});\nzdt.withTimeZone("Asia/Tokyo");`}
          />
        ),
      },
      {
        id: 'duration',
        label: 'Duration',
        render: () => (
          <TemporalViz
            method="Duration"
            color={C.purple}
            desc="Represents a span of time with precise arithmetic."
            code={`const dur = Temporal.Duration.from({ hours:2, minutes:30 });\ndur.total({ unit:"minutes" }); // 150\n\ndate1.until(date2, { largestUnit:"months" });`}
          />
        ),
      },
      {
        id: 'instant',
        label: 'Instant',
        render: () => (
          <TemporalViz
            method="Instant"
            color={C.pink}
            desc="Exact point in time (like Date.now() but better). Nanosecond precision."
            code={`const now = Temporal.Now.instant();\nnow.epochMilliseconds;\nnow.epochNanoseconds;\nTemporal.Instant.fromEpochMilliseconds(Date.now());`}
          />
        ),
      },
      {
        id: 'compare',
        label: 'Comparison & Diff',
        render: () => (
          <TemporalViz
            method="compare"
            color={C.teal}
            desc="Compare dates, check equality, compute differences."
            code={`Temporal.PlainDate.compare(d1, d2); // -1, 0, 1\nd1.equals(d2);          // boolean\nd1.until(d2);           // Duration\nd1.since(d2);           // Duration (negative)`}
          />
        ),
      },
    ],
  },
};

/* ═══════════════════════════════════════════════════════════
   MAIN EXPORT
═══════════════════════════════════════════════════════════ */
export default function VisualizerSection({ topic }) {
  const config = TOPIC_DEMOS[topic];
  if (!config) return null;
  const { color, tabs } = config;
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const cur = tabs.find((t) => t.id === activeTab);

  return (
    <div
      style={{
        marginBottom: 28,
        background: '#08101e',
        borderRadius: 16,
        border: '1.5px solid #1e2d3d',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: 'clamp(12px, 2.5vw, 18px) clamp(12px, 2.5vw, 24px) 0',
          background: '#060c18',
          borderBottom: '1.5px solid #1e2d3d',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 8,
            marginBottom: 12,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: color,
              boxShadow: `0 0 10px ${color}`,
              flexShrink: 0,
            }}
          />
          <span
            style={{
              color,
              fontFamily: 'monospace',
              fontSize: 'clamp(11px, 1vw + 3px, 14px)',
              letterSpacing: 2,
              textTransform: 'uppercase',
              fontWeight: 'bold',
            }}
          >
            Interactive Visualizer
          </span>
          <span
            style={{ color: '#6b7280', fontFamily: 'monospace', fontSize: 'clamp(10px, 0.8vw + 3px, 13px)' }}
          >
            — click ▶ Run
          </span>
        </div>
        {/* Tabs — horizontally scrollable on small screens */}
        <div
          className="viz-tab-bar"
          style={{
            display: 'flex',
            gap: 3,
            overflowX: 'auto',
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
            paddingBottom: 2,
          }}
        >
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              style={{
                background: activeTab === t.id ? `${color}20` : 'transparent',
                border: `2px solid ${activeTab === t.id ? color : '#1e2d3d'}`,
                borderBottom: `2px solid ${activeTab === t.id ? color : '#1e2d3d'}`,
                borderRadius: '8px 8px 0 0',
                color: activeTab === t.id ? color : '#94a3b8',
                padding: 'clamp(5px, 1vw, 7px) clamp(8px, 1.5vw, 14px)',
                cursor: 'pointer',
                fontFamily: 'monospace',
                fontSize: 'clamp(10px, 0.8vw + 3px, 12px)',
                fontWeight: activeTab === t.id ? 'bold' : 'normal',
                transition: 'all 0.15s',
                marginBottom: -2,
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      {/* Content */}
      <div style={{ padding: 'clamp(12px, 2.5vw, 24px)' }}>
        {cur && <div key={`${topic}-${activeTab}`}>{cur.render()}</div>}
      </div>
    </div>
  );
}
