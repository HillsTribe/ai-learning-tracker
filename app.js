/* =========================================================
   AI Learning Tracker — App logic (Batch 1)
   ========================================================= */
const STORAGE_KEY = "aiTracker.v1";

const defaultState = {
  version: 1,
  settings: {
    startDate: new Date().toISOString().slice(0, 10),
    dailyTargetMin: 60,
    weeklyDays: 5,
    theme: "dark",
    reminders: false,
    paused: false
  },
  lessons: {},      // index -> { complete, notes, bookmarked, quizScore }
  quizzes: {},      // "wX" -> score
  exercises: {},    // id -> { complete, note }
  projects: {},     // id -> { status, repo, notes }
  reports: { daily: {}, weekly: {}, monthly: {} },
  streak: { days: [], lastStudy: null, longest: 0 },
  theme: "dark"
};

let state = loadState();
let currentView = "dashboard";

/* ---------- Persistence ---------- */
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    const parsed = JSON.parse(raw);
    return migrate(parsed);
  } catch (e) {
    console.warn("Load failed, using defaults", e);
    return structuredClone(defaultState);
  }
}
function migrate(data) {
  const base = structuredClone(defaultState);
  const merged = { ...base, ...data, settings: { ...base.settings, ...(data.settings || {}) } };
  merged.version = 1;
  return merged;
}
function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    toast("Could not save — storage may be full.");
  }
}

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
function todayISO() { return new Date().toISOString().slice(0, 10); }
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => (t.hidden = true), 2600);
}
function confirmDialog(title, msg) {
  return new Promise((resolve) => {
    const dlg = $("#confirmDialog");
    $("#confirmTitle").textContent = title;
    $("#confirmMsg").textContent = msg;
    const onClose = () => {
      dlg.removeEventListener("close", onClose);
      resolve(dlg.returnValue === "ok");
    };
    dlg.addEventListener("close", onClose);
    dlg.showModal();
  });
}
function escapeHtml(s = "") {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ---------- Progress calculations ---------- */
function allLessons() { return getAllLessons(); }
function completedCount() {
  return Object.values(state.lessons).filter((l) => l && l.complete).length;
}
function overallPct() {
  const total = totalLessonCount();
  if (!total) return 0;
  return Math.round((completedCount() / total) * 100);
}
function currentLessonIndex() {
  const lessons = allLessons();
  for (let i = 0; i < lessons.length; i++) {
    const rec = state.lessons[i];
    if (!rec || !rec.complete) return i;
  }
  return lessons.length ? lessons.length - 1 : 0;
}
function currentLesson() {
  const idx = currentLessonIndex();
  return { lesson: allLessons()[idx], index: idx };
}
function quizAverage() {
  const scores = Object.values(state.quizzes);
  if (!scores.length) return 0;
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
}
function computeStreak() {
  const days = new Set(state.streak.days);
  let streak = 0;
  let d = new Date();
  while (true) {
    const iso = d.toISOString().slice(0, 10);
    if (days.has(iso)) { streak++; d.setDate(d.getDate() - 1); }
    else break;
  }
  return streak;
}
function markStudyToday() {
  const iso = todayISO();
  if (!state.streak.days.includes(iso)) state.streak.days.push(iso);
  state.streak.lastStudy = iso;
  const s = computeStreak();
  if (s > (state.streak.longest || 0)) state.streak.longest = s;
  saveState();
}

/* ---------- Theme ---------- */
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  state.theme = theme;
  state.settings.theme = theme;
  $("#themeSwitch").checked = theme === "dark";
  saveState();
}

/* ---------- Router ---------- */
const views = {};
function registerView(name, fn) { views[name] = fn; }
function navigate(view) {
  if (!views[view]) view = "dashboard";
  currentView = view;
  $$(".nav-item").forEach((b) => b.removeAttribute("aria-current"));
  $$(".bn-item").forEach((b) => b.removeAttribute("aria-current"));
  $$(`.nav-item[data-view="${view}"]`).forEach((b) => b.setAttribute("aria-current", "page"));
  $$(`.bn-item[data-view="${view}"]`).forEach((b) => b.setAttribute("aria-current", "page"));
  $("#main").innerHTML = "";
  views[view]($("#main"));
  closeSidebar();
  window.scrollTo({ top: 0 });
  location.hash = view;
}

