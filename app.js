/* ============================================================
   Texas Private Security Practice Exam — app logic
   Spaced-repetition style weighting:
     - Each question has a "level" (0 = struggling … 6 = mastered).
     - Correct answer  -> level + 1  (shown less often)
     - Wrong answer    -> level - 2  (shown much more often)
     - Weight to be drawn = 2 ^ (MAX_LEVEL - level), boosted if last answer was wrong.
   Modes: 50-question, endless, drill-weak, and a timed EXAM SIMULATOR.
   Progress persists in localStorage.
   ============================================================ */

const STORE_KEY = "tx_ps_progress_v1";
const MAX_LEVEL = 6;
const MASTERED_AT = 4;          // level at/above which a question counts as "mastered"
const FIFTY_COUNT = 50;
const PASS_PCT = 70;            // real exam passing score

/* ---------- persistent stats ---------- */
let stats = loadStats();        // { [id]: {seen,correct,wrong,level,lastWrong} }

function loadStats(){
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
  catch { return {}; }
}
function saveStats(){ localStorage.setItem(STORE_KEY, JSON.stringify(stats)); }
function statFor(id){
  if(!stats[id]) stats[id] = { seen:0, correct:0, wrong:0, level:0, lastWrong:false };
  return stats[id];
}
function recordResult(id, isCorrect){
  const s = statFor(id);
  s.seen++;
  if(isCorrect){ s.correct++; s.level = Math.min(MAX_LEVEL, s.level+1); s.lastWrong=false; }
  else        { s.wrong++;   s.level = Math.max(0, s.level-2);          s.lastWrong=true;  }
}

/* ---------- weighting ---------- */
function weightFor(id){
  const s = stats[id];
  if(!s) return Math.pow(2, MAX_LEVEL - 1);        // unseen: fairly likely, but not max
  let w = Math.pow(2, MAX_LEVEL - s.level);        // lower level => bigger weight
  if(s.lastWrong) w *= 3;                           // recently missed => push harder
  return Math.max(1, w);
}
function pickWeighted(pool, excludeId){
  const candidates = pool.filter(q => q.id !== excludeId);
  const list = candidates.length ? candidates : pool;
  const total = list.reduce((sum,q)=> sum + weightFor(q.id), 0);
  let r = Math.random() * total;
  for(const q of list){ r -= weightFor(q.id); if(r <= 0) return q; }
  return list[list.length - 1];
}
function sampleWeighted(pool, n){
  const remaining = pool.slice(), chosen = [];
  while(chosen.length < n && remaining.length){
    const total = remaining.reduce((s,q)=> s + weightFor(q.id), 0);
    let r = Math.random() * total, idx = 0;
    for(let i=0;i<remaining.length;i++){ r -= weightFor(remaining[i].id); if(r <= 0){ idx=i; break; } }
    chosen.push(remaining.splice(idx,1)[0]);
  }
  return chosen;
}
/* representative (uniform) sample — used for the exam so it isn't all weak items */
function sampleUniform(pool, n){
  const a = pool.slice();
  for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
  return a.slice(0, Math.min(n, a.length));
}

/* ---------- filtering by enabled types ---------- */
function enabledPool(){
  const tf = document.getElementById("optTF").checked;
  const mc = document.getElementById("optMC").checked;
  return QUESTIONS.filter(q =>
    (q.type === "tf" && tf) || (q.type === "mc" && mc)
  );
}

/* ---------- answer helpers ---------- */
function correctValOf(q){ return q.type==="tf" ? q.answer : q.correct; }
function isAnswerCorrect(q, val){ return val === correctValOf(q); }
function answerLabel(q, val){
  if(val === undefined || val === null) return "(no answer)";
  if(q.type === "tf") return val ? "True" : "False";
  return String.fromCharCode(65+val) + ". " + q.choices[val];
}

/* ============================================================
   SESSION STATE
   ============================================================ */
let session = null;
let timerId = null;

function startSession(mode){
  let pool = enabledPool();
  if(pool.length === 0){
    alert("Please enable at least one question type (True/False or Multiple choice).");
    return;
  }

  if(mode === "weak"){
    let weak = pool.filter(q => { const s = stats[q.id]; return !s || s.level < MASTERED_AT; });
    if(weak.length === 0){ alert("Nice — nothing weak right now! Showing a full set instead."); weak = pool; }
    pool = weak;
  }

  let queue = null, isExam = false, timeLimit = 0;

  if(mode === "50"){
    queue = sampleWeighted(pool, Math.min(FIFTY_COUNT, pool.length));
  } else if(mode === "weak"){
    queue = sampleWeighted(pool, pool.length);
  } else if(mode === "exam"){
    isExam = true;
    const len = parseInt(document.getElementById("examLen").value, 10);
    timeLimit = parseInt(document.getElementById("examTime").value, 10) * 60; // seconds
    queue = sampleUniform(pool, Math.min(len, pool.length));
  }

  session = {
    mode, pool, queue, index:0,
    answered:0, correct:0,
    current:null, answeredThis:false,
    missed:[], lastId:null,
    isExam, responses:{}, timeLeft:timeLimit
  };

  showScreen("quiz");
  setupTimer(isExam, timeLimit);
  nextQuestion();
}

