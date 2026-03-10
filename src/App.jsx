import { useState, useEffect, createContext, useContext } from "react";
import { cn } from "./styles/classNames";
import ObjectPage from "./pages/ObjectPage";
import ArrayPage from "./pages/ArrayPage";
import StringPage from "./pages/StringPage";
import TemporalPage from "./pages/TemporalPage";
import NumberPage from "./pages/NumberPage";
import PromisePage from "./pages/PromisePage";
import MathPage from "./pages/MathPage";
import DestructuringPage from "./pages/DestructuringPage";
import MapPage from "./pages/MapPage";
import SetPage from "./pages/SetPage";

/* ── Theme definitions ── */
export const THEMES = {
  dark: {
    id: "dark",
    label: "Dark",
    emoji: "🌑",
    bg: "#0a0e1a",
    surface: "#0d1117",
    border: "#1e2d3d",
    text: "#e2e8f0",
    textMuted: "#94a3b8",
    accent: "#22d3ee",
    accentBg: "rgba(34,211,238,0.08)",
    accentBorder: "rgba(34,211,238,0.25)",
    navActive: "rgba(34,211,238,0.08)",
    navActiveBorder: "rgba(34,211,238,0.3)",
    navActiveText: "#67e8f9",
    topbar: "rgba(10,14,26,0.95)",
    sidebar: "#0d1117",
    sidebarBorder: "#1e2d3d",
  },
  light: {
    id: "light",
    label: "Light",
    emoji: "☀️",
    bg: "#f0f4f8",
    surface: "#ffffff",
    border: "#d1dce8",
    text: "#1a202c",
    textMuted: "#4a5568",
    accent: "#0891b2",
    accentBg: "rgba(8,145,178,0.08)",
    accentBorder: "rgba(8,145,178,0.3)",
    navActive: "rgba(8,145,178,0.1)",
    navActiveBorder: "rgba(8,145,178,0.4)",
    navActiveText: "#0e7490",
    topbar: "rgba(240,244,248,0.95)",
    sidebar: "#ffffff",
    sidebarBorder: "#d1dce8",
  },
  midnight: {
    id: "midnight",
    label: "Midnight",
    emoji: "🌌",
    bg: "#060610",
    surface: "#0a0a1a",
    border: "#1a1a3a",
    text: "#e0e0ff",
    textMuted: "#8888cc",
    accent: "#a78bfa",
    accentBg: "rgba(167,139,250,0.08)",
    accentBorder: "rgba(167,139,250,0.25)",
    navActive: "rgba(167,139,250,0.1)",
    navActiveBorder: "rgba(167,139,250,0.3)",
    navActiveText: "#c4b5fd",
    topbar: "rgba(6,6,16,0.95)",
    sidebar: "#0a0a1a",
    sidebarBorder: "#1a1a3a",
  },
  forest: {
    id: "forest",
    label: "Forest",
    emoji: "🌿",
    bg: "#0a1510",
    surface: "#0d1a12",
    border: "#1a3322",
    text: "#d4edda",
    textMuted: "#7fa98a",
    accent: "#34d399",
    accentBg: "rgba(52,211,153,0.08)",
    accentBorder: "rgba(52,211,153,0.25)",
    navActive: "rgba(52,211,153,0.1)",
    navActiveBorder: "rgba(52,211,153,0.3)",
    navActiveText: "#6ee7b7",
    topbar: "rgba(10,21,16,0.95)",
    sidebar: "#0d1a12",
    sidebarBorder: "#1a3322",
  },
  sunset: {
    id: "sunset",
    label: "Sunset",
    emoji: "🌅",
    bg: "#1a0a0a",
    surface: "#1e0d0d",
    border: "#3d1e1e",
    text: "#fde8e8",
    textMuted: "#c48888",
    accent: "#f87171",
    accentBg: "rgba(248,113,113,0.08)",
    accentBorder: "rgba(248,113,113,0.25)",
    navActive: "rgba(248,113,113,0.1)",
    navActiveBorder: "rgba(248,113,113,0.3)",
    navActiveText: "#fca5a5",
    topbar: "rgba(26,10,10,0.95)",
    sidebar: "#1e0d0d",
    sidebarBorder: "#3d1e1e",
  },
  amber: {
    id: "amber",
    label: "Amber",
    emoji: "🔥",
    bg: "#120d00",
    surface: "#1a1200",
    border: "#3d2d00",
    text: "#fff3cc",
    textMuted: "#b89a44",
    accent: "#fbbf24",
    accentBg: "rgba(251,191,36,0.08)",
    accentBorder: "rgba(251,191,36,0.25)",
    navActive: "rgba(251,191,36,0.1)",
    navActiveBorder: "rgba(251,191,36,0.3)",
    navActiveText: "#fcd34d",
    topbar: "rgba(18,13,0,0.95)",
    sidebar: "#1a1200",
    sidebarBorder: "#3d2d00",
  },
};