/* ---------- Sidebar / mobile ---------- */
function openSidebar() { $("#sidebar").classList.add("open"); $("#overlay").hidden = false; $("#menuBtn").setAttribute("aria-expanded", "true"); }
function closeSidebar() { $("#sidebar").classList.remove("open"); $("#overlay").hidden = true; $("#menuBtn").setAttribute("aria-expanded", "false"); }

/* =========================================================
   VIEWS
   ========================================================= */

/* ----- Dashboard ----- */
registerView("dashboard", (root) => {
  const { lesson, index } = currentLesson();
  const pct = overallPct();
  const streak = computeStreak();
  const qavg = quizAverage();
  const completed = completedCount();
  const total = totalLessonCount();

  root.innerHTML = `
    <section class="card" style="margin-bottom:14px">
      <h2>Welcome back 👋</h2>
      <p class="muted">Your 12-month academy. Small steps, every day.</p>
      <div style="margin:14px 0">
        <div class="progress" aria-label="Overall progress"><span style="width:${pct}%"></span></div>
        <p class="small muted" style="margin-top:6px">${pct}% complete · ${completed}/${total} lessons</p>
      </div>
      <button class="btn btn-primary btn-block" id="continueBtn">
        Continue Learning → ${lesson ? escapeHtml(lesson.title) : "Start"}
      </button>
    </section>

    <section class="grid cols-3" style="margin-bottom:14px">
      <div class="card stat"><div class="num">${streak}</div><div class="lbl">Current streak</div></div>
      <div class="card stat"><div class="num">${state.streak.longest || 0}</div><div class="lbl">Longest streak</div></div>
      <div class="card stat"><div class="num">${qavg}%</div><div class="lbl">Quiz average</div></div>
    </section>

    <section class="card" style="margin-bottom:14px">
      <h3>Last 30 days</h3>
      <div class="heatmap" id="heatmap"></div>
    </section>

    <section class="card">
      <h3>Today's focus</h3>
      ${lesson ? `
        <p><strong>Week ${lesson.weekNumber}: ${escapeHtml(lesson.weekTitle)}</strong></p>
        <p class="muted">${escapeHtml(lesson.title)}</p>
        <button class="btn" id="openLesson">Open lesson</button>
      ` : `<p class="muted">No lessons available.</p>`}
    </section>
  `;

  $("#continueBtn").onclick = () => navigate("lesson");
  const openBtn = $("#openLesson");
  if (openBtn) openBtn.onclick = () => navigate("lesson");

  // heatmap
  const hm = $("#heatmap");
  const days = new Set(state.streak.days);
  for (let i = 29; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    const el = document.createElement("div");
    el.className = "heat" + (days.has(iso) ? " on" : "");
    el.title = iso;
    hm.appendChild(el);
  }
});

/* ----- Roadmap ----- */
registerView("roadmap", (root) => {
  const lessons = allLessons();
  const byWeek = {};
  lessons.forEach((l, i) => {
    const key = `M${l.month} · W${l.weekNumber} — ${l.weekTitle}`;
    (byWeek[key] ||= []).push({ ...l, index: i });
  });
  root.innerHTML = `<h2>Learning Roadmap</h2><p class="muted">Months 1–2 available now (Batch 1). More batches follow.</p>
    <div class="list" id="roadmapList"></div>`;
  const list = $("#roadmapList");
  Object.entries(byWeek).forEach(([key, items]) => {
    const done = items.filter((x) => state.lessons[x.index]?.complete).length;
    const li = document.createElement("div");
    li.className = "card";
    li.innerHTML = `
      <h3>${escapeHtml(key)}</h3>
      <div class="progress" style="margin:8px 0"><span style="width:${Math.round(done/items.length*100)}%"></span></div>
      <p class="small muted">${done}/${items.length} lessons complete</p>
      <div class="list" style="margin-top:8px"></div>
    `;
    const inner = li.querySelector(".list");
    items.forEach((it) => {
      const b = document.createElement("button");
      b.className = "list-item";
      const done = state.lessons[it.index]?.complete;
      b.innerHTML = `<span class="grow">Day ${it.day}: ${escapeHtml(it.title)}</span>
        <span class="pill ${done ? "ok" : ""}">${done ? "Done" : "Open"}</span>`;
      b.onclick = () => { sessionStorage.setItem("openLessonIndex", it.index); navigate("lesson"); };
      inner.appendChild(b);
    });
    list.appendChild(li);
  });
});