/* ---------- timer ---------- */
function setupTimer(isExam, seconds){
  const el = document.getElementById("examTimer");
  stopTimer();
  if(isExam && seconds > 0){
    el.classList.remove("hidden","warn");
    renderTimer();
    timerId = setInterval(()=>{
      session.timeLeft--;
      renderTimer();
      if(session.timeLeft <= 0){ stopTimer(); endSession(true); }
    }, 1000);
  } else {
    el.classList.add("hidden");
  }
}
function renderTimer(){
  const el = document.getElementById("examTimer");
  const t = Math.max(0, session.timeLeft);
  const m = Math.floor(t/60), s = t%60;
  el.textContent = `${m}:${String(s).padStart(2,"0")}`;
  el.classList.toggle("warn", t <= 60);
}
function stopTimer(){ if(timerId){ clearInterval(timerId); timerId=null; } }

/* ---------- question flow ---------- */
function nextQuestion(){
  if(session.queue){
    if(session.index >= session.queue.length){ endSession(); return; }
    session.current = session.queue[session.index];
  } else {
    session.current = pickWeighted(session.pool, session.lastId);
  }
  session.lastId = session.current.id;
  session.answeredThis = false;
  renderQuestion(session.current);
}
function goNext(){
  if(session.queue) session.index++;
  nextQuestion();
}

/* ============================================================
   RENDER
   ============================================================ */
function renderQuestion(q){
  document.getElementById("qType").textContent =
    q.type === "tf" ? "TRUE / FALSE" : "MULTIPLE CHOICE";
  document.getElementById("qText").textContent = q.q;

  const choicesEl = document.getElementById("choices");
  choicesEl.innerHTML = "";

  const options = q.type === "tf"
    ? [{label:"True", val:true}, {label:"False", val:false}]
    : q.choices.map((c,i)=>({label:c, val:i}));

  options.forEach((opt,i)=>{
    const btn = document.createElement("button");
    btn.className = "choice";
    const key = q.type === "tf" ? (opt.val ? "T" : "F") : String.fromCharCode(65+i);
    btn.innerHTML = `<span class="key">${key}</span><span class="ctext"></span>`;
    btn.querySelector(".ctext").textContent = opt.label;
    btn.addEventListener("click", ()=>{
      if(session.isExam) selectExam(q, opt.val, btn, choicesEl);
      else answerPractice(q, opt.val, btn, choicesEl);
    });
    choicesEl.appendChild(btn);
  });

  // feedback always hidden on (re)render
  document.getElementById("feedback").classList.add("hidden");

  const nextBtn = document.getElementById("nextBtn");
  if(session.isExam){
    nextBtn.classList.remove("hidden");              // exam: can move on / skip anytime
    nextBtn.textContent = (session.index >= session.queue.length-1) ? "Finish ✓" : "Next →";
    // restore prior selection if revisiting (not used currently, but safe)
    const prev = session.responses[q.id];
    if(prev !== undefined){
      const idx = q.type==="tf" ? (prev?0:1) : prev;
      const b = choicesEl.children[idx];
      if(b) b.classList.add("selected");
    }
  } else {
    nextBtn.classList.add("hidden");
    nextBtn.textContent = "Next →";
  }

  updateProgressUI();
}

/* ---------- PRACTICE answering (immediate feedback) ---------- */
function answerPractice(q, val, btn, choicesEl){
  if(session.answeredThis) return;
  session.answeredThis = true;

  const ok = isAnswerCorrect(q, val);
  recordResult(q.id, ok); saveStats();

  session.answered++;
  if(ok) session.correct++;
  else session.missed.push({ q:q.q, exp:q.exp });

  const buttons = [...choicesEl.children];
  buttons.forEach((b,i)=>{
    b.classList.add("locked");
    const optVal = q.type === "tf" ? (i===0) : i;
    if(optVal === correctValOf(q)) b.classList.add("correct");
    else b.classList.add("dim");
  });
  if(!ok){ btn.classList.remove("dim"); btn.classList.add("wrong"); }

  const verdict = document.getElementById("verdict");
  verdict.textContent = ok ? "✓ Correct" : "✗ Incorrect";
  verdict.className = "verdict " + (ok ? "ok" : "no");
  document.getElementById("explain").textContent = q.exp;
  document.getElementById("feedback").classList.remove("hidden");
  document.getElementById("nextBtn").classList.remove("hidden");

  updateProgressUI();
}

