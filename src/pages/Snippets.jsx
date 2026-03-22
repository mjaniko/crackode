import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { SNIPPET_CATEGORIES } from "../data/snippets.js";
import SnippetCompare from "../components/SnippetCompare.jsx";

export default function Snippets() {
  const [activeCategory, setActiveCategory] = useState(0);
  const categoryRefs = useRef([]);
  const observerRef = useRef(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = categoryRefs.current.indexOf(entry.target);
            if (idx !== -1) setActiveCategory(idx);
          }
        }
      },
      { rootMargin: "-80px 0px -60% 0px" }
    );
    categoryRefs.current.forEach((el) => {
      if (el) observerRef.current.observe(el);
    });
    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#0D1117", color: "#E6EDF3", fontFamily: "'Inter', -apple-system, sans-serif" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid #21262D", padding: "32px 24px 24px", background: "linear-gradient(180deg, #161B22 0%, #0D1117 100%)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 6 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                <span style={{ fontSize: 28 }}>📋</span>
                <h1 style={{ fontSize: 26, fontWeight: 700, margin: 0, fontFamily: "'Space Mono', monospace", letterSpacing: "-0.03em", background: "linear-gradient(135deg, #00E5A0, #38BDF8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  Quick Snippets
                </h1>
              </div>
              <div style={{ fontSize: 11, color: "#484F58", fontFamily: "'Space Mono', monospace", paddingLeft: 38 }}>
                crackode.dev
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0, paddingTop: 4 }}>
              <Link
                to="/"
                style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 10px", borderRadius: 6, border: "1px solid #21262D", background: "#161B22", color: "#8B949E", fontSize: 11, textDecoration: "none", fontFamily: "'Space Mono', monospace", transition: "border-color 0.2s, color 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#30363D"; e.currentTarget.style.color = "#E6EDF3"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#21262D"; e.currentTarget.style.color = "#8B949E"; }}
              >
                ⚡ Algorithm Templates
              </Link>
              <a
                href="https://github.com/mjaniko"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 10px", borderRadius: 6, border: "1px solid #21262D", background: "#161B22", color: "#8B949E", fontSize: 11, textDecoration: "none", fontFamily: "'Space Mono', monospace", transition: "border-color 0.2s, color 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#30363D"; e.currentTarget.style.color = "#E6EDF3"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#21262D"; e.currentTarget.style.color = "#8B949E"; }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23A11.51 11.51 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.29-1.552 3.297-1.23 3.297-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/></svg>
                mjaniko
              </a>
              <a
                href="https://buymeacoffee.com/mjaniko"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 10px", borderRadius: 6, border: "1px solid #FBBF2440", background: "#FBBF2410", color: "#FBBF24", fontSize: 11, textDecoration: "none", fontFamily: "'Space Mono', monospace", transition: "background 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.background = "#FBBF2420"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#FBBF2410"; }}
              >
                ☕ buy me a coffee
              </a>
            </div>
          </div>
          <p style={{ color: "#8B949E", fontSize: 14, margin: "8px 0 0", fontFamily: "'Space Mono', monospace" }}>
            Java / Go / JavaScript • Side-by-side syntax reference
          </p>
        </div>
      </div>

      {/* Sticky category tabs */}
      <div style={{ borderBottom: "1px solid #21262D", padding: "10px 24px", overflowX: "auto", background: "#0D1117", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", gap: 6, flexWrap: "nowrap" }}>
          {SNIPPET_CATEGORIES.map((cat, i) => (
            <button
              key={i}
              onClick={() => {
                setActiveCategory(i);
                categoryRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              style={{
                padding: "6px 12px",
                borderRadius: 6,
                border: `1px solid ${activeCategory === i ? cat.color + "50" : "#21262D"}`,
                background: activeCategory === i ? cat.color + "15" : "transparent",
                color: activeCategory === i ? cat.color : "#8B949E",
                fontSize: 12,
                cursor: "pointer",
                whiteSpace: "nowrap",
                fontFamily: "'Space Mono', monospace",
                transition: "all 0.2s",
              }}
            >
              {cat.icon} {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 24px 80px" }}>
        {SNIPPET_CATEGORIES.map((cat, catIdx) => (
          <div
            key={cat.title}
            ref={(el) => (categoryRefs.current[catIdx] = el)}
            style={{ marginBottom: 48, scrollMarginTop: 60 }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <span style={{ fontSize: 22 }}>{cat.icon}</span>
              <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0, fontFamily: "'Space Mono', monospace", color: cat.color }}>
                {cat.title}
              </h2>
              <span style={{ fontSize: 12, color: "#484F58", fontFamily: "'Space Mono', monospace" }}>
                {cat.snippets.length} snippets
              </span>
            </div>
            {cat.snippets.map((snippet, sIdx) => (
              <div key={sIdx} style={{ marginBottom: 20 }}>
                <h3 style={{ fontSize: 14, fontWeight: 600, margin: "0 0 8px", fontFamily: "'Space Mono', monospace", color: "#E6EDF3" }}>
                  {snippet.name}
                </h3>
                <SnippetCompare snippet={snippet} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