/* ----- Lesson ----- */
registerView("lesson", (root) => {
  let idx = Number(sessionStorage.getItem("openLessonIndex"));
  if (Number.isNaN(idx) || idx < 0) idx = currentLessonIndex();
  const lessons = allLessons();
  const lesson = lessons[idx];
  if (!lesson) { root.innerHTML = `<p>No lesson found.</p>`; return; }
  const rec = state.lessons[idx] || { complete: false, notes: "", bookmarked: false };

  root.innerHTML = `
    <div class="card">
      <p class="small muted">Month ${lesson.month} · Week ${lesson.weekNumber} · Day ${lesson.day}</p>
      <h2>${escapeHtml(lesson.title)}</h2>
      <p class="muted">${escapeHtml(lesson.why || "")}</p>

      <div class="lesson-block">
        <h3>Objectives</h3>
        <ul>${(lesson.objectives || []).map((o) => `<li>${escapeHtml(o)}</li>`).join("")}</ul>
      </div>

      <div class="lesson-block">
        <h3>Explanation</h3>
        <p>${escapeHtml(lesson.explanation || "")}</p>
      </div>

      ${lesson.vocabulary?.length ? `<div class="lesson-block"><h3>Vocabulary</h3><p>${lesson.vocabulary.map((v)=>`<span class="pill">${escapeHtml(v)}</span>`).join(" ")}</p></div>` : ""}

      ${lesson.examples?.length ? `<div class="lesson-block"><h3>Examples</h3><ul>${lesson.examples.map((e)=>`<li>${escapeHtml(e)}</li>`).join("")}</ul></div>` : ""}

      <div class="lesson-block">
        <h3>Guided exercise</h3>
        <p>${escapeHtml(lesson.exercise?.prompt || "")}</p>
        <p class="small muted">Hint: ${escapeHtml(lesson.exercise?.hint || "")}</p>
      </div>

      <div class="lesson-block">
        <h3>Independent challenge</h3>
        <p>${escapeHtml(lesson.challenge || "")}</p>
      </div>

      ${lesson.mistakes?.length ? `<div class="lesson-block"><h3>Common mistakes</h3><ul>${lesson.mistakes.map((m)=>`<li>${escapeHtml(m)}</li>`).join("")}</ul></div>` : ""}

      <div class="lesson-block">
        <h3>Knowledge check</h3>
        <div id="quizArea"></div>
      </div>

      <div class="lesson-block">
        <h3>Notes</h3>
        <textarea id="notesArea" placeholder="Your notes for this lesson...">${escapeHtml(rec.notes || "")}</textarea>
      </div>

      <div class="lesson-block">
        <h3>Summary</h3>
        <p>${escapeHtml(lesson.summary || "")}</p>
      </div>

      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px">
        <button class="btn" id="prevBtn" ${idx === 0 ? "disabled" : ""}>← Previous</button>
        <button class="btn btn-primary" id="completeBtn">${rec.complete ? "✓ Completed" : "Mark complete"}</button>
        <button class="btn" id="bookmarkBtn">${rec.bookmarked ? "★ Bookmarked" : "☆ Bookmark"}</button>
        <button class="btn" id="nextBtn" ${idx === lessons.length - 1 ? "disabled" : ""}>Next →</button>
      </div>
    </div>
  `;

  // quiz
  const quizArea = $("#quizArea");
  (lesson.quiz || []).forEach((q, qi) => {
    const wrap = document.createElement("div");
    wrap.className = "quiz-q";
    wrap.innerHTML = `<p><strong>${qi + 1}. ${escapeHtml(q.q)}</strong></p>`;
    q.options.forEach((opt, oi) => {
      const label = document.createElement("label");
      label.className = "quiz-opt";
      label.innerHTML = `<input type="radio" name="q${qi}" value="${oi}" /> <span>${escapeHtml(opt)}</span>`;
      wrap.appendChild(label);
    });
    const fb = document.createElement("div");
    fb.className = "feedback";
    wrap.appendChild(fb);
    quizArea.appendChild(wrap);
  });
  const checkBtn = document.createElement("button");
  checkBtn.className = "btn"; checkBtn.textContent = "Check answers";
  quizArea.appendChild(checkBtn);
  checkBtn.onclick = () => {
    let correct = 0;
    (lesson.quiz || []).forEach((q, qi) => {
      const sel = document.querySelector(`input[name="q${qi}"]:checked`);
      const fb = quizArea.querySelectorAll(".feedback")[qi];
      if (sel && Number(sel.value) === q.answer) { correct++; fb.textContent = "✓ Correct — " + q.why; fb.className = "feedback ok"; }
      else { fb.textContent = "✗ " + q.why; fb.className = "feedback bad"; }
    });
    toast(`Score: ${correct}/${(lesson.quiz||[]).length}`);
  };

  // actions
  $("#prevBtn").onclick = () => { sessionStorage.setItem("openLessonIndex", idx - 1); navigate("lesson"); };
  $("#nextBtn").onclick = () => { sessionStorage.setItem("openLessonIndex", idx + 1); navigate("lesson"); };
  $("#completeBtn").onclick = () => {
    const r = state.lessons[idx] || {};
    r.complete = !r.complete;
    r.notes = $("#notesArea").value;
    state.lessons[idx] = r;
    if (r.complete) markStudyToday();
    saveState();
    toast(r.complete ? "Lesson completed!" : "Marked incomplete.");
    navigate("lesson");
  };
  $("#bookmarkBtn").onclick = () => {
    const r = state.lessons[idx] || {};
    r.bookmarked = !r.bookmarked;
    state.lessons[idx] = r;
    saveState();
    toast(r.bookmarked ? "Bookmarked." : "Bookmark removed.");
    navigate("lesson");
  };
  $("#notesArea").addEventListener("change", (e) => {
    const r = state.lessons[idx] || {};
    r.notes = e.target.value;
    state.lessons[idx] = r;
    saveState();
  });
});

