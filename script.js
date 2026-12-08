// =========================================================================
// Renders the site from SITE_DATA (data.js). No edits needed here for
// day-to-day updates — only data.js changes.
// =========================================================================

let currentCourse = "honors";
let currentHonorsTab = "progress";
let currentPrecalcTab = "calendar";
let currentApCalcTab = "resources";

function statusLabel(s) {
  if (s === "covered") return "Covered";
  if (s === "in-progress") return "In progress";
  return "Not started yet";
}

function renderCourseTabs() {
  const el = document.getElementById("courseTabs");
  el.innerHTML = SITE_DATA.courses.map(c =>
    `<button class="course-tab ${c.id === currentCourse ? "active" : ""}" data-course="${c.id}">${c.label}</button>`
  ).join("");
  el.querySelectorAll(".course-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      currentCourse = btn.dataset.course;
      renderCourseTabs();
      renderMain();
    });
  });
}

// A short-lived, hard-to-miss banner for one-off notices (e.g. "no homework
// tonight, just watch the videos"). "showUntil" is an inclusive date string
// (YYYY-MM-DD, compared against the viewer's local date) — the banner just
// stops rendering after that day passes, no manual cleanup needed.
function renderAnnouncementBanner(announcement) {
  if (!announcement || !announcement.text) return "";
  if (announcement.showUntil) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const until = new Date(announcement.showUntil + "T23:59:59");
    if (today > until) return "";
  }
  return `<div class="announcement-banner">📣 ${announcement.text}</div>`;
}

function renderMain() {
  const main = document.getElementById("mainContent");
  if (currentCourse === "apcalc") {
    const msg = SITE_DATA.apcalc?.message || "This course hasn't been planned yet — check back soon!";
    main.innerHTML = `
      ${renderAnnouncementBanner(SITE_DATA.apcalc?.announcement)}
      <div class="placeholder-card" style="margin-bottom:14px;">${msg}</div>
      <div class="sub-tabs" id="apcalcSubTabs"></div>
      <div id="apcalcPanels"></div>
    `;
    const acTabs = [
      { id: "resources", label: "Resources & Practice" },
      { id: "prereq", label: "Prerequisite Skills" },
      { id: "deriver", label: "Deriver's License" },
      { id: "games", label: "Games" },
      { id: "calendar", label: "Calendar" }
    ];
    const acSubTabsEl = document.getElementById("apcalcSubTabs");
    acSubTabsEl.innerHTML = acTabs.map(t =>
      `<button class="sub-tab ${t.id === currentApCalcTab ? "active" : ""}" data-tab="${t.id}">${t.label}</button>`
    ).join("");
    acSubTabsEl.querySelectorAll(".sub-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        currentApCalcTab = btn.dataset.tab;
        renderMain();
      });
    });
    const acPanels = document.getElementById("apcalcPanels");
    if (currentApCalcTab === "calendar") {
      acPanels.innerHTML = renderApCalcCalendarTab();
      wireApCalcCalendarInteractivity();
      wirePrereqSkillsInteractivity();
    } else if (currentApCalcTab === "games") {
      acPanels.innerHTML = renderApCalcGames(SITE_DATA.apcalc?.games || []);
    } else if (currentApCalcTab === "deriver") {
      acPanels.innerHTML = renderDeriversLicense(SITE_DATA.apcalc?.deriversLicense || []);
      wirePrereqSkillsInteractivity();
    } else if (currentApCalcTab === "prereq") {
      acPanels.innerHTML =
        renderPrereqSkills(SITE_DATA.apcalc?.prereqSkills || []) +
        renderParentFunctionPractice(SITE_DATA.apcalc?.parentFunctionPractice || []);
      wirePrereqSkillsInteractivity();
    } else {
      acPanels.innerHTML =
        renderApCalcUnits(SITE_DATA.apcalc?.units || []) +
        renderApCalcUnitVideos(SITE_DATA.apcalc?.unitVideos || []);
      wirePrereqSkillsInteractivity();
    }
    return;
  }
  if (currentCourse === "precalc") {
    const msg = SITE_DATA.precalc?.message || "This course hasn't been planned yet — check back soon!";
    main.innerHTML = `
      ${renderAnnouncementBanner(SITE_DATA.precalc?.announcement)}
      <div class="placeholder-card" style="margin-bottom:14px;">${msg}</div>
      <div class="sub-tabs" id="precalcSubTabs"></div>
      <div id="precalcPanels"></div>
    `;
    const pTabs = [
      { id: "resources", label: "Unit Resources" },
      { id: "videos", label: "Lesson Videos" },
      { id: "calendar", label: "Course Calendar" },
      { id: "bellringers", label: "Bellringers" }
    ];
    const pSubTabsEl = document.getElementById("precalcSubTabs");
    pSubTabsEl.innerHTML = pTabs.map(t =>
      `<button class="sub-tab ${t.id === currentPrecalcTab ? "active" : ""}" data-tab="${t.id}">${t.label}</button>`
    ).join("");
    pSubTabsEl.querySelectorAll(".sub-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        currentPrecalcTab = btn.dataset.tab;
        renderMain();
      });
    });
    const pPanels = document.getElementById("precalcPanels");
    if (currentPrecalcTab === "calendar") pPanels.innerHTML = renderCourseCalendar(SITE_DATA.precalc?.units || []);
    else if (currentPrecalcTab === "bellringers") pPanels.innerHTML = renderBellringers(SITE_DATA.precalc?.bellringers || []);
    else if (currentPrecalcTab === "videos") pPanels.innerHTML = renderPrecalcLessonVideos(SITE_DATA.precalc?.lessonVideos || []);
    else pPanels.innerHTML =
      renderApCalcUnits(SITE_DATA.precalc?.unitResources || []) +
      renderApCalcUnitVideos(SITE_DATA.precalc?.unitVideos || []);
    return;
  }
  main.innerHTML = `
    ${renderAnnouncementBanner(SITE_DATA.honors.announcement)}
    <div class="sub-tabs" id="honorsSubTabs"></div>
    <div id="honorsPanels"></div>
  `;
  const tabs = [
    { id: "progress", label: "Progress" },
    { id: "calendar", label: "Calendar" },
    { id: "rubric", label: "Standards Rubric" },
    { id: "board", label: "Board Work" },
    { id: "practice", label: "Practice & Videos" },
    { id: "lessonvideos", label: "Math Medic Videos" },
    { id: "bellringers", label: "Bellringers" }
  ];
  const subTabsEl = document.getElementById("honorsSubTabs");
  subTabsEl.innerHTML = tabs.map(t =>
    `<button class="sub-tab ${t.id === currentHonorsTab ? "active" : ""}" data-tab="${t.id}">${t.label}</button>`
  ).join("");
  subTabsEl.querySelectorAll(".sub-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      currentHonorsTab = btn.dataset.tab;
      renderMain();
    });
  });

  const panels = document.getElementById("honorsPanels");
  if (currentHonorsTab === "progress") panels.innerHTML = renderProgress();
  else if (currentHonorsTab === "calendar") panels.innerHTML = renderHonorsCalendarTab();
  else if (currentHonorsTab === "rubric") panels.innerHTML = renderRubric();
  else if (currentHonorsTab === "board") panels.innerHTML = renderBoardWork();
  else if (currentHonorsTab === "practice") panels.innerHTML = renderPractice();
  else if (currentHonorsTab === "lessonvideos") {
    const honorsUnits = SITE_DATA.honors.lessonVideoUnits || [];
    panels.innerHTML = renderPrecalcLessonVideos(
      (SITE_DATA.precalc?.lessonVideos || []).filter(u => honorsUnits.includes(u.unit)),
      "Missed a lesson, or want to see it again? Each link opens that lesson on Math Medic in a new tab, where you'll find the lesson video. You will be asked for the class password. Ask Mrs. Nield if you don't have it. You can also find each video on its day in the Calendar tab.",
      "Math Medic Videos"
    );
  }
  else if (currentHonorsTab === "bellringers") panels.innerHTML = renderBellringers(SITE_DATA.honors.bellringers);

  if (currentHonorsTab === "calendar") wireHonorsCalendarInteractivity();
  if (currentHonorsTab === "practice") wirePracticeInteractivity();
}

