import { useState, useEffect } from "react";

// ─── TOKENS ──────────────────────────────────────────────────────────────────
const T = {
  bg:       "#080A0F",
  s1:       "#0C0F18",
  s2:       "#10141F",
  s3:       "#141926",
  border:   "#1C2438",
  borderHi: "#28344E",
  blue:     "#1A56FF",
  blueDim:  "rgba(26,86,255,0.1)",
  blueGlow: "rgba(26,86,255,0.2)",
  green:    "#00C97A",
  greenDim: "rgba(0,201,122,0.1)",
  purple:   "#7B4FE8",
  purpDim:  "rgba(123,79,232,0.1)",
  amber:    "#E8A020",
  amberDim: "rgba(232,160,32,0.1)",
  text:     "#E0E8F2",
  mid:      "#6E8299",
  dim:      "#344055",
  white:    "#F2F7FF",
};

const PHASE_META = {
  foundation: { label: "Foundation", color: T.blue,   num: "01", weeks: [1,2,3,4] },
  leverage:   { label: "Leverage",   color: T.purple, num: "02", weeks: [5,6,7,8] },
  mastery:    { label: "Mastery",    color: T.green,  num: "03", weeks: [9,10,11,12] },
};

// ─── CURRICULUM DATA ──────────────────────────────────────────────────────────
const WEEKS = [
  {
    id: 1, phase: "foundation",
    title: "The Prompting Mindset",
    subtitle: "Precision over approximation",
    concept: "Most people treat prompts like Google searches — short, vague, hoping the model fills the blanks. It doesn't. AI completes patterns. Vague pattern in, vague output out. The four-layer prompt is the foundation of everything.",
    layers: ["Role — who the AI is in this context", "Context — the background it needs", "Task — the specific output, defined precisely", "Constraints — format, length, tone, what to avoid"],
    standard: "By Friday: a four-layer prompt for any regular task that needs less than two rounds of editing.",
    exercises: [
      { id: "e1w1", title: "Prompt comparison", prompt: "I'm going to give you a vague prompt and you'll rewrite it as a precise four-layer prompt (Role, Context, Task, Constraints). Then evaluate both versions — what specifically makes the four-layer version better? Vague prompt: 'explain LayerZero to someone'" },
      { id: "e2w1", title: "Constraint testing", prompt: "Write a short paragraph explaining DVNs in crypto. Now rewrite it with these constraints added: no jargon, max 80 words, audience is a hedge fund analyst with zero crypto background, end with one implication for capital allocation. Compare the two outputs and identify exactly which constraint made the biggest difference." },
      { id: "e3w1", title: "Negative constraints", prompt: "Explain cross-chain messaging. But: do not use the words 'bridge', 'blockchain', 'protocol', or 'ecosystem'. No bullet points. No hedging language. Write as if explaining to someone skeptical of crypto who respects infrastructure." },
    ]
  },
  {
    id: 2, phase: "foundation",
    title: "Context Engineering",
    subtitle: "Teaching AI what it doesn't know",
    concept: "AI models know the average of everything on the internet. If you operate in a specialized domain — LayerZero, DeFi, institutional finance — the default knowledge is shallow. Context engineering is the practice of supplying exactly what the model needs to perform at domain-expert level.",
    layers: ["Paste reference material — docs, prior analysis, your writing", "Define domain-specific terms explicitly before using them", "Establish the audience precisely: not 'crypto person' but 'hedge fund analyst, no crypto background'", "Give examples of output you consider excellent vs. mediocre"],
    standard: "By Friday: a reusable context document that makes any AI session immediately more accurate and on-brand.",
    exercises: [
      { id: "e1w2", title: "Voice context test", prompt: "Here is a piece of writing in my voice: 'DVNs are the ISPs of crypto. In the 90s, everyone thought the internet's value was in the websites. The real money was in the pipes. The same thing is happening now — and most people are watching the wrong layer.' Now write a new paragraph in exactly this voice explaining why ZRO has a fixed supply and what that implies. Do not explain what ZRO is. Assume the reader already knows." },
      { id: "e2w2", title: "Domain packing", prompt: "I'm going to give you context about LayerZero V2's DVN architecture, then ask you a question. Context: DVNs (Decentralized Verifier Networks) are permissionless entities that verify cross-chain messages. They replaced the old oracle/relayer model. The market is open — any entity can become a DVN operator. Google Cloud, Polyhedra, and others are active DVNs. The fee revenue goes to DVN operators, not LayerZero. Question: what does this mean for the long-term competitive dynamics of the cross-chain messaging market?" },
      { id: "e3w2", title: "Context document build", prompt: "Help me build a reusable AI context document. I'll answer your questions: I write about LayerZero and cross-chain infrastructure for intelligent non-technical readers — hedge fund analysts, sophisticated generalists. My voice is minimalist, lowercase, short declarative sentences, no filler, aphoristic closers. I never use hype language. I always lead with evidence before metaphor. Based on this, write a context document I can paste at the start of any AI session to instantly calibrate tone and audience." },
    ]
  },
  {
    id: 3, phase: "foundation",
    title: "Critical Evaluation",
    subtitle: "Never accept the first draft",
    concept: "Convincing prose that is factually wrong is worse than no prose at all. This week is about developing the evaluator's eye — the ability to read AI output the way a domain expert would, catching errors, gaps, and over-hedging before anything ships.",
    layers: ["Factual accuracy — does it align with what you know to be true?", "Logical structure — does the argument hold? Is the reasoning sound?", "Tone calibration — does it match your brand, audience, purpose?", "Coverage gaps — what did it miss that a domain expert would include?", "Over-hedging — does it qualify every claim into meaninglessness?"],
    standard: "By Friday: you can evaluate AI output against domain-expert standards, not just grammatical correctness.",
    exercises: [
      { id: "e1w3", title: "Red-team your own output", prompt: "Here is an AI-generated analysis of LayerZero's competitive position: 'LayerZero is a cross-chain messaging protocol that competes with Wormhole, Axelar, and other bridging solutions. It has processed over 100M messages and has partnerships with major institutions. The protocol uses DVNs for security which is considered more flexible than shared security models.' Act as a senior crypto infrastructure analyst. Identify every weakness — factual, logical, tonal, coverage gaps. Be specific and unsparing." },
      { id: "e2w3", title: "Self-critique prompt", prompt: "Write a 150-word argument for why ZRO should be considered a strategic asset rather than a speculative token. Then immediately write a 150-word critique of that argument from the perspective of a skeptical institutional allocator who has read every ZRO bear case. Which argument is stronger? What does the critique reveal about what the original argument missed?" },
      { id: "e3w3", title: "The domain-expert test", prompt: "I'm going to give you a piece of writing. Evaluate it as if you are Bryan Pellegrino — LayerZero founder, first-principles thinker, zero tolerance for imprecise claims — reading it for the first time. What would make him stop reading? What would make him share it? Piece to evaluate: 'LayerZero's DVN model is innovative because it allows different security configurations for different use cases, which is better than having one security model for everything.'" },
    ]
  },
  {
    id: 4, phase: "foundation",
    title: "Voice Preservation",
    subtitle: "Output that sounds like you",
    concept: "The most common AI failure: it sounds like AI. Generic. Hedged. Structurally competent but characterless. Your brand is your moat. If AI strips your voice, it has replaced your most valuable asset. This week is about ensuring that never happens.",
    layers: ["Document your stylistic signatures — sentence length, vocabulary, what you never say", "Feed examples of your best work and ask the model to identify your style markers explicitly", "Use AI for substance, not tone — let it draft structure and facts, you rewrite the voice layer", "Build a voice correction prompt: short declarative sentences, lowercase, no filler, aphoristic closers"],
    standard: "By Friday: a voice prompt that produces first drafts indistinguishable from your organic writing style.",
    exercises: [
      { id: "e1w4", title: "Style extraction", prompt: "Analyze the voice and style of this writing and give me a precise list of style rules I could give to an AI to replicate it. Be specific — not 'writes clearly' but 'sentences average 8-12 words', not 'uses metaphors' but 'introduces one central metaphor per piece and returns to it at the close'. Here is the writing: 'DVNs are the ISPs of crypto. In the 90s, everyone thought the internet's value was in websites. Real money was in the pipes. LayerZero built the pipes. Most people are still watching the wrong layer.'" },
      { id: "e2w4", title: "Voice correction drill", prompt: "Here is a piece of AI-generated writing that lacks voice: 'LayerZero's DVN architecture represents a significant advancement in cross-chain security methodology, offering enhanced flexibility compared to traditional shared security models. This innovative approach enables developers to customize their security parameters according to their specific use case requirements.' Rewrite it in this voice: minimalist, lowercase, short declarative sentences, no filler words, direct address, ends with a punchy implication. Do not change the substance — only the voice." },
      { id: "e3w4", title: "Voice stress test", prompt: "Write three versions of the same opening line for an article about the Zero chain institutional thesis. Version 1: how a generic crypto newsletter would write it. Version 2: how a Bloomberg terminal analyst would write it. Version 3: how The L0 Guy would write it — minimalist, lowercase, leads with the implication not the setup. Then tell me exactly what makes Version 3 different at the sentence level." },
    ]
  },
  {
    id: 5, phase: "leverage",
    title: "Workflow Mapping",
    subtitle: "See the system before you build it",
    concept: "Before you automate anything, you have to understand what you're automating. Workflow mapping is making your process visible. What actually happens between 'idea' and 'published'? Where do you slow down? Where do you make repeated decisions that follow the same logic every time?",
    layers: ["Document every stage from trigger to output — be brutally granular", "Label each stage: Decision (requires judgment), Execution (follows rules), Research (information gathering)", "Execution stages are automation candidates", "Decision stages are where you stay in the loop"],
    standard: "By Friday: a visual map of your two most important workflows with every stage labeled D, E, or R.",
    exercises: [
      { id: "e1w5", title: "Content workflow audit", prompt: "I'm going to describe my content creation process and I need you to map it as a workflow. Identify every stage, label it D (Decision), E (Execution), or R (Research), and tell me which stages are automation candidates and which require my judgment. My process: I see something interesting → think about whether it's worth writing about → research the topic → decide the angle → outline the piece → write a draft → edit for voice → publish. Map this in detail, ask me clarifying questions about any stage that's ambiguous." },
      { id: "e2w5", title: "Bottleneck finder", prompt: "Here are the stages where I personally slow down when creating content: 1) deciding whether an idea is worth the full article treatment, 2) finding the right opening hook, 3) making sure my technical claims are accurate before publishing. For each bottleneck, tell me: is this a Decision, Execution, or Research stage? Can AI help with it? If yes, exactly how — give me a specific prompt I could use right now for each one." },
      { id: "e3w5", title: "Leverage calculation", prompt: "I spend roughly: 30 min on ideation, 90 min on research, 45 min on outlining, 2 hours on drafting, 45 min on editing, 15 min on publishing. Total: ~5.5 hours per article. Map which stages AI could compress and by how much (be realistic, not optimistic). Calculate my new total time. Then tell me what I'd do with the hours I reclaim — what higher-order work becomes possible?" },
    ]
  },
  {
    id: 6, phase: "leverage",
    title: "Chained Prompting",
    subtitle: "Multi-stage AI pipelines",
    concept: "A single prompt is a single instrument. A chain of prompts is an orchestra. Chained prompting is designing sequences where the output of one prompt becomes the structured input of the next. Each stage has a clear responsibility. The system moves the work forward without you touching it between stages.",
    layers: ["Stage 1 — Research: surface evidence, arguments, data on the topic", "Stage 2 — Synthesis: identify the 3 most important insights from Stage 1", "Stage 3 — Structure: generate a narrative outline using your framework", "Stage 4 — Draft: write using the outline, your voice prompt, your context document", "Stage 5 — Edit: evaluate the draft against your checklist, return improvements"],
    standard: "By Friday: a documented 5-stage pipeline producing publication-ready drafts in under 90 minutes.",
    exercises: [
      { id: "e1w6", title: "Pipeline stage 1-2", prompt: "This is Stage 1 of my content pipeline. Research and synthesize: What are the three most important things an intelligent non-technical reader needs to understand about Zero chain's institutional partnerships (DTCC, ICE, Citadel)? Focus on what's non-obvious, what most coverage misses, and what the strategic implications are — not just the facts. Return as three clearly labeled insights, each 2-3 sentences, with a key implication for each." },
      { id: "e2w6", title: "Pipeline stage 3-4", prompt: "This is Stage 3 of my content pipeline. I have these three insights about Zero chain's institutional thesis: [paste Stage 1-2 output here]. Generate a narrative outline for a 600-word article using this structure: opening hook (one punchy implication), evidence section (the facts that prove it), metaphor section (one analogy that makes the invisible visible), rhythm section (three short punchy sentences that build to the main claim), aphorism close (one line people will save). Then in Stage 4, write the full draft using this outline." },
      { id: "e3w6", title: "Pipeline stage 5", prompt: "This is Stage 5 of my content pipeline — the editorial pass. Evaluate this draft against the EMRA framework: Evidence (are claims specific and named?), Metaphor (is there one strong analogy that makes the invisible visible?), Rhythm (do sentence lengths vary? are there punchy short sentences?), Aphorism (does it end with something people will save and share?). Score each dimension 1-10. Return a revised version that improves the two lowest-scoring dimensions without changing the substance. [paste your draft]" },
    ]
  },
  {
    id: 7, phase: "leverage",
    title: "Parallel Processing",
    subtitle: "Working multiple fronts simultaneously",
    concept: "The executive advantage AI creates is not sequential speed — it's parallel capacity. A single human can only do one thing at a time. An orchestrator with well-designed systems can run multiple workstreams simultaneously: one session drafting while another researches while another synthesizes.",
    layers: ["Identify 3-5 distinct deliverables you could be working on this week", "For each, define the next AI-executable stage", "Batch-launch all stages in parallel — open multiple sessions, feed context, let them run", "Return to each as reviewer, not producer — evaluate, direct, redirect"],
    standard: "By Friday: a full week's work completed using parallel AI tracks, with hours of single-stream execution replaced.",
    exercises: [
      { id: "e1w7", title: "Parallel track setup", prompt: "I have three content pieces in progress this week: 1) a long-form article on Zero chain architecture, 2) a carousel on institutional partners, 3) a short clip script on the invisible war. For each piece, define: the single next AI-executable stage, the exact prompt to launch that stage, and what decision I need to make when I review the output. Give me three launch-ready prompts I can open in three separate sessions right now." },
      { id: "e2w7", title: "Context switching protocol", prompt: "Design a context-switching protocol for managing three active AI content sessions simultaneously. I need to be able to pause one session, switch to another, and return without losing quality. Include: how to save session state in a note at the end of each session, how to re-activate a session efficiently, and how to know when a session needs my judgment vs. when I can let it run. Make this a practical system I can use today." },
      { id: "e3w7", title: "Week output audit", prompt: "At the end of this week I produced: [list what you actually shipped]. Map each deliverable to the AI stages that contributed to it. Calculate: total hours spent. Estimated hours without AI assistance. The delta. What did I do with the reclaimed time? What quality tradeoffs, if any, did I make? What would I change about the parallel workflow next week?" },
    ]
  },
  {
    id: 8, phase: "leverage",
    title: "Agentic Tools",
    subtitle: "When AI executes, not just responds",
    concept: "Conversational AI waits for you to type. Agentic AI acts. Agentic systems can take a goal and execute a sequence of steps without requiring a prompt at every stage. This is the frontier — not fully stable, but real enough to start building with.",
    layers: ["Conversational: you ask, it answers — high control, low autonomy", "Agentic: you define the goal, it executes — lower control, high autonomy", "Right tool depends on the task — agentic is not always better", "Current entry points: Claude Projects, custom GPT actions, Perplexity Deep Research, Make/Zapier"],
    standard: "By Friday: one functioning agentic workflow in production that executes without your direct involvement at every step.",
    exercises: [
      { id: "e1w8", title: "Agentic candidate audit", prompt: "Review my content workflow and identify the single best candidate for an agentic workflow — something I do repeatedly, that follows consistent logic, with a clear success condition I can define in advance. My workflow involves: daily research on LayerZero/Zero chain, weekly article production, thread ideation, and engagement monitoring. For the best candidate: define the goal clearly, define what 'done' looks like, list the steps the agent would take, and tell me which tool (Claude Projects, Perplexity, Make, Zapier) is best suited for it." },
      { id: "e2w8", title: "Failure mode analysis", prompt: "I'm building an agentic workflow to monitor LayerZero ecosystem news daily and surface the 3 most strategically significant developments with brief analysis. Before I build it: what are the five most likely ways this workflow could fail or produce bad output? For each failure mode, tell me what oversight mechanism I need to build in. This exercise is about building safe agentic systems, not just fast ones." },
      { id: "e3w8", title: "First agent build", prompt: "Help me build my first agentic workflow using Claude Projects. I want a system that: takes a LayerZero-related topic → researches it across multiple angles → identifies the non-obvious insight → produces a structured brief I can use as Stage 1 of my content pipeline. Write the complete system prompt for the Claude Project, the activation prompt I use to start each session, and the output format the agent should always return. Make it production-ready." },
    ]
  },
  {
    id: 9, phase: "mastery",
    title: "System Design",
    subtitle: "Building for reuse, not just completion",
    concept: "A doer completes tasks. A conductor builds systems that complete tasks. The difference is what remains after the work is done. A system can be reused, refined, handed off. A completed task just sits there.",
    layers: ["Prompt library: saved, versioned prompts organized by task type", "Context documents: role-specific, topic-specific background packages", "Output templates: structures your finished deliverables consistently follow", "Evaluation criteria: your quality standards — written down, not improvised"],
    standard: "By Friday: your entire AI workflow lives in a documented system someone else could run and produce work at your quality bar.",
    exercises: [
      { id: "e1w9", title: "Prompt library audit", prompt: "I want to build a formal prompt library. Help me design the taxonomy. My main content types are: long-form articles, threads, clip scripts, carousels, and strategic analyses. For each content type, what are the 3 prompts I should always have saved — the ones I'd reach for every single time? Give me the category names, a brief description of what each prompt does, and one example prompt for the 'article: opening hook' category so I understand the level of specificity required." },
      { id: "e2w9", title: "System stress test", prompt: "Here is my content system as it currently exists: [describe your current process, tools, and prompts]. Act as a new team member who has never worked with me. Using only what I've described, could you produce a piece of content that meets my quality standard? Where does the system break down — what's in my head that isn't documented? What's ambiguous? What's missing entirely? Return a gap analysis and the three highest-priority things to document." },
      { id: "e3w9", title: "Feedback loop design", prompt: "Design a quality monitoring system for my content operation. I need to know when my AI-assisted outputs are degrading in quality before they ship. Specifically: what are the 5 measurable signals that a piece doesn't meet my standard? How do I check for each one quickly (under 5 minutes per piece)? Build this as a pre-publish checklist I can run on every piece, with pass/fail criteria for each signal." },
    ]
  },
  {
    id: 10, phase: "mastery",
    title: "Judgment Under Uncertainty",
    subtitle: "When AI gets it wrong",
    concept: "The most dangerous AI failure is the one that looks right. AI systems are confident by default — they produce fluent, plausible, well-structured outputs that can contain fundamental errors. The conductor's job is to catch it before it ships.",
    layers: ["Steel-manning your own output: what's the strongest case against this conclusion?", "Red-teaming: prompt the model to argue the opposite of what it just produced", "Domain-expert standard: would someone with 10 years here accept this?", "Second-order check: what decisions would someone make based on this? Are those decisions sound?"],
    standard: "By Friday: a 10-minute pre-publish checklist for evaluating AI output at domain-expert level.",
    exercises: [
      { id: "e1w10", title: "Plausible-wrong exercise", prompt: "I want to train my ability to detect confident-sounding AI errors. Write me a 150-word analysis of LayerZero's competitive moat that sounds authoritative and well-argued but contains 3 subtle factual or logical errors — errors that a casual reader would miss but a domain expert would catch. Do not tell me what the errors are. I will try to identify them." },
      { id: "e2w10", title: "Structured skepticism", prompt: "Here is an analysis I'm about to publish: [paste your draft]. Apply structured skepticism in four passes: Pass 1 — factual: flag any claim that could be wrong or needs verification. Pass 2 — logical: identify any non-sequiturs, unsupported leaps, or circular reasoning. Pass 3 — coverage: what has this analysis missed that a thorough treatment would include? Pass 4 — second-order: if someone made decisions based on this analysis, what decisions could go badly wrong? Return a verdict: ship as-is, ship with minor edits, or rebuild." },
      { id: "e3w10", title: "Build the detector", prompt: "Based on the errors I've found in AI-generated content this week, help me build a personal error taxonomy. What are the specific types of errors that AI makes most often in crypto infrastructure analysis? Give me 5 error categories with: the error pattern, an example of how it shows up in text, and the one question I can ask myself to catch it quickly. This becomes my personal error-detection system." },
    ]
  },
  {
    id: 11, phase: "mastery",
    title: "Strategic Synthesis",
    subtitle: "Using AI to see what others can't",
    concept: "The invisible war is only visible to people who go deep enough. AI doesn't automatically give you that depth — but used correctly, it compresses the research time required to reach depth. You can see what others miss, faster.",
    layers: ["Broad sweep — surface everything relevant on a topic across sources", "Pattern detection — prompt explicitly for patterns, tensions, contradictions", "Second-order inference — what do these patterns imply? What must be true for this thesis to hold?", "Counter-signal search — actively look for evidence against your emerging conclusion", "Conviction formation — state your conclusion and confidence level before publishing"],
    standard: "By Friday: one published piece of strategic analysis that demonstrates synthesis depth — the kind readers stop and save.",
    exercises: [
      { id: "e1w11", title: "Pattern detection", prompt: "I'm researching the strategic dynamics around Zero chain's launch. Here are five data points: 1) DTCC partnership announced, 2) Citadel Securities integration in development, 3) Tether already using L0 OFT, 4) ARK Invest updated crypto thesis, 5) Google Cloud running DVNs. Apply pattern detection: what is the single underlying pattern that connects all five? What does that pattern imply about what's happening that most coverage is missing? What would have to be true for this pattern to NOT be significant?" },
      { id: "e2w11", title: "Counter-signal search", prompt: "I have a thesis: Zero chain will become the dominant settlement layer for tokenized real-world assets within 3 years because institutional partners have committed at the infrastructure level. Now help me find the strongest evidence against this thesis. What are the three most credible bear cases? For each: what evidence supports it, how would I know if it's materializing, and does it invalidate my thesis or just modify it? I want the strongest version of the counter-argument, not a strawman." },
      { id: "e3w11", title: "The non-obvious insight", prompt: "I'm writing a piece about Zero chain's institutional thesis that I want to contain something readers genuinely haven't seen before — not a summary of known facts but a non-obvious inference. Here are the known facts: [list what you know]. Using the synthesis stack — broad sweep, pattern detection, second-order inference — what is the single most non-obvious conclusion that follows from these facts? Show your reasoning chain. I want to see how you got there, not just the conclusion." },
    ]
  },
  {
    id: 12, phase: "mastery",
    title: "The Conductor's Operating System",
    subtitle: "Designing how you work for the next year",
    concept: "The conductor's edge is not the number of tools they have — it's the clarity of their operating model. What they work on. How decisions get made. Where AI handles execution and where they stay in the loop. The final week is about designing the system you'll run for the next 12 months.",
    layers: ["Mission clarity: what are you actually trying to accomplish? What does 12-month success look like?", "Decision filter: what requires your judgment? What should never reach your desk?", "Leverage map: which tools and workflows produce 80% of your value? Invest there, cut the rest.", "Feedback loops: how do you know when your systems are degrading?"],
    standard: "By Friday: a one-page operating document that defines how you work, what you work on, and how AI fits in.",
    exercises: [
      { id: "e1w12", title: "Operating model draft", prompt: "Help me write a one-page personal operating document. I'll give you the inputs, you structure it. My mission: become the definitive voice on LayerZero and Zero chain infrastructure and secure a role at LayerZero in technical communications. My non-negotiables: depth over speed, brand integrity over short-term revenue, every piece functions as a job application. My constraints: 2-3 pieces per week, no team. Write the operating document with four sections: Mission, Decision Filter (what I work on vs. decline), Leverage Map (which systems produce the most value), and Feedback Loops (how I know when quality is slipping)." },
      { id: "e2w12", title: "Tool stack audit", prompt: "Here is every AI tool I currently use: [list your tools]. For each tool, tell me: what percentage of my output does it contribute to, could I replace it with something else in my stack, and what would I lose if I cut it today? Apply the 80/20 rule ruthlessly — what is the minimum viable AI stack that produces 80% of my current output? What should I cut? What should I invest more deeply in?" },
      { id: "e3w12", title: "Next 90 days plan", prompt: "Based on everything in this masterclass — the skills I've built, the systems I've designed, the operating model I've documented — what is the single highest-leverage thing I could build or improve in the next 90 days that would compound everything else? I'm trying to secure a role at LayerZero in technical communications. My content portfolio is my job application. Zero chain launches in approximately 4 months. Given these constraints, what's the one move that changes the most?" },
    ]
  },
];