/* ----- Practice (placeholder for later batches, functional list) ----- */
registerView("practice", (root) => {
  root.innerHTML = `<h2>Practice &amp; Challenges</h2>
    <p class="muted">Structured challenges arrive in Batch 2. For now, your lesson exercises and challenges are the practice.</p>
    <div class="card"><p>Tip: revisit the "Independent challenge" in any completed lesson.</p></div>`;
});

/* ----- Projects ----- */
registerView("projects", (root) => {
  const projects = [];
  curriculum.forEach((m) => m.weeks.forEach((w) => {
    if (w.project) projects.push({ ...w.project, id: `m${m.month}w${w.weekNumber}`, week: w.weekNumber, month: m.month });
  }));
  root.innerHTML = `<h2>Project Workshop</h2><div class="list" id="projList"></div>`;
  const list = $("#projList");
  projects.forEach((p) => {
    const rec = state.projects[p.id] || {};
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${escapeHtml(p.title)}</h3>
      <p class="muted small">Month ${p.month} · Week ${p.week}</p>
      <p>${escapeHtml(p.description || "")}</p>
      <p class="small"><strong>Milestone:</strong> ${escapeHtml(p.milestone || "")}</p>
      <label>GitHub repo URL</label>
      <input type="text" id="repo-${p.id}" value="${escapeHtml(rec.repo || "")}" placeholder="https://github.com/..." />
      <label>Status</label>
      <select id="status-${p.id}">
        <option value="todo" ${rec.status === "todo" || !rec.status ? "selected" : ""}>Not started</option>
        <option value="doing" ${rec.status === "doing" ? "selected" : ""}>In progress</option>
        <option value="done" ${rec.status === "done" ? "selected" : ""}>Done</option>
      </select>
    `;
    card.querySelector(`#repo-${p.id}`).onchange = (e) => { (state.projects[p.id] ||= {}).repo = e.target.value; saveState(); };
    card.querySelector(`#status-${p.id}`).onchange = (e) => { (state.projects[p.id] ||= {}).status = e.target.value; saveState(); };
    list.appendChild(card);
  });
});