function renderProgress() {
  const units = SITE_DATA.honors.units;
  let html = `
    <div class="card">
      <h2 class="section-title">Where We Are</h2>
      <div class="legend">
        <span><span class="status-dot not-started"></span> Not started yet</span>
        <span><span class="status-dot in-progress"></span> In progress</span>
        <span><span class="status-dot covered"></span> Covered</span>
      </div>
  `;
  units.forEach(unit => {
    html += `<h3 style="color:var(--navy);margin-bottom:6px;">${unit.name}</h3>`;
    unit.objectives.forEach(o => {
      html += `
        <div class="obj-row">
          <span class="status-dot ${o.status}"></span>
          <div class="obj-main">
            <span class="obj-id">${o.id}</span>${o.target}
            <span class="obj-teks">${o.teks}</span>
          </div>
          <span class="obj-status-label">${statusLabel(o.status)}${o.dates ? " · " + o.dates : ""}</span>
        </div>
      `;
    });
  });
  html += `</div>`;
  return html;
}

function getObjectiveById(id) {
  const objectives = SITE_DATA.honors.units.flatMap(u => u.objectives);
  return objectives.find(o => o.id === id);
}

// Combines that day's covered objective (dailyLog), its bellringer, its
// board work photos, and any attached notes/DeltaMath into one block —
// everything an absent student needs for that date, in one place. Shared by
// the Honors Calendar tab (for logged/past days).
function renderHonorsDayLogContent(date) {
  const dailyLog = SITE_DATA.honors.dailyLog || [];
  const boardWork = SITE_DATA.honors.boardWork || [];
  const bellringers = SITE_DATA.honors.bellringers || [];
  const dayNotes = SITE_DATA.honors.dayNotes || [];

  const covered = dailyLog.filter(e => e.date === date);
  const bell = bellringers.find(b => b.date === date && isBellringerRevealed(b));
  const boards = boardWork.filter(b => b.date === date);
  const notesForDate = dayNotes.filter(n => n.date === date);

  let html = "";

  if (covered.length) {
    const coveredText = covered.map(e => {
      const obj = getObjectiveById(e.objective);
      return obj ? `${obj.id} — ${obj.target}` : e.objective;
    }).join(", ");
    html += `<div class="miss-section"><strong>Covered:</strong> ${coveredText}</div>`;
  }

  if (bell) {
    html += `<div class="miss-section"><strong>Function of the Day${bell.number ? " #" + bell.number : ""}:</strong> ${bell.prompt}</div>`;
  }

  if (boards.length) {
    html += `<div class="miss-section"><strong>Board Work:</strong>
      <div class="board-grid" style="margin-top:8px;">`;
    boards.forEach(b => {
      html += `
        <div class="board-item">
          <img src="${b.image}" alt="Board work from ${b.date}" loading="lazy">
          ${b.caption ? `<div class="cap">${b.caption}</div>` : ""}
        </div>
      `;
    });
    html += `</div></div>`;
  }

  notesForDate.forEach(n => {
    if (n.notes) {
      html += `<div class="miss-section"><strong>Notes:</strong><br>
        <a class="download-btn" href="${n.notes.file}" target="_blank" rel="noopener" style="margin-top:6px;">⬇ ${n.notes.label}</a>
      </div>`;
    }
    if (n.deltamath && n.deltamath.length) {
      html += `<div class="miss-section"><strong>DeltaMath:</strong><br>` +
        n.deltamath.map(dm => `<a class="download-btn" href="${dm.url}" target="_blank" rel="noopener" style="margin-top:6px;margin-right:8px;">${dm.label}</a>`).join("") +
        `</div>`;
    }
    if (n.instructions) {
      html += `<div class="miss-section"><strong>Instructions:</strong> ${n.instructions}</div>`;
    }
  });

  if (!covered.length && !bell && !boards.length && !notesForDate.length) {
    html += `<div class="miss-section" style="color:var(--gray);font-style:italic;">Nothing posted for this day yet.</div>`;
  }

  return html;
}

function isHonorsDateLogged(dateStr) {
  const dailyLog = SITE_DATA.honors.dailyLog || [];
  const boardWork = SITE_DATA.honors.boardWork || [];
  const bellringers = SITE_DATA.honors.bellringers || [];
  const dayNotes = SITE_DATA.honors.dayNotes || [];
  return dailyLog.some(e => e.date === dateStr) ||
    boardWork.some(b => b.date === dateStr) ||
    bellringers.some(b => b.date === dateStr && isBellringerRevealed(b)) ||
    dayNotes.some(n => n.date === dateStr);
}

function getHonorsPlannedByDate() {
  const map = {};
  (SITE_DATA.honors.courseCalendar || []).forEach(unit => {
    (unit.schedule || []).forEach(day => { map[day.date] = day; });
  });
  return map;
}

// ---- Honors: merged Calendar tab. Same month-grid pattern as AP Calc's —
// replaces the separate Course Calendar and What Did I Miss? tabs. Past/
// logged days show what actually happened; future days show the plan from
// honors.courseCalendar (kept as a rolling ~2-week window, updated as Mrs.
// Nield gives day-by-day plans) with a "this may shift" disclaimer. A unit
// with no day-by-day plan yet still shows its broad one-line placeholder. ----
let honorsCalMonth = null;
let honorsCalSelectedDate = null;

function renderHonorsCalendarTab() {
  const planned = getHonorsPlannedByDate();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (!honorsCalMonth) honorsCalMonth = { year: today.getFullYear(), month: today.getMonth() };
  if (!honorsCalSelectedDate) honorsCalSelectedDate = dateToStr(today);

  let html = `<div class="card"><h2 class="section-title">Calendar</h2>
    <p class="rubric-note">Click any day — past days show what we covered, future days show the current plan (subject to change as pacing shifts).</p>`;
  html += renderHonorsCalMonthGrid(planned, today);
  html += `<div id="honorsCalDetail">${renderHonorsCalDetail(honorsCalSelectedDate, planned)}</div>`;
  html += `</div>`;
  return html;
}