/* ---------- EXAM selecting (no reveal) ---------- */
function selectExam(q, val, btn, choicesEl){
  session.responses[q.id] = val;
  [...choicesEl.children].forEach(b=> b.classList.remove("selected"));
  btn.classList.add("selected");
  updateProgressUI();
}

/* ---------- progress / live score ---------- */
function updateProgressUI(){
  const counter = document.getElementById("qCounter");
  const fill = document.getElementById("progressFill");
  const live = document.getElementById("scoreLive");

  if(session.queue){
    const total = session.queue.length;
    counter.textContent = `Question ${session.index+1} of ${total}`;
    fill.style.width = (100 * (session.index+1) / total) + "%";
  } else {
    counter.textContent = `Question ${session.answered + (session.answeredThis?0:1)} · Endless`;
    fill.style.width = "100%";
  }

  if(session.isExam){
    const ans = Object.keys(session.responses).length;
    live.textContent = `Answered ${ans}/${session.queue.length}`;
  } else {
    const pct = session.answered ? Math.round(100*session.correct/session.answered) : 0;
    live.textContent = `Score: ${session.correct}/${session.answered} (${pct}%)`;
  }
}

/* ============================================================
   RESULTS
   ============================================================ */
function endSession(timeUp){
  stopTimer();

  // For exam, grade now from recorded responses.
  if(session.isExam){
    session.answered = session.queue.length;
    session.correct = 0;
    session.review = [];
    session.queue.forEach(q=>{
      const sel = session.responses[q.id];
      const ok = sel !== undefined && isAnswerCorrect(q, sel);
      if(ok) session.correct++;
      if(sel !== undefined) recordResult(q.id, ok);   // only count answered toward mastery
      session.review.push({
        q:q.q, isCorrect:ok,
        your: answerLabel(q, sel),
        corr: answerLabel(q, correctValOf(q)),
        exp:q.exp
      });
    });
    saveStats();
  }

  const total = session.answered;
  const pct = total ? Math.round(100*session.correct/total) : 0;
  const passed = pct >= PASS_PCT;

  document.getElementById("bigScore").textContent = pct + "%";

  const badge = document.getElementById("passBadge");
  if(session.isExam){
    badge.classList.remove("hidden","pass","fail");
    badge.classList.add(passed ? "pass" : "fail");
    badge.textContent = passed ? "PASS" : "FAIL";
    document.getElementById("resultTitle").textContent =
      timeUp ? "⏱ Time's up — Exam graded" : "Exam Simulator — Results";
    document.getElementById("resultDetail").textContent =
      `${session.correct} of ${total} correct. ${passed ? "You cleared the 70% passing mark." : "70% is required to pass — keep drilling."}`;
  } else {
    badge.classList.add("hidden");
    document.getElementById("resultTitle").textContent =
      session.mode === "endless" ? "Endless run ended" : "Session complete";
    document.getElementById("resultDetail").textContent =
      `You answered ${session.correct} of ${total} correctly` +
      (pct>=PASS_PCT ? " — that's a passing score! (70% needed)" : " — keep drilling; 70% is passing.");
  }

  renderReview();
  showScreen("results");
}

function renderReview(){
  const wrap = document.getElementById("missedList");
  wrap.innerHTML = "";

  if(session.isExam){
    const wrong = session.review.filter(r=>!r.isCorrect).length;
    const h = document.createElement("h3");
    h.textContent = wrong ? `Review — ${wrong} missed of ${session.review.length}` : "Review — all correct 🎯";
    h.style.margin = "0 0 4px";
    wrap.appendChild(h);
    session.review.forEach(r=>{
      const d = document.createElement("div");
      d.className = "missed-item" + (r.isCorrect ? " ok" : "");
      d.innerHTML =
        `<div class="mq"></div>
         <div class="ma">Your answer: <span class="your ${r.isCorrect?"right":""}"></span></div>
         ${r.isCorrect ? "" : `<div class="ma">Correct: <span class="corr"></span></div>`}
         <div class="me"></div>`;
      d.querySelector(".mq").textContent = r.q;
      d.querySelector(".your").textContent = r.your;
      if(!r.isCorrect) d.querySelector(".corr").textContent = r.corr;
      d.querySelector(".me").textContent = r.exp;
      wrap.appendChild(d);
    });
    return;
  }

  // practice modes: missed-only
  if(session.missed.length){
    const h = document.createElement("h3");
    h.textContent = `Review — ${session.missed.length} missed`;
    h.style.margin = "0 0 4px";
    wrap.appendChild(h);
    session.missed.forEach(m=>{
      const d = document.createElement("div");
      d.className = "missed-item";
      d.innerHTML = `<div class="mq"></div><div class="me"></div>`;
      d.querySelector(".mq").textContent = m.q;
      d.querySelector(".me").textContent = m.exp;
      wrap.appendChild(d);
    });
  } else {
    const d = document.createElement("div");
    d.className = "muted";
    d.textContent = "Perfect run — nothing missed. 🎯";
    wrap.appendChild(d);
  }
}

