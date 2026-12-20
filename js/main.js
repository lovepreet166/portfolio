/* Case study content, shared across all portfolio versions */
const CASES = {
  univo: {
    title: "AI Career Advisory & Digital Admissions",
    meta: "UNIVO Education · Product Management Intern · Jul 2026 to Present",
    tabs: {
      problem: {
        heading: "The Problem",
        body: `<p>Prospective students needed trustworthy career guidance before enrolling, while BSIL's admission journey spanned many systems, creating drop-off, integration gaps, and slow ops handoffs.</p>
        <ul>
          <li>Lead generation lacked value-first touchpoints beyond generic forms</li>
          <li>Career recommendations needed to be personalized yet grounded in program reality</li>
          <li>Admission flows touched OTP, CRM, payments, eligibility, refunds, financing, and LMS, with fragile handoffs</li>
        </ul>`
      },
      approach: {
        heading: "My Approach",
        body: `<p>I shaped product requirements for an AI career advisory experience and mapped the end-to-end admission journey across teams and vendors.</p>
        <ul>
          <li><strong>Career advisory PRD:</strong> Skill-gap analysis, roadmaps, and program recommendations designed for lead gen that leads with value</li>
          <li><strong>3-layer AI architecture:</strong> Rules Engine + Career Taxonomy + RAG/LLM with guardrails for reliable, explainable recommendations</li>
          <li><strong>Admission journey revamp:</strong> Documented 7+ integrations (Salesforce, Amizone, payments, eligibility, refunds, financing, LMS provisioning)</li>
          <li><strong>Funnel analytics:</strong> Weekly/monthly and page-level views across 5+ program funnels to trace metric shifts and root causes</li>
        </ul>`
      },
      impact: {
        heading: "Impact & Metrics",
        body: `<p>Shipped advisory workflows and clearer admission specs that engineering and ops could execute against.</p>`,
        metrics: [
          { value: "3", label: "AI recommendation layers" },
          { value: "7+", label: "Systems in admission flow" },
          { value: "5+", label: "Program funnels analyzed" },
          { value: "RAG", label: "Grounded LLM guardrails" }
        ]
      },
      learnings: {
        heading: "Key Learnings",
        body: `<ul>
          <li>EdTech lead gen works when the <strong>first interaction delivers insight</strong>, not when it only captures contact info</li>
          <li>Multi-system journeys need <strong>explicit ownership per integration</strong>; otherwise metrics blur across funnel stages</li>
          <li>LLM features in regulated domains require <strong>taxonomy + rules before scale</strong>, not prompt tweaks alone</li>
        </ul>`
      }
    }
  },
  darwix: {
    title: "Voice Automation & Real-Time Agent Assist",
    meta: "Darwix AI · Product Management Intern · Feb to May 2026",
    tabs: {
      problem: {
        heading: "The Problem",
        body: `<p>BFSI contact centers handled high-volume inbound calls across leads, callbacks, and loan inquiries, but agents lacked real-time guidance, and voice automation workflows weren't standardized across use cases.</p>
        <ul>
          <li>Manual agent workflows caused inconsistent resolution quality</li>
          <li>No unified KPI framework to measure GenAI product performance</li>
          <li>No single view of GenAI health across latency, accuracy, adoption, and resolution</li>
        </ul>`
      },
      approach: {
        heading: "My Approach",
        body: `<p>I owned PRD requirements end-to-end, mapping 5+ BFSI workflows, defining success KPIs, and aligning engineering on what to ship first.</p>
        <ul>
          <li><strong>Workflow mapping:</strong> Documented lead qualification, callback routing, and loan inquiry flows with trigger conditions and edge cases</li>
          <li><strong>Agent Assist PRD:</strong> Specified LLM prompt architecture, knowledge retrieval layers, and contextual response recommendations for live calls</li>
          <li><strong>GenAI KPI framework:</strong> Monitored 6+ KPIs: latency, intent accuracy, adoption, resolution rate, escalation rate, and usage</li>
        </ul>`
      },
      impact: {
        heading: "Impact & Metrics",
        body: `<p>Shipped features used in production by contact center teams with measurable operational lift.</p>`,
        metrics: [
          { value: "50+", label: "Agents on Agent Assist" },
          { value: "5+", label: "BFSI workflows mapped" },
          { value: "6+", label: "GenAI KPIs tracked" },
          { value: "Live", label: "Contact-center production use" }
        ]
      },
      learnings: {
        heading: "Key Learnings",
        body: `<ul>
          <li>GenAI products need <strong>separate KPIs for model quality and user adoption</strong>; optimizing one without the other creates false wins</li>
          <li>Agent-facing AI must account for <strong>latency budgets</strong>; sub-second recommendations matter more than perfect answers</li>
          <li>PRDs for voice products require <strong>exception paths</strong> (escalation, fallback, silence) not just happy-path flows</li>
        </ul>`
      }
    }
  },
  hero: {
    title: "H.Ai Chatbot & Dealer Portfolio Visibility",
    meta: "Hero Fincorp · Business Technology Solutions Intern · May to Aug 2025",
    tabs: {
      problem: {
        heading: "The Problem",
        body: `<p>Hero Fincorp's lending operations faced fragmented dealer data and low chatbot resolution rates; dealers couldn't get reliable portfolio visibility, and H.Ai struggled with intent coverage gaps.</p>
        <ul>
          <li>Inconsistent dealer codes caused downstream workflow failures</li>
          <li>Loan disbursal status was hard to track for dealer partners</li>
          <li>Chatbot couldn't resolve common queries without human escalation</li>
        </ul>`
      },
      approach: {
        heading: "My Approach",
        body: `<p>I worked cross-functionally with product, design, and backend to translate business rules into shippable requirements.</p>
        <ul>
          <li><strong>PRD collaboration:</strong> Defined user workflows and success KPIs for dealer portfolio and loan disbursal visibility features</li>
          <li><strong>Chatbot intent design:</strong> Mapped user intents, trigger conditions, and response flows for H.Ai to expand automated resolution</li>
          <li><strong>Validation logic:</strong> Translated complex business rules into dealer code standardization logic, reducing data inconsistencies</li>
          <li><strong>UI/API refinement:</strong> Partnered with designers and backend to fix edge-case failures in production</li>
        </ul>`
      },
      impact: {
        heading: "Impact & Metrics",
        body: `<p>Improved operational reliability and chatbot coverage across dealer-facing workflows.</p>`,
        metrics: [
          { value: "↓", label: "Data inconsistencies" },
          { value: "↑", label: "Intent coverage" },
          { value: "↑", label: "Disbursal visibility" },
          { value: "↓", label: "Production edge cases" }
        ]
      },
      learnings: {
        heading: "Key Learnings",
        body: `<ul>
          <li>Fintech products require <strong>validation at the data layer</strong>; fixing UI alone doesn't solve inconsistent upstream codes</li>
          <li>Chatbot design is <strong>intent architecture</strong>, not copywriting; triggers and fallbacks matter as much as responses</li>
          <li>Being the bridge between business and engineering means <strong>writing specs engineers can implement without guessing</strong></li>
        </ul>`
      }
    }
  },
  "resume-ai": {
    title: "AI Resume Screening & Relevance Scoring",
    meta: "Personal Project · Nov to Dec 2025",
    tabs: {
      problem: {
        heading: "The Problem",
        body: `<p>Recruiters spend hours manually screening resumes, comparing skills against job descriptions with no structured scoring or explainability.</p>
        <ul>
          <li>Manual screening doesn't scale for high-volume hiring</li>
          <li>No consistent way to explain why a candidate matched or didn't</li>
          <li>Recruiters need actionable insights, not just a pass/fail</li>
        </ul>`
      },
      approach: {
        heading: "My Approach",
        body: `<p>I designed an end-to-end AI workflow, from ingestion to scored, explainable output.</p>
        <ul>
          <li><strong>Structured extraction:</strong> Parsed resume data into normalized skill and experience fields</li>
          <li><strong>Semantic matching:</strong> Built relevance scoring (0-100) with skill gap analysis</li>
          <li><strong>Explainability:</strong> Every score comes with reasoning recruiters can act on</li>
          <li><strong>Delivery:</strong> Automated Google Sheets dashboard for consistent, scalable shortlisting</li>
        </ul>`
      },
      impact: {
        heading: "Impact & Metrics",
        body: `<p>Demonstrated product thinking applied to a real hiring pain point with a shippable MVP, not a slide deck.</p>`,
        metrics: [
          { value: "0-100", label: "Relevance score scale" },
          { value: "↓", label: "Manual screening effort" },
          { value: "✓", label: "Explainable insights" },
          { value: "Auto", label: "Sheets dashboard" }
        ]
      },
      learnings: {
        heading: "Key Learnings",
        body: `<ul>
          <li>AI products for non-technical users need <strong>explainability as a first-class feature</strong></li>
          <li>The best MVP delivers output where users already work, <strong>Sheets, not a new dashboard</strong></li>
          <li>Scoring systems require <strong>calibration conversations</strong> with users to define what "good" looks like</li>
        </ul>`
      }
    }
  },
  photogrammetry: {
    title: "Photogrammetry Workflow for 3D Modelling",
    meta: "Team Project · Dec 2024 to Mar 2025",
    tabs: {
      problem: {
        heading: "The Problem",
        body: `<p>Turning 360° image datasets into explorable 3D models was manual, slow, and inconsistent, limiting campus visualization and stakeholder demos.</p>
        <ul>
          <li>Long turnaround from capture to usable 3D assets</li>
          <li>Quality varied across structural and color fidelity</li>
          <li>No repeatable pipeline the team could run without specialist bottlenecks</li>
        </ul>`
      },
      approach: {
        heading: "My Approach",
        body: `<p>I designed an end-to-end workflow focused on exploration UX and measurable quality targets.</p>
        <ul>
          <li><strong>Pipeline design:</strong> End-to-end flow from 360° datasets to interactive models</li>
          <li><strong>Automation:</strong> Reduced manual steps to cut processing time ~35%</li>
          <li><strong>Quality bar:</strong> Campus canteen deliverable with 75% structural and 92% color accuracy targets</li>
          <li><strong>Production readiness:</strong> Assets packaged for stakeholder review and iteration</li>
        </ul>`
      },
      impact: {
        heading: "Impact & Metrics",
        body: `<p>Delivered production-ready 3D assets with a faster, repeatable pipeline the team could reuse.</p>`,
        metrics: [
          { value: "35%", label: "Faster turnaround" },
          { value: "75%", label: "Structural accuracy" },
          { value: "92%", label: "Color accuracy" },
          { value: "360°", label: "Image-to-model workflow" }
        ]
      },
      learnings: {
        heading: "Key Learnings",
        body: `<ul>
          <li>3D products need <strong>explicit accuracy dimensions</strong>; structure and color fail for different reasons</li>
          <li>Automation wins come from <strong>standardizing inputs</strong>, not only speeding up one processing step</li>
          <li>Interactive demos benefit from <strong>scoped scenes</strong> (e.g., canteen) before full-campus ambition</li>
        </ul>`
      }
    }
  },
  leonardo: {
    title: "LeonardoAI User Retention Strategy",
    meta: "Product Case Study · Creative AI Platform",
    tabs: {
      problem: {
        heading: "The Problem",
        body: `<p>LeonardoAI faced declining user retention in a competitive creative AI market; users tried the product but didn't form lasting habits.</p>
        <ul>
          <li>Unclear which user behaviors predicted long-term retention</li>
          <li>No cohort-level view of activation and drop-off patterns</li>
          <li>Product team needed data-backed hypotheses for retention initiatives</li>
        </ul>`
      },
      approach: {
        heading: "My Approach",
        body: `<p>I conducted a full retention analysis using SQL, cohort analysis, and behavioral segmentation.</p>
        <ul>
          <li><strong>Cohort analysis:</strong> Tracked weekly activation cohorts to identify retention decay patterns</li>
          <li><strong>Behavioral segmentation:</strong> Analyzed first-transaction type, merchant behavior, and early habit formation windows</li>
          <li><strong>Root cause analysis:</strong> Investigated recharge failures and multi-type user retention differences</li>
          <li><strong>Recommendations:</strong> Prioritized interventions based on highest-leverage retention drivers</li>
        </ul>`
      },
      impact: {
        heading: "Impact & Metrics",
        body: `<p>Delivered actionable retention insights with clear hypotheses for product experiments.</p>`,
        metrics: [
          { value: "16+", label: "Analysis dimensions" },
          { value: "Cohort", label: "Weekly retention tracking" },
          { value: "7-day", label: "Habit formation window" },
          { value: "RCA", label: "Recharge failure analysis" }
        ]
      },
      learnings: {
        heading: "Key Learnings",
        body: `<ul>
          <li>Retention work starts with <strong>defining the activation event</strong>; not all first actions are equal</li>
          <li>Early behavior combos (within 7 days) are strong predictors of long-term retention</li>
          <li>PMs should pair <strong>quantitative cohort analysis with qualitative "why" hypotheses</strong> before proposing features</li>
        </ul>`
      }
    }
  },
  tally: {
    title: "Tally: meeting promises, kept",
    meta: "Personal product · Nov 2026 · Live at usetally.netlify.app",
    link: { href: "https://usetally.netlify.app", label: "Try the live demo, no sign-up ↗" },
    tabs: {
      problem: {
        heading: "The Problem",
        body: `<p>Teams make commitments in meetings ("I'll fix the callback by Wednesday") that are never written down, have no owner, or are never followed up. AI note-takers stop at a summary, and ticket tools only start once someone types.</p>
        <ul>
          <li><strong>User:</strong> the PM who runs the meeting and wants owners and dates before people leave</li>
          <li><strong>Buyer:</strong> their head of team, who wants proof the team does what it says</li>
          <li><strong>Core risk:</strong> AI can read a meeting, but nobody trusts it to create work on their behalf</li>
        </ul>`
      },
      approach: {
        heading: "My Approach",
        body: `<p>I designed the product around trust: AI drafts, code checks, and a person decides.</p>
        <ul>
          <li><strong>Review inbox:</strong> every draft shows the exact quote it came from, what code verified, and accepts with one key</li>
          <li><strong>Deterministic dates:</strong> in testing the model got 3 of 3 spoken deadlines wrong, so the AI now only copies the words and code resolves the date</li>
          <li><strong>Meeting as record:</strong> the transcript links every accepted ticket, decision and open question back to the line it came from</li>
          <li><strong>Scope:</strong> shipped what we control (Jira, Linear and GitHub two-way sync, Zoom and Meet import, calendar briefs, bring-your-own AI key) and parked what depends on others (native meeting apps, Teams transcripts, billing)</li>
        </ul>`
      },
      impact: {
        heading: "Impact & Metrics",
        body: `<p>A live product anyone can try. North star: % of promises kept on time. Input metrics: drafts accepted, owner and date set, reviewed the same day. Guardrails: "not a task" rate, quotes not found, reading time under 10 seconds.</p>`,
        metrics: [
          { value: "2 days", label: "Idea to live product" },
          { value: "2 to 7 s", label: "To read a meeting" },
          { value: "3 of 3", label: "AI date errors caught" },
          { value: "72", label: "Checks passing in production" }
        ]
      },
      learnings: {
        heading: "Key Learnings",
        body: `<ul>
          <li>In AI products, <strong>trust is the feature</strong>: show the source and let people verify in a second</li>
          <li><strong>Design from what only you do</strong>; generic dashboard layouts make a product look like everything else</li>
          <li>Put it in front of <strong>real teams in week one</strong>. Next step: a pilot to prove follow-through goes up</li>
        </ul>`
      }
    }
  }
};