function renderHonorsCalMonthGrid(planned, today) {
  const { year, month } = honorsCalMonth;
  const firstOfMonth = new Date(year, month, 1);
  const startWeekday = firstOfMonth.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthLabel = firstOfMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const todayStr = dateToStr(today);
  const dailyLog = SITE_DATA.honors.dailyLog || [];

  let html = `<div class="cal-month-nav">
    <button data-cal-nav="prev">‹ Prev</button>
    <span class="cal-month-label">${monthLabel}</span>
    <button data-cal-nav="next">Next ›</button>
  </div>`;

  html += `<div class="cal-grid">`;
  ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach(d => {
    html += `<div class="cal-weekday">${d}</div>`;
  });
  for (let i = 0; i < startWeekday; i++) html += `<div class="cal-day empty"></div>`;

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = dateToStr(new Date(year, month, day));
    const plan = planned[dateStr];
    const logForDate = dailyLog.filter(e => e.date === dateStr);
    const classes = ["cal-day"];
    if (dateStr === todayStr) classes.push("today");
    if (dateStr === honorsCalSelectedDate) classes.push("selected");

    let inner = `<div class="cal-day-num">${day}</div>`;
    if (logForDate.length) {
      const label = logForDate.map(e => {
        const obj = getObjectiveById(e.objective);
        return obj ? obj.id : e.objective;
      }).join(", ");
      inner += `<div class="cal-day-label" style="color:var(--green);font-weight:700;">${label}</div>`;
    } else if (plan) {
      const typeLabel = CALENDAR_TYPE_LABELS[plan.type] || plan.type;
      inner += `<span class="cal-badge cal-${plan.type}">${typeLabel}</span>`;
      if (plan.label) inner += `<div class="cal-day-label">${plan.label}</div>`;
      // Lesson days with a Math Medic video get a link right in the calendar square.
      const vid = plan.type === "lesson" ? findMathMedicLessonForLabel(plan.label, SITE_DATA.honors.lessonVideoUnits || []) : null;
      if (vid) inner += `<div class="cal-day-label" style="margin-top:3px;"><a href="${vid.url}" target="_blank" rel="noopener" onclick="event.stopPropagation()" style="font-weight:700;">▶ Video</a></div>`;
    }

    html += `<div class="${classes.join(" ")}" data-cal-date="${dateStr}">${inner}</div>`;
  }

  html += `</div>`;
  return html;
}

function renderHonorsCalDetail(dateStr, planned) {
  if (!dateStr) {
    return `<div class="empty-state">Click a day on the calendar above to see what we covered or what's planned.</div>`;
  }

  const isLogged = isHonorsDateLogged(dateStr);
  let html = `<h3 class="day-heading" style="margin-top:0;">${formatDateLabel(dateStr)}</h3>`;

  if (isLogged) {
    // A day with only posted extras (e.g. a DeltaMath link) and nothing logged
    // yet still shows its plan, so the link doesn't hide what's scheduled.
    const hasActivity = (SITE_DATA.honors.dailyLog || []).some(e => e.date === dateStr) ||
      (SITE_DATA.honors.boardWork || []).some(b => b.date === dateStr);
    const plan = planned[dateStr];
    if (!hasActivity && plan) {
      const typeLabel = CALENDAR_TYPE_LABELS[plan.type] || plan.type;
      html += `<div class="miss-section"><strong>Planned:</strong> <span class="cal-badge cal-${plan.type}">${typeLabel}</span> ${plan.label || ""}</div>`;
    }
    html += renderHonorsDayLogContent(dateStr);
    html += renderHonorsPlannedVideoLink(plan);
  } else {
    const plan = planned[dateStr];
    if (plan) {
      const typeLabel = CALENDAR_TYPE_LABELS[plan.type] || plan.type;
      html += `<div class="miss-section"><strong>Planned:</strong> <span class="cal-badge cal-${plan.type}">${typeLabel}</span> ${plan.label || ""}</div>
        ${renderHonorsPlannedVideoLink(plan)}
        <p class="rubric-note">This is the plan as of right now — it may shift if pacing changes.</p>`;
    } else {
      html += `<div class="empty-state">Nothing scheduled for this day.</div>`;
    }
  }

  return html;
}

function wireHonorsCalendarInteractivity() {
  document.querySelectorAll("#honorsPanels [data-cal-nav]").forEach(btn => {
    btn.addEventListener("click", () => {
      let { year, month } = honorsCalMonth;
      month += btn.dataset.calNav === "next" ? 1 : -1;
      if (month < 0) { month = 11; year -= 1; }
      if (month > 11) { month = 0; year += 1; }
      honorsCalMonth = { year, month };
      renderMain();
    });
  });
  document.querySelectorAll("#honorsPanels [data-cal-date]").forEach(cell => {
    cell.addEventListener("click", () => {
      honorsCalSelectedDate = cell.dataset.calDate;
      renderMain();
    });
  });
}

// AP Calc has no bellringers and no objective catalog to look up against —
// dailyLog entries just carry their own label text directly. A dailyLog or
// boardWork entry with no "period" field applies to both periods (the normal
// case, since most days 3rd and 5th do the same thing). Give an entry a
// "period" of "3rd" or "5th" only on days the two sections actually diverge —
// that day then renders as two labeled sub-blocks instead of one.
const APCALC_PERIODS = ["3rd", "5th"];

// ---- AP Calc: merged Calendar tab. One month-grid calendar that replaces
// the separate Course Calendar and What Did I Miss? tabs — click a day to
// see either what actually happened (once it's been logged) or, for a day
// that hasn't happened yet, the current plan from the pacing calendar. A
// logged day always wins over the plan, since the plan can go stale as
// pacing shifts. ----
let apCalcCalMonth = null; // { year, month(0-11) } — the month currently shown
let apCalcCalSelectedDate = null;

function getApCalcPlannedByDate() {
  const map = {};
  (SITE_DATA.apcalc?.courseCalendar || []).forEach(unit => {
    (unit.schedule || []).forEach(day => { map[day.date] = day; });
  });
  return map;
}

function isApCalcDateLogged(dateStr) {
  const dailyLog = SITE_DATA.apcalc?.dailyLog || [];
  const boardWork = SITE_DATA.apcalc?.boardWork || [];
  const dayDetails = SITE_DATA.apcalc?.dayDetails || {};
  return dailyLog.some(e => e.date === dateStr) ||
    boardWork.some(b => b.date === dateStr) ||
    (dateStr in dayDetails);
}

function dateToStr(dt) {
  return dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0");
}

