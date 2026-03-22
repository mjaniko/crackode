import { useState, useEffect } from "react";
import { TOKEN_COLORS, highlightLine } from "../utils/highlighter.js";

const LANG_META = {
  java: { label: "Java", icon: "☕", accent: "#B07219" },
  go: { label: "Go", icon: "🔷", accent: "#00ADD8" },
  javascript: { label: "JavaScript", icon: "🟨", accent: "#F7DF1E" },
};

const LANGS = ["java", "go", "javascript"];

export default function SnippetCompare({ snippet }) {
  const [stacked, setStacked] = useState(false);
  const [copiedLang, setCopiedLang] = useState(null);

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 900px)");
    const handler = (e) => setStacked(e.matches);
    setStacked(mql.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  const copy = (lang) => {
    navigator.clipboard.writeText(snippet[lang]);
    setCopiedLang(lang);
    setTimeout(() => setCopiedLang(null), 1500);
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: stacked ? "1fr" : "repeat(3, minmax(0, 1fr))",
        gap: 0,
        borderRadius: 10,
        overflow: "hidden",
        border: "1px solid #21262D",
        background: "#0D1117",
      }}
    >
      {LANGS.map((lang, colIdx) => {
        const meta = LANG_META[lang];
        const code = snippet[lang] || "";
        const lines = code.split("\n");

        return (
          <div
            key={lang}
            style={{
              borderRight: !stacked && colIdx < 2 ? "1px solid #21262D" : "none",
              borderTop: stacked && colIdx > 0 ? "1px solid #21262D" : "none",
            }}
          >
            {/* Language header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "6px 12px",
                background: "#161B22",
                borderBottom: `2px solid ${meta.accent}`,
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  fontFamily: "'JetBrains Mono', monospace",
                  color: "#E6EDF3",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span style={{ fontSize: 13 }}>{meta.icon}</span>
                {meta.label}
              </span>
              <button
                onClick={() => copy(lang)}
                style={{
                  background: copiedLang === lang ? "#238636" : "#21262D",
                  color: copiedLang === lang ? "#fff" : "#8B949E",
                  border: "1px solid #30363D",
                  borderRadius: 6,
                  padding: "2px 8px",
                  fontSize: 10,
                  cursor: "pointer",
                  fontFamily: "'JetBrains Mono', monospace",
                  transition: "all 0.2s",
                }}
              >
                {copiedLang === lang ? "✓" : "Copy"}
              </button>
            </div>
            {/* Code */}
            <div
              style={{
                overflowX: "auto",
                fontSize: 12,
                lineHeight: 1.65,
                fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                padding: "10px 14px",
                minHeight: 60,
              }}
            >
              {lines.map((line, idx) => (
                <div key={idx} style={{ whiteSpace: "pre" }}>
                  {highlightLine(line, lang).map((tok, ti) => (
                    <span key={ti} style={{ color: TOKEN_COLORS[tok.type] || TOKEN_COLORS.default }}>
                      {tok.text}
                    </span>
                  ))}
                  {line === "" && "\u200B"}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
