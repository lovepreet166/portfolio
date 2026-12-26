/* Portfolio interactions. Case study data lives in cases.js */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Fires cb once when el first scrolls into view */
function onFirstView(el, cb, threshold = 0.35) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.disconnect(); cb(); } }), { threshold });
  io.observe(el);
}

/* =========================================================
   Tally: review inbox
   ========================================================= */
(() => {
  const root = $("#tally");
  if (!root) return;
  const LINES = [
    { ts: "00:52", who: "Aditi", q: "Variant B, ₹100 for both sides, got 22% more invites." },
    { ts: "01:18", who: "Dev", q: "But cost per activated user went up from ₹62 to ₹88." },
    { ts: "01:30", who: "Aditi", pre: "Let's run it one more week. ", q: "Dev, can you pull a D7 retention cohort for referral versus organic by next Monday?" },
    { ts: "01:44", who: "Dev", q: "Sure, by next Monday." },
    { ts: "01:52", who: "Ishita", pre: "The onboarding copy is confusing. ", q: "I'll rewrite it and test it with five users by Thursday." },
    { ts: "02:10", who: "Rahul", q: "We should talk about pricing at the offsite sometime." }
  ];
  const DRAFTS = [
    { line: 2, id: "PAY-13", title: "Pull D7 retention cohort for referral vs organic", owner: "Dev Malhotra", due: "Mon 16 Nov", real: true,
      checks: ["Quote found word for word at 01:30", "Due date worked out from “by next Monday”", "Owner matched to a teammate"] },
    { line: 4, id: "PAY-14", title: "Rewrite onboarding copy and test with five users", owner: "Ishita Sen", due: "Thu 12 Nov", real: true,
      checks: ["Quote found word for word at 01:52", "Due date worked out from “by Thursday”", "Owner matched to a teammate"] },
    { line: 5, id: "PAY-15", title: "Discuss pricing at the offsite", owner: null, due: null, real: false,
      checks: ["Quote found word for word at 02:10"], warn: ["Nobody committed to doing it", "No date was said"] }
  ];
  const tx = $("#t-tx"), card = $("#t-card"), done = $("#t-done"), tracked = $("#t-tracked"), count = $("#t-count");
  let idx = 0, results = [], t0 = 0, busy = false, inView = false;

  function renderTx() {
    tx.innerHTML = LINES.map((l, i) => `<li data-i="${i}"><span class="ts">${l.ts}</span><span><b>${l.who}</b>${esc(l.pre || "")}<span class="q">${esc(l.q)}</span></span></li>`).join("");
  }
  function mark() {
    $$("li", tx).forEach(li => li.classList.remove("src"));
    const d = DRAFTS[idx];
    if (d) tx.children[d.line].classList.add("src");
  }
  function renderCard() {
    const d = DRAFTS[idx];
    count.textContent = `${idx + 1} of ${DRAFTS.length}`;
    card.className = "t-card";
    card.innerHTML = `
      <span class="t-id">DRAFT · ${d.id}</span>
      <p class="t-ttl">${esc(d.title)}</p>
      <div class="t-fields">
        <div><span>Owner</span>${d.owner ? esc(d.owner) : '<b class="warn">No owner</b>'}</div>
        <div><span>Due</span>${d.due ? esc(d.due) : '<b class="warn">No date</b>'}</div>
      </div>
      <ul class="t-checks">${d.checks.map(c => `<li>${esc(c)}</li>`).join("")}${(d.warn || []).map(c => `<li class="x">${esc(c)}</li>`).join("")}</ul>
      <div class="t-actions">
        <button class="d-btn" data-act="ok">Accept <kbd>A</kbd></button>
        <button class="d-btn ghost" data-act="no">Not a task <kbd>X</kbd></button>
      </div>`;
    mark();
  }
  async function decide(ok) {
    if (busy || idx >= DRAFTS.length) return;
    busy = true;
    if (!t0) t0 = performance.now();
    const d = DRAFTS[idx];
    results.push({ d, ok });
    tx.children[d.line].classList.add(ok ? "ok" : "no");
    card.classList.add(ok ? "out-ok" : "out-no");
    if (ok) {
      const empty = $(".t-empty", tracked);
      if (empty) empty.remove();
      tracked.insertAdjacentHTML("beforeend", `<li>${esc(d.title)}<span>Linear <b>${d.id}</b> · ${esc((d.owner || "").split(" ")[0])}</span></li>`);
    }
    await sleep(reduced ? 0 : 380);
    idx++;
    if (idx < DRAFTS.length) renderCard();
    else finish();
    busy = false;
  }
  function finish() {
    $$("li", tx).forEach(li => li.classList.remove("src"));
    card.hidden = true;
    done.hidden = false;
    count.textContent = "Inbox zero";
    const kept = results.filter(r => r.ok).length;
    const secs = Math.max(1, Math.round((performance.now() - t0) / 1000));
    const trap = results.find(r => !r.d.real);
    $("#t-done-big").textContent = secs < 60 ? `Reviewed in ${secs} s.` : "Inbox zero.";
    $("#t-done-sub").textContent = `${kept} ticket${kept === 1 ? "" : "s"} tracked. ` + (trap && !trap.ok
      ? "Good call on the pricing idea: nobody actually committed to it."
      : "Heads up: the pricing line was only an idea. Tally flags drafts with no owner and no date so you can skip them.");
  }
  function reset() {
    idx = 0; results = []; t0 = 0;
    renderTx();
    tracked.innerHTML = '<li class="t-empty">Nothing yet</li>';
    done.hidden = true; card.hidden = false;
    renderCard();
  }
  card.addEventListener("click", e => { const b = e.target.closest("[data-act]"); if (b) decide(b.dataset.act === "ok"); });
  $("#t-replay").addEventListener("click", reset);
  new IntersectionObserver(es => es.forEach(e => (inView = e.isIntersecting)), { threshold: 0.4 }).observe(root);
  document.addEventListener("keydown", e => {
    if (!inView || e.metaKey || e.ctrlKey || e.altKey || $("#drawer").classList.contains("open")) return;
    const k = e.key.toLowerCase();
    if (k === "a") { e.preventDefault(); decide(true); }
    if (k === "x") { e.preventDefault(); decide(false); }
  });
  if (matchMedia("(hover: none)").matches) {
    const hint = root.closest(".proj").querySelector(".try");
    hint.innerHTML = '<span class="try-dot"></span>Try it: tap Accept on real tasks and Not a task on the rest.';
  }
  reset();
})();