function renderApCalcCalendarTab() {
  const planned = getApCalcPlannedByDate();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (!apCalcCalMonth) apCalcCalMonth = { year: today.getFullYear(), month: today.getMonth() };
  if (!apCalcCalSelectedDate) apCalcCalSelectedDate = dateToStr(today);

  let html = `<div class="card"><h2 class="section-title">Calendar</h2>
    <p class="rubric-note">Click any day — past days show what we covered, future days show the current plan (subject to change as pacing shifts).</p>`;
  html += renderApCalcCalMonthGrid(planned, today);
  html += `<div id="apcalcCalDetail">${renderApCalcCalDetail(apCalcCalSelectedDate, planned)}</div>`;
  html += `</div>`;
  return html;
}

function renderApCalcCalMonthGrid(planned, today) {
  const { year, month } = apCalcCalMonth;
  const firstOfMonth = new Date(year, month, 1);
  const startWeekday = firstOfMonth.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthLabel = firstOfMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const todayStr = dateToStr(today);
  const dailyLog = SITE_DATA.apcalc?.dailyLog || [];

  let html = `<div class="cal-month-nav">
    <button data-cal-nav="prev">‹ Prev</button>
    <span class="cal-month-label">${monthLabel}</span>
    <button data-cal-nav="next">Next ›</button>
  </div>`;

  html += `<div class="cal-grid">`;
  ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach(d => {
    html += `<div class="cal-weekday">${d}</div>`;
  });
  for (let i = 0; i < startWeekday; i++) html += `<div class="cal-day empty"></div>`;

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = dateToStr(new Date(year, month, day));
    const plan = planned[dateStr];
    const logForDate = dailyLog.filter(e => e.date === dateStr);
    const classes = ["cal-day"];
    if (dateStr === todayStr) classes.push("today");
    if (dateStr === apCalcCalSelectedDate) classes.push("selected");

    let inner = `<div class="cal-day-num">${day}</div>`;
    if (logForDate.length) {
      const label = logForDate.map(e => (e.period ? e.period + ": " : "") + e.label).join(" / ");
      inner += `<div class="cal-day-label" style="color:var(--green);font-weight:700;">${label}</div>`;
    } else if (plan) {
      const typeLabel = CALENDAR_TYPE_LABELS[plan.type] || plan.type;
      inner += `<span class="cal-badge cal-${plan.type}">${typeLabel}</span>`;
      if (plan.label) inner += `<div class="cal-day-label">${plan.label}</div>`;
    }

    html += `<div class="${classes.join(" ")}" data-cal-date="${dateStr}">${inner}</div>`;
  }

  html += `</div>`;
  return html;
}

// Parses a lesson number like "2.5" (or the leading part of "2.8 — End of
// 1st six weeks") into a comparable {major, minor} pair — a plain float
// would wrongly treat "2.10" as less than "2.2".
function parseLessonNum(s) {
  const m = String(s).trim().match(/^(\d+)\.(\d+)/);
  if (!m) return null;
  return { major: parseInt(m[1], 10), minor: parseInt(m[2], 10) };
}

function lessonNumInRange(num, rangeStr) {
  const parts = rangeStr.split("–").map(s => s.trim());
  const start = parseLessonNum(parts[0]);
  const end = parts[1] ? parseLessonNum(parts[1]) : start;
  if (!start || !end) return false;
  const cmp = (a, b) => a.major !== b.major ? a.major - b.major : a.minor - b.minor;
  return cmp(num, start) >= 0 && cmp(num, end) <= 0;
}

// Looks up the Unit Videos entry covering a given lesson number, so a future
// (not-yet-logged) calendar day can show its video link(s) instead of just
// the bare "Lesson 2.5" plan text.
function findApCalcVideosForLessonLabel(label) {
  const num = parseLessonNum(label);
  if (!num) return null;
  for (const unit of (SITE_DATA.apcalc?.unitVideos || [])) {
    for (const dayEntry of (unit.days || [])) {
      const segments = dayEntry.day.split(",").map(s => s.trim());
      if (segments.some(seg => lessonNumInRange(num, seg))) return dayEntry.videos;
    }
  }
  return null;
}

function renderApCalcCalDetail(dateStr, planned) {
  if (!dateStr) {
    return `<div class="empty-state">Click a day on the calendar above to see what we covered or what's planned.</div>`;
  }

  const dailyLog = SITE_DATA.apcalc?.dailyLog || [];
  const boardWork = SITE_DATA.apcalc?.boardWork || [];
  const logForDate = dailyLog.filter(e => e.date === dateStr);
  const boardsForDate = boardWork.filter(b => b.date === dateStr);
  const isLogged = isApCalcDateLogged(dateStr);

  let html = `<h3 class="day-heading" style="margin-top:0;">${formatDateLabel(dateStr)}</h3>`;

  // Show the test/FRQ day-of reminder even on a day that also has real
  // logged content (e.g. review video/files added for a test day) — it
  // shouldn't disappear just because other content got added. Skipped for
  // lesson-type plans, since those go stale as pacing shifts and would just
  // contradict whatever was actually logged.
  const planForDate = planned[dateStr];
  if (planForDate && isLogged && (planForDate.type === "test" || planForDate.type === "frq")) {
    const typeLabel = CALENDAR_TYPE_LABELS[planForDate.type] || planForDate.type;
    html += `<div class="miss-section"><strong>Scheduled:</strong> <span class="cal-badge cal-${planForDate.type}">${typeLabel}</span> ${planForDate.label || ""}
      <br><a class="download-btn" href="files/AP_Calc_Test_Cycle_Guide.docx" target="_blank" rel="noopener" style="margin-top:6px;">⬇ Test Cycle Guide</a>
    </div>`;
  }

  if (isLogged) {
    const periodsUsed = new Set();
    logForDate.forEach(e => periodsUsed.add(e.period || "both"));
    boardsForDate.forEach(b => periodsUsed.add(b.period || "both"));
    const diverges = periodsUsed.size > 1;

    if (!diverges) {
      html += renderApCalcDayDetailBlock(dateStr, null, logForDate, boardsForDate);
    } else {
      const groupOrder = ["both", ...APCALC_PERIODS];
      groupOrder.filter(g => periodsUsed.has(g)).forEach(group => {
        const groupPeriod = group === "both" ? null : group;
        const groupLog = logForDate.filter(e => (e.period || "both") === group);
        const groupBoards = boardsForDate.filter(b => (b.period || "both") === group);
        html += `<div style="margin-bottom:14px;padding-left:12px;border-left:3px solid var(--light);">
          <div style="font-weight:700;color:var(--navy);margin-bottom:6px;">${group === "both" ? "Both Periods" : group + " Period"}</div>
          ${renderApCalcDayDetailBlock(dateStr, groupPeriod, groupLog, groupBoards)}
        </div>`;
      });
    }
  } else {
    const plan = planned[dateStr];
    if (plan) {
      const typeLabel = CALENDAR_TYPE_LABELS[plan.type] || plan.type;
      html += `<div class="miss-section"><strong>Planned:</strong> <span class="cal-badge cal-${plan.type}">${typeLabel}</span> ${plan.label || ""}</div>
        <p class="rubric-note">This is the plan as of right now — it may shift if pacing changes.</p>`;
      if (plan.type === "test" || plan.type === "frq") {
        html += `<a class="download-btn" href="files/AP_Calc_Test_Cycle_Guide.docx" target="_blank" rel="noopener">⬇ Test Cycle Guide</a>`;
      }
      if (plan.type === "lesson") {
        const videos = findApCalcVideosForLessonLabel(plan.label);
        if (videos && videos.length) {
          html += `<div class="miss-section"><strong>Videos:</strong>
            <ul class="video-list">${videos.map(v => `<li><a href="${v.url}" target="_blank" rel="noopener">${v.title}</a></li>`).join("")}</ul>
          </div>`;
        }
      }
    } else {
      html += `<div class="empty-state">Nothing scheduled for this day.</div>`;
    }
  }

  return html;
}

