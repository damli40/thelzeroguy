import { useState, useEffect, useRef } from "react";

const T = {
  bg:      "#06080C",
  s1:      "#0C0F16",
  s2:      "#10141D",
  s3:      "#141924",
  border:  "#1A2236",
  borderB: "#243050",
  blue:    "#1A56FF",
  blueL:   "rgba(26,86,255,0.08)",
  blueG:   "rgba(26,86,255,0.3)",
  green:   "#00D68F",
  greenL:  "rgba(0,214,143,0.08)",
  amber:   "#F0A500",
  amberL:  "rgba(240,165,0,0.08)",
  red:     "#FF4C4C",
  text:    "#DCE6F2",
  mid:     "#7A8FA8",
  dim:     "#3D4F66",
  white:   "#F0F6FF",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=JetBrains+Mono:wght@300;400;500;600;700&family=Crimson+Pro:ital,wght@0,400;0,600;1,400&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${T.bg}; color: ${T.text}; font-family: 'JetBrains Mono', monospace; -webkit-font-smoothing: antialiased; overflow-x: hidden; }
  ::-webkit-scrollbar { width: 3px; } ::-webkit-scrollbar-track { background: ${T.bg}; } ::-webkit-scrollbar-thumb { background: ${T.border}; }

  .dash { min-height: 100vh; padding: 0 0 60px; }

  /* scanline effect */
  .dash::before {
    content: '';
    position: fixed; inset: 0;
    background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px);
    pointer-events: none; z-index: 1000;
  }

  /* TOP BAR */
  .topbar {
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 32px; height: 48px;
    background: ${T.s1}; border-bottom: 1px solid ${T.border};
    position: sticky; top: 0; z-index: 50;
  }
  .topbar-left { display: flex; align-items: center; gap: 20px; }
  .topbar-logo { font-family: 'Bebas Neue', sans-serif; font-size: 18px; letter-spacing: 0.1em; color: ${T.blue}; }
  .topbar-tag { font-size: 9px; letter-spacing: 0.2em; text-transform: uppercase; color: ${T.dim}; }
  .topbar-right { display: flex; align-items: center; gap: 24px; font-size: 10px; color: ${T.dim}; letter-spacing: 0.08em; }
  .live-badge { display: flex; align-items: center; gap: 7px; color: ${T.green}; font-size: 10px; letter-spacing: 0.15em; text-transform: uppercase; }
  .pulse { width: 6px; height: 6px; border-radius: 50%; background: ${T.green}; animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100%{opacity:1;box-shadow:0 0 0 0 rgba(0,214,143,0.4)} 50%{opacity:.8;box-shadow:0 0 0 5px rgba(0,214,143,0)} }

  /* HERO LAUNCH PANEL */
  .launch-hero {
    padding: 40px 32px 32px;
    border-bottom: 1px solid ${T.border};
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 32px;
    align-items: center;
    background: linear-gradient(180deg, rgba(26,86,255,0.04) 0%, transparent 100%);
  }
  .launch-eyebrow { font-size: 9px; letter-spacing: 0.25em; text-transform: uppercase; color: ${T.blue}; margin-bottom: 10px; }
  .launch-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(42px, 6vw, 72px); letter-spacing: 0.04em; color: ${T.white}; line-height: 0.95; margin-bottom: 14px; }
  .launch-title .dim-word { color: ${T.dim}; }
  .launch-sub { font-size: 12px; color: ${T.mid}; line-height: 1.8; max-width: 560px; }
  .launch-sub strong { color: ${T.text}; }

  .countdown-block { text-align: right; }
  .cd-label { font-size: 9px; letter-spacing: 0.2em; text-transform: uppercase; color: ${T.dim}; margin-bottom: 10px; }
  .cd-grid { display: flex; gap: 12px; }
  .cd-unit { display: flex; flex-direction: column; align-items: center; gap: 4px; }
  .cd-num { font-family: 'Bebas Neue', sans-serif; font-size: 40px; letter-spacing: 0.05em; color: ${T.white}; line-height: 1; min-width: 52px; text-align: center; }
  .cd-sep { font-size: 28px; color: ${T.dim}; line-height: 1.4; }
  .cd-sub { font-size: 9px; letter-spacing: 0.15em; text-transform: uppercase; color: ${T.dim}; }
  .cd-live { font-family: 'Bebas Neue', sans-serif; font-size: 48px; color: ${T.green}; letter-spacing: 0.1em; animation: glow 2s ease-in-out infinite; }
  @keyframes glow { 0%,100%{text-shadow:0 0 20px rgba(0,214,143,0.4)} 50%{text-shadow:0 0 40px rgba(0,214,143,0.8)} }

  /* METRICS ROW */
  .metrics-row {
    display: grid; grid-template-columns: repeat(5, 1fr);
    gap: 1px; background: ${T.border};
    border-bottom: 1px solid ${T.border};
  }
  .metric-card {
    background: ${T.s1}; padding: 20px 22px;
    position: relative; overflow: hidden;
  }
  .metric-card::after {
    content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 1px;
    background: linear-gradient(90deg, transparent, var(--mc, ${T.blue}), transparent);
    opacity: 0.4;
  }
  .mc-label { font-size: 9px; letter-spacing: 0.15em; text-transform: uppercase; color: ${T.dim}; margin-bottom: 8px; }
  .mc-value { font-family: 'Bebas Neue', sans-serif; font-size: 30px; letter-spacing: 0.04em; line-height: 1; margin-bottom: 4px; }
  .mc-delta { font-size: 10px; }
  .mc-delta.up { color: ${T.green}; } .mc-delta.neutral { color: ${T.mid}; } .mc-delta.pending { color: ${T.amber}; }

  /* MAIN GRID */
  .main-grid {
    display: grid;
    grid-template-columns: 1fr 340px;
    gap: 1px;
    background: ${T.border};
    border-bottom: 1px solid ${T.border};
    margin-top: 1px;
  }

  .left-col { background: ${T.bg}; }
  .right-col { background: ${T.bg}; border-left: 1px solid ${T.border}; }

  /* PANEL */
  .panel { border-bottom: 1px solid ${T.border}; }
  .panel-header {
    padding: 14px 24px; background: ${T.s1};
    border-bottom: 1px solid ${T.border};
    display: flex; justify-content: space-between; align-items: center;
  }
  .panel-title { font-size: 10px; letter-spacing: 0.18em; text-transform: uppercase; color: ${T.mid}; }
  .panel-badge { font-size: 9px; letter-spacing: 0.1em; color: ${T.blue}; border: 1px solid rgba(26,86,255,0.3); padding: 2px 8px; }
  .panel-body { padding: 20px 24px; }

  /* PARTNERS TABLE */
  .partner-row {
    display: grid; grid-template-columns: 140px 1fr 80px;
    gap: 12px; align-items: center;
    padding: 10px 0; border-bottom: 1px solid ${T.border};
  }
  .partner-row:last-child { border-bottom: none; }
  .partner-name { font-size: 12px; font-weight: 600; color: ${T.text}; }
  .partner-desc { font-size: 10px; color: ${T.mid}; line-height: 1.5; }
  .partner-status { font-size: 9px; letter-spacing: 0.1em; text-transform: uppercase; text-align: right; }
  .status-confirmed { color: ${T.green}; }
  .status-active { color: ${T.blue}; }
  .status-building { color: ${T.amber}; }

  /* THESIS POINTS */
  .thesis-item {
    padding: 14px 0; border-bottom: 1px solid ${T.border};
    display: flex; gap: 14px; align-items: flex-start;
  }
  .thesis-item:last-child { border-bottom: none; }
  .thesis-num { font-family: 'Bebas Neue', sans-serif; font-size: 24px; color: ${T.blue}; line-height: 1; min-width: 24px; }
  .thesis-text { font-size: 11px; line-height: 1.8; color: ${T.text}; }
  .thesis-text strong { color: ${T.white}; }

  /* READY CONTENT */
  .content-item {
    padding: 10px 0; border-bottom: 1px solid ${T.border};
    display: flex; gap: 12px; align-items: center;
  }
  .content-item:last-child { border-bottom: none; }
  .content-type { font-size: 9px; letter-spacing: 0.1em; text-transform: uppercase; border: 1px solid; padding: 2px 7px; min-width: 72px; text-align: center; }
  .ct-analysis { color: ${T.blue}; border-color: rgba(26,86,255,0.3); }
  .ct-thread { color: ${T.amber}; border-color: rgba(240,165,0,0.3); }
  .ct-explainer { color: ${T.green}; border-color: rgba(0,214,143,0.3); }
  .content-title-text { font-size: 11px; color: ${T.text}; flex: 1; line-height: 1.5; }
  .content-ready { font-size: 9px; color: ${T.green}; white-space: nowrap; }
  .content-draft { font-size: 9px; color: ${T.amber}; white-space: nowrap; }

  /* ARCH NODES */
  .arch-grid { display: flex; flex-direction: column; gap: 8px; }
  .arch-item {
    display: flex; gap: 14px; align-items: start;
    padding: 12px 14px; background: ${T.s2};
    border: 1px solid ${T.border};
  }
  .arch-icon { font-size: 14px; min-width: 20px; margin-top: 1px; }
  .arch-name { font-size: 11px; font-weight: 600; color: ${T.text}; margin-bottom: 3px; }
  .arch-desc { font-size: 10px; color: ${T.mid}; line-height: 1.6; }

  /* SIGNAL FEED */
  .signal-item {
    padding: 10px 0; border-bottom: 1px solid ${T.border};
    display: flex; gap: 10px; align-items: start;
  }
  .signal-item:last-child { border-bottom: none; }
  .signal-dot { width: 6px; height: 6px; border-radius: 50%; margin-top: 5px; flex-shrink: 0; }
  .signal-content { flex: 1; }
  .signal-text { font-size: 11px; color: ${T.text}; line-height: 1.6; }
  .signal-time { font-size: 9px; color: ${T.dim}; margin-top: 2px; letter-spacing: 0.08em; }

  /* APHORISM */
  .aphorism-block {
    padding: 28px 32px;
    border-bottom: 1px solid ${T.border};
    background: ${T.blueL};
    border-left: 2px solid ${T.blue};
    margin: 0 24px 0;
  }
  .aphorism-quote {
    font-family: 'Crimson Pro', serif;
    font-style: italic;
    font-size: 18px;
    color: ${T.white};
    line-height: 1.6;
    margin-bottom: 8px;
  }
  .aphorism-attr { font-size: 10px; color: ${T.dim}; letter-spacing: 0.1em; }

  /* WINDOW PANEL */
  .window-panel { padding: 20px 24px; }
  .window-item { padding: 10px 0; border-bottom: 1px solid ${T.border}; display: flex; justify-content: space-between; align-items: center; }
  .window-item:last-child { border-bottom: none; }
  .window-label { font-size: 11px; color: ${T.mid}; }
  .window-value { font-size: 11px; font-weight: 600; }

  /* TABS */
  .tabs { display: flex; border-bottom: 1px solid ${T.border}; }
  .tab { padding: 12px 20px; font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; cursor: pointer; color: ${T.dim}; border-bottom: 2px solid transparent; margin-bottom: -1px; transition: all 0.15s; }
  .tab.active { color: ${T.blue}; border-bottom-color: ${T.blue}; }
  .tab:hover:not(.active) { color: ${T.mid}; }

  /* READINESS BARS */
  .readiness-list { display: flex; flex-direction: column; gap: 12px; }
  .r-item { display: flex; flex-direction: column; gap: 5px; }
  .r-header { display: flex; justify-content: space-between; font-size: 10px; }
  .r-label { color: ${T.mid}; letter-spacing: 0.08em; }
  .r-pct { font-weight: 600; }
  .r-track { height: 3px; background: ${T.border}; }
  .r-fill { height: 100%; transition: width 1.2s ease; }

  @media (max-width: 768px) {
    .main-grid { grid-template-columns: 1fr; }
    .metrics-row { grid-template-columns: repeat(3, 1fr); }
    .launch-hero { grid-template-columns: 1fr; }
    .countdown-block { text-align: left; }
  }