export const ThemeContext = createContext(THEMES.dark);

const topics = [
  { id: "objects",       label: "Objects",         icon: "🧱", badge: "OBJ", component: ObjectPage },
  { id: "arrays",        label: "Arrays",          icon: "📋", badge: "ARR", component: ArrayPage },
  { id: "strings",       label: "Strings",         icon: "📝", badge: "STR", component: StringPage },
  { id: "temporal",      label: "Temporal API",    icon: "⏱️",  badge: "NEW", component: TemporalPage },
  { id: "numbers",       label: "Numbers",         icon: "🔢", badge: "NUM", component: NumberPage },
  { id: "promises",      label: "Promises & Async",icon: "⚡", badge: "ASY", component: PromisePage },
  { id: "math",          label: "Math",            icon: "📐", badge: "MTH", component: MathPage },
  { id: "destructuring", label: "Destructuring",   icon: "🔓", badge: "DES", component: DestructuringPage },
  { id: "map",           label: "Map & WeakMap",   icon: "🗺️",  badge: "MAP", component: MapPage },
  { id: "set",           label: "Set & WeakSet",   icon: "🔵", badge: "SET", component: SetPage },
];

export default function App() {
  const [activeTopic, setActiveTopic] = useState("objects");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [themeId, setThemeId] = useState("dark");
  const [showThemePicker, setShowThemePicker] = useState(false);
  const theme = THEMES[themeId];

  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  // Apply theme background to body
  useEffect(() => {
    document.body.style.background = theme.bg;
    document.body.style.color = theme.text;
  }, [themeId, theme.bg, theme.text]);

  const ActivePage = topics.find((t) => t.id === activeTopic)?.component || ObjectPage;
  const activeLabel = topics.find((t) => t.id === activeTopic)?.label || "";
  const activeTopic_ = topics.find((t) => t.id === activeTopic);

  const handleNav = (id) => {
    setActiveTopic(id);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <ThemeContext.Provider value={theme}>
      <div style={{ minHeight: "100vh", background: theme.bg, color: theme.text, display: "flex", fontFamily: "sans-serif", transition: "background 0.3s, color 0.3s" }}>

        {/* ── Sidebar ── */}
        <aside
          style={{
            width: isMobile ? 280 : 300,
            height: "100vh",
            background: theme.sidebar,
            borderRight: `1px solid ${theme.sidebarBorder}`,
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            top: 0,
            left: 0,
            zIndex: 40,
            overflowY: "hidden",
            transform: !isMobile || sidebarOpen ? "translateX(0)" : "translateX(-100%)",
            transition: "transform 0.3s ease, background 0.3s",
          }}
        >
          {/* Logo */}
          <div style={{ padding: "24px 28px", borderBottom: `1px solid ${theme.sidebarBorder}`, flexShrink: 0 }}>
            <div style={{ fontSize: 22, fontWeight: "bold", color: theme.accent, letterSpacing: "0.15em", fontFamily: "monospace" }}>
              JS MASTERY
            </div>
            <div style={{ fontSize: 13, color: theme.textMuted, marginTop: 4, letterSpacing: "0.05em" }}>
              Complete Reference Guide
            </div>
          </div>

          {/* Nav items — scrollable middle */}
          <nav style={{ flex: 1, padding: "20px 16px", display: "flex", flexDirection: "column", gap: 6, overflowY: "auto" }}>
            {topics.map((t) => {
              const isActive = activeTopic === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => handleNav(t.id)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "12px 18px",
                    borderRadius: 12,
                    fontSize: 15,
                    fontFamily: "monospace",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    cursor: "pointer",
                    border: isActive ? `1px solid ${theme.navActiveBorder}` : "1px solid transparent",
                    background: isActive ? theme.navActive : "transparent",
                    color: isActive ? theme.navActiveText : theme.textMuted,
                    transition: "all 0.18s",
                  }}
                >
                  <span style={{ fontSize: 20 }}>{t.icon}</span>
                  <span style={{ flex: 1, fontWeight: isActive ? "600" : "400" }}>{t.label}</span>
                  <span style={{
                    fontSize: 11,
                    fontFamily: "monospace",
                    fontWeight: "bold",
                    padding: "2px 7px",
                    borderRadius: 5,
                    background: isActive ? theme.accentBg : "rgba(255,255,255,0.04)",
                    color: isActive ? theme.accent : theme.textMuted,
                  }}>
                    {t.badge}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Theme picker */}
          <div style={{ padding: "16px 20px", borderTop: `1px solid ${theme.sidebarBorder}`, flexShrink: 0 }}>
            <button
              onClick={() => setShowThemePicker(v => !v)}
              style={{
                width: "100%",
                padding: "10px 14px",
                borderRadius: 10,
                border: `1px solid ${theme.border}`,
                background: theme.accentBg,
                color: theme.accent,
                fontFamily: "monospace",
                fontSize: 13,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
                justifyContent: "space-between",
              }}
            >
              <span>🎨 Theme: {theme.emoji} {theme.label}</span>
              <span>{showThemePicker ? "▲" : "▼"}</span>
            </button>
            {showThemePicker && (
              <div style={{ marginTop: 10, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                {Object.values(THEMES).map(t => (
                  <button
                    key={t.id}
                    onClick={() => { setThemeId(t.id); setShowThemePicker(false); }}
                    style={{
                      padding: "8px 10px",
                      borderRadius: 8,
                      border: `1.5px solid ${themeId === t.id ? theme.accent : theme.border}`,
                      background: themeId === t.id ? theme.accentBg : "transparent",
                      color: themeId === t.id ? theme.accent : theme.textMuted,
                      fontFamily: "monospace",
                      fontSize: 12,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    {t.emoji} {t.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div style={{ padding: "16px 28px", borderTop: `1px solid ${theme.sidebarBorder}`, flexShrink: 0 }}>
            <div style={{ fontSize: 13, fontFamily: "monospace", lineHeight: 1.8 }}>
              <div style={{ color: `${theme.accent}99`, marginBottom: 2 }}>// 10 topics covered</div>
              <div style={{ color: theme.textMuted }}>ES6+ · ES2023 · Stage 3</div>
            </div>
          </div>
        </aside>

        {/* Mobile overlay */}
        {isMobile && sidebarOpen && (
          <div
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 30 }}
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Mobile hamburger */}
        {isMobile && (
          <button
            onClick={() => setSidebarOpen((v) => !v)}
            style={{
              position: "fixed",
              top: 14,
              right: 16,
              zIndex: 50,
              padding: "10px 12px",
              background: theme.surface,
              border: `1px solid ${theme.border}`,
              borderRadius: 12,
              color: theme.textMuted,
              cursor: "pointer",
              boxShadow: "0 2px 12px rgba(0,0,0,0.5)",
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {sidebarOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M3 12h18M3 6h18M3 18h18" />
              )}
            </svg>
          </button>
        )}

        {/* ── Main content ── */}
        <main
          style={{
            marginLeft: isMobile ? 0 : 300,
            flex: 1,
            minHeight: "100vh",
            transition: "margin-left 0.3s ease",
            minWidth: 0,
          }}
        >
          {/* Top bar */}
          <div
            style={{
              position: "sticky",
              top: 0,
              zIndex: 30,
              background: theme.topbar,
              backdropFilter: "blur(12px)",
              borderBottom: `1px solid ${theme.border}`,
              padding: isMobile ? "12px 14px" : "18px 32px",
              paddingRight: isMobile ? "64px" : "32px", // space for hamburger
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              minHeight: isMobile ? 52 : 64,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: isMobile ? 8 : 14, minWidth: 0, flex: 1 }}>
              <span style={{ fontSize: isMobile ? 20 : 28, flexShrink: 0 }}>{activeTopic_?.icon}</span>
              <span style={{
                fontSize: isMobile ? 14 : 20,
                fontWeight: "bold",
                color: theme.text,
                fontFamily: "monospace",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}>
                {activeLabel}
              </span>
            </div>
            <span
              style={{
                padding: isMobile ? "4px 10px" : "6px 16px",
                background: theme.accentBg,
                border: `1px solid ${theme.accentBorder}`,
                borderRadius: 999,
                fontSize: isMobile ? 11 : 14,
                color: theme.navActiveText,
                fontFamily: "monospace",
                flexShrink: 0,
                marginLeft: 8,
              }}
            >
              {topics.findIndex((t) => t.id === activeTopic) + 1}/{topics.length}
            </span>
          </div>

          {/* Page content */}
          <ActivePage />
        </main>
      </div>
    </ThemeContext.Provider>
  );
}