function renderApCalcDayDetailBlock(date, period, covered, boards) {
  let html = "";

  if (covered.length) {
    const coveredText = covered.map(e => e.label).join(", ");
    html += `<div class="miss-section"><strong>Covered:</strong> ${coveredText}</div>`;
  }

  if (boards.length) {
    html += `<div class="miss-section"><strong>Board Work:</strong>
      <div class="board-grid" style="margin-top:8px;">`;
    boards.forEach(b => {
      html += `
        <div class="board-item">
          <img src="${b.image}" alt="Board work from ${b.date}">
          ${b.caption ? `<div class="cap">${b.caption}</div>` : ""}
        </div>
      `;
    });
    html += `</div></div>`;
  }

  html += renderApCalcDayDetail(date, period);

  return html;
}

function wireApCalcCalendarInteractivity() {
  document.querySelectorAll("#apcalcPanels [data-cal-nav]").forEach(btn => {
    btn.addEventListener("click", () => {
      let { year, month } = apCalcCalMonth;
      month += btn.dataset.calNav === "next" ? 1 : -1;
      if (month < 0) { month = 11; year -= 1; }
      if (month > 11) { month = 0; year += 1; }
      apCalcCalMonth = { year, month };
      renderMain();
    });
  });
  document.querySelectorAll("#apcalcPanels [data-cal-date]").forEach(cell => {
    cell.addEventListener("click", () => {
      apCalcCalSelectedDate = cell.dataset.calDate;
      renderMain();
    });
  });
}

function renderApCalcDayDetail(date, period) {
  const raw = (SITE_DATA.apcalc?.dayDetails || {})[date];
  if (!raw) {
    return `<div class="miss-section" style="color:var(--gray);font-style:italic;">No detail posted for this day yet.</div>`;
  }

  // dayDetails[date] is either a single shared detail object (the normal
  // case), or — on a day that diverges — an object keyed by period ("3rd" /
  // "5th") each holding their own detail object.
  const isPerPeriod = APCALC_PERIODS.some(p => p in raw);
  let d;
  if (isPerPeriod) {
    d = period ? raw[period] : null;
    if (!d) {
      return `<div class="miss-section" style="color:var(--gray);font-style:italic;">No detail posted for this day yet.</div>`;
    }
  } else {
    d = raw;
  }

  const idSuffix = date + (period ? "-" + period : "");
  let html = "";

  if (d.notes) {
    html += `<div class="miss-section"><strong>Notes:</strong><br>
      <a class="download-btn" href="${d.notes.file}" target="_blank" rel="noopener" style="margin-top:6px;">⬇ ${d.notes.label}</a>
    </div>`;
  }

  if (d.homework && d.homework.length) {
    html += `<div class="miss-section"><strong>Homework:</strong><br>` +
      d.homework.map(h => `<a class="download-btn" href="${h.file}" target="_blank" rel="noopener" style="margin-top:6px;margin-right:8px;">⬇ ${h.label}</a>`).join("") +
      `</div>`;
  }

  if (d.homeworkAnswers && d.homeworkAnswers.length) {
    html += `<div class="miss-section"><strong>Homework Answers:</strong><br>` +
      d.homeworkAnswers.map(h => `<a class="download-btn" href="${h.file}" target="_blank" rel="noopener" style="margin-top:6px;margin-right:8px;">⬇ ${h.label}</a>`).join("") +
      `</div>`;
  }

  if (d.videos && d.videos.length) {
    html += `<div class="miss-section"><strong>Videos:</strong>
      <ul class="video-list">` + d.videos.map(v => `<li><a href="${v.url}" target="_blank" rel="noopener">${v.title}</a></li>`).join("") + `</ul>
    </div>`;
  }

  if (d.practice && d.practice.length) {
    html += `<div class="miss-section"><strong>Practice:</strong>` +
      d.practice.map((qa, i) => `
        <div class="qa-item">
          <div class="qa-prompt">${i + 1}. ${qa.prompt}</div>
          <button class="reveal-btn" data-target="miss-${idSuffix}-ans-${i}">Show answer</button>
          <div class="qa-answer" id="miss-${idSuffix}-ans-${i}">${qa.answer}</div>
        </div>
      `).join("") +
      `</div>`;
  }

  if (d.deltamath && d.deltamath.length) {
    html += `<div class="miss-section"><strong>DeltaMath:</strong><br>` +
      d.deltamath.map(dm => `<a class="download-btn" href="${dm.url}" target="_blank" rel="noopener" style="margin-top:6px;margin-right:8px;">${dm.label}</a>`).join("") +
      `</div>`;
  } else {
    html += `<div class="miss-section"><strong>DeltaMath:</strong> <span style="color:var(--gray);font-style:italic;">No DeltaMath assignment posted yet.</span></div>`;
  }

  if (d.assignments && d.assignments.length) {
    html += `<div class="miss-section"><strong>Assignment:</strong><br>` +
      d.assignments.map(a => `<a class="download-btn" href="${a.file}" target="_blank" rel="noopener" style="margin-top:6px;margin-right:8px;">⬇ ${a.label}</a>`).join("") +
      `</div>`;
  }

  if (d.tools && d.tools.length) {
    html += `<div class="miss-section"><strong>Tools:</strong><br>` +
      d.tools.map(t => `<a class="download-btn" href="${t.url}" target="_blank" rel="noopener" style="margin-top:6px;margin-right:8px;">🧮 ${t.label}</a>`).join("") +
      `</div>`;
  }

  return html;
}


function renderRubric() {
  const units = SITE_DATA.honors.units;
  let html = `
    <div class="card">
      <h2 class="section-title">Standards-Based Grading Rubric</h2>
      <p class="rubric-note">These are the skills you should master by the end of each unit — objectives aren't tied to a single class period and may stretch across multiple days. A blank Advanced cell means that skill is only assessed up through Intermediate.</p>
      <a class="download-btn" href="${SITE_DATA.honors.rubricFile}" target="_blank" rel="noopener">⬇ Download the full rubric (PDF)</a>
  `;
  units.forEach(unit => {
    html += `<h3 style="color:var(--navy);">${unit.name}</h3>`;
    html += `<table class="rubric"><thead><tr>
      <th>Obj #</th><th>Learning Target</th><th>TEKS</th><th>Basic</th><th>Intermediate</th><th>Advanced</th>
    </tr></thead><tbody>`;
    unit.objectives.forEach(o => {
      html += `<tr>
        <td><strong>${o.id}</strong></td>
        <td>${o.target}</td>
        <td>${o.teks}</td>
        <td class="basic-col">${o.basic || ""}</td>
        <td class="inter-col">${o.intermediate || ""}</td>
        <td class="adv-col">${o.advanced || ""}</td>
      </tr>`;
    });
    html += `</tbody></table>`;
  });
  html += `</div>`;
  return html;
}