/* ---------- Case study drawer ---------- */
const ORDER = ["problem", "approach", "impact", "learnings"];
const LABELS = { problem: "Problem", approach: "Approach", impact: "Impact", learnings: "What I learned" };
const drawer = document.getElementById("drawer");
const drawerBody = document.getElementById("drawer-body");
let lastTrigger = null;

function openCase(id, trigger) {
  const c = CASES[id];
  if (!c) return;
  const metrics = (c.tabs.impact && c.tabs.impact.metrics) || [];
  const numeric = metrics.filter(m => /\d/.test(m.value));
  drawerBody.innerHTML = `
    <p class="cs-meta">${c.meta}</p>
    <h2 class="cs-title" id="drawer-title">${c.title}</h2>
    ${numeric.length ? `<div class="cs-metrics">${numeric.map(m => `<div class="cs-metric"><strong>${m.value}</strong><span>${m.label}</span></div>`).join("")}</div>` : ""}
    ${ORDER.filter(k => c.tabs[k]).map(k => `<section class="cs-section"><h3>${LABELS[k]}</h3>${c.tabs[k].body}</section>`).join("")}
    ${c.link ? `<div class="cs-link"><a class="btn" href="${c.link.href}" target="_blank" rel="noopener">${c.link.label}</a></div>` : ""}`;
  lastTrigger = trigger || null;
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("lock");
  drawer.querySelector(".drawer-panel").scrollTop = 0;
  drawer.querySelector(".drawer-close").focus();
}
function closeCase() {
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lock");
  if (lastTrigger) lastTrigger.focus();
}
document.querySelectorAll("[data-case]").forEach(el => el.addEventListener("click", () => openCase(el.dataset.case, el)));
drawer.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeCase));
document.addEventListener("keydown", e => { if (e.key === "Escape" && drawer.classList.contains("open")) closeCase(); });

/* ---------- Theme ---------- */
document.getElementById("theme-btn").addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

/* ---------- Top bar border on scroll ---------- */
const topbar = document.getElementById("topbar");
const onScroll = () => topbar.classList.toggle("scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Reveal and mock entrance ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("in");
    entry.target.querySelectorAll("[data-anim]").forEach(m => m.classList.add("play"));
    io.unobserve(entry.target);
  });
}, { threshold: 0.18, rootMargin: "0px 0px -40px 0px" });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* ---------- Copy email ---------- */
const emailBtn = document.getElementById("copy-email");
const hint = document.getElementById("copy-hint");
emailBtn.addEventListener("click", async () => {
  const email = emailBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    hint.textContent = "Copied";
    setTimeout(() => (hint.textContent = "Copy"), 1800);
  } catch {
    window.location.href = `mailto:${email}`;
  }
});

/* ---------- Deep link: #case-<id> opens that case study ---------- */
const fromHash = () => {
  const m = location.hash.match(/^#case-(.+)$/);
  if (m && CASES[m[1]]) openCase(m[1]);
};
window.addEventListener("hashchange", fromHash);
fromHash();