/* ----- Library ----- */
registerView("library", (root) => {
  const notes = Object.entries(state.lessons).filter(([, r]) => r && r.notes && r.notes.trim());
  const bookmarks = Object.entries(state.lessons).filter(([, r]) => r && r.bookmarked);
  const lessons = allLessons();
  root.innerHTML = `<h2>Knowledge Library</h2>
    <section class="card"><h3>Bookmarked lessons (${bookmarks.length})</h3><div id="bm"></div></section>
    <section class="card" style="margin-top:12px"><h3>Saved notes (${notes.length})</h3><div id="nt"></div></section>`;
  const bm = $("#bm");
  if (!bookmarks.length) bm.innerHTML = `<p class="muted small">No bookmarks yet.</p>`;
  bookmarks.forEach(([idx]) => {
    const l = lessons[Number(idx)];
    if (!l) return;
    const b = document.createElement("button");
    b.className = "list-item"; b.innerHTML = `<span class="grow">${escapeHtml(l.title)}</span>`;
    b.onclick = () => { sessionStorage.setItem("openLessonIndex", Number(idx)); navigate("lesson"); };
    bm.appendChild(b);
  });
  const nt = $("#nt");
  if (!notes.length) nt.innerHTML = `<p class="muted small">No notes yet.</p>`;
  notes.forEach(([idx, r]) => {
    const l = lessons[Number(idx)];
    if (!l) return;
    const d = document.createElement("div");
    d.className = "card"; d.style.marginBottom = "8px";
    d.innerHTML = `<strong>${escapeHtml(l.title)}</strong><p class="small">${escapeHtml(r.notes)}</p>`;
    nt.appendChild(d);
  });
});

/* ----- Lab (overview) ----- */
registerView("lab", (root) => {
  root.innerHTML = `<h2>AI &amp; Automation Lab</h2>
    <p class="muted">Deep AI/automation labs arrive in later batches (Months 7–10). Here's the topic map you'll cover:</p>
    <div class="card"><ul>
      <li>LLMs, tokens, context windows</li>
      <li>Prompt engineering &amp; structured outputs</li>
      <li>Function calling &amp; agents</li>
      <li>Webhooks &amp; automation workflows</li>
      <li>Embeddings, vector search, RAG</li>
      <li>Evaluation, safety &amp; costs</li>
    </ul></div>`;
});

/* ----- Reports ----- */
registerView("reports", (root) => {
  const iso = todayISO();
  const daily = state.reports.daily[iso] || {};
  root.innerHTML = `<h2>Reports &amp; Reflection</h2>
    <section class="card">
      <h3>Daily reflection (${iso})</h3>
      <label>What did I learn?</label><textarea id="r-learn">${escapeHtml(daily.learn || "")}</textarea>
      <label>What did I build?</label><textarea id="r-build">${escapeHtml(daily.build || "")}</textarea>
      <label>What was difficult?</label><textarea id="r-hard">${escapeHtml(daily.hard || "")}</textarea>
      <label>What do I still not understand?</label><textarea id="r-unsure">${escapeHtml(daily.unsure || "")}</textarea>
      <button class="btn btn-primary" id="saveReport" style="margin-top:10px">Save reflection</button>
      <button class="btn" id="exportReport" style="margin-top:10px">Export as JSON</button>
    </section>`;
  $("#saveReport").onclick = () => {
    state.reports.daily[iso] = {
      learn: $("#r-learn").value, build: $("#r-build").value,
      hard: $("#r-hard").value, unsure: $("#r-unsure").value
    };
    saveState(); toast("Reflection saved.");
  };
  $("#exportReport").onclick = () => download("report-" + iso + ".json", JSON.stringify(state.reports.daily[iso] || {}, null, 2));
});