// ---- Precalculus: pre-planned course calendar. Unlike Honors' day-to-day
// logging, this is built once per unit ahead of time (lessons, homework days,
// quizzes, review, test days already scheduled against real class dates), so
// an absent student can just look up the date they missed with zero ongoing
// effort from Mrs. Nield. ----
const CALENDAR_TYPE_LABELS = {
  lesson: "Lesson",
  homework: "Homework",
  quiz: "Quiz",
  review: "Review",
  test: "Test",
  final: "Final",
  frq: "FRQ",
  "no-school": "No School",
  note: "Note",
  project: "Project"
};

function renderCourseCalendar(units, showMissedDayNote) {
  units = units || [];
  showMissedDayNote = showMissedDayNote !== false;
  let html = `<div class="card"><h2 class="section-title">Course Calendar</h2>
    ${showMissedDayNote ? `<p class="rubric-note">Missed a day? Find the date below to see what we covered.</p>` : ""}`;

  if (!units.length) {
    html += `<div class="empty-state">The calendar hasn't been built yet — check back soon!</div>`;
  } else {
    units.forEach(unit => {
      html += `<h3 style="color:var(--navy);">${unit.name}</h3>`;
      html += `<table class="rubric"><thead><tr><th style="width:110px;">Date</th><th>Day</th></tr></thead><tbody>`;
      // Rows that share a date show the date once, in a merged (rowspan) cell.
      unit.schedule.forEach((day, i) => {
        const typeLabel = CALENDAR_TYPE_LABELS[day.type] || day.type;
        const isFirstOfDate = i === 0 || unit.schedule[i - 1].date !== day.date;
        let dateCell = "";
        if (isFirstOfDate) {
          let span = 1;
          while (i + span < unit.schedule.length && unit.schedule[i + span].date === day.date) span++;
          dateCell = `<td style="white-space:nowrap;"${span > 1 ? ` rowspan="${span}"` : ""}>${formatDateLabel(day.date)}</td>`;
        }
        html += `<tr>
          ${dateCell}
          <td><span class="cal-badge cal-${day.type}">${typeLabel}</span> ${day.label}</td>
        </tr>`;
      });
      html += `</tbody></table>`;
    });
  }
  html += `</div>`;
  return html;
}