// ─── STYLES ──────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;0,900;1,500;1,700&family=IBM+Plex+Mono:wght@300;400;500;600&family=IBM+Plex+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${T.bg}; color: ${T.text}; font-family: 'IBM Plex Sans', sans-serif; -webkit-font-smoothing: antialiased; overflow-x: hidden; }
  ::-webkit-scrollbar { width: 3px; } ::-webkit-scrollbar-track { background: ${T.bg}; } ::-webkit-scrollbar-thumb { background: ${T.dim}; }

  /* ── APP SHELL ── */
  .app { display: grid; grid-template-columns: 280px 1fr; min-height: 100vh; }

  /* ── SIDEBAR ── */
  .sidebar {
    background: ${T.s1};
    border-right: 1px solid ${T.border};
    display: flex; flex-direction: column;
    position: sticky; top: 0; height: 100vh;
    overflow-y: auto;
  }
  .sidebar-head {
    padding: 28px 24px 20px;
    border-bottom: 1px solid ${T.border};
  }
  .sidebar-eyebrow { font-family: 'IBM Plex Mono', monospace; font-size: 9px; letter-spacing: 0.25em; text-transform: uppercase; color: ${T.blue}; margin-bottom: 8px; }
  .sidebar-title { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700; color: ${T.white}; line-height: 1.2; margin-bottom: 4px; }
  .sidebar-sub { font-size: 11px; color: ${T.mid}; }

  .progress-wrap { padding: 16px 24px; border-bottom: 1px solid ${T.border}; }
  .progress-label { display: flex; justify-content: space-between; font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: ${T.mid}; margin-bottom: 8px; }
  .progress-track { height: 2px; background: ${T.border}; border-radius: 1px; }
  .progress-fill { height: 100%; border-radius: 1px; background: ${T.blue}; transition: width 0.4s ease; }

  .phase-section { padding: 12px 0; }
  .phase-label {
    display: flex; align-items: center; gap: 8px;
    padding: 8px 24px; font-family: 'IBM Plex Mono', monospace;
    font-size: 9px; letter-spacing: 0.18em; text-transform: uppercase;
    color: ${T.mid}; margin-bottom: 2px;
  }
  .phase-dot { width: 6px; height: 6px; border-radius: 50%; }

  .week-item {
    display: flex; align-items: center; gap: 10px;
    padding: 9px 24px; cursor: pointer;
    transition: background 0.12s; position: relative;
  }
  .week-item:hover { background: rgba(255,255,255,0.03); }
  .week-item.active { background: rgba(26,86,255,0.08); }
  .week-item.active::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 2px; background: ${T.blue}; }
  .week-check {
    width: 18px; height: 18px; border-radius: 50%;
    border: 1px solid ${T.dim}; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center;
    font-size: 9px; transition: all 0.2s;
  }
  .week-check.done { background: ${T.green}; border-color: ${T.green}; color: #000; }
  .week-num { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: ${T.dim}; min-width: 24px; }
  .week-name { font-size: 12px; color: ${T.mid}; line-height: 1.3; flex: 1; }
  .week-item.active .week-name { color: ${T.text}; }

  /* ── MAIN ── */
  .main { flex: 1; overflow-y: auto; }

  /* ── DASHBOARD ── */
  .dashboard { padding: 48px 48px 80px; }
  .dash-hero { margin-bottom: 48px; }
  .dash-eyebrow { font-family: 'IBM Plex Mono', monospace; font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: ${T.blue}; margin-bottom: 12px; }
  .dash-title { font-family: 'Playfair Display', serif; font-size: 52px; font-weight: 900; color: ${T.white}; line-height: 1.0; letter-spacing: -0.02em; margin-bottom: 8px; }
  .dash-title em { color: ${T.blue}; font-style: italic; }
  .dash-sub { font-size: 14px; color: ${T.mid}; max-width: 500px; line-height: 1.7; border-left: 2px solid ${T.blue}; padding-left: 16px; margin-top: 16px; }

  .dash-phases { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: ${T.border}; border: 1px solid ${T.border}; margin-bottom: 32px; }
  .phase-card { background: ${T.s1}; padding: 24px 24px 20px; cursor: pointer; transition: background 0.15s; }
  .phase-card:hover { background: ${T.s2}; }
  .pc-num { font-family: 'IBM Plex Mono', monospace; font-size: 11px; letter-spacing: 0.15em; margin-bottom: 10px; }
  .pc-title { font-family: 'Playfair Display', serif; font-size: 22px; font-weight: 700; color: ${T.white}; margin-bottom: 6px; }
  .pc-desc { font-size: 11px; color: ${T.mid}; line-height: 1.6; margin-bottom: 14px; }
  .pc-progress { display: flex; align-items: center; gap: 8px; }
  .pc-bar-track { flex: 1; height: 2px; background: ${T.border}; border-radius: 1px; }
  .pc-bar-fill { height: 100%; border-radius: 1px; transition: width 0.5s ease; }
  .pc-pct { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: ${T.mid}; }

  .dash-aphorism { padding: 28px 32px; background: ${T.s1}; border: 1px solid ${T.border}; border-left: 3px solid ${T.blue}; }
  .da-quote { font-family: 'Playfair Display', serif; font-size: 20px; font-style: italic; color: ${T.white}; line-height: 1.5; margin-bottom: 8px; }
  .da-attr { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: ${T.mid}; letter-spacing: 0.1em; }

  /* ── WEEK VIEW ── */
  .week-view { padding: 40px 48px 80px; max-width: 820px; }
  .wv-phase { font-family: 'IBM Plex Mono', monospace; font-size: 9px; letter-spacing: 0.2em; text-transform: uppercase; margin-bottom: 6px; }
  .wv-num { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: ${T.mid}; margin-bottom: 8px; }
  .wv-title { font-family: 'Playfair Display', serif; font-size: 40px; font-weight: 900; color: ${T.white}; line-height: 1.05; letter-spacing: -0.02em; margin-bottom: 4px; }
  .wv-subtitle { font-size: 14px; color: ${T.mid}; margin-bottom: 28px; }

  .wv-concept { background: ${T.s1}; border: 1px solid ${T.border}; padding: 24px 28px; margin-bottom: 24px; }
  .wv-concept p { font-size: 13px; line-height: 1.85; color: ${T.text}; }

  .wv-section-title { font-family: 'IBM Plex Mono', monospace; font-size: 10px; letter-spacing: 0.18em; text-transform: uppercase; color: ${T.mid}; margin-bottom: 12px; display: flex; align-items: center; gap: 8px; }
  .wv-section-title::after { content: ''; flex: 1; height: 1px; background: ${T.border}; }

  .layers-list { margin-bottom: 24px; display: flex; flex-direction: column; gap: 8px; }
  .layer-item { display: flex; gap: 12px; align-items: start; padding: 10px 14px; background: ${T.s1}; border: 1px solid ${T.border}; }
  .layer-arrow { font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: ${T.blue}; flex-shrink: 0; margin-top: 1px; }
  .layer-text { font-size: 12px; color: ${T.text}; line-height: 1.6; }

  .standard-block { background: ${T.s2}; border: 1px solid ${T.border}; border-left: 2px solid ${T.green}; padding: 16px 20px; margin-bottom: 28px; }
  .std-label { font-family: 'IBM Plex Mono', monospace; font-size: 9px; letter-spacing: 0.2em; color: ${T.green}; margin-bottom: 6px; }
  .std-text { font-size: 12px; color: ${T.text}; line-height: 1.6; }

  /* ── EXERCISES ── */
  .exercises { display: flex; flex-direction: column; gap: 12px; margin-bottom: 32px; }
  .exercise-card { border: 1px solid ${T.border}; background: ${T.s1}; overflow: hidden; }
  .ex-header { display: flex; align-items: center; justify-content: space-between; padding: 14px 18px; cursor: pointer; transition: background 0.12s; }
  .ex-header:hover { background: rgba(255,255,255,0.02); }
  .ex-left { display: flex; align-items: center; gap: 12px; }
  .ex-num { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: ${T.blue}; }
  .ex-title { font-size: 13px; color: ${T.text}; font-weight: 500; }
  .ex-toggle { font-size: 16px; color: ${T.mid}; transition: transform 0.2s; }
  .ex-toggle.open { transform: rotate(45deg); }

  .ex-body { padding: 0 18px 16px; display: none; }
  .ex-body.open { display: block; }

  .ex-prompt-label { font-family: 'IBM Plex Mono', monospace; font-size: 9px; letter-spacing: 0.18em; color: ${T.mid}; text-transform: uppercase; margin-bottom: 8px; margin-top: 12px; }
  .ex-prompt-text { font-size: 12px; color: ${T.mid}; line-height: 1.75; background: ${T.bg}; border: 1px solid ${T.border}; padding: 14px 16px; font-family: 'IBM Plex Mono', monospace; margin-bottom: 14px; white-space: pre-wrap; word-break: break-word; }

  .run-btn { display: flex; align-items: center; gap: 8px; background: ${T.blue}; color: #fff; border: none; padding: 10px 20px; font-family: 'IBM Plex Mono', monospace; font-size: 11px; letter-spacing: 0.08em; cursor: pointer; transition: all 0.2s; text-transform: uppercase; }
  .run-btn:hover:not(:disabled) { background: #2B6BFF; }
  .run-btn:disabled { opacity: 0.5; cursor: not-allowed; }
  .run-btn .spinner { width: 12px; height: 12px; border: 2px solid rgba(255,255,255,0.3); border-top-color: #fff; border-radius: 50%; animation: spin 0.7s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }

  .ai-response { margin-top: 14px; background: ${T.bg}; border: 1px solid ${T.border}; border-left: 2px solid ${T.blue}; padding: 16px 18px; }
  .air-label { font-family: 'IBM Plex Mono', monospace; font-size: 9px; letter-spacing: 0.2em; color: ${T.blue}; text-transform: uppercase; margin-bottom: 10px; }
  .air-text { font-size: 12px; color: ${T.text}; line-height: 1.85; white-space: pre-wrap; }

  .stream-cursor::after { content: '▊'; color: ${T.blue}; animation: blink 0.8s step-end infinite; }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

  @keyframes certPulse { 0%,100%{background:${T.greenDim}} 50%{background:${T.green};color:#000} }

  /* ── COMPLETE BUTTON ── */
  .complete-section { margin-top: 28px; padding-top: 24px; border-top: 1px solid ${T.border}; display: flex; align-items: center; gap: 16px; }
  .complete-btn { display: flex; align-items: center; gap: 8px; border: 1px solid; padding: 12px 24px; font-family: 'IBM Plex Mono', monospace; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; cursor: pointer; transition: all 0.2s; }
  .complete-btn.mark { background: transparent; color: ${T.green}; border-color: ${T.green}; }
  .complete-btn.mark:hover { background: ${T.greenDim}; }
  .complete-btn.done { background: ${T.greenDim}; color: ${T.green}; border-color: ${T.green}; }
  .complete-hint { font-size: 11px; color: ${T.dim}; }

  .nav-btns { display: flex; gap: 10px; margin-top: 12px; }
  .nav-btn { background: transparent; color: ${T.mid}; border: 1px solid ${T.border}; padding: 10px 20px; font-family: 'IBM Plex Mono', monospace; font-size: 11px; letter-spacing: 0.08em; cursor: pointer; transition: all 0.15s; text-transform: uppercase; }
  .nav-btn:hover { border-color: ${T.borderHi}; color: ${T.text}; }
  .nav-btn:disabled { opacity: 0.3; cursor: not-allowed; }

  /* ── RESPONSIVE ── */
  @media (max-width: 768px) {
    .app { grid-template-columns: 1fr; }
    .sidebar { position: relative; height: auto; }
    .dashboard, .week-view { padding: 24px 20px 60px; }
    .dash-title { font-size: 36px; }
    .dash-phases { grid-template-columns: 1fr; }
    .wv-title { font-size: 28px; }
  }
`;

// ─── CERTIFICATE GENERATOR ───────────────────────────────────────────────────
function generateCertificate(completed, totalWeeks) {
  const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@300;400&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #080A0F; display: flex; align-items: center; justify-content: center; min-height: 100vh; font-family: 'IBM Plex Sans', sans-serif; }
  .cert { width: 900px; min-height: 600px; background: #0C0F18; border: 1px solid #1C2438; position: relative; padding: 64px 72px; display: flex; flex-direction: column; align-items: center; text-align: center; }
  .cert-corner { position: absolute; width: 40px; height: 40px; border-color: #1A56FF; border-style: solid; border-width: 0; }
  .tl { top: 20px; left: 20px; border-top-width: 2px; border-left-width: 2px; }
  .tr { top: 20px; right: 20px; border-top-width: 2px; border-right-width: 2px; }
  .bl { bottom: 20px; left: 20px; border-bottom-width: 2px; border-left-width: 2px; }
  .br { bottom: 20px; right: 20px; border-bottom-width: 2px; border-right-width: 2px; }
  .eyebrow { font-family: 'IBM Plex Mono', monospace; font-size: 10px; letter-spacing: 0.28em; text-transform: uppercase; color: #1A56FF; margin-bottom: 20px; }
  .cert-title { font-family: 'Playfair Display', serif; font-size: 48px; font-weight: 900; color: #F2F7FF; line-height: 1.05; letter-spacing: -0.02em; margin-bottom: 6px; }
  .cert-title em { color: #1A56FF; font-style: italic; }
  .divider { width: 60px; height: 1px; background: #1C2438; margin: 24px auto; }
  .cert-sub { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: #6E8299; letter-spacing: 0.1em; margin-bottom: 32px; }
  .recipient-label { font-size: 11px; color: #6E8299; letter-spacing: 0.15em; text-transform: uppercase; font-family: 'IBM Plex Mono', monospace; margin-bottom: 8px; }
  .recipient-name { font-family: 'Playfair Display', serif; font-size: 36px; font-weight: 700; font-style: italic; color: #F2F7FF; margin-bottom: 28px; }
  .cert-body { font-size: 13px; color: #8A9BB5; line-height: 1.8; max-width: 560px; margin-bottom: 32px; }
  .cert-body strong { color: #E0E8F2; }
  .skills-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; width: 100%; margin-bottom: 36px; }
  .skill { background: #10141F; border: 1px solid #1C2438; padding: 10px 12px; font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #6E8299; letter-spacing: 0.08em; }
  .cert-footer { display: flex; justify-content: space-between; width: 100%; border-top: 1px solid #1C2438; padding-top: 20px; }
  .footer-block { display: flex; flex-direction: column; gap: 4px; }
  .footer-label { font-family: 'IBM Plex Mono', monospace; font-size: 9px; color: #344055; letter-spacing: 0.15em; text-transform: uppercase; }
  .footer-value { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: #6E8299; }
  .footer-value.blue { color: #1A56FF; }
  .cert-seal { width: 64px; height: 64px; border: 2px solid #1A56FF; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-direction: column; gap: 2px; }
  .seal-text { font-family: 'IBM Plex Mono', monospace; font-size: 7px; color: #1A56FF; letter-spacing: 0.1em; }
</style>
</head>
<body>
<div class="cert">
  <div class="cert-corner tl"></div>
  <div class="cert-corner tr"></div>
  <div class="cert-corner bl"></div>
  <div class="cert-corner br"></div>
  <div class="eyebrow">Certificate of Completion</div>
  <div class="cert-title">From Doer<br />to <em>Conductor.</em></div>
  <div class="divider"></div>
  <div class="cert-sub">AI Masterclass — 12 Weeks · 3 Phases · 36 Exercises</div>
  <div class="recipient-label">Awarded to</div>
  <div class="recipient-name">Dami — The L0 Guy</div>
  <div class="cert-body">
    Has completed all <strong>12 weeks</strong> of the AI Conductor Masterclass, demonstrating mastery across
    <strong>Foundation</strong> (precision prompting, context engineering, critical evaluation, voice preservation),
    <strong>Leverage</strong> (workflow mapping, chained pipelines, parallel processing, agentic tools), and
    <strong>Mastery</strong> (system design, judgment under uncertainty, strategic synthesis, operating model).
  </div>
  <div class="skills-grid">
    <div class="skill">Four-Layer Prompting</div>
    <div class="skill">Context Engineering</div>
    <div class="skill">Critical Evaluation</div>
    <div class="skill">Voice Preservation</div>
    <div class="skill">Workflow Mapping</div>
    <div class="skill">Chained Pipelines</div>
    <div class="skill">Parallel Processing</div>
    <div class="skill">Agentic Tools</div>
    <div class="skill">System Design</div>
    <div class="skill">Structured Skepticism</div>
    <div class="skill">Strategic Synthesis</div>
    <div class="skill">Operating Model</div>
  </div>
  <div class="cert-footer">
    <div class="footer-block">
      <div class="footer-label">Date Issued</div>
      <div class="footer-value">${date}</div>
    </div>
    <div class="cert-seal">
      <div class="seal-text">L0</div>
      <div class="seal-text">GUY</div>
    </div>
    <div class="footer-block" style="text-align:right">
      <div class="footer-label">Weeks Completed</div>
      <div class="footer-value blue">${completed.length} / ${totalWeeks}</div>
    </div>
  </div>
</div>
</body>
</html>`;
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'L0_Guy_Conductor_Certificate.html';
  a.click();
  URL.revokeObjectURL(url);
}

// ─── COMPONENT ───────────────────────────────────────────────────────────────
export default function Masterclass() {
  const [activeWeek, setActiveWeek] = useState(null);
  const [completed, setCompleted] = useState(() => {
    try { return JSON.parse(localStorage.getItem('mc_completed') || '[]'); } catch { return []; }
  });
  const [aiResponses, setAiResponses] = useState({});
  const [loading, setLoading] = useState({});
  const [openExercises, setOpenExercises] = useState({});
  const [certFlash, setCertFlash] = useState(false);

  function saveCompleted(arr) {
    setCompleted(arr);
    localStorage.setItem('mc_completed', JSON.stringify(arr));
  }

  // A week is unlocked if it's week 1, or the previous week is completed
  function isUnlocked(weekId) {
    if (weekId === 1) return true;
    return completed.includes(weekId - 1);
  }

  function isCompleted(weekId) { return completed.includes(weekId); }

  function markComplete(weekId) {
    if (!completed.includes(weekId)) {
      const arr = [...completed, weekId];
      saveCompleted(arr);
      // If all 12 done, flash cert button
      if (arr.length === WEEKS.length) setCertFlash(true);
    }
  }

  function markIncomplete(weekId) {
    // Also strip all later weeks to preserve sequential integrity
    const arr = completed.filter(x => x < weekId);
    saveCompleted(arr);
    setCertFlash(false);
  }

  async function runExercise(exerciseId, prompt) {
    setLoading(l => ({ ...l, [exerciseId]: true }));
    setAiResponses(r => ({ ...r, [exerciseId]: '' }));
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: "You are a senior content strategist and AI fluency coach working with 'The L0 Guy' — a crypto infrastructure thinker building authority on LayerZero and Zero chain. Your audience is Dami, an intermediate-level practitioner building toward a role at LayerZero. Be direct, specific, and actionable. Match the voice: minimalist, no filler, punchy where it matters. Return practical output the user can act on immediately, not theory.",
          messages: [{ role: "user", content: prompt }]
        })
      });
      const data = await res.json();
      const text = data.content?.[0]?.text || "No response returned.";
      let i = 0;
      const step = () => {
        i += 4;
        setAiResponses(r => ({ ...r, [exerciseId]: text.slice(0, i) }));
        if (i < text.length) setTimeout(step, 12);
        else setLoading(l => ({ ...l, [exerciseId]: false }));
      };
      step();
    } catch {
      setAiResponses(r => ({ ...r, [exerciseId]: "Exercise failed. Check your connection and try again." }));
      setLoading(l => ({ ...l, [exerciseId]: false }));
    }
  }

  function toggleExercise(id) {
    setOpenExercises(o => ({ ...o, [id]: !o[id] }));
  }

  const totalDone = completed.length;
  const totalWeeks = WEEKS.length;
  const pct = Math.round((totalDone / totalWeeks) * 100);
  const allDone = totalDone === totalWeeks;

  function phaseProgress(phase) {
    const wks = WEEKS.filter(w => w.phase === phase);
    const done = wks.filter(w => completed.includes(w.id)).length;
    return { done, total: wks.length, pct: Math.round((done / wks.length) * 100) };
  }

  // Navigate to a week only if unlocked
  function goToWeek(id) {
    if (isUnlocked(id)) setActiveWeek(id);
  }

  const currentWeek = activeWeek ? WEEKS.find(w => w.id === activeWeek) : null;
  const phaseColor = currentWeek ? PHASE_META[currentWeek.phase].color : T.blue;
  const weekUnlocked = currentWeek ? isUnlocked(currentWeek.id) : true;
  const weekDone = currentWeek ? isCompleted(currentWeek.id) : false;

  // Find next locked week for sidebar hint
  const nextUnlockable = WEEKS.find(w => !isUnlocked(w.id));

  return (
    <>
      <style>{css}</style>
      <div className="app">

        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sidebar-head">
            <div className="sidebar-eyebrow">AI Masterclass</div>
            <div className="sidebar-title">From Doer<br />to Conductor</div>
            <div className="sidebar-sub">12 weeks · 3 phases</div>
          </div>

          <div className="progress-wrap">
            <div className="progress-label">
              <span>Progress</span>
              <span style={{ color: allDone ? T.green : undefined }}>{totalDone}/{totalWeeks} weeks</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${pct}%`, background: allDone ? T.green : T.blue }} />
            </div>
          </div>

          {/* Overview link */}
          <div
            className={`week-item ${!activeWeek ? 'active' : ''}`}
            onClick={() => setActiveWeek(null)}
            style={{ padding: '12px 24px', borderBottom: `1px solid ${T.border}` }}
          >
            <div className="week-name" style={{ color: !activeWeek ? T.text : T.mid, fontSize: 12 }}>
              ← Overview
            </div>
          </div>

          {Object.entries(PHASE_META).map(([key, phase]) => (
            <div key={key} className="phase-section">
              <div className="phase-label">
                <div className="phase-dot" style={{ background: phase.color }} />
                {phase.num} — {phase.label}
              </div>
              {WEEKS.filter(w => w.phase === key).map(w => {
                const unlocked = isUnlocked(w.id);
                const done = isCompleted(w.id);
                return (
                  <div
                    key={w.id}
                    className={`week-item ${activeWeek === w.id ? 'active' : ''} ${!unlocked ? 'locked' : ''}`}
                    onClick={() => goToWeek(w.id)}
                    style={{ opacity: unlocked ? 1 : 0.35, cursor: unlocked ? 'pointer' : 'not-allowed' }}
                  >
                    <div className={`week-check ${done ? 'done' : ''}`} style={!unlocked ? { borderColor: T.dim } : {}}>
                      {done ? '✓' : unlocked ? '' : '🔒'}
                    </div>
                    <div className="week-num">{String(w.id).padStart(2, '0')}</div>
                    <div className="week-name" style={{ color: done ? T.green : unlocked ? (activeWeek === w.id ? T.text : T.mid) : T.dim }}>
                      {w.title}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}

          {/* Certificate button */}
          {allDone && (
            <div style={{ padding: '16px 24px', borderTop: `1px solid ${T.border}`, marginTop: 'auto' }}>
              <button
                onClick={() => generateCertificate(completed, totalWeeks)}
                style={{
                  width: '100%', background: certFlash ? T.green : T.greenDim,
                  border: `1px solid ${T.green}`, color: T.green,
                  padding: '11px 0', fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase',
                  cursor: 'pointer', transition: 'all 0.3s',
                  animation: certFlash ? 'certPulse 1s ease 3' : 'none'
                }}
              >
                ↓ Download Certificate
              </button>
            </div>
          )}
        </aside>

        {/* MAIN */}
        <main className="main">

          {/* DASHBOARD */}
          {!currentWeek && (
            <div className="dashboard">
              <div className="dash-hero">
                <div className="dash-eyebrow">Dami — The L0 Guy</div>
                <div className="dash-title">From Doer<br />to <em>Conductor.</em></div>
                <div className="dash-sub">
                  12 weeks. 3 phases. One irreversible upgrade. Complete each week to unlock the next — exercises run on live AI, progress tracks automatically, certificate downloads when you finish.
                </div>
              </div>

              {/* Progress summary */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: T.border, border: `1px solid ${T.border}`, marginBottom: 20 }}>
                {[
                  { label: 'Weeks Done', value: totalDone, color: T.blue },
                  { label: 'Remaining', value: totalWeeks - totalDone, color: T.mid },
                  { label: 'Complete', value: `${pct}%`, color: allDone ? T.green : T.blue },
                ].map((s, i) => (
                  <div key={i} style={{ background: T.s1, padding: '20px 24px' }}>
                    <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: T.mid, marginBottom: 8 }}>{s.label}</div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, fontWeight: 900, color: s.color, letterSpacing: '-0.03em' }}>{s.value}</div>
                  </div>
                ))}
              </div>

              <div className="dash-phases">
                {Object.entries(PHASE_META).map(([key, phase]) => {
                  const prog = phaseProgress(key);
                  const firstWeek = phase.weeks[0];
                  const unlocked = isUnlocked(firstWeek);
                  const descs = {
                    foundation: "Precision prompting, context engineering, critical evaluation, voice preservation.",
                    leverage: "Workflow mapping, chained pipelines, parallel workstreams, agentic tools.",
                    mastery: "System design, judgment under uncertainty, strategic synthesis, operating model."
                  };
                  return (
                    <div
                      key={key}
                      className="phase-card"
                      onClick={() => unlocked && goToWeek(firstWeek)}
                      style={{ opacity: unlocked ? 1 : 0.4, cursor: unlocked ? 'pointer' : 'not-allowed' }}
                    >
                      <div className="pc-num" style={{ color: phase.color }}>
                        Phase {phase.num} {!unlocked && '· Locked'}
                      </div>
                      <div className="pc-title">{phase.label}</div>
                      <div className="pc-desc">{descs[key]}</div>
                      <div className="pc-progress">
                        <div className="pc-bar-track">
                          <div className="pc-bar-fill" style={{ width: `${prog.pct}%`, background: phase.color }} />
                        </div>
                        <div className="pc-pct" style={{ color: phase.color }}>{prog.done}/{prog.total}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Next up prompt */}
              {!allDone && (
                <div style={{ background: T.s1, border: `1px solid ${T.border}`, borderLeft: `2px solid ${T.blue}`, padding: '16px 20px', marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
                  <div>
                    <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, letterSpacing: '0.2em', color: T.blue, textTransform: 'uppercase', marginBottom: 4 }}>
                      {totalDone === 0 ? 'Start here' : 'Up next'}
                    </div>
                    <div style={{ fontSize: 13, color: T.text }}>
                      Week {totalDone + 1} — {WEEKS[totalDone]?.title}
                    </div>
                  </div>
                  <button
                    onClick={() => goToWeek(totalDone + 1)}
                    style={{ background: T.blue, border: 'none', color: '#fff', padding: '10px 20px', fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer' }}
                  >
                    {totalDone === 0 ? 'Begin →' : 'Continue →'}
                  </button>
                </div>
              )}

              {allDone && (
                <div style={{ background: T.greenDim, border: `1px solid ${T.green}`, padding: '20px 24px', marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: T.green, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 4 }}>Complete</div>
                    <div style={{ fontSize: 13, color: T.text }}>All 12 weeks finished. You are the conductor.</div>
                  </div>
                  <button
                    onClick={() => generateCertificate(completed, totalWeeks)}
                    style={{ background: T.green, border: 'none', color: '#000', padding: '10px 20px', fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer', fontWeight: 600 }}
                  >
                    ↓ Certificate
                  </button>
                </div>
              )}

              <div className="dash-aphorism">
                <div className="da-quote">"Execution is no longer the scarce resource. Judgment is."</div>
                <div className="da-attr">— Arjun Arora, Head of Crypto, LayerZero</div>
              </div>
            </div>
          )}

          {/* WEEK VIEW */}
          {currentWeek && (
            <div className="week-view">
              <div className="wv-phase" style={{ color: phaseColor }}>
                Phase {PHASE_META[currentWeek.phase].num} — {PHASE_META[currentWeek.phase].label}
              </div>
              <div className="wv-num">Week {currentWeek.id} of 12</div>
              <div className="wv-title">{currentWeek.title}</div>
              <div className="wv-subtitle">{currentWeek.subtitle}</div>

              <div className="wv-concept">
                <p>{currentWeek.concept}</p>
              </div>

              <div className="wv-section-title">Core Framework</div>
              <div className="layers-list">
                {currentWeek.layers.map((l, i) => (
                  <div key={i} className="layer-item">
                    <div className="layer-arrow">→</div>
                    <div className="layer-text">{l}</div>
                  </div>
                ))}
              </div>

              <div className="standard-block">
                <div className="std-label">Week Standard</div>
                <div className="std-text">{currentWeek.standard}</div>
              </div>

              <div className="wv-section-title">Exercises</div>
              <div className="exercises">
                {currentWeek.exercises.map((ex, i) => {
                  const isOpen = openExercises[ex.id];
                  const isLoading = loading[ex.id];
                  const response = aiResponses[ex.id];
                  return (
                    <div key={ex.id} className="exercise-card">
                      <div className="ex-header" onClick={() => toggleExercise(ex.id)}>
                        <div className="ex-left">
                          <div className="ex-num" style={{ color: phaseColor }}>EX {String(i + 1).padStart(2, '0')}</div>
                          <div className="ex-title">{ex.title}</div>
                        </div>
                        <div className={`ex-toggle ${isOpen ? 'open' : ''}`}>+</div>
                      </div>
                      <div className={`ex-body ${isOpen ? 'open' : ''}`}>
                        <div className="ex-prompt-label">Prompt</div>
                        <div className="ex-prompt-text">{ex.prompt}</div>
                        <button
                          className="run-btn"
                          disabled={isLoading}
                          onClick={() => runExercise(ex.id, ex.prompt)}
                        >
                          {isLoading
                            ? <><div className="spinner" /> Running...</>
                            : '▶ Run Exercise'
                          }
                        </button>
                        {(response || isLoading) && (
                          <div className="ai-response">
                            <div className="air-label">Claude</div>
                            <div className={`air-text ${isLoading && !response ? 'stream-cursor' : ''}`}>
                              {response || ''}
                              {isLoading && response && <span className="stream-cursor" />}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Complete / locked section */}
              <div className="complete-section">
                {weekDone ? (
                  <>
                    <button
                      className="complete-btn done"
                      onClick={() => markIncomplete(currentWeek.id)}
                      title="Click to mark incomplete (will also unlock any completed weeks after this one)"
                    >
                      ✓ Week Complete
                    </button>
                    {currentWeek.id < 12 && (
                      <button
                        className="nav-btn"
                        onClick={() => goToWeek(currentWeek.id + 1)}
                        style={{ marginLeft: 0 }}
                      >
                        Next Week →
                      </button>
                    )}
                    {currentWeek.id === 12 && (
                      <button
                        onClick={() => generateCertificate(completed, totalWeeks)}
                        style={{ background: T.green, border: 'none', color: '#000', padding: '12px 24px', fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', fontWeight: 600 }}
                      >
                        ↓ Download Certificate
                      </button>
                    )}
                  </>
                ) : (
                  <>
                    <button
                      className="complete-btn mark"
                      onClick={() => markComplete(currentWeek.id)}
                    >
                      Mark Complete
                    </button>
                    <div className="complete-hint">
                      Completing this week unlocks Week {currentWeek.id + 1 <= 12 ? currentWeek.id + 1 : '—'}.
                    </div>
                  </>
                )}
              </div>

              <div className="nav-btns">
                <button
                  className="nav-btn"
                  disabled={currentWeek.id <= 1}
                  onClick={() => setActiveWeek(currentWeek.id - 1)}
                >← Prev</button>
                <button
                  className="nav-btn"
                  disabled={currentWeek.id >= 12 || !isUnlocked(currentWeek.id + 1)}
                  onClick={() => goToWeek(currentWeek.id + 1)}
                  title={!isUnlocked(currentWeek.id + 1) ? 'Complete this week to unlock the next' : ''}
                >
                  {isUnlocked(currentWeek.id + 1) ? 'Next →' : 'Next 🔒'}
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}