/* ============================================================
   HOME STATS
   ============================================================ */
function renderHomeStats(){
  const ids = QUESTIONS.map(q=>q.id);
  let seen=0, mastered=0, totalAns=0, totalCorrect=0;
  ids.forEach(id=>{
    const s = stats[id];
    if(s && s.seen>0){ seen++; totalAns+=s.seen; totalCorrect+=s.correct; }
    if(s && s.level>=MASTERED_AT) mastered++;
  });
  const acc = totalAns ? Math.round(100*totalCorrect/totalAns) : 0;

  const grid = document.getElementById("statGrid");
  grid.innerHTML = "";
  [
    ["Questions", QUESTIONS.length],
    ["Seen", seen],
    ["Mastered", mastered],
    ["Accuracy", acc+"%"],
  ].forEach(([lbl,num])=>{
    const d = document.createElement("div");
    d.className = "stat";
    d.innerHTML = `<div class="num"></div><div class="lbl"></div>`;
    d.querySelector(".num").textContent = num;
    d.querySelector(".lbl").textContent = lbl;
    grid.appendChild(d);
  });

  const topics = {};
  QUESTIONS.forEach(q=>{
    topics[q.topic] = topics[q.topic] || {total:0, mast:0};
    topics[q.topic].total++;
    const s = stats[q.id];
    if(s && s.level>=MASTERED_AT) topics[q.topic].mast++;
  });
  const tm = document.getElementById("topicMastery");
  tm.innerHTML = "";
  Object.keys(topics).sort().forEach(name=>{
    const t = topics[name];
    const pct = Math.round(100*t.mast/t.total);
    const row = document.createElement("div");
    row.className = "tm-row";
    row.innerHTML =
      `<span class="tm-name"></span>
       <span class="tm-bar"><span style="width:${pct}%"></span></span>
       <span class="tm-pct">${pct}%</span>`;
    row.querySelector(".tm-name").textContent = name;
    tm.appendChild(row);
  });
}

/* ============================================================
   SCREENS / WIRING
   ============================================================ */
function showScreen(name){
  if(name !== "quiz") stopTimer();
  ["home","quiz","results"].forEach(s=>{
    document.getElementById(s).classList.toggle("hidden", s!==name);
  });
  if(name==="home") renderHomeStats();
  window.scrollTo({top:0, behavior:"smooth"});
}

document.querySelectorAll(".mode-card").forEach(card=>{
  card.addEventListener("click", ()=> startSession(card.dataset.mode));
});
document.getElementById("nextBtn").addEventListener("click", goNext);
document.getElementById("quitBtn").addEventListener("click", ()=> endSession());
document.getElementById("againBtn").addEventListener("click", ()=> startSession(session.mode));
document.getElementById("homeBtn").addEventListener("click", ()=> showScreen("home"));
document.getElementById("resetBtn").addEventListener("click", ()=>{
  if(confirm("Erase all saved progress and mastery on this device?")){
    stats = {}; localStorage.removeItem(STORE_KEY); renderHomeStats();
  }
});

/* keyboard: T/F, A–D or 1–4 to answer; Enter/→ for next */
document.addEventListener("keydown", (e)=>{
  if(document.getElementById("quiz").classList.contains("hidden")) return;
  if(e.key==="Enter" || e.key==="ArrowRight"){
    const nb = document.getElementById("nextBtn");
    if(!nb.classList.contains("hidden")){ goNext(); e.preventDefault(); }
    return;
  }
  if(!session) return;
  const allowSelect = session.isExam || !session.answeredThis;
  if(allowSelect){
    const btns = [...document.getElementById("choices").children];
    const k = e.key.toLowerCase();
    let idx = -1;
    if(session.current.type==="tf"){
      if(k==="t" || k==="1") idx=0;
      if(k==="f" || k==="2") idx=1;
    } else {
      if(/^[a-d]$/.test(k)) idx = k.charCodeAt(0)-97;
      if(/^[1-4]$/.test(k)) idx = parseInt(k,10)-1;
    }
    if(idx>=0 && btns[idx]) btns[idx].click();
  }
});

/* boot */
showScreen("home");