/* =========================================================
   Darwix: live agent assist
   ========================================================= */
(() => {
  const root = $("#assist");
  if (!root) return;
  const STEPS = [
    { cust: "Hi, I applied for a personal loan last week. Where is it stuck?", intent: "loan_status", conf: "94% sure",
      sugg: "Ask for the application ID, then confirm it's in document verification and share the timeline.", src: "Loan policy KB · Status stages",
      ai: "Could you share your application ID? Thanks. It's in document verification, you should hear back within two working days.",
      own: "Let me check on that, please hold." },
    { cust: "Okay. Can I prepay it later without a penalty?", intent: "prepayment_policy", conf: "91% sure",
      sugg: "Prepayment is allowed after 6 EMIs. Mention the foreclosure charge and offer to email the terms.", src: "Product terms · Personal loan",
      ai: "Yes, you can prepay after six EMIs. There's a small foreclosure charge, I'll email you the exact terms.",
      own: "I think so, but let me confirm and get back to you." },
    { cust: "Honestly this is taking too long. I want to speak to a manager.", intent: "escalation_risk", conf: "High risk", risk: true,
      sugg: "Acknowledge the delay, then offer a priority callback from a senior agent instead of a cold transfer.", src: "Escalation playbook",
      ai: "I'm sorry this has taken so long. I'll book a priority callback from a senior colleague within the hour. Does that work?",
      own: "Okay, transferring you to my manager now." }
  ];
  const call = $("#a-call"), sugg = $("#a-sugg"), clock = $("#a-clock");
  const K = { shown: $("#k-shown"), used: $("#k-used"), adopt: $("#k-adopt"), esc: $("#k-esc") };
  let s = { shown: 0, used: 0, esc: 0 }, timer = null, secs = 0, runId = 0;

  const bump = el => { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); };
  function kpis() {
    K.shown.textContent = s.shown; K.used.textContent = s.used; K.esc.textContent = s.esc;
    K.adopt.textContent = s.shown ? Math.round((s.used / s.shown) * 100) + "%" : "–";
  }
  async function type(el, text, id) {
    if (reduced) { el.textContent = text; return; }
    el.parentElement.classList.add("typing");
    for (let i = 1; i <= text.length; i++) {
      if (id !== runId) return;
      el.textContent = text.slice(0, i);
      call.scrollTop = call.scrollHeight;
      await sleep(16);
    }
    el.parentElement.classList.remove("typing");
  }
  async function say(who, text, id, ai) {
    const line = document.createElement("div");
    line.className = `a-line ${who === "Customer" ? "cust" : "agent"}${ai ? " ai" : ""}`;
    line.innerHTML = `<span>${who}${ai ? " · from suggestion" : ""}</span><p></p>`;
    call.appendChild(line);
    await type($("p", line), text, id);
  }
  function choose(step) {
    return new Promise(res => {
      sugg.innerHTML = `
        <div class="a-card${step.risk ? " risk" : ""}">
          <div class="a-top"><span class="a-intent">${step.intent}</span><span class="a-conf">${step.conf}</span></div>
          <p class="a-text">${esc(step.sugg)}</p>
          <p class="a-src">Source: ${esc(step.src)}</p>
          <div class="a-btns"><button class="d-btn" data-use>Use</button><button class="d-btn ghost" data-skip>Dismiss</button></div>
        </div>`;
      $("[data-use]", sugg).onclick = () => res(true);
      $("[data-skip]", sugg).onclick = () => res(false);
    });
  }
  async function run() {
    const id = ++runId;
    s = { shown: 0, used: 0, esc: 0 }; kpis();
    call.innerHTML = ""; secs = 0; clock.textContent = "00:00";
    clearInterval(timer);
    timer = setInterval(() => { secs++; clock.textContent = `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`; }, 1000);
    for (const step of STEPS) {
      sugg.innerHTML = '<p class="a-wait">Listening…</p>';
      await say("Customer", step.cust, id);
      if (id !== runId) return;
      await sleep(reduced ? 0 : 500);
      s.shown++; kpis(); bump(K.shown);
      const used = await choose(step);
      if (id !== runId) return;
      if (used) { s.used++; bump(K.used); }
      if (step.risk && !used) { s.esc++; bump(K.esc); }
      kpis(); bump(K.adopt);
      sugg.innerHTML = `<p class="a-note">${used ? (step.risk ? "Escalation avoided." : "Sent.") : "Agent answered on their own."}</p>`;
      await say("Agent", used ? step.ai : step.own, id, used);
      if (id !== runId) return;
      await sleep(reduced ? 0 : 600);
    }
    clearInterval(timer);
    const pct = Math.round((s.used / s.shown) * 100);
    sugg.innerHTML = `
      <div class="a-card">
        <p class="a-text"><b>Call wrapped. Adoption ${pct}%.</b></p>
        <p class="a-text" style="font-size:14px;color:var(--ink-2)">I tracked adoption next to accuracy. A perfect suggestion that nobody uses is worth nothing.</p>
        <div class="a-btns"><button class="d-btn ghost" data-replay>Replay call</button></div>
      </div>`;
    $("[data-replay]", sugg).onclick = run;
  }
  onFirstView(root, run);
})();

