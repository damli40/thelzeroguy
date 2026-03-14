import { useState, useEffect, useRef } from "react";

const BLUE = "#1A56FF";
const BLUE_DIM = "#0D2E99";
const BLUE_GLOW = "rgba(26,86,255,0.15)";
const DARK = "#080B10";
const SURFACE = "#0D1117";
const SURFACE2 = "#111820";
const BORDER = "#1C2A3A";
const TEXT = "#E8EDF2";
const MUTED = "#4A6278";
const GREEN = "#00E5A0";
const AMBER = "#F5A623";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=DM+Serif+Display:ital@0;1&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: ${DARK};
    color: ${TEXT};
    font-family: 'IBM Plex Mono', monospace;
    overflow-x: hidden;
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: ${DARK}; }
  ::-webkit-scrollbar-thumb { background: ${BLUE_DIM}; border-radius: 2px; }

  .brand-hub {
    min-height: 100vh;
    background: ${DARK};
    position: relative;
  }

  /* Grid overlay */
  .grid-bg {
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(${BORDER} 1px, transparent 1px),
      linear-gradient(90deg, ${BORDER} 1px, transparent 1px);
    background-size: 48px 48px;
    opacity: 0.3;
    pointer-events: none;
    z-index: 0;
  }

  .content { position: relative; z-index: 1; }

  /* NAV */
  .nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 40px;
    border-bottom: 1px solid ${BORDER};
    background: rgba(8,11,16,0.95);
    backdrop-filter: blur(12px);
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .nav-logo {
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.15em;
    color: ${BLUE};
    text-transform: uppercase;
  }

  .nav-status {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 11px;
    color: ${MUTED};
  }

  .pulse-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${GREEN};
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(0,229,160,0.4); }
    50% { opacity: 0.7; box-shadow: 0 0 0 6px rgba(0,229,160,0); }
  }

  /* HERO */
  .hero {
    padding: 80px 40px 60px;
    max-width: 1100px;
    margin: 0 auto;
  }

  .hero-eyebrow {
    font-size: 11px;
    letter-spacing: 0.2em;
    color: ${BLUE};
    text-transform: uppercase;
    margin-bottom: 24px;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .hero-eyebrow::before {
    content: '';
    display: inline-block;
    width: 32px;
    height: 1px;
    background: ${BLUE};
  }

  .hero-title {
    font-family: 'DM Serif Display', serif;
    font-size: clamp(48px, 7vw, 88px);
    line-height: 1.0;
    color: ${TEXT};
    margin-bottom: 12px;
    letter-spacing: -0.02em;
  }

  .hero-title .accent {
    color: ${BLUE};
    font-style: italic;
  }

  .hero-mission {
    font-size: 14px;
    line-height: 1.8;
    color: ${MUTED};
    max-width: 600px;
    margin-top: 28px;
    border-left: 2px solid ${BLUE};
    padding-left: 20px;
  }

  .hero-mission strong { color: ${TEXT}; }

  .hero-stats {
    display: flex;
    gap: 40px;
    margin-top: 48px;
    flex-wrap: wrap;
  }

  .stat {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .stat-value {
    font-size: 32px;
    font-weight: 700;
    color: ${TEXT};
    letter-spacing: -0.03em;
    font-family: 'DM Serif Display', serif;
  }

  .stat-label {
    font-size: 10px;
    color: ${MUTED};
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  /* SECTION */
  .section {
    padding: 60px 40px;
    max-width: 1100px;
    margin: 0 auto;
    border-top: 1px solid ${BORDER};
  }

  .section-header {
    display: flex;
    align-items: baseline;
    gap: 16px;
    margin-bottom: 40px;
  }

  .section-num {
    font-size: 11px;
    color: ${BLUE};
    letter-spacing: 0.15em;
  }

  .section-title {
    font-family: 'DM Serif Display', serif;
    font-size: 32px;
    color: ${TEXT};
    letter-spacing: -0.02em;
  }

  /* CORE IDEAS */
  .ideas-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1px;
    background: ${BORDER};
    border: 1px solid ${BORDER};
  }

  .idea-card {
    background: ${SURFACE};
    padding: 32px;
    cursor: pointer;
    transition: background 0.2s;
    position: relative;
    overflow: hidden;
  }

  .idea-card:hover, .idea-card.active {
    background: ${SURFACE2};
  }

  .idea-card.active::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: ${BLUE};
  }

  .idea-num {
    font-size: 10px;
    color: ${BLUE};
    letter-spacing: 0.2em;
    margin-bottom: 16px;
  }

  .idea-title {
    font-family: 'DM Serif Display', serif;
    font-size: 20px;
    color: ${TEXT};
    margin-bottom: 12px;
    line-height: 1.3;
  }

  .idea-body {
    font-size: 11px;
    line-height: 1.8;
    color: ${MUTED};
    display: none;
  }

  .idea-card.active .idea-body { display: block; }

  .idea-tag {
    display: inline-block;
    margin-top: 16px;
    font-size: 10px;
    color: ${BLUE};
    border: 1px solid ${BLUE_DIM};
    padding: 3px 10px;
    letter-spacing: 0.1em;
  }

  /* CONTENT FEED */
  .feed-list {
    display: flex;
    flex-direction: column;
    gap: 1px;
    background: ${BORDER};
    border: 1px solid ${BORDER};
  }

  .feed-item {
    background: ${SURFACE};
    padding: 20px 28px;
    display: flex;
    align-items: center;
    gap: 20px;
    cursor: pointer;
    transition: background 0.15s;
    position: relative;
  }

  .feed-item:hover { background: ${SURFACE2}; }

  .feed-item.featured {
    border-left: 3px solid ${BLUE};
    padding-left: 25px;
  }

  .feed-type {
    font-size: 9px;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    padding: 3px 8px;
    border: 1px solid;
    white-space: nowrap;
    min-width: 80px;
    text-align: center;
  }

  .feed-type.analysis { color: ${BLUE}; border-color: ${BLUE_DIM}; }
  .feed-type.thread { color: ${AMBER}; border-color: rgba(245,166,35,0.3); }
  .feed-type.explainer { color: ${GREEN}; border-color: rgba(0,229,160,0.3); }

  .feed-title {
    font-size: 13px;
    color: ${TEXT};
    flex: 1;
    font-weight: 500;
  }

  .feed-meta {
    font-size: 10px;
    color: ${MUTED};
    white-space: nowrap;
  }

  .feed-views {
    font-size: 10px;
    color: ${MUTED};
    white-space: nowrap;
    text-align: right;
    min-width: 70px;
  }

  /* CAPABILITIES */
  .caps-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1px;
    background: ${BORDER};
    border: 1px solid ${BORDER};
  }

  .cap-card {
    background: ${SURFACE};
    padding: 28px 32px;
  }

  .cap-icon {
    font-size: 20px;
    margin-bottom: 14px;
  }

  .cap-title {
    font-size: 13px;
    font-weight: 600;
    color: ${TEXT};
    margin-bottom: 8px;
    letter-spacing: 0.05em;
  }

  .cap-desc {
    font-size: 11px;
    line-height: 1.8;
    color: ${MUTED};
  }

  /* TERMINAL BLOCK */
  .terminal {
    background: #060A0F;
    border: 1px solid ${BORDER};
    padding: 24px 28px;
    font-size: 12px;
    line-height: 2;
    margin-top: 40px;
  }

  .terminal-line { display: flex; gap: 12px; }
  .t-prompt { color: ${BLUE}; }
  .t-cmd { color: ${TEXT}; }
  .t-out { color: ${MUTED}; padding-left: 24px; }
  .t-green { color: ${GREEN}; }
  .t-amber { color: ${AMBER}; }

  .blink {
    animation: blink 1s step-end infinite;
  }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

  /* TICKER */
  .ticker-wrap {
    overflow: hidden;
    border-top: 1px solid ${BORDER};
    border-bottom: 1px solid ${BORDER};
    padding: 10px 0;
    background: ${SURFACE};
  }

  .ticker {
    display: flex;
    gap: 60px;
    animation: ticker 30s linear infinite;
    white-space: nowrap;
  }

  @keyframes ticker {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }

  .ticker-item {
    font-size: 10px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${MUTED};
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .ticker-item span { color: ${BLUE}; }

  /* CONTACT CTA */
  .cta-block {
    padding: 60px 40px;
    text-align: center;
    border-top: 1px solid ${BORDER};
    max-width: 1100px;
    margin: 0 auto;
  }

  .cta-title {
    font-family: 'DM Serif Display', serif;
    font-size: 40px;
    color: ${TEXT};
    margin-bottom: 12px;
    letter-spacing: -0.02em;
  }

  .cta-sub {
    font-size: 12px;
    color: ${MUTED};
    margin-bottom: 32px;
  }

  .cta-buttons {
    display: flex;
    gap: 16px;
    justify-content: center;
    flex-wrap: wrap;
  }

  .btn-primary {
    background: ${BLUE};
    color: #fff;
    border: none;
    padding: 14px 32px;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 12px;
    letter-spacing: 0.1em;
    cursor: pointer;
    text-transform: uppercase;
    transition: all 0.2s;
  }

  .btn-primary:hover {
    background: #2B6BFF;
    box-shadow: 0 0 30px rgba(26,86,255,0.4);
  }

  .btn-ghost {
    background: transparent;
    color: ${TEXT};
    border: 1px solid ${BORDER};
    padding: 14px 32px;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 12px;
    letter-spacing: 0.1em;
    cursor: pointer;
    text-transform: uppercase;
    transition: border-color 0.2s;
  }

  .btn-ghost:hover { border-color: ${BLUE}; color: ${BLUE}; }

  /* FOOTER */
  .footer {
    border-top: 1px solid ${BORDER};
    padding: 20px 40px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 10px;
    color: ${MUTED};
    letter-spacing: 0.1em;
  }

  /* ANIM */
  .fade-in {
    opacity: 0;
    transform: translateY(16px);
    animation: fadeIn 0.6s ease forwards;
  }

  @keyframes fadeIn {
    to { opacity: 1; transform: translateY(0); }
  }

  .fade-in:nth-child(1) { animation-delay: 0.1s; }
  .fade-in:nth-child(2) { animation-delay: 0.2s; }
  .fade-in:nth-child(3) { animation-delay: 0.3s; }
  .fade-in:nth-child(4) { animation-delay: 0.4s; }

  @media (max-width: 768px) {
    .ideas-grid, .caps-grid { grid-template-columns: 1fr; }
    .hero-stats { gap: 24px; }
    .nav { padding: 16px 20px; }
    .hero, .section { padding-left: 20px; padding-right: 20px; }
    .feed-item { flex-wrap: wrap; gap: 10px; }
  }
`;

const CONTENT = [
  { type: "analysis", title: "Zero Chain's Institutional Thesis: DTCC, ICE, Citadel, and the Convergence Nobody Is Writing About", date: "Mar 2025", views: "24.1K", featured: true },
  { type: "analysis", title: "ZRO Isn't an Asset. It's Ammunition — The Fee Switch as a Governance Weapon", date: "Feb 2025", views: "18.6K", featured: false },
  { type: "explainer", title: "DVNs Are the ISPs of Crypto — the $100M Market Nobody's Talking About", date: "Jan 2025", views: "31.2K", featured: false },
  { type: "thread", title: "The $120M Attack Nobody Talks About — Wormhole, Stargate, and the Invisible War", date: "Dec 2024", views: "12.8K", featured: false },
  { type: "explainer", title: "QMDB, FAFO, Nano Validators — Zero Chain Architecture for the Intelligent Non-Technical Reader", date: "Nov 2024", views: "9.4K", featured: false },
  { type: "analysis", title: "Tether's $63B Problem Was an Infrastructure Problem — How OFT Changed Everything", date: "Oct 2024", views: "15.3K", featured: false },
];

const TICKER_ITEMS = [
  ["LayerZero", "Protocol Layer"], ["Zero Chain", "Live"], ["QMDB", "Architecture"],
  ["OFT Standard", "Active"], ["DVN Market", "$100M+"], ["ZRO", "Accumulating"],
  ["DTCC", "Partner"], ["ICE", "Partner"], ["Citadel", "Partner"], ["Tether", "OFT"],
  ["600+ Days", "Ecosystem"], ["Legend Role", "$25K"], ["First Principles", "Always"],
  ["LayerZero", "Protocol Layer"], ["Zero Chain", "Live"], ["QMDB", "Architecture"],
  ["OFT Standard", "Active"], ["DVN Market", "$100M+"], ["ZRO", "Accumulating"],
];

const CAPS = [
  { icon: "◈", title: "Technical Translation", desc: "Complex infrastructure — ZK proofs, modular security, DVN architecture, cross-chain atomicity — made legible to hedge fund analysts, builders, and institutional decision-makers." },
  { icon: "◉", title: "Strategic Analysis", desc: "First-principles deconstruction of protocol design, competitive dynamics, and billion-dollar positioning moves. The invisible war, made visible." },
  { icon: "⬡", title: "AI-Augmented Research", desc: "Synthesis pipelines that compress weeks of research into hours. Chained prompting, parallel workflows, agentic tools — operating at a speed that shows." },
  { icon: "◫", title: "Content Architecture", desc: "Long-form articles, strategic threads, and technical explainers built on the Evidence + Metaphor + Rhythm + Aphorism framework. Minimalist. Punchy. Built to be saved." },
];

function Counter({ end, suffix = "" }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = Math.ceil(end / 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(start);
    }, 20);
    return () => clearInterval(timer);
  }, [end]);
  return <span>{count.toLocaleString()}{suffix}</span>;
}

function TerminalBlock() {
  const lines = [
    { prompt: "→", cmd: "whoami" },
    { out: "dami — the L0 guy. infrastructure thinker. depth is the differentiator.", green: false },
    { prompt: "→", cmd: "cat mission.txt" },
    { out: "most people will miss the biggest infrastructure shift of our generation", green: false },
    { out: "because they think too shallow. i show you what's actually happening underneath.", green: false },
    { prompt: "→", cmd: "ls ./layers" },
    { out: "first-principles/  infrastructure/  invisible-war/", green: true },
    { prompt: "→", cmd: "status" },
    { out: "● legend role ✓  ● council seat ✓  ● zero chain launch: standby", green: false },
    { prompt: "_", cmd: "", blink: true },
  ];

  return (
    <div className="terminal">
      {lines.map((l, i) => (
        <div key={i} className="terminal-line">
          {l.prompt && <span className="t-prompt">{l.prompt}</span>}
          {l.cmd !== undefined && <span className="t-cmd">{l.cmd}{l.blink && <span className="blink">█</span>}</span>}
          {l.out && <span className={l.green ? "t-out t-green" : "t-out"}>{l.out}</span>}
        </div>
      ))}
    </div>
  );
}

export default function BrandHub() {
  const [activeIdea, setActiveIdea] = useState(0);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const ideas = [
    {
      num: "01",
      title: "First Principles or Left Behind",
      body: "The only sustainable edge in a noise-filled space is the ability to break things down to fundamental truths. Everyone else is copying narratives. First principles thinkers see what's coming before the crowd does.",
      tag: "The Method"
    },
    {
      num: "02",
      title: "Infrastructure Is the Game",
      body: "The real value in crypto isn't in the apps or tokens people obsess over — it's in the invisible infrastructure layer that determines whether those apps live or die. If you're not watching infrastructure, you're watching the wrong thing.",
      tag: "The Lens"
    },
    {
      num: "03",
      title: "The Invisible War",
      body: "Beneath every major protocol, there are strategic power dynamics most people can't see — competitive battles, governance weapons, billion-dollar positioning moves happening in plain sight. Depth creates vision.",
      tag: "The Edge"
    },
  ];

  return (
    <>
      <style>{css}</style>
      <div className="brand-hub">
        <div className="grid-bg" />
        <div className="content">

          {/* NAV */}
          <nav className="nav">
            <div className="nav-logo">Dami / The L0 Guy</div>
            <div className="nav-status">
              <div className="pulse-dot" />
              <span>LIVE — {time.toLocaleTimeString('en-US', { hour12: false })}</span>
            </div>
          </nav>

          {/* TICKER */}
          <div className="ticker-wrap">
            <div className="ticker">
              {TICKER_ITEMS.map((item, i) => (
                <div key={i} className="ticker-item">
                  <span>{item[0]}</span> {item[1]}
                  <span style={{color: "#1C2A3A", marginLeft: 20}}>◆</span>
                </div>
              ))}
            </div>
          </div>

          {/* HERO */}
          <section className="hero">
            <div className="hero-eyebrow">Infrastructure Intelligence</div>
            <h1 className="hero-title">
              Depth reveals<br />
              what the crowd<br />
              <span className="accent">can't see.</span>
            </h1>
            <p className="hero-mission">
              <strong>Most people will miss the biggest infrastructure shift of our generation</strong> because they think too shallow.
              I show you what's actually happening underneath — the protocols, the power games, and the invisible architecture determining who wins.
            </p>
            <div className="hero-stats fade-in">
              <div className="stat">
                <div className="stat-value"><Counter end={600} suffix="+" /></div>
                <div className="stat-label">Days in Ecosystem</div>
              </div>
              <div className="stat">
                <div className="stat-value"><Counter end={25} suffix="K" /></div>
                <div className="stat-label">Legend Role Value</div>
              </div>
              <div className="stat">
                <div className="stat-value"><Counter end={3} /></div>
                <div className="stat-label">Core Frameworks</div>
              </div>
              <div className="stat">
                <div className="stat-value" style={{color: "#00E5A0"}}>↑</div>
                <div className="stat-label">Zero Chain: Incoming</div>
              </div>
            </div>
          </section>

          {/* TERMINAL */}
          <section className="section" style={{paddingTop: 0}}>
            <TerminalBlock />
          </section>

          {/* CORE IDEAS */}
          <section className="section">
            <div className="section-header">
              <span className="section-num">02 /</span>
              <h2 className="section-title">Core Ideas</h2>
            </div>
            <div className="ideas-grid">
              {ideas.map((idea, i) => (
                <div
                  key={i}
                  className={`idea-card ${activeIdea === i ? "active" : ""}`}
                  onClick={() => setActiveIdea(i)}
                >
                  <div className="idea-num">{idea.num}</div>
                  <div className="idea-title">{idea.title}</div>
                  <div className="idea-body">{idea.body}</div>
                  {activeIdea === i && <div className="idea-tag">{idea.tag}</div>}
                </div>
              ))}
            </div>
          </section>

          {/* CONTENT FEED */}
          <section className="section">
            <div className="section-header">
              <span className="section-num">03 /</span>
              <h2 className="section-title">Published Work</h2>
            </div>
            <div className="feed-list">
              {CONTENT.map((item, i) => (
                <div key={i} className={`feed-item ${item.featured ? "featured" : ""}`}>
                  <div className={`feed-type ${item.type}`}>{item.type}</div>
                  <div className="feed-title">{item.title}</div>
                  <div className="feed-meta">{item.date}</div>
                  <div className="feed-views">{item.views} views</div>
                </div>
              ))}
            </div>
          </section>

          {/* CAPABILITIES */}
          <section className="section">
            <div className="section-header">
              <span className="section-num">04 /</span>
              <h2 className="section-title">Capabilities</h2>
            </div>
            <div className="caps-grid">
              {CAPS.map((cap, i) => (
                <div key={i} className="cap-card">
                  <div className="cap-icon">{cap.icon}</div>
                  <div className="cap-title">{cap.title}</div>
                  <div className="cap-desc">{cap.desc}</div>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="cta-block">
            <h2 className="cta-title">The infrastructure layer<br /><em style={{fontStyle:'italic', color: BLUE}}>is the game.</em></h2>
            <p className="cta-sub">Working with LayerZero. Open to strategic conversations.</p>
            <div className="cta-buttons">
              <button className="btn-primary">Read the Work →</button>
              <button className="btn-ghost">@ The L0 Guy on X</button>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="footer">
            <span>DAMI — THE L0 GUY © 2025</span>
            <span style={{color: "#1C2A3A"}}>◆</span>
            <span>DEPTH REVEALS WHAT THE CROWD CAN'T SEE</span>
          </footer>
        </div>
      </div>
    </>
  );
}