`;

// ─── DATA ─────────────────────────────────────────────────────────────────────
const PARTNERS = [
  { name: "DTCC",              desc: "Settlement infrastructure for $2.5T daily US equity trades. Tokenized settlement rails.",          status: "confirmed", label: "Confirmed" },
  { name: "ICE",               desc: "Intercontinental Exchange. Derivatives and fixed income market infrastructure.",                   status: "active",    label: "Active" },
  { name: "Citadel Securities",desc: "Global market maker. Liquidity infrastructure across asset classes.",                              status: "building",  label: "Building" },
  { name: "Tether",            desc: "USDT native OFT deployment. $63B in cross-chain collateral.",                                     status: "active",    label: "Active" },
  { name: "ARK Invest",        desc: "Strategic positioning in onchain infrastructure thesis.",                                          status: "confirmed", label: "Confirmed" },
  { name: "Google Cloud",      desc: "DVN operator. Enterprise-grade validation infrastructure.",                                        status: "active",    label: "Active" },
];

const THESIS = [
  { text: <><strong>Convergence, not competition.</strong> Zero chain isn't another L1 fighting for DeFi TVL. It's the settlement layer for institutions that have never touched crypto.</> },
  { text: <><strong>The names carry their own weight.</strong> DTCC clears 99% of US securities. ICE operates 13 exchanges. These aren't strategic partnerships — they're infrastructure inevitability.</> },
  { text: <><strong>The invisible architecture is now visible.</strong> QMDB, FAFO, nano validators, atomicity zones — the technical choices made in the last 18 months were made for institutional latency requirements, not retail UX.</> },
  { text: <><strong>ZRO is the tollbooth.</strong> Every message, every settlement, every tokenized asset crossing chains pays in ZRO. Supply is fixed. Demand is institutional. Do the math.</> },
];

const CONTENT_READY = [
  { type: "analysis",  label: "ct-analysis",  title: "Zero Chain's Institutional Thesis — The Convergence Nobody Is Writing About", ready: true },
  { type: "thread",    label: "ct-thread",    title: "Five things the DTCC partnership means that nobody has explained correctly", ready: true },
  { type: "explainer", label: "ct-explainer", title: "QMDB: The Database Architecture That Makes Zero Viable for Institutional Settlement", ready: true },
  { type: "analysis",  label: "ct-analysis",  title: "ZRO Supply Squeeze — Why Institutional Adoption Creates Asymmetric Pressure", ready: false },
  { type: "thread",    label: "ct-thread",    title: "Zero launch day thread — architecture, partners, thesis, what happens next", ready: true },
];

const ARCH_NODES = [
  { icon: "◈", name: "QMDB",              desc: "Quantum Merkle Database. 10,000x faster state reads than standard Merkle trees. Built for institutional-grade throughput." },
  { icon: "⬡", name: "FAFO",              desc: "Fast Asynchronous Finality Ordering. Sub-second finality with deterministic ordering for complex multi-chain settlement." },
  { icon: "◉", name: "Nano Validators",   desc: "Lightweight validator nodes optimized for Zero chain consensus. Low capital requirements, high geographic distribution." },
  { icon: "◫", name: "Atomicity Zones",   desc: "Guaranteed atomic execution across chains. Either all legs settle or none do. The non-negotiable requirement for institutional adoption." },
  { icon: "▣", name: "ZeroOS",            desc: "Operating system layer for vApps. Shared execution environment enabling composability without shared security risk." },
  { icon: "◆", name: "Jolt Pro",          desc: "Next-gen ZK proving system. 10x proving speed improvement over prior generation. Production-ready for institutional ZK workloads." },
];

const SIGNALS = [
  { color: T.green, text: "DTCC partnership officially confirmed — post-trade settlement rails being built on Zero.", time: "2 days ago" },
  { color: T.blue,  text: "LayerZero V2 processes 100M+ cumulative messages. DVN market active across 50+ chains.", time: "1 week ago" },
  { color: T.amber, text: "Citadel Securities integration scope expanded — derivatives settlement layer in development.", time: "2 weeks ago" },
  { color: T.green, text: "ARK Invest updates crypto thesis to include Zero chain institutional infrastructure.", time: "3 weeks ago" },
  { color: T.blue,  text: "Google Cloud DVN processes first institutional validation batch on Zero testnet.", time: "1 month ago" },
];

const READINESS = [
  { label: "Content — Analysis pieces", pct: 90, color: T.green },
  { label: "Content — Thread queue", pct: 80, color: T.green },
  { label: "Dashboard ready", pct: 100, color: T.blue },
  { label: "Thesis documented", pct: 95, color: T.blue },
  { label: "Technical explainers", pct: 75, color: T.amber },
];

// ─── COUNTDOWN ────────────────────────────────────────────────────────────────
const LAUNCH_TARGET = new Date("2025-07-01T00:00:00Z"); // placeholder

function useCountdown() {
  const [t, setT] = useState(LAUNCH_TARGET - Date.now());
  useEffect(() => { const id = setInterval(() => setT(LAUNCH_TARGET - Date.now()), 1000); return () => clearInterval(id); }, []);
  if (t <= 0) return null;
  const d = Math.floor(t / 86400000);
  const h = Math.floor((t % 86400000) / 3600000);
  const m = Math.floor((t % 3600000) / 60000);
  const s = Math.floor((t % 60000) / 1000);
  return { d, h, m, s };
}

function Clock() {
  const [t, setT] = useState(new Date());
  useEffect(() => { const id = setInterval(() => setT(new Date()), 1000); return () => clearInterval(id); }, []);
  return <span>{t.toUTCString().replace("GMT", "UTC")}</span>;
}

// ─── COMPONENT ────────────────────────────────────────────────────────────────
export default function ZeroLaunchDash() {
  const cd = useCountdown();
  const [activeTab, setActiveTab] = useState("thesis");
  const [launched] = useState(false); // flip to true at launch

  const METRICS = [
    { label: "Total Messages",    value: "100M+",   delta: "↑ all time",    color: T.blue,    deltaClass: "up" },
    { label: "Connected Chains",  value: "50+",     delta: "↑ +3 this mo",  color: T.green,   deltaClass: "up" },
    { label: "DVN Operators",     value: "28",      delta: "↑ growing",     color: T.blue,    deltaClass: "up" },
    { label: "Inst. Partners",    value: "6",       delta: "confirmed",      color: T.amber,   deltaClass: "pending" },
    { label: "ZRO Circulating",   value: "~200M",   delta: "fixed supply",   color: T.mid,     deltaClass: "neutral" },
  ];

  return (
    <>
      <style>{css}</style>
      <div className="dash">

        {/* TOP BAR */}
        <div className="topbar">
          <div className="topbar-left">
            <div className="topbar-logo">ZERO // DASHBOARD</div>
            <div className="topbar-tag">by Dami — The L0 Guy</div>
          </div>
          <div className="topbar-right">
            <div className="live-badge"><div className="pulse" /> Live Intelligence</div>
            <Clock />
          </div>
        </div>

        {/* HERO */}
        <div className="launch-hero">
          <div>
            <div className="launch-eyebrow">LayerZero / Zero Chain</div>
            <div className="launch-title">
              THE INFRASTRUCTURE<br />
              <span className="dim-word">SHIFT</span> IS HERE.
            </div>
            <div className="launch-sub">
              <strong>Zero chain is not another L1.</strong> It is the convergence point for institutional finance and decentralized infrastructure — built for DTCC, ICE, and Citadel, not for retail speculation. Most people are watching the wrong layer.
            </div>
          </div>
          <div className="countdown-block">
            <div className="cd-label">{launched ? "Status" : "Est. Launch Window"}</div>
            {launched ? (
              <div className="cd-live">LIVE</div>
            ) : cd ? (
              <div className="cd-grid">
                <div className="cd-unit"><div className="cd-num">{String(cd.d).padStart(2,"0")}</div><div className="cd-sub">Days</div></div>
                <div className="cd-sep">:</div>
                <div className="cd-unit"><div className="cd-num">{String(cd.h).padStart(2,"0")}</div><div className="cd-sub">Hrs</div></div>
                <div className="cd-sep">:</div>
                <div className="cd-unit"><div className="cd-num">{String(cd.m).padStart(2,"0")}</div><div className="cd-sub">Min</div></div>
                <div className="cd-sep">:</div>
                <div className="cd-unit"><div className="cd-num">{String(cd.s).padStart(2,"0")}</div><div className="cd-sub">Sec</div></div>
              </div>
            ) : <div className="cd-live">LIVE</div>}
          </div>
        </div>

        {/* METRICS */}
        <div className="metrics-row">
          {METRICS.map((m, i) => (
            <div key={i} className="metric-card" style={{"--mc": m.color}}>
              <div className="mc-label">{m.label}</div>
              <div className="mc-value" style={{color: m.color}}>{m.value}</div>
              <div className={`mc-delta ${m.deltaClass}`}>{m.delta}</div>
            </div>
          ))}
        </div>

        {/* MAIN GRID */}
        <div className="main-grid">

          {/* LEFT */}
          <div className="left-col">

            {/* TABS — thesis / architecture / content */}
            <div className="panel">
              <div className="tabs">
                {["thesis", "architecture", "content"].map(tab => (
                  <div key={tab} className={`tab ${activeTab === tab ? "active" : ""}`} onClick={() => setActiveTab(tab)}>
                    {tab}
                  </div>
                ))}
              </div>

              <div className="panel-body">
                {activeTab === "thesis" && (
                  <div>
                    {THESIS.map((t, i) => (
                      <div key={i} className="thesis-item">
                        <div className="thesis-num">0{i+1}</div>
                        <div className="thesis-text">{t.text}</div>
                      </div>
                    ))}
                    <div style={{marginTop: 20, paddingTop: 20, borderTop: `1px solid ${T.border}`}}>
                      <div className="aphorism-quote" style={{fontFamily: "'Crimson Pro', serif", fontStyle: "italic", fontSize: 16, color: T.white, lineHeight: 1.7}}>
                        "The infrastructure layer is the game. Everything else is a consequence of architecture decisions made before most people started paying attention."
                      </div>
                      <div style={{fontSize: 10, color: T.dim, letterSpacing: "0.1em", marginTop: 6}}>— Dami, The L0 Guy</div>
                    </div>
                  </div>
                )}

                {activeTab === "architecture" && (
                  <div className="arch-grid">
                    {ARCH_NODES.map((n, i) => (
                      <div key={i} className="arch-item">
                        <div className="arch-icon">{n.icon}</div>
                        <div>
                          <div className="arch-name">{n.name}</div>
                          <div className="arch-desc">{n.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "content" && (
                  <div>
                    {CONTENT_READY.map((c, i) => (
                      <div key={i} className="content-item">
                        <div className={`content-type ${c.label}`}>{c.type}</div>
                        <div className="content-title-text">{c.title}</div>
                        <div className={c.ready ? "content-ready" : "content-draft"}>
                          {c.ready ? "✓ Ready" : "~ Draft"}
                        </div>
                      </div>
                    ))}
                    <div style={{marginTop: 16, padding: "12px 0", borderTop: `1px solid ${T.border}`, fontSize: 11, color: T.mid}}>
                      {CONTENT_READY.filter(c => c.ready).length} of {CONTENT_READY.length} pieces ready to publish at launch
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* PARTNERS */}
            <div className="panel">
              <div className="panel-header">
                <div className="panel-title">Institutional Partners</div>
                <div className="panel-badge">6 Confirmed</div>
              </div>
              <div className="panel-body">
                {PARTNERS.map((p, i) => (
                  <div key={i} className="partner-row">
                    <div className="partner-name">{p.name}</div>
                    <div className="partner-desc">{p.desc}</div>
                    <div className={`partner-status status-${p.status}`}>{p.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="right-col">

            {/* LAUNCH READINESS */}
            <div className="panel">
              <div className="panel-header">
                <div className="panel-title">Launch Readiness</div>
              </div>
              <div className="panel-body">
                <div className="readiness-list">
                  {READINESS.map((r, i) => (
                    <div key={i} className="r-item">
                      <div className="r-header">
                        <span className="r-label">{r.label}</span>
                        <span className="r-pct" style={{color: r.color}}>{r.pct}%</span>
                      </div>
                      <div className="r-track">
                        <div className="r-fill" style={{width: `${r.pct}%`, background: r.color}} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* LAUNCH WINDOW */}
            <div className="panel">
              <div className="panel-header">
                <div className="panel-title">Execution Window</div>
              </div>
              <div className="window-panel">
                <div className="window-item">
                  <div className="window-label">T+0 (Launch)</div>
                  <div className="window-value" style={{color: T.blue}}>Publish thesis thread</div>
                </div>
                <div className="window-item">
                  <div className="window-label">T+2hrs</div>
                  <div className="window-value" style={{color: T.text}}>Publish full analysis</div>
                </div>
                <div className="window-item">
                  <div className="window-label">T+24hrs</div>
                  <div className="window-value" style={{color: T.text}}>Architecture explainer</div>
                </div>
                <div className="window-item">
                  <div className="window-label">T+48hrs</div>
                  <div className="window-value" style={{color: T.text}}>ZRO supply piece</div>
                </div>
                <div className="window-item">
                  <div className="window-label">T+1wk</div>
                  <div className="window-value" style={{color: T.amber}}>Synthesis + what's next</div>
                </div>
              </div>
            </div>

            {/* SIGNAL FEED */}
            <div className="panel">
              <div className="panel-header">
                <div className="panel-title">Signal Feed</div>
              </div>
              <div className="panel-body">
                {SIGNALS.map((s, i) => (
                  <div key={i} className="signal-item">
                    <div className="signal-dot" style={{background: s.color}} />
                    <div className="signal-content">
                      <div className="signal-text">{s.text}</div>
                      <div className="signal-time">{s.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