/* =========================================================
   Darwix tabs + ANAROCK voice bot
   ========================================================= */
const voiceBot = (() => {
  const root = $("#voice");
  if (!root) return null;
  const log = $("#vb-log"), choices = $("#vb-choices"), wave = $("#vb-wave"), clock = $("#vb-clock");
  const soundBtn = $("#vb-sound"), scoreEl = $("#vb-score");
  let sound = false, runId = 0, timer = null, secs = 0, st = {};

  const N = {
    start: { say: "Hi, main Aria bol rahi hoon, ANAROCK se. Aapne kal Gurugram mein 2 aur 3 BHK homes ke baare mein enquiry ki thi. Kya abhi do minute baat ho sakti hai?",
      opts: [["Haan, boliye", () => { set("time", "Yes"); return "budget"; }], ["Abhi busy hoon, baad mein call karo", () => { set("time", "Busy right now"); return "later"; }, 1]] },
    later: { say: "Koi baat nahi. Aaj shaam 6 baje call karun?",
      opts: [["Haan, 6 baje theek hai", () => { st.end = "callback"; set("next", "Callback today, 6 PM"); return "bye_cb"; }], ["Kal subah better rahega", () => { st.end = "callback"; set("next", "Callback tomorrow, 10 AM"); return "bye_cb"; }]] },
    bye_cb: { say: "Theek hai, main tab call karungi. Aapka din achha rahe!", end: true },
    budget: { say: "Badhiya! Aapka budget kitna hai?",
      opts: [["Lagbhag 1.2 crore", () => { st.budget = "hi"; set("budget", "₹1 – 1.5 Cr"); return "config"; }],
             ["80 lakh se kam", () => { st.budget = "lo"; set("budget", "Under ₹80 L"); return "config"; }],
             ["Abhi decide nahi kiya", () => { st.budget = "unk"; set("budget", "Not shared yet"); return "config"; }]] },
    config: { say: "Aur aap 2 BHK dekh rahe hain ya 3 BHK?",
      opts: [["3 BHK", () => { st.config = 3; set("config", "3 BHK"); return "timeline"; }], ["2 BHK", () => { st.config = 2; set("config", "2 BHK"); return "timeline"; }],
             ["Kisi insaan se baat karni hai", () => { st.end = "handoff"; set("next", "Warm transfer to advisor"); return "handoff"; }, 1]] },
    handoff: { say: "Bilkul. Main aapko abhi property advisor se connect kar rahi hoon, aur unhe aapki saari details dikh jayengi.", end: true, sys: "Transferred to advisor with the lead profile" },
    timeline: { say: "Aap kab tak shift hona chahte hain?",
      opts: [["6 mahine ke andar", () => { st.soon = true; set("timeline", "Within 6 months"); return "offer"; }], ["Abhi bas dekh rahe hain", () => { st.soon = false; set("timeline", "Exploring, no date"); return "offer"; }]] },
    offer: { audio: () => (st.budget === "lo" && st.config === 3 ? "offer_a" : "offer_b"),
      say: () => st.budget === "lo" && st.config === 3
        ? "Gurugram mein 80 lakh ke andar 3 BHK kam hain, par Dwarka Expressway par do projects kaafi close hain. Is weekend dekhna chahenge?"
        : "Golf Course Extension Road par teen projects aapki requirement se match karte hain. Is weekend site visit book kar doon?",
      opts: [["Saturday subah chalega", () => { st.end = "visit"; set("next", "Site visit, Sat 11 AM"); return "bye_visit"; }],
             ["Pehle WhatsApp pe details bhej do", () => { st.end = "whatsapp"; set("next", "WhatsApp brochures, follow up in 2 days"); return "bye_wa"; }]] },
    bye_visit: { say: "Ho gaya! Saturday subah 11 baje ka visit book hai, aur Friday ko advisor confirm karne ke liye call karenge.", end: true },
    bye_wa: { say: "Zaroor, main abhi WhatsApp par brochures bhej rahi hoon, aur do din mein follow up karungi.", end: true }
  };

  function set(f, v) {
    const dd = $(`[data-f="${f}"] dd`, root);
    dd.textContent = v; dd.classList.remove("flash", "none"); void dd.offsetWidth; dd.classList.add("flash");
  }
  function add(cls, who, text) {
    log.insertAdjacentHTML("beforeend", `<div class="vb-msg ${cls}">${who ? `<span>${who}</span>` : ""}<p>${esc(text)}</p></div>`);
    log.scrollTop = log.scrollHeight;
  }
  let audio = null, lastClip = null;
  function speak(text, key, id) {
    lastClip = key;
    if (audio) audio.pause();
    return new Promise(res => {
      wave.classList.add("on");
      let finished = false;
      const done = () => { if (finished) return; finished = true; if (id === runId) wave.classList.remove("on"); res(); };
      const fallback = () => setTimeout(done, reduced ? 0 : Math.min(2800, Math.max(1000, text.length * 24)));
      if (sound) {
        audio = new Audio(`audio/${key}.mp3`);
        audio.onended = done;
        audio.onerror = () => fallback();
        audio.play().catch(fallback);
      } else fallback();
    });
  }
  function score() {
    let s = "warm", label = "Warm";
    if (st.end === "visit" && st.soon && st.budget !== "unk") { s = "hot"; label = "Hot"; }
    else if (st.end === "whatsapp" && st.soon === false) { s = "cold"; label = "Cold, nurture"; }
    else if (st.end === "callback") label = "Not qualified yet";
    else if (st.end === "handoff") label = "Warm, with advisor";
    scoreEl.className = `vb-score ${s}`;
    $("b", scoreEl).textContent = label;
    return label;
  }
  function endCard() {
    const label = score();
    const msg = {
      visit: [`Lead scored ${label}. Site visit booked.`, "The advisor gets this profile before the visit, so nobody asks the buyer the same questions twice."],
      whatsapp: [`Lead scored ${label}.`, "Not every lead is ready. The bot sends details and schedules a follow-up instead of pushing for a visit."],
      callback: ["Callback scheduled.", "A busy lead isn't a lost lead. The bot respects the no and comes back at the time the buyer chose."],
      handoff: ["Handed to a human.", "The bot never traps a caller. The advisor sees the profile, so the buyer doesn't repeat themselves."]
    }[st.end];
    choices.innerHTML = `<div class="vb-end"><b>${msg[0]}</b>${msg[1]}<br><button class="d-btn ghost" data-replay>Replay call</button></div>`;
    $("[data-replay]", choices).onclick = run;
  }
  async function go(key, id) {
    const n = N[key];
    const text = typeof n.say === "function" ? n.say() : n.say;
    const clip = n.audio ? n.audio() : key;
    choices.innerHTML = "";
    add("bot", "Aria · voice bot", text);
    await speak(text, clip, id);
    if (id !== runId) return;
    if (n.sys) add("sys", "", n.sys);
    if (n.end) { clearInterval(timer); endCard(); return; }
    choices.innerHTML = '<span class="lbl">Reply as the lead</span>' + n.opts.map((o, i) => `<button class="vb-choice${o[2] ? " alt" : ""}" data-i="${i}" style="animation-delay:${i * 60}ms">${esc(o[0])}</button>`).join("");
    $$(".vb-choice", choices).forEach(b => b.onclick = () => {
      if (id !== runId) return;
      const o = n.opts[+b.dataset.i];
      add("lead", "You · lead", o[0]);
      const next = o[1]();
      choices.innerHTML = "";
      setTimeout(() => go(next, id), reduced ? 0 : 450);
    });
  }
  function run() {
    const id = ++runId;
    lastClip = null;
    if (audio) audio.pause();
    st = {}; log.innerHTML = ""; secs = 0; clock.textContent = "00:00";
    $$("#vb-fields dd").forEach(dd => { dd.textContent = "–"; dd.classList.add("none"); });
    scoreEl.className = "vb-score"; $("b", scoreEl).textContent = "–";
    clearInterval(timer);
    timer = setInterval(() => { secs++; clock.textContent = `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`; }, 1000);
    add("sys", "", "Calling lead from the Gurugram campaign…");
    setTimeout(() => go("start", id), reduced ? 0 : 900);
  }
  function stop() { runId++; clearInterval(timer); wave.classList.remove("on"); if (audio) audio.pause(); }
  soundBtn.addEventListener("click", () => {
    sound = !sound;
    soundBtn.setAttribute("aria-pressed", sound);
    soundBtn.textContent = sound ? "Sound on" : "Sound off";
    if (!sound && audio) audio.pause();
    // Turning sound on mid-call: play the line on screen, so the opener isn't missed
    if (sound && lastClip && started && (!audio || audio.paused || audio.ended)) {
      audio = new Audio(`audio/${lastClip}.mp3`);
      audio.play().catch(() => {});
    }
  });
  let started = false;
  return { show() { if (!started) { started = true; run(); } }, stop() { started = false; stop(); } };
})();

