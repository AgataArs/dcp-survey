"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { QUESTIONS, Question } from "@/lib/questions";

type Answers = Record<string, string | string[]>;

function QuestionBlock({ q, answers, onChange }: {
  q: Question; answers: Answers;
  onChange: (id: string, val: string | string[]) => void;
}) {
  const [customInput, setCustomInput] = useState("");
  const current = answers[q.id];
  const selected: string[] = Array.isArray(current) ? current : current ? [current] : [];
  const customEntries = selected.filter((v) => !q.options?.includes(v));

  function toggleOption(opt: string) {
    if (q.type === "single") { onChange(q.id, opt); return; }
    const next = selected.includes(opt) ? selected.filter((v) => v !== opt) : [...selected, opt];
    if (q.maxSelect && next.length > q.maxSelect) return;
    onChange(q.id, next);
  }

  function addCustom() {
    const val = customInput.trim();
    if (!val) return;
    onChange(q.id, [...selected, val]);
    setCustomInput("");
  }

  const qIndex = QUESTIONS.indexOf(q) + 1;

  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: "28px 32px", marginBottom: 16 }}>
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 20 }}>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "var(--accent)", background: "rgba(232,255,71,0.1)", border: "1px solid rgba(232,255,71,0.2)", borderRadius: 6, padding: "3px 8px", flexShrink: 0, marginTop: 2, letterSpacing: 0.5 }}>
          {String(qIndex).padStart(2, "0")}
        </span>
        <div>
          <p style={{ margin: 0, fontSize: 15, fontWeight: 500, lineHeight: 1.55, color: "var(--text)" }}>{q.text}</p>
          {q.maxSelect && <p style={{ margin: "4px 0 0", fontSize: 12, color: "var(--text-muted)" }}>Select up to {q.maxSelect}</p>}
          {q.type === "multi" && !q.maxSelect && <p style={{ margin: "4px 0 0", fontSize: 12, color: "var(--text-muted)" }}>Select all that apply</p>}
        </div>
      </div>

      {q.type === "text" ? (
        <textarea rows={3} placeholder="Your answer…" value={(current as string) || ""}
          onChange={(e) => onChange(q.id, e.target.value)}
          style={{ width: "100%", background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 10, padding: "12px 16px", fontSize: 14, color: "var(--text)", resize: "vertical", outline: "none", fontFamily: "'DM Sans', sans-serif", lineHeight: 1.6 }} />
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {q.options?.map((opt) => {
            const active = selected.includes(opt);
            const atMax = !!q.maxSelect && selected.length >= q.maxSelect && !active;
            return (
              <button key={opt} onClick={() => !atMax && toggleOption(opt)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 16px", background: active ? "rgba(232,255,71,0.06)" : "var(--surface2)", border: `1px solid ${active ? "rgba(232,255,71,0.35)" : "var(--border)"}`, borderRadius: 10, cursor: atMax ? "not-allowed" : "pointer", textAlign: "left", opacity: atMax ? 0.4 : 1, transition: "all 0.15s" }}>
                <span style={{ width: 18, height: 18, borderRadius: q.type === "single" ? 9 : 5, border: `1.5px solid ${active ? "var(--accent)" : "#3a3a4a"}`, background: active ? "var(--accent)" : "transparent", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.15s" }}>
                  {active && <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="#0a0a0f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                </span>
                <span style={{ fontSize: 14, color: active ? "var(--text)" : "var(--text-dim)", fontWeight: active ? 500 : 400 }}>{opt}</span>
              </button>
            );
          })}
          {customEntries.map((val) => (
            <div key={val} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 16px", background: "rgba(232,255,71,0.06)", border: "1px solid rgba(232,255,71,0.35)", borderRadius: 10 }}>
              <span style={{ width: 18, height: 18, borderRadius: 5, background: "var(--accent)", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="#0a0a0f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
              <span style={{ fontSize: 14, color: "var(--text)", flex: 1 }}>{val}</span>
              <button onClick={() => onChange(q.id, selected.filter((v) => v !== val))} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", padding: 2, fontSize: 18, lineHeight: 1 }}>×</button>
            </div>
          ))}
          {q.allowCustom && (
            <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
              <input type="text" placeholder="Add your own…" value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addCustom()}
                style={{ flex: 1, background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 10, padding: "10px 14px", fontSize: 14, color: "var(--text)", outline: "none", fontFamily: "'DM Sans', sans-serif" }} />
              <button onClick={addCustom} style={{ background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 10, padding: "10px 16px", fontSize: 13, color: "var(--text-dim)", cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>+ Add</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function SurveyPage() {
  const [answers, setAnswers] = useState<Answers>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const answered = Object.keys(answers).filter((k) => { const v = answers[k]; return Array.isArray(v) ? v.length > 0 : !!v; }).length;

  async function handleSubmit() {
    setLoading(true); setError("");
    try {
      const res = await fetch("/api/submit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ answers }) });
      if (!res.ok) throw new Error();
      setSubmitted(true);
    } catch { setError("Something went wrong. Please try again."); }
    finally { setLoading(false); }
  }

  if (submitted) return (
    <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "32px 16px" }}>
      <div style={{ textAlign: "center", maxWidth: 480 }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(232,255,71,0.1)", border: "1px solid rgba(232,255,71,0.3)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
          <svg width="28" height="22" viewBox="0 0 28 22" fill="none"><path d="M2 11L10 19L26 2" stroke="#e8ff47" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <h2 style={{ fontSize: 24, fontWeight: 600, margin: "0 0 12px", color: "var(--text)" }}>Thank you.</h2>
        <p style={{ color: "var(--text-dim)", lineHeight: 1.7, fontSize: 15, margin: "0 0 32px" }}>Your answers will directly shape the workshop agenda.</p>
        <Link href="/results" style={{ display: "inline-block", padding: "12px 24px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, color: "var(--text-dim)", textDecoration: "none", fontSize: 14 }}>View live results →</Link>
      </div>
    </main>
  );

  return (
    <main style={{ minHeight: "100vh", paddingBottom: 80 }}>
      <header style={{ borderBottom: "1px solid var(--border)", padding: "20px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, background: "rgba(10,10,15,0.92)", backdropFilter: "blur(12px)", zIndex: 10 }}>
        <Image src="/logo.svg" alt="DecentraPlanet" width={120} height={31} />
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "'DM Mono', monospace" }}>{answered}/{QUESTIONS.length} answered</span>
          <Link href="/results" style={{ fontSize: 13, color: "var(--text-muted)", textDecoration: "none", padding: "6px 14px", border: "1px solid var(--border)", borderRadius: 8 }}>Results</Link>
        </div>
      </header>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "48px 24px 0" }}>
        <div style={{ marginBottom: 48 }}>
          <span style={{ display: "inline-block", fontFamily: "'DM Mono', monospace", fontSize: 11, color: "var(--accent)", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 16 }}>AI Workshop Survey</span>
          <h1 style={{ fontSize: "clamp(28px, 5vw, 40px)", fontWeight: 600, margin: "0 0 16px", lineHeight: 1.2, letterSpacing: -0.5 }}>
            Help us build workshops<br />
            <span style={{ color: "var(--text-muted)", fontWeight: 300 }}>that actually matter.</span>
          </h1>
          <p style={{ color: "var(--text-dim)", fontSize: 15, lineHeight: 1.7, margin: 0, maxWidth: 520 }}>
            Before designing the AI workshop agenda, we want to understand where you really are — and what would move the needle for you. Takes ~4 minutes. Fully anonymous.
          </p>
        </div>

        <div style={{ height: 2, background: "var(--surface2)", borderRadius: 2, marginBottom: 40, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${(answered / QUESTIONS.length) * 100}%`, background: "var(--accent)", borderRadius: 2, transition: "width 0.4s ease" }} />
        </div>

        {QUESTIONS.map((q) => <QuestionBlock key={q.id} q={q} answers={answers} onChange={(id, val) => setAnswers((prev) => ({ ...prev, [id]: val }))} />)}

        <div style={{ marginTop: 32 }}>
          {error && <p style={{ color: "#ff6b6b", fontSize: 13, marginBottom: 12, textAlign: "center" }}>{error}</p>}
          <button onClick={handleSubmit} disabled={loading} style={{ width: "100%", padding: "16px", background: loading ? "var(--surface2)" : "var(--accent)", color: loading ? "var(--text-muted)" : "#0a0a0f", border: "none", borderRadius: 12, fontSize: 15, fontWeight: 600, cursor: loading ? "not-allowed" : "pointer", fontFamily: "'DM Sans', sans-serif", letterSpacing: 0.2, transition: "all 0.2s" }}>
            {loading ? "Submitting…" : "Submit responses"}
          </button>
          <p style={{ textAlign: "center", color: "var(--text-muted)", fontSize: 12, marginTop: 12 }}>Anonymous · No personal data collected</p>
        </div>
      </div>
    </main>
  );
}
