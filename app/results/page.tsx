"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { QUESTIONS } from "@/lib/questions";

type ResultsData = {
  total: number;
  aggregated: Record<string, Record<string, number>>;
  textAnswers: Record<string, string[]>;
};

function BarChart({ data, total }: { data: Record<string, number>; total: number }) {
  const sorted = Object.entries(data).sort((a, b) => b[1] - a[1]);
  const max = sorted[0]?.[1] || 1;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {sorted.map(([label, count]) => {
        const pct = Math.round((count / total) * 100);
        const barW = (count / max) * 100;
        return (
          <div key={label}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
              <span style={{ fontSize: 13, color: "var(--text-dim)", maxWidth: "78%", lineHeight: 1.4 }}>{label}</span>
              <span style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "'DM Mono', monospace", whiteSpace: "nowrap" }}>{count} · {pct}%</span>
            </div>
            <div style={{ height: 4, background: "var(--surface2)", borderRadius: 2, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${barW}%`, background: "var(--accent)", borderRadius: 2, transition: "width 0.8s ease" }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function ResultsPage() {
  const [data, setData] = useState<ResultsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/results")
      .then((r) => r.json())
      .then((d) => { setData(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <main style={{ minHeight: "100vh", paddingBottom: 80 }}>
      <header style={{ borderBottom: "1px solid var(--border)", padding: "20px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, background: "rgba(10,10,15,0.92)", backdropFilter: "blur(12px)", zIndex: 10 }}>
        <Image src="/logo.svg" alt="DecentraPlanet" width={120} height={31} />
        <Link href="/" style={{ fontSize: 13, color: "var(--text-muted)", textDecoration: "none", padding: "6px 14px", border: "1px solid var(--border)", borderRadius: 8 }}>← Take survey</Link>
      </header>

      <div style={{ maxWidth: 720, margin: "0 auto", padding: "48px 24px 0" }}>
        <div style={{ marginBottom: 48 }}>
          <span style={{ display: "inline-block", fontFamily: "'DM Mono', monospace", fontSize: 11, color: "var(--accent)", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 16 }}>Live Results</span>
          <h1 style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 600, margin: "0 0 12px", lineHeight: 1.2, letterSpacing: -0.5 }}>AI Proficiency Report</h1>
          {data && (
            <p style={{ color: "var(--text-muted)", fontSize: 14, margin: 0 }}>
              Based on <span style={{ color: "var(--accent)", fontFamily: "'DM Mono', monospace" }}>{data.total}</span> anonymous responses
            </p>
          )}
        </div>

        {loading && (
          <div style={{ textAlign: "center", padding: "80px 0", color: "var(--text-muted)" }}>Loading results…</div>
        )}

        {data && data.total === 0 && (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <p style={{ color: "var(--text-muted)", fontSize: 15 }}>No responses yet.</p>
            <Link href="/" style={{ color: "var(--accent)", textDecoration: "none", fontSize: 14 }}>Be the first to respond →</Link>
          </div>
        )}

        {data && data.total > 0 && (
          <div>
            {QUESTIONS.map((q) => (
              <div key={q.id} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: "28px 32px", marginBottom: 16 }}>
                <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 24 }}>
                  <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "var(--accent)", background: "rgba(232,255,71,0.1)", border: "1px solid rgba(232,255,71,0.2)", borderRadius: 6, padding: "3px 8px", flexShrink: 0, marginTop: 2 }}>
                    {String(QUESTIONS.indexOf(q) + 1).padStart(2, "0")}
                  </span>
                  <p style={{ margin: 0, fontSize: 15, fontWeight: 500, color: "var(--text)", lineHeight: 1.5 }}>{q.text}</p>
                </div>

                {q.type === "text" ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {(data.textAnswers[q.id] || []).length === 0 ? (
                      <p style={{ color: "var(--text-muted)", fontSize: 13, fontStyle: "italic" }}>No open answers yet.</p>
                    ) : (
                      (data.textAnswers[q.id] || []).map((ans, i) => (
                        <div key={i} style={{ padding: "12px 16px", background: "var(--surface2)", borderRadius: 10, borderLeft: "2px solid rgba(232,255,71,0.3)" }}>
                          <p style={{ margin: 0, fontSize: 14, color: "var(--text-dim)", lineHeight: 1.6 }}>{ans}</p>
                        </div>
                      ))
                    )}
                  </div>
                ) : (
                  <BarChart data={data.aggregated[q.id] || {}} total={data.total} />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
