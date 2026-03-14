import { useState, useEffect, useRef } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const T = {
  bg:       "#07080A",
  surface:  "#0D0F14",
  surface2: "#12151C",
  surface3: "#171B24",
  border:   "#1E2535",
  borderHi: "#2A3550",
  blue:     "#1A56FF",
  blueDim:  "rgba(26,86,255,0.12)",
  blueGlow: "rgba(26,86,255,0.25)",
  green:    "#00D68F",
  greenDim: "rgba(0,214,143,0.1)",
  amber:    "#F0A500",
  amberDim: "rgba(240,165,0,0.1)",
  red:      "#FF4C4C",
  redDim:   "rgba(255,76,76,0.1)",
  text:     "#E2E8F0",
  textMid:  "#8A9BB5",
  textDim:  "#4A5568",
};

// ─── STYLES ───────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=JetBrains+Mono:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: ${T.bg};
    color: ${T.text};
    font-family: 'JetBrains Mono', monospace;
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
  }

  ::-webkit-scrollbar { width: 3px; }
  ::-webkit-scrollbar-track { background: ${T.bg}; }
  ::-webkit-scrollbar-thumb { background: ${T.border}; }

  .app {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    max-width: 1000px;
    margin: 0 auto;
    padding: 0 24px 80px;
  }

  /* ── HEADER ── */
  .header {
    padding: 32px 0 28px;
    border-bottom: 1px solid ${T.border};
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-bottom: 48px;
  }

  .header-left {}

  .header-tag {
    font-size: 9px;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: ${T.blue};
    margin-bottom: 8px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .header-tag::before {
    content: '';
    display: block;
    width: 20px;
    height: 1px;
    background: ${T.blue};
  }

  .header-title {
    font-family: 'Syne', sans-serif;
    font-size: 26px;
    font-weight: 800;
    color: ${T.text};
    letter-spacing: -0.03em;
  }

  .header-sub {
    font-size: 11px;
    color: ${T.textDim};
    margin-top: 4px;
    letter-spacing: 0.05em;
  }

  .header-badge {
    font-size: 10px;
    color: ${T.textDim};
    border: 1px solid ${T.border};
    padding: 6px 14px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  /* ── FRAMEWORK LEGEND ── */
  .legend {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1px;
    background: ${T.border};
    border: 1px solid ${T.border};
    margin-bottom: 32px;
  }

  .legend-item {
    background: ${T.surface};
    padding: 16px 18px;
  }

  .legend-letter {
    font-family: 'Syne', sans-serif;
    font-size: 22px;
    font-weight: 800;
    color: ${T.blue};
    margin-bottom: 4px;
  }

  .legend-word {
    font-size: 10px;
    font-weight: 600;
    color: ${T.text};
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 4px;
  }

  .legend-desc {
    font-size: 10px;
    color: ${T.textDim};
    line-height: 1.6;
  }

  /* ── INPUT ZONE ── */
  .input-zone {
    position: relative;
    margin-bottom: 24px;
  }

  .input-label {
    font-size: 10px;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: ${T.textDim};
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .textarea {
    width: 100%;
    min-height: 220px;
    background: ${T.surface};
    border: 1px solid ${T.border};
    color: ${T.text};
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    line-height: 1.8;
    padding: 20px 22px;
    resize: vertical;
    outline: none;
    transition: border-color 0.2s;
    letter-spacing: 0.01em;
  }

  .textarea:focus { border-color: ${T.blue}; }

  .textarea::placeholder { color: ${T.textDim}; }

  .char-count {
    position: absolute;
    bottom: 12px;
    right: 14px;
    font-size: 10px;
    color: ${T.textDim};
  }

  /* ── CONTROLS ── */
  .controls {
    display: flex;
    gap: 12px;
    margin-bottom: 40px;
    align-items: center;
  }

  .btn-analyze {
    background: ${T.blue};
    color: #fff;
    border: none;
    padding: 14px 32px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.2s;
    position: relative;
    overflow: hidden;
  }

  .btn-analyze:hover:not(:disabled) {
    background: #2B6BFF;
    box-shadow: 0 0 40px ${T.blueGlow};
  }

  .btn-analyze:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .btn-clear {
    background: transparent;
    color: ${T.textDim};
    border: 1px solid ${T.border};
    padding: 14px 24px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.2s;
  }

  .btn-clear:hover { border-color: ${T.borderHi}; color: ${T.text}; }

  .analyzing-indicator {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 11px;
    color: ${T.blue};
  }

  .spinner {
    width: 14px;
    height: 14px;
    border: 2px solid ${T.border};
    border-top-color: ${T.blue};
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

  /* ── SCORE OVERVIEW ── */
  .score-overview {
    display: grid;
    grid-template-columns: 200px 1fr;
    gap: 1px;
    background: ${T.border};
    border: 1px solid ${T.border};
    margin-bottom: 1px;
    animation: fadeUp 0.4s ease forwards;
  }

  .total-score-panel {
    background: ${T.surface};
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 32px 24px;
    gap: 6px;
  }

  .total-score-label {
    font-size: 9px;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: ${T.textDim};
  }

  .total-score-number {
    font-family: 'Syne', sans-serif;
    font-size: 64px;
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.04em;
  }

  .total-score-grade {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  .verdict-panel {
    background: ${T.surface};
    padding: 28px 32px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 12px;
  }

  .verdict-label {
    font-size: 9px;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: ${T.textDim};
  }

  .verdict-text {
    font-size: 14px;
    line-height: 1.7;
    color: ${T.text};
    font-family: 'Syne', sans-serif;
    font-weight: 500;
  }

  .verdict-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 4px;
  }

  .verdict-tag {
    font-size: 9px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 4px 10px;
    border: 1px solid;
  }

  /* ── DIMENSION SCORES ── */
  .dimensions {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1px;
    background: ${T.border};
    border: 1px solid ${T.border};
    border-top: none;
    margin-bottom: 1px;
  }

  .dim-card {
    background: ${T.surface};
    padding: 20px 20px 18px;
    animation: fadeUp 0.4s ease forwards;
  }

  .dim-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 12px;
  }

  .dim-letter {
    font-family: 'Syne', sans-serif;
    font-size: 18px;
    font-weight: 800;
    color: ${T.blue};
  }

  .dim-score {
    font-size: 22px;
    font-weight: 700;
    font-family: 'Syne', sans-serif;
    letter-spacing: -0.02em;
  }

  .dim-name {
    font-size: 9px;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: ${T.textDim};
    margin-bottom: 10px;
  }

  .dim-bar-track {
    height: 2px;
    background: ${T.border};
    margin-bottom: 14px;
    position: relative;
    overflow: hidden;
  }

  .dim-bar-fill {
    height: 100%;
    transition: width 1s ease;
  }

  .dim-feedback {
    font-size: 10px;
    line-height: 1.7;
    color: ${T.textMid};
  }

  /* ── DEEP ANALYSIS ── */
  .deep-section {
    border: 1px solid ${T.border};
    border-top: none;
    background: ${T.surface};
    animation: fadeUp 0.5s ease forwards;
  }

  .deep-row {
    padding: 20px 24px;
    border-bottom: 1px solid ${T.border};
    display: grid;
    grid-template-columns: 140px 1fr;
    gap: 20px;
    align-items: start;
  }

  .deep-row:last-child { border-bottom: none; }

  .deep-key {
    font-size: 10px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: ${T.textDim};
    padding-top: 2px;
  }

  .deep-value {
    font-size: 12px;
    line-height: 1.8;
    color: ${T.text};
  }

  .deep-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .deep-list-item {
    font-size: 11px;
    line-height: 1.7;
    color: ${T.text};
    display: flex;
    gap: 10px;
  }

  .deep-list-item::before {
    content: '→';
    color: ${T.blue};
    flex-shrink: 0;
  }

  /* ── REWRITE PANEL ── */
  .rewrite-panel {
    border: 1px solid ${T.border};
    border-top: none;
    background: ${T.surface2};
    animation: fadeUp 0.6s ease forwards;
  }

  .rewrite-header {
    padding: 16px 24px;
    border-bottom: 1px solid ${T.border};
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .rewrite-title {
    font-size: 10px;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: ${T.blue};
  }

  .rewrite-body {
    padding: 20px 24px;
    font-size: 12px;
    line-height: 2;
    color: ${T.text};
    white-space: pre-wrap;
  }

  .stream-cursor::after {
    content: '▊';
    color: ${T.blue};
    animation: blink 0.8s step-end infinite;
  }

  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

  /* ── EMPTY STATE ── */
  .empty-state {
    border: 1px dashed ${T.border};
    padding: 48px 32px;
    text-align: center;
  }

  .empty-icon {
    font-size: 28px;
    margin-bottom: 16px;
    opacity: 0.3;
  }

  .empty-text {
    font-size: 12px;
    color: ${T.textDim};
    line-height: 1.8;
  }

  /* ── ANIMS ── */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 700px) {
    .legend { grid-template-columns: repeat(2, 1fr); }
    .score-overview { grid-template-columns: 1fr; }
    .dimensions { grid-template-columns: repeat(2, 1fr); }
    .deep-row { grid-template-columns: 1fr; gap: 8px; }
  }
`;

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function scoreColor(n) {
  if (n >= 80) return T.green;
  if (n >= 60) return T.amber;
  return T.red;
}

function scoreGrade(n) {
  if (n >= 90) return { label: "Exceptional", color: T.green };
  if (n >= 80) return { label: "Strong",      color: T.green };
  if (n >= 65) return { label: "Developing",  color: T.amber };
  if (n >= 50) return { label: "Weak",        color: T.amber };
  return                { label: "Rebuild",   color: T.red   };
}

// ─── SYSTEM PROMPT ────────────────────────────────────────────────────────────
const SYSTEM = `You are a senior content strategist and writing coach specializing in crypto infrastructure content. You analyze writing against the EMRA framework:

E – Evidence: Data, case studies, named examples (DTCC, Citadel, Tether etc), technical specifics. Does it prove its claims?
M – Metaphor: Analogies that make invisible infrastructure visible (DVNs as ISPs, ZRO as ammunition). Does it translate complexity?
R – Rhythm: Sentence variety. Short declarative punches. Breathing room. No walls of text. Does it flow?
A – Aphorism: Memorable, shareable closers. Quotable one-liners. Does it end with something people save?

You are evaluating content written by "The L0 Guy" — a crypto infrastructure thinker building authority on LayerZero and Zero chain. The audience is intelligent non-technical readers: hedge fund analysts, sophisticated generalists. The voice is minimalist, punchy, lowercase, direct.

Respond ONLY with a valid JSON object, no markdown, no preamble:
{
  "scores": {
    "evidence": <0-100>,
    "metaphor": <0-100>,
    "rhythm": <0-100>,
    "aphorism": <0-100>
  },
  "total": <weighted average, evidence 30% metaphor 25% rhythm 25% aphorism 20%>,
  "verdict": "<2-sentence honest verdict on the piece's overall quality and brand fit>",
  "tags": ["<3-5 short descriptor tags, e.g. 'strong opening', 'weak close', 'metaphor-rich'>"],
  "evidence_feedback": "<specific 1-2 sentence feedback on evidence usage>",
  "metaphor_feedback": "<specific feedback on metaphor/analogy quality>",
  "rhythm_feedback": "<specific feedback on sentence rhythm and flow>",
  "aphorism_feedback": "<specific feedback on memorable closers and quotables>",
  "strengths": ["<2-3 specific things this piece does well>"],
  "gaps": ["<2-3 specific, actionable improvements>"],
  "best_line": "<the single best line in the piece — quote it exactly>",
  "rewrite_suggestion": "<rewrite the weakest paragraph from the piece — make it stronger, in The L0 Guy's voice: short sentences, lowercase, no filler, punchy>",
  "rewrite_label": "<brief label describing which paragraph you rewrote and why>"
}`;

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export default function ContentIntelligence() {
  const [draft, setDraft]         = useState("");
  const [result, setResult]       = useState(null);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState(null);
  const [streamText, setStream]   = useState("");
  const [phase, setPhase]         = useState("idle"); // idle | loading | done
  const abortRef                  = useRef(null);

  const charCount = draft.length;

  async function analyze() {
    if (!draft.trim() || draft.length < 80) return;
    setLoading(true);
    setPhase("loading");
    setResult(null);
    setError(null);
    setStream("");

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM,
          messages: [{ role: "user", content: `Analyze this content:\n\n${draft}` }]
        })
      });

      const data = await res.json();
      const raw = data.content?.[0]?.text || "";

      // Stream simulation for feel
      let i = 0;
      const words = raw.split("");
      await new Promise(resolve => {
        const interval = setInterval(() => {
          i += 3;
          setStream(raw.slice(0, i));
          if (i >= raw.length) { clearInterval(interval); resolve(); }
        }, 8);
      });

      const clean = raw.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setResult(parsed);
      setPhase("done");
    } catch (e) {
      setError("Analysis failed. Check your content and try again.");
      setPhase("idle");
    } finally {
      setLoading(false);
    }
  }

  function clear() {
    setDraft("");
    setResult(null);
    setError(null);
    setPhase("idle");
    setStream("");
  }

  const EMRA = [
    { letter: "E", word: "Evidence",  desc: "Named data, cases, technical proof" },
    { letter: "M", word: "Metaphor",  desc: "Analogies that make the invisible visible" },
    { letter: "R", word: "Rhythm",    desc: "Sentence flow, punchy pacing, breathing room" },
    { letter: "A", word: "Aphorism", desc: "Quotable closers people save and share" },
  ];

  const DIMS = result ? [
    { letter: "E", name: "Evidence",  score: result.scores.evidence,  fb: result.evidence_feedback },
    { letter: "M", name: "Metaphor",  score: result.scores.metaphor,  fb: result.metaphor_feedback },
    { letter: "R", name: "Rhythm",    score: result.scores.rhythm,    fb: result.rhythm_feedback   },
    { letter: "A", name: "Aphorism", score: result.scores.aphorism, fb: result.aphorism_feedback },
  ] : [];

  const grade = result ? scoreGrade(result.total) : null;

  return (
    <>
      <style>{css}</style>
      <div className="app">

        {/* HEADER */}
        <header className="header">
          <div className="header-left">
            <div className="header-tag">Content Intelligence</div>
            <div className="header-title">EMRA Analyzer</div>
            <div className="header-sub">Evidence · Metaphor · Rhythm · Aphorism</div>
          </div>
          <div className="header-badge">The L0 Guy / Framework v1</div>
        </header>

        {/* LEGEND */}
        <div className="legend">
          {EMRA.map(item => (
            <div key={item.letter} className="legend-item">
              <div className="legend-letter">{item.letter}</div>
              <div className="legend-word">{item.word}</div>
              <div className="legend-desc">{item.desc}</div>
            </div>
          ))}
        </div>

        {/* INPUT */}
        <div className="input-zone">
          <div className="input-label">
            Paste your draft — article, thread, analysis
          </div>
          <textarea
            className="textarea"
            value={draft}
            onChange={e => setDraft(e.target.value)}
            placeholder={"paste your draft here. article, thread, analysis — anything.\nminimum 80 characters to run analysis."}
            disabled={loading}
          />
          <div className="char-count">{charCount} chars</div>
        </div>

        {/* CONTROLS */}
        <div className="controls">
          <button
            className="btn-analyze"
            onClick={analyze}
            disabled={loading || draft.length < 80}
          >
            {loading ? "Analyzing..." : "Run Analysis →"}
          </button>
          {(draft || result) && (
            <button className="btn-clear" onClick={clear}>Clear</button>
          )}
          {loading && (
            <div className="analyzing-indicator">
              <div className="spinner" />
              <span>Reading against EMRA framework...</span>
            </div>
          )}
        </div>

        {/* ERROR */}
        {error && (
          <div style={{ color: T.red, fontSize: 12, marginBottom: 24, padding: "12px 16px", border: `1px solid ${T.red}`, background: T.redDim }}>
            {error}
          </div>
        )}

        {/* EMPTY STATE */}
        {phase === "idle" && !result && !loading && (
          <div className="empty-state">
            <div className="empty-icon">◈</div>
            <div className="empty-text">
              Paste a draft above and run analysis.<br />
              The tool scores your writing against the EMRA framework<br />
              and returns specific, actionable feedback in your voice.
            </div>
          </div>
        )}

        {/* STREAMING PREVIEW */}
        {loading && streamText && (
          <div style={{ padding: "16px 20px", background: T.surface, border: `1px solid ${T.border}`, fontSize: 10, color: T.textDim, fontFamily: "JetBrains Mono", lineHeight: 1.6, marginBottom: 8, maxHeight: 100, overflow: "hidden" }}>
            {streamText.slice(-200)}<span className="stream-cursor" />
          </div>
        )}

        {/* RESULTS */}
        {result && (
          <>
            {/* SCORE OVERVIEW */}
            <div className="score-overview">
              <div className="total-score-panel">
                <div className="total-score-label">Overall Score</div>
                <div className="total-score-number" style={{ color: scoreColor(result.total) }}>
                  {result.total}
                </div>
                <div className="total-score-grade" style={{ color: grade.color }}>
                  {grade.label}
                </div>
              </div>
              <div className="verdict-panel">
                <div className="verdict-label">Verdict</div>
                <div className="verdict-text">{result.verdict}</div>
                <div className="verdict-tags">
                  {result.tags?.map((tag, i) => (
                    <span key={i} className="verdict-tag" style={{ color: T.textMid, borderColor: T.border }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* DIMENSION SCORES */}
            <div className="dimensions">
              {DIMS.map(dim => (
                <div key={dim.letter} className="dim-card">
                  <div className="dim-header">
                    <div className="dim-letter">{dim.letter}</div>
                    <div className="dim-score" style={{ color: scoreColor(dim.score) }}>{dim.score}</div>
                  </div>
                  <div className="dim-name">{dim.name}</div>
                  <div className="dim-bar-track">
                    <div className="dim-bar-fill" style={{ width: `${dim.score}%`, background: scoreColor(dim.score) }} />
                  </div>
                  <div className="dim-feedback">{dim.fb}</div>
                </div>
              ))}
            </div>

            {/* DEEP ANALYSIS */}
            <div className="deep-section">
              {result.best_line && (
                <div className="deep-row">
                  <div className="deep-key">Best Line</div>
                  <div className="deep-value" style={{ color: T.green, fontStyle: "italic" }}>
                    "{result.best_line}"
                  </div>
                </div>
              )}
              <div className="deep-row">
                <div className="deep-key">Strengths</div>
                <div className="deep-list">
                  {result.strengths?.map((s, i) => (
                    <div key={i} className="deep-list-item" style={{ "--accent": T.green }}>{s}</div>
                  ))}
                </div>
              </div>
              <div className="deep-row">
                <div className="deep-key">Fix These</div>
                <div className="deep-list">
                  {result.gaps?.map((g, i) => (
                    <div key={i} className="deep-list-item"
                      style={{ color: T.text }}
                    >
                      <span style={{ color: T.amber, marginRight: 6 }}>→</span>{g}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* REWRITE */}
            {result.rewrite_suggestion && (
              <div className="rewrite-panel">
                <div className="rewrite-header">
                  <div className="rewrite-title">
                    ◈ Suggested Rewrite — {result.rewrite_label}
                  </div>
                </div>
                <div className="rewrite-body">{result.rewrite_suggestion}</div>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