function formatDateLabel(dateStr) {
  const parts = String(dateStr).split("-").map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return dateStr;
  const [y, m, d] = parts;
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

// Groups a flat array of {date, objective, ...} entries into
// [{ date, topics: [ [objectiveLabel, [items...]], ... ] }, ...]
// sorted newest date first, regardless of the order items were added in data.js.
function groupByDayAndTopic(items) {
  const byDate = {};
  items.forEach(item => {
    (byDate[item.date] = byDate[item.date] || []).push(item);
  });
  const dates = Object.keys(byDate).sort((a, b) => b.localeCompare(a));
  return dates.map(date => {
    const byTopic = {};
    byDate[date].forEach(item => {
      const topic = item.objective || "General";
      (byTopic[topic] = byTopic[topic] || []).push(item);
    });
    const topicOrder = Object.keys(byTopic).sort((a, b) => a.localeCompare(b));
    return { date, topics: topicOrder.map(t => [t, byTopic[t]]) };
  });
}

function renderBoardWork() {
  const items = SITE_DATA.honors.boardWork;
  let html = `<div class="card"><h2 class="section-title">Board Work</h2>`;
  if (!items.length) {
    html += `<div class="empty-state">No board work has been posted yet — check back after class!</div>`;
  } else {
    const grouped = groupByDayAndTopic(items);
    grouped.forEach(dayGroup => {
      html += `<h3 class="day-heading">${formatDateLabel(dayGroup.date)}</h3>`;
      dayGroup.topics.forEach(([topic, topicItems]) => {
        html += `<div class="topic-block">`;
        html += `<div class="topic-label">${topic}</div>`;
        html += `<div class="board-grid">`;
        topicItems.forEach(item => {
          html += `
            <div class="board-item">
              <img src="${item.image}" alt="Board work from ${item.date}" loading="lazy">
              ${item.caption ? `<div class="cap">${item.caption}</div>` : ""}
            </div>
          `;
        });
        html += `</div></div>`;
      });
    });
  }
  html += `</div>`;
  return html;
}

function renderPractice() {
  const objectives = SITE_DATA.honors.units.flatMap(u => u.objectives);
  const practice = SITE_DATA.honors.practice;
  const videos = SITE_DATA.honors.videos;
  let html = `
    <div class="card">
      <h2 class="section-title">Practice &amp; Videos</h2>
      <select class="obj-picker" id="objPicker">
        ${objectives.map(o => `<option value="${o.id}">${o.id} — ${o.target}</option>`).join("")}
      </select>
      <div id="practiceContent"></div>
    </div>
  `;
  return html;
}

function wirePracticeInteractivity() {
  const picker = document.getElementById("objPicker");
  const render = () => {
    const objId = picker.value;
    const items = SITE_DATA.honors.practice[objId] || [];
    const vids = SITE_DATA.honors.videos[objId] || [];
    const dmLink = (SITE_DATA.honors.deltamath || {})[objId];
    const vocabItems = (SITE_DATA.honors.vocab || {})[objId] || [];
    const graphItems = (SITE_DATA.honors.graphPractice || {})[objId] || [];

    let html = `<h3 style="color:var(--navy);">Videos</h3>`;
    if (!vids.length) {
      html += `<div class="empty-state">No videos posted yet for this objective.</div>`;
    } else {
      html += `<ul class="video-list">` + vids.map(v => `<li><a href="${v.url}" target="_blank" rel="noopener">${v.title}</a></li>`).join("") + `</ul>`;
    }

    html += `<h3 style="color:var(--navy);margin-top:20px;">DeltaMath Practice</h3>`;
    if (dmLink) {
      html += `<p class="rubric-note" style="margin-bottom:10px;">Log into your own DeltaMath account and this will take you straight to the assigned practice for ${objId}.</p>`;
      html += `<a class="download-btn" href="${dmLink}" target="_blank" rel="noopener">Go to DeltaMath Practice for ${objId}</a>`;
    } else {
      html += `<div class="empty-state">No DeltaMath assignment posted yet for this objective.</div>`;
    }

    html += `<h3 style="color:var(--navy);margin-top:20px;">Vocabulary Practice</h3>`;
    if (!vocabItems.length) {
      html += `<div class="empty-state">No vocabulary terms posted yet for this objective.</div>`;
    } else {
      html += `<div class="vocab-grid">` + vocabItems.map((v, i) => `
        <div class="flash-card">
          <div class="flash-term">${v.term}</div>
          <button class="reveal-btn" data-target="vocab-ans-${i}">Show definition</button>
          <div class="qa-answer" id="vocab-ans-${i}">${v.definition}</div>
        </div>
      `).join("") + `</div>`;
    }

    html += `<h3 style="color:var(--navy);margin-top:20px;">Graph Identification Practice</h3>`;
    if (!graphItems.length) {
      html += `<div class="empty-state">No graph identification practice posted yet for this objective.</div>`;
    } else {
      html += `<div class="graph-grid">` + graphItems.map((g, i) => `
        <div class="graph-card">
          <img src="${g.image}" alt="Graph to identify">
          <div class="qa-prompt">${g.prompt || "Identify this graph."}</div>
          <button class="reveal-btn" data-target="graph-ans-${i}">Show answer</button>
          <div class="qa-answer" id="graph-ans-${i}">${g.answer}</div>
        </div>
      `).join("") + `</div>`;
    }

    html += `<h3 style="color:var(--navy);margin-top:20px;">Practice Problems</h3>`;
    if (!items.length) {
      html += `<div class="empty-state">No practice problems posted yet for this objective.</div>`;
    } else {
      html += items.map((qa, i) => `
        <div class="qa-item">
          <div class="qa-prompt">${i + 1}. ${qa.prompt}</div>
          <button class="reveal-btn" data-target="ans-${i}">Show answer</button>
          <div class="qa-answer" id="ans-${i}">${qa.answer}</div>
        </div>
      `).join("");
    }
    document.getElementById("practiceContent").innerHTML = html;
    document.querySelectorAll(".reveal-btn").forEach(btn => {
      const showLabel = btn.textContent;
      const hideLabel = "Hide" + showLabel.replace(/^Show/, "");
      btn.addEventListener("click", () => {
        const ans = document.getElementById(btn.dataset.target);
        ans.classList.toggle("shown");
        btn.textContent = ans.classList.contains("shown") ? hideLabel : showLabel;
      });
    });
  };
  picker.addEventListener("change", render);
  render();
}

// Each day's "function of the day" bellringer stays hidden from students until
// this local hour on its date, then stays visible forever afterward (it becomes
// part of the archive for anyone who was absent). Relies on visitors' devices
// having the correct local time — fine for a school setting.
const BELLRINGER_REVEAL_HOUR = 16; // 4:00 PM

function bellringerRevealTime(dateStr) {
  const parts = String(dateStr).split("-").map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return null;
  const [y, m, d] = parts;
  return new Date(y, m - 1, d, BELLRINGER_REVEAL_HOUR, 0, 0);
}

function isBellringerRevealed(item) {
  const revealTime = bellringerRevealTime(item.date);
  if (!revealTime) return true; // fail-open on a malformed date rather than hiding it forever
  return new Date() >= revealTime;
}

function isSameLocalDate(dateStr, compareTo) {
  const parts = String(dateStr).split("-").map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return false;
  const [y, m, d] = parts;
  return y === compareTo.getFullYear() && (m - 1) === compareTo.getMonth() && d === compareTo.getDate();
}

function renderApCalcUnits(units) {
  units = units || [];
  let html = `<div class="card"><h2 class="section-title">Unit Resources</h2>`;
  if (!units.length) {
    html += `<div class="empty-state">No units posted yet — check back soon!</div>`;
  } else {
    units.forEach(unit => {
      html += `<h3 style="color:var(--navy);">${unit.name}</h3>`;
      (unit.resources || []).forEach(r => {
        html += `<a class="download-btn" href="${r.file}" target="_blank" rel="noopener" style="margin-right:10px;">⬇ ${r.label}</a>`;
      });
    });
  }
  html += `</div>`;
  return html;
}

function renderApCalcUnitVideos(unitVideos) {
  unitVideos = unitVideos || [];
  let html = `<div class="card"><h2 class="section-title">Unit Videos & DeltaMath</h2>`;
  if (!unitVideos.length) {
    html += `<div class="empty-state">No videos posted yet — check back soon!</div>`;
  } else {
    unitVideos.forEach(unit => {
      html += `<h3 style="color:var(--navy);">${unit.unit}</h3>`;
      (unit.days || []).forEach(d => {
        html += `<div class="topic-label">${d.day}</div>`;
        html += `<ul class="video-list">` + (d.videos || []).map(v =>
          `<li><a href="${v.url}" target="_blank" rel="noopener">${v.title}</a></li>`
        ).join("") + `</ul>`;
        if ((d.deltamath || []).length) {
          html += `<ul class="video-list">` + d.deltamath.map(dm =>
            `<li>📐 <a href="${dm.url}" target="_blank" rel="noopener">DeltaMath — ${dm.label}</a></li>`
          ).join("") + `</ul>`;
        }
        if (d.note) {
          html += `<p class="rubric-note" style="margin:4px 0 10px;">${d.note}</p>`;
        }
      });
    });
  }
  html += `</div>`;
  return html;
}

// Links to Math Medic lesson pages (each page has that lesson's video, which
// students open with the class password). Links only, nothing hosted here.
// The one shared list lives in SITE_DATA.precalc.lessonVideos.
function mathMedicLessonUrl(unit, day) {
  return `https://portal.mathmedic.com/lesson-plans/course/Precalculus/unit/${unit}/day/${day}/video`;
}

// Finds the Math Medic lesson a calendar label points to (the label has to
// start with the lesson number, like "4.1 — Right Triangle Trig"). Pass the
// list of units to look in, or null to look in all of them.
function findMathMedicLessonForLabel(label, unitNumbers) {
  const m = String(label || "").match(/^(\d+\.\d+)(?!\d)/);
  if (!m) return null;
  for (const u of (SITE_DATA.precalc?.lessonVideos || [])) {
    if (unitNumbers && !unitNumbers.includes(u.unit)) continue;
    const hit = (u.lessons || []).find(l => l[1] === m[1]);
    if (hit) return { url: mathMedicLessonUrl(u.unit, hit[0]), num: hit[1], title: hit[2] };
  }
  return null;
}

// Video link for a planned Honors lesson day, or "" if there isn't one.
function renderHonorsPlannedVideoLink(plan) {
  if (!plan || plan.type !== "lesson") return "";
  const lesson = findMathMedicLessonForLabel(plan.label, SITE_DATA.honors.lessonVideoUnits || []);
  if (!lesson) return "";
  return `<div class="miss-section"><strong>Math Medic video:</strong><br>
    <a class="download-btn" href="${lesson.url}" target="_blank" rel="noopener" style="margin-top:6px;">▶ ${lesson.num} — ${lesson.title}</a>
    <span class="rubric-note" style="margin-left:6px;">Opens on Math Medic. Ask Mrs. Nield for the class password.</span>
  </div>`;
}

function renderPrecalcLessonVideos(units, introText, title) {
  units = units || [];
  let html = `<div class="card"><h2 class="section-title">${title || "Lesson Videos"}</h2>
    <p class="rubric-note">${introText || "Missed a lesson, or want to see it again? Each link opens that lesson on Math Medic in a new tab, where you'll find the lesson video. You will be asked for the class password. Ask Mrs. Nield if you don't have it."}</p>`;
  if (!units.length) {
    html += `<div class="empty-state">No lesson videos posted yet — check back soon!</div>`;
  } else {
    units.forEach((u, ui) => {
      html += `<h3 style="color:var(--navy);margin-top:${ui === 0 ? 0 : 20}px;">${u.name}</h3><ul class="video-list">`;
      (u.lessons || []).forEach(([day, num, title]) => {
        const url = mathMedicLessonUrl(u.unit, day);
        html += `<li><a href="${url}" target="_blank" rel="noopener">${num} — ${title}</a></li>`;
      });
      html += `</ul>`;
    });
  }
  html += `</div>`;
  return html;
}

function renderApCalcGames(games) {
  games = games || [];
  let html = `<div class="card"><h2 class="section-title">Games</h2>
    <p class="rubric-note">Practice games for review. Each one opens in a new tab.</p>`;
  if (!games.length) {
    html += `<div class="empty-state">No games posted yet — check back soon!</div>`;
  } else {
    games.forEach((unit, ui) => {
      html += `<h3 style="color:var(--navy);margin-top:${ui === 0 ? 0 : 20}px;">${unit.unit}</h3>`;
      (unit.items || []).forEach(g => {
        html += `<div class="topic-label">🎮 ${g.title}</div>`;
        if (g.description) html += `<p class="rubric-note" style="margin:2px 0 6px;">${g.description}</p>`;
        html += `<ul class="video-list"><li><a href="${g.file}" target="_blank" rel="noopener">Play ${g.title}</a></li></ul>`;
      });
    });
  }
  html += `</div>`;
  return html;
}

function renderPrereqSkills(skills) {
  skills = skills || [];
  let html = `<div class="card"><h2 class="section-title">Prerequisite Skills Practice</h2>
    <p class="rubric-note">Rusty on these from Precalc or Algebra II? Work through a few, then check your answer.</p>`;
  if (!skills.length) {
    html += `<div class="empty-state">No prerequisite skills posted yet — check back soon!</div>`;
  } else {
    skills.forEach((skill, si) => {
      html += `<h3 style="color:var(--navy);margin-top:${si === 0 ? 0 : 20}px;">${skill.name}</h3>`;
      (skill.problems || []).forEach((qa, qi) => {
        html += `
          <div class="qa-item">
            <div class="qa-prompt">${qi + 1}. ${qa.prompt}</div>
            <button class="reveal-btn" data-target="prereq-ans-${si}-${qi}">Show answer</button>
            <div class="qa-answer" id="prereq-ans-${si}-${qi}">${qa.answer}</div>
          </div>
        `;
      });
    });
  }
  html += `</div>`;
  return html;
}

function renderDeriversLicense(quizzes) {
  quizzes = quizzes || [];
  let html = `<div class="card"><h2 class="section-title">Deriver's License</h2>
    <p class="rubric-note">Each quiz is on DeltaMath. Open a quiz below to see what's on it, then work the practice problems and check your answers.</p>`;
  if (!quizzes.length) {
    html += `<div class="empty-state">No quizzes posted yet — check back soon!</div>`;
  } else {
    quizzes.forEach((q, qi) => {
      html += `<details class="dl-quiz"><summary>Quiz ${q.quiz} — ${q.title}</summary>
        <div class="miss-section"><strong>What's on the DeltaMath quiz:</strong>
          <ul class="video-list">${(q.topics || []).map(t => `<li>${t}</li>`).join("")}</ul>
        </div>
        <div class="miss-section"><strong>Practice:</strong>`;
      (q.problems || []).forEach((qa, pi) => {
        html += `
          <div class="qa-item">
            <div class="qa-prompt">${pi + 1}. ${qa.prompt}</div>
            <button class="reveal-btn" data-target="dl-ans-${qi}-${pi}">Show answer</button>
            <div class="qa-answer" id="dl-ans-${qi}-${pi}">${qa.answer}</div>
          </div>`;
      });
      html += `</div></details>`;
    });
  }
  html += `</div>`;
  return html;
}

function renderParentFunctionPractice(items) {
  items = items || [];
  let html = `<div class="card"><h2 class="section-title">Recognize Parent Functions</h2>
    <p class="rubric-note">Quick recall check — name the parent function shown, then reveal to check.</p>`;
  if (!items.length) {
    html += `<div class="empty-state">No parent function practice posted yet.</div>`;
  } else {
    html += `<div class="graph-grid">` + items.map((g, i) => `
      <div class="graph-card">
        <img src="${g.image}" alt="Parent function to identify">
        <div class="qa-prompt">${g.prompt || "Which parent function is this?"}</div>
        <button class="reveal-btn" data-target="pf-ans-${i}">Show answer</button>
        <div class="qa-answer" id="pf-ans-${i}">${g.answer}</div>
      </div>
    `).join("") + `</div>`;
  }
  html += `</div>`;
  return html;
}

function wirePrereqSkillsInteractivity() {
  document.querySelectorAll("#apcalcPanels .reveal-btn").forEach(btn => {
    const showLabel = btn.textContent;
    const hideLabel = "Hide" + showLabel.replace(/^Show/, "");
    btn.addEventListener("click", () => {
      const ans = document.getElementById(btn.dataset.target);
      ans.classList.toggle("shown");
      btn.textContent = ans.classList.contains("shown") ? hideLabel : showLabel;
    });
  });
}

function renderBellringers(items) {
  items = items || [];
  const now = new Date();
  const revealed = items
    .filter(isBellringerRevealed)
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));
  // Only flag "posting at 4pm" for an entry dated TODAY — a whole schedule of
  // future dates loaded in advance should stay completely invisible until
  // its own day arrives, not show a note for every day still to come.
  const pendingToday = items.some(b => !isBellringerRevealed(b) && isSameLocalDate(b.date, now));

  let html = `<div class="card"><h2 class="section-title">Bellringer Archive</h2>
    <p class="rubric-note">Were you gone? Find the day you missed below. Each day's function of the day posts at 4:00 PM.</p>`;

  if (pendingToday) {
    html += `<div class="empty-state">Today's function of the day will post at 4:00 PM — check back after class!</div>`;
  }

  if (!revealed.length) {
    if (!pendingToday) html += `<div class="empty-state">No bellringers posted yet.</div>`;
  } else {
    revealed.forEach(b => {
      html += `
        <div class="bell-item">
          <div class="bell-date">${formatDateLabel(b.date)}</div>
          <div>
            ${b.objective ? `<div class="obj-teks" style="display:inline-block;margin-bottom:6px;">${b.objective}</div><br>` : ""}
            <div><strong>Function of the Day${b.number ? " #" + b.number : ""}:</strong> ${b.prompt || ""}</div>
            ${b.image ? `<img src="${b.image}" alt="Bellringer from ${b.date}">` : ""}
          </div>
        </div>
      `;
    });
  }
  html += `</div>`;
  return html;
}

renderCourseTabs();
renderMain();