/* ----- Statistics ----- */
registerView("stats", (root) => {
  const pct = overallPct();
  const completed = completedCount();
  const total = totalLessonCount();
  const qavg = quizAverage();
  root.innerHTML = `<h2>Statistics</h2>
    <div class="grid cols-2">
      <div class="card stat"><div class="num">${completed}</div><div class="lbl">Lessons complete</div></div>
      <div class="card stat"><div class="num">${total}</div><div class="lbl">Total lessons</div></div>
      <div class="card stat"><div class="num">${pct}%</div><div class="lbl">Overall</div></div>
      <div class="card stat"><div class="num">${qavg}%</div><div class="lbl">Quiz average</div></div>
      <div class="card stat"><div class="num">${computeStreak()}</div><div class="lbl">Current streak</div></div>
      <div class="card stat"><div class="num">${state.streak.longest || 0}</div><div class="lbl">Longest streak</div></div>
    </div>`;
});

/* ----- Settings ----- */
registerView("settings", (root) => {
  root.innerHTML = `<h2>Settings</h2>
    <section class="card">
      <label>Study start date</label>
      <input type="date" id="startDate" value="${state.settings.startDate}" />
      <label>Daily study target (minutes)</label>
      <input type="number" id="dailyTarget" value="${state.settings.dailyTargetMin}" min="10" max="480" />
      <label>Weekly study days</label>
      <input type="number" id="weeklyDays" value="${state.settings.weeklyDays}" min="1" max="7" />
      <button class="btn btn-primary" id="saveSettings" style="margin-top:10px">Save settings</button>
    </section>

    <section class="card" style="margin-top:12px">
      <h3>Data management</h3>
      <button class="btn" id="exportAll">Export all data (JSON)</button>
      <label style="margin-top:10px">Import backup</label>
      <input type="file" id="importFile" accept="application/json" />
      <button class="btn btn-danger" id="resetBtn" style="margin-top:10px">Reset all progress</button>
    </section>

    <section class="card" style="margin-top:12px">
      <h3>PWA / Offline</h3>
      <p class="small muted">Install via Chrome menu → "Install app" (requires HTTPS or localhost). See README for details.</p>
    </section>`;

  $("#saveSettings").onclick = () => {
    state.settings.startDate = $("#startDate").value;
    state.settings.dailyTargetMin = Number($("#dailyTarget").value);
    state.settings.weeklyDays = Number($("#weeklyDays").value);
    saveState(); toast("Settings saved.");
  };
  $("#exportAll").onclick = () => download("ai-tracker-backup.json", JSON.stringify(state, null, 2));
  $("#importFile").onchange = (e) => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed || typeof parsed !== "object") throw new Error("bad");
        state = migrate(parsed); saveState(); toast("Backup imported."); navigate("dashboard");
      } catch { toast("Invalid backup file."); }
    };
    reader.readAsText(file);
  };
  $("#resetBtn").onclick = async () => {
    const ok = await confirmDialog("Reset all progress?", "This deletes all lessons, notes, and reports. Cannot be undone.");
    if (ok) { localStorage.removeItem(STORAGE_KEY); state = structuredClone(defaultState); saveState(); toast("Reset complete."); navigate("dashboard"); }
  };
});

/* ---------- Utilities ---------- */
function download(filename, text) {
  const blob = new Blob([text], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

/* ---------- Init ---------- */
function init() {
  applyTheme(state.theme || "dark");
  $("#themeSwitch").addEventListener("change", (e) => applyTheme(e.target.checked ? "dark" : "light"));
  $("#themeBtn").onclick = () => applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  $("#menuBtn").onclick = openSidebar;
  $("#closeMenu").onclick = closeSidebar;
  $("#overlay").onclick = closeSidebar;
  $$(".nav-item").forEach((b) => (b.onclick = () => navigate(b.dataset.view)));
  $$(".bn-item").forEach((b) => (b.onclick = () => navigate(b.dataset.view)));

  // route from hash
  const hash = location.hash.replace("#", "");
  navigate(views[hash] ? hash : "dashboard");

  // PWA
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch((e) => console.warn("SW failed", e));
    });
  }
}

document.addEventListener("DOMContentLoaded", init);