(() => {
  const tabs = $("#dx-tabs");
  if (!tabs) return;
  tabs.addEventListener("click", e => {
    const b = e.target.closest("[data-pane]");
    if (!b || b.getAttribute("aria-selected") === "true") return;
    $$("[data-pane]", tabs).forEach(t => {
      const on = t === b;
      t.setAttribute("aria-selected", on);
      $("#" + t.dataset.pane).hidden = !on;
    });
    if (b.dataset.pane === "dx-voice") voiceBot && voiceBot.show();
    else voiceBot && voiceBot.stop();
  });
})();

/* =========================================================
   UNIVO: career advisor trace
   ========================================================= */
(() => {
  const root = $("#advisor");
  if (!root) return;
  const P = [
    { name: "Tanvi", bg: "B.Com, 2024", goal: "Data analyst",
      out: ["Graduate ✓ · Budget under ₹2L · Prefers online", "Data analyst needs Excel, SQL, Statistics, Tableau", "4 catalogue programs match, 1 fits her budget"],
      have: ["Excel"], gap: ["SQL", "Statistics", "Tableau"],
      plan: [["Month 1–2", "SQL and statistics basics"], ["Month 3–4", "Tableau, two portfolio dashboards"], ["Month 5–6", "Capstone on real business data"]],
      program: "Online MBA, Business Analytics" },
    { name: "Vikram", bg: "B.Tech, 2 yrs in QA", goal: "Product manager",
      out: ["Working professional ✓ · Weekend batches only", "PM needs user research, metrics, roadmapping, SQL", "3 programs match, 2 run on weekends"],
      have: ["SQL", "Agile"], gap: ["User research", "Product metrics", "Roadmapping"],
      plan: [["Month 1–2", "User interviews and problem framing"], ["Month 3–4", "Metrics, funnels and A/B tests"], ["Month 5–6", "Ship a PRD and roadmap for a real product"]],
      program: "PG Certificate, Product Management (weekend)" },
    { name: "Farah", bg: "BBA, 2025", goal: "Digital marketing",
      out: ["Graduate ✓ · Budget under ₹1.5L", "Digital marketer needs SEO, performance ads, GA4, content", "2 programs match, both within budget"],
      have: ["Content writing"], gap: ["SEO", "Performance ads", "GA4"],
      plan: [["Month 1–2", "SEO and GA4 fundamentals"], ["Month 3–4", "Run a small paid campaign"], ["Month 5–6", "Portfolio of three case studies"]],
      program: "Online MBA, Digital Marketing" },
    { name: "Kabir", bg: "Class 12, 2026", goal: "Commercial pilot", guard: true,
      out: ["Eligible for undergraduate programs only", "Commercial pilot needs a DGCA licence and flying hours", "0 catalogue programs match"],
      have: [], gap: ["DGCA CPL", "Flying hours", "Class 1 medical"],
      plan: [["Step 1", "Class 1 medical from a DGCA examiner"], ["Step 2", "Ground classes and DGCA exams"], ["Step 3", "200 flying hours at a flight school"]],
      program: "" }
  ];
  const pick = $("#v-pick"), steps = $$("#v-steps li"), result = $("#v-result"), status = $("#v-status");
  let runId = 0;
  pick.innerHTML = P.map((p, i) => `<button class="v-chip" role="tab" aria-selected="false" data-i="${i}"><b>${p.name} · ${p.goal}</b><span>${p.bg}</span></button>`).join("");

  async function run(i) {
    const id = ++runId, p = P[i], t = performance.now();
    $$(".v-chip", pick).forEach((c, j) => c.setAttribute("aria-selected", j === i));
    status.textContent = "thinking…";
    result.innerHTML = '<p class="v-placeholder">Building a roadmap…</p>';
    steps.forEach(li => { li.className = ""; $(".v-out", li).innerHTML = ""; });
    for (let k = 0; k < steps.length; k++) {
      const li = steps[k];
      li.className = "run";
      $(".v-out", li).innerHTML = '<span class="sk"></span>';
      await sleep(reduced ? 0 : 520);
      if (id !== runId) return;
      li.className = "done";
      $(".v-out", li).textContent = p.out[k];
    }
    status.textContent = `done in ${((performance.now() - t) / 1000).toFixed(1)} s`;
    result.innerHTML = `
      <p class="v-h">${p.guard ? `A free roadmap for ${p.name}` : `${p.name}'s roadmap to ${p.goal.toLowerCase()}`}</p>
      <div class="v-skills">${p.have.map(s => `<span class="have">${s}</span>`).join("")}${p.gap.map(s => `<span>${s}</span>`).join("")}</div>
      <ol class="v-plan">${p.plan.map(([a, b]) => `<li><span>${a}</span>${b}</li>`).join("")}</ol>
      ${p.guard
        ? `<div class="v-match guard">Guardrail<b>No program recommended</b>We don't offer one for this goal, so the advisor says so instead of pushing an unrelated course.</div>`
        : `<div class="v-match">Matched from the live catalogue<b>${p.program}</b></div>`}`;
  }
  pick.addEventListener("click", e => { const c = e.target.closest(".v-chip"); if (c) run(+c.dataset.i); });
  onFirstView(root, () => run(0));
})();

/* =========================================================
   Hero Fincorp: dealer chatbot
   ========================================================= */
(() => {
  const root = $("#chatbot");
  if (!root) return;
  const Q = [
    { q: "Status of loan ending 2291?", a: "Loan ••2291 was disbursed today at 11:40 to the customer's account. Want this month's statement?",
      intent: "disbursal_status", checks: [["Loan ID found", 1], ["Belongs to DL-0417", 1]], action: "Answer from the disbursal system" },
    { q: "How many loans did I close this month?", a: "You closed 18 loans this month, 3 more than last month. 2 are still waiting for disbursal.",
      intent: "portfolio_summary", checks: [["Dealer code valid", 1], ["Range: this month", 1]], action: "Answer from the dealer portfolio" },
    { q: "Status of loan ending 9X7?", a: "I couldn't find a loan ending 9X7 under your dealer code. Could you check the number? I'd rather ask than guess.",
      intent: "disbursal_status", checks: [["Loan ID found", 0]], action: "Ask to re-check. Never guess." },
    { q: "Change my bank account", a: "For your security, bank changes go through our ops team. I've shared this chat with them and they'll call you within 4 working hours.",
      intent: "update_bank_details", checks: [["Sensitive change", 0]], action: "Hand off to ops with the chat attached", handoff: true }
  ];
  const log = $("#c-log"), chips = $("#c-chips"), rules = $$("#c-rules dd");
  let busy = false;
  function renderChips() {
    chips.innerHTML = Q.map((x, i) => `<button class="c-chip" data-i="${i}">${esc(x.q)}</button>`).join("");
  }
  function trace(x) {
    const vals = [
      `<span class="mono">${x.intent}</span>`,
      x.checks.map(([c, ok]) => `<span class="${ok ? "pass" : "fail"}">${ok ? "✓" : "✕"} ${c}</span>`).join("<br>"),
      x.handoff ? `${x.action}<br><span class="c-handoff">fallback</span>` : x.action
    ];
    rules.forEach((dd, i) => { dd.innerHTML = vals[i]; dd.classList.remove("flash"); void dd.offsetWidth; dd.classList.add("flash"); });
  }
  async function ask(i, btn) {
    if (busy) return;
    busy = true;
    btn.disabled = true;
    const x = Q[i];
    log.insertAdjacentHTML("beforeend", `<p class="c-msg me">${esc(x.q)}</p>`);
    log.insertAdjacentHTML("beforeend", `<p class="c-msg bot typing" id="c-typing"><i></i><i></i><i></i></p>`);
    log.scrollTop = log.scrollHeight;
    await sleep(reduced ? 0 : 750);
    $("#c-typing").remove();
    log.insertAdjacentHTML("beforeend", `<p class="c-msg bot">${esc(x.a)}</p>`);
    log.scrollTop = log.scrollHeight;
    trace(x);
    busy = false;
    if ($$(".c-chip:not(:disabled)", chips).length === 0) {
      chips.insertAdjacentHTML("beforeend", `<button class="c-chip" data-reset>Start over</button>`);
    }
  }
  chips.addEventListener("click", e => {
    const b = e.target.closest(".c-chip");
    if (!b || b.disabled) return;
    if (b.hasAttribute("data-reset")) {
      log.innerHTML = '<p class="c-msg bot">Hi! Ask me about your loans, disbursals or account.</p>';
      rules.forEach(dd => (dd.textContent = "–"));
      renderChips();
      return;
    }
    ask(+b.dataset.i, b);
  });
  renderChips();
})();

/* =========================================================
   Case study drawer
   ========================================================= */
const drawer = $("#drawer"), drawerBody = $("#drawer-body");
const ORDER = ["problem", "approach", "impact", "learnings"];
const LABELS = { problem: "The problem", approach: "What I did", impact: "Impact", learnings: "What I learned" };
let lastTrigger = null;
function openCase(id, trigger) {
  const c = CASES[id];
  if (!c) return;
  const metrics = ((c.tabs.impact && c.tabs.impact.metrics) || []).filter(m => /\d/.test(m.value));
  drawerBody.innerHTML = `
    <p class="cs-meta">${c.meta}</p>
    <h2 class="cs-title" id="drawer-title">${c.title}</h2>
    ${metrics.length ? `<div class="cs-metrics">${metrics.map(m => `<div class="cs-metric"><strong>${m.value}</strong><span>${m.label}</span></div>`).join("")}</div>` : ""}
    ${ORDER.filter(k => c.tabs[k]).map(k => `<section class="cs-section"><h3>${LABELS[k]}</h3>${c.tabs[k].body}</section>`).join("")}
    ${c.link ? `<div class="cs-link"><a class="pill pill-dark" href="${c.link.href}" target="_blank" rel="noopener">${c.link.label}</a></div>` : ""}`;
  lastTrigger = trigger || null;
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("lock");
  $(".drawer-panel", drawer).scrollTop = 0;
  $(".drawer-close", drawer).focus();
}
function closeCase() {
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lock");
  if (location.hash.startsWith("#case-")) history.replaceState(null, "", location.pathname + location.search);
  if (lastTrigger) lastTrigger.focus();
}
$$("[data-case]").forEach(el => el.addEventListener("click", () => openCase(el.dataset.case, el)));
$$("[data-close]", drawer).forEach(el => el.addEventListener("click", closeCase));
document.addEventListener("keydown", e => { if (e.key === "Escape" && drawer.classList.contains("open")) closeCase(); });
const fromHash = () => { const m = location.hash.match(/^#case-(.+)$/); if (m && CASES[m[1]]) openCase(m[1]); };
window.addEventListener("hashchange", fromHash);
fromHash();

/* =========================================================
   Approach accordion
   ========================================================= */
$$(".acc-item").forEach(item => {
  $(".acc-q", item).addEventListener("click", () => {
    const open = !item.classList.contains("open");
    $$(".acc-item").forEach(o => { o.classList.remove("open"); $(".acc-q", o).setAttribute("aria-expanded", "false"); });
    if (open) { item.classList.add("open"); $(".acc-q", item).setAttribute("aria-expanded", "true"); }
  });
});

/* =========================================================
   Journey stepper
   ========================================================= */
(() => {
  const track = $("#path-track"), panel = $("#path-panel");
  if (!track) return;
  const STOPS = [
    { name: "IIIT Una", when: "2022", icon: '<img class="full" src="img/iiit-una.png" alt="">', color: "#b5622a",
      role: "B.Tech, Computer Science · 2022 to 2026", org: "IIIT Una",
      did: ["Data structures, operating systems, databases and networks", "Full-stack projects in React, Node.js and MongoDB", "Product Management Fundamentals certification, Dezkr"],
      lesson: "Knowing how systems are built means I can write specs engineers don't have to guess at." },
    { name: "Hero FinCorp", when: "2025", icon: '<img src="img/hero-mark.png" alt="">', color: "#2fbf3a",
      role: "Business Technology Solutions Associate Intern · May to Aug 2025", org: "Hero FinCorp",
      did: ["Requirements for dealer portfolio and loan disbursal visibility", "Intents, triggers and fallbacks for the H.Ai chatbot", "Business rules turned into validation logic for dealer codes"],
      lesson: "Most screen problems are really data problems. Fix the rule upstream and the screen fixes itself." },
    { name: "Darwix AI", when: "Early 2026", icon: '<img src="img/darwix-mark.svg" alt="">', color: "#565add",
      role: "Product Management Intern · Feb to May 2026", org: "Darwix AI",
      did: ["PRD and KPIs for voice automation across leads, callbacks and loan inquiries", "Real-time agent assist shipped to 50+ agents", "A voice bot for ANAROCK, a real-estate client"],
      lesson: "Accuracy isn't adoption. A suggestion nobody uses is worth nothing, so I measure both." },
    { name: "UNIVO", when: "Mid 2026", icon: '<img src="img/univo.png" alt="" style="max-width:42px">', color: "#e8742c",
      role: "Product Management Intern · Jul to Oct 2026", org: "UNIVO Education",
      did: ["AI career advisor built on rules, a career taxonomy and RAG with guardrails", "BSIL admission journey revamped across 7+ systems", "Page-level funnel analysis across 5+ programs"],
      lesson: "Ground the AI before you scale it. Rules and real data first, prompts last." },
    { name: "Tally", when: "Nov 2026", icon: "<b>Tally</b>", color: "#0f7b6c",
      role: "My own product · Prototype, Nov 2026", org: "Tally",
      did: ["Scoped, designed and built a working prototype in two days", "AI drafts tickets, code verifies quotes and dates, a person approves", "Two-way sync with Jira, Linear and GitHub"],
      lesson: "In AI products, trust is the feature. Show the source and let people decide." }
  ];
  track.innerHTML = '<span class="fill"></span>' + STOPS.map((s, i) =>
    `<button class="stop" role="tab" aria-selected="false" data-i="${i}"><span class="stop-dot">${s.icon}</span><span class="stop-name">${s.name}</span><span class="stop-when">${s.when}</span></button>`).join("");
  const stops = $$(".stop", track), fill = $(".fill", track);
  let cur = -1, swapT = 0;
  function show(i) {
    if (i === cur || i < 0 || i >= STOPS.length) return;
    cur = i;
    const s = STOPS[i];
    stops.forEach((b, j) => { b.setAttribute("aria-selected", j === i); b.classList.toggle("past", j < i); });
    fill.style.width = `${(i / (STOPS.length - 1)) * 80}%`;
    const html = `
      <div class="pp-left">
        <p class="pp-role">${s.role}</p>
        <p class="pp-org">${s.org}</p>
        <ul class="pp-did">${s.did.map(d => `<li>${d}</li>`).join("")}</ul>
      </div>
      <div class="pp-right">
        <p class="pp-k">What it taught me</p>
        <p class="pp-lesson">${s.lesson}</p>
        <div class="pp-nav">
          <button data-step="-1" aria-label="Previous stop" ${i === 0 ? "disabled" : ""}>←</button>
          <button data-step="1" aria-label="Next stop" ${i === STOPS.length - 1 ? "disabled" : ""}>→</button>
        </div>
      </div>`;
    // Smooth crossfade: fade the old story out, swap, fade the new one in.
    clearTimeout(swapT);
    const swap = () => {
      panel.style.setProperty("--pp", s.color);
      panel.innerHTML = html;
      panel.classList.remove("out", "swap"); void panel.offsetWidth; panel.classList.add("swap");
    };
    if (!panel.innerHTML.trim() || reduced) swap();
    else { panel.classList.add("out"); swapT = setTimeout(swap, 320); }
  }
  // Auto-advance every 12 s while the journey is on screen; any manual step restarts the timer.
  const STEP = 12000; let t0 = performance.now(), visible = false, elapsed = 0;
  function tick(now) {
    requestAnimationFrame(tick);
    if (!visible || document.hidden) { t0 = now - elapsed; return; }
    elapsed = now - t0;
    const sel = stops[cur]; if (sel) sel.style.setProperty("--p", Math.min(1, elapsed / STEP));
    if (elapsed >= STEP) { reset(); show((cur + 1) % STOPS.length); }
  }
  function reset() { elapsed = 0; t0 = performance.now(); stops.forEach(b => b.style.setProperty("--p", 0)); }
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { threshold: 0.15 }).observe(panel.closest("section") || panel);
  requestAnimationFrame(tick);
  track.addEventListener("click", e => { const b = e.target.closest(".stop"); if (b) { reset(); show(+b.dataset.i); } });
  panel.addEventListener("click", e => { const b = e.target.closest("[data-step]"); if (b) { reset(); show(cur + +b.dataset.step); } });
  track.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") { reset(); show(cur + 1); stops[cur].focus(); }
    if (e.key === "ArrowLeft") { reset(); show(cur - 1); stops[cur].focus(); }
  });
  show(0);
})();

/* =========================================================
   Nav colour and reveals
   ========================================================= */
(() => {
  const nav = $("#nav");
  const lights = $$(".light, .light-2");
  let ticking = false;
  function frame() {
    ticking = false;
    nav.classList.toggle("on-light", lights.some(s => { const b = s.getBoundingClientRect(); return b.top <= 26 && b.bottom > 26; }));
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  frame();
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
  $$(".reveal").forEach(el => io.observe(el));
})();

/* =========================================================
   Copy email
   ========================================================= */
(() => {
  const btn = $("#copy-email"), hint = $("#copy-hint");
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.email);
      hint.textContent = "Copied";
      setTimeout(() => (hint.textContent = "Copy"), 1800);
    } catch {
      location.href = `mailto:${btn.dataset.email}`;
    }
  });
})();
