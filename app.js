/* Finals Planner — app logic. The plan itself lives in plan.js.
   Progress lives in localStorage under KEY and refers to task/chapter/course ids only,
   so the plan can be edited without losing progress. */
(function () {
  "use strict";

  const PLAN = window.PLAN;
  const TZ = PLAN.timezone || "Asia/Bahrain";
  const KEY = "studyPlanner.v1";
  const TYPES = ["learn", "practice", "review"];
  const TYPE_LABEL = { learn: "Learn", practice: "Practice", review: "Review" };
  const DIFFS = ["easy", "medium", "hard"];

  /* ── State ─────────────────────────────────────────── */
  const blank = () => ({
    done: {},        // taskId -> ISO time ticked
    starred: {},     // taskId -> true (pinned to Today)
    dates: {},       // taskId -> "YYYY-MM-DD" (user moved it)
    difficulty: {},  // chapterId -> easy|medium|hard (user override)
    custom: {},      // chapterId -> [{id,type,text,date}]
    order: { courses: [], chapters: {}, today: [] },
    ui: { view: "today", open: {}, collapsed: {}, hideDone: false }
  });

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY));
      return merge(raw);
    } catch (e) { return blank(); }
  }
  function merge(raw) {
    const s = blank();
    if (!raw || typeof raw !== "object") return s;
    for (const k of ["done", "starred", "dates", "difficulty", "custom"]) if (raw[k] && typeof raw[k] === "object") s[k] = raw[k];
    if (raw.order) {
      s.order.courses = Array.isArray(raw.order.courses) ? raw.order.courses : [];
      s.order.chapters = raw.order.chapters && typeof raw.order.chapters === "object" ? raw.order.chapters : {};
      s.order.today = Array.isArray(raw.order.today) ? raw.order.today : [];
    }
    if (raw.ui) Object.assign(s.ui, raw.ui);
    return s;
  }
  let state = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { toast("Could not save: storage is full or blocked"); } };

  /* ── Dates (Bahrain calendar) ──────────────────────── */
  const dayFmt = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" });
  const todayStr = () => dayFmt.format(new Date());
  const addDays = (ymd, n) => { const [y, m, d] = ymd.split("-").map(Number); const t = new Date(Date.UTC(y, m - 1, d + n)); return t.toISOString().slice(0, 10); };
  const shortDay = (ymd) => { const [y, m, d] = ymd.split("-").map(Number); return new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" }); };
  const longDay = (ymd) => { const [y, m, d] = ymd.split("-").map(Number); return new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long" }); };
  const examLabel = (iso) => new Date(iso).toLocaleString("en-GB", { timeZone: TZ, weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hour12: false });

  function countdown(iso) {
    const ms = new Date(iso) - Date.now();
    if (ms <= 0) return ms > -2 * 3600e3 ? "in progress" : "done";
    const m = Math.floor(ms / 60000), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60;
    if (d >= 1) return `in ${d}d ${h}h`;
    return `in ${h}h ${mm}m`;
  }

  /* ── Index the plan ────────────────────────────────── */
  let byId = {};      // taskId -> {task, chapter, course}
  let chapterById = {};
  let courseById = {};

  function buildIndex() {
    byId = {}; chapterById = {}; courseById = {};
    PLAN.courses.forEach((course, ci) => {
      course._i = ci;
      courseById[course.id] = course;
      course.chapters.forEach((ch, chi) => {
        ch._i = chi; ch._course = course;
        chapterById[ch.id] = ch;
        const custom = (state.custom[ch.id] || []).map(t => Object.assign({ custom: true }, t));
        ch._tasks = ch.tasks.concat(custom);
        ch._tasks.forEach((t, ti) => { t._i = ti; byId[t.id] = { task: t, chapter: ch, course }; });
      });
    });
  }

  const isDone = (id) => !!state.done[id];
  const doneDay = (id) => state.done[id] ? dayFmt.format(new Date(state.done[id])) : null;
  const dateOf = (t) => state.dates[t.id] || t.date || null;
  const diffOf = (ch) => state.difficulty[ch.id] || ch.difficulty || "medium";

  function orderBy(items, saved, key) {
    const pos = new Map(saved.map((id, i) => [id, i]));
    return items.slice().sort((a, b) => {
      const pa = pos.has(key(a)) ? pos.get(key(a)) : Infinity;
      const pb = pos.has(key(b)) ? pos.get(key(b)) : Infinity;
      if (pa !== pb) return pa - pb;
      return 0; // stable: keeps plan order for new items
    });
  }
  const coursesOrdered = () => orderBy(PLAN.courses, state.order.courses, c => c.id);
  const chaptersOrdered = (course) => orderBy(course.chapters, state.order.chapters[course.id] || [], c => c.id);

  function naturalCompare(a, b) {
    // default order for task lists: exam date, then course chapter order, then type, then plan order
    const ea = a.course.exam, eb = b.course.exam;
    if (ea !== eb) return ea < eb ? -1 : 1;
    const ca = chaptersOrdered(a.course).indexOf(a.chapter), cb = chaptersOrdered(b.course).indexOf(b.chapter);
    if (ca !== cb) return ca - cb;
    const ta = TYPES.indexOf(a.task.type), tb = TYPES.indexOf(b.task.type);
    if (ta !== tb) return ta - tb;
    return a.task._i - b.task._i;
  }

  /* ── DOM helpers ───────────────────────────────────── */
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "style") el.style.cssText = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (k === "html") el.innerHTML = v;
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : String(kid));
    return el;
  }
  const ICON = {
    star: '<svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.3 5.9.9-4.25 4.1 1 5.85L12 16.9l-5.25 2.75 1-5.85L3.5 9.7l5.9-.9z"/></svg>',
    next: '<svg viewBox="0 0 24 24"><path d="M5 12h12M13 6l6 6-6 6"/></svg>',
    today: '<svg viewBox="0 0 24 24"><path d="M19 12H7M11 6l-6 6 6 6"/></svg>',
    trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
    handle: '<svg viewBox="0 0 12 18"><circle cx="3" cy="3" r="1.6"/><circle cx="9" cy="3" r="1.6"/><circle cx="3" cy="9" r="1.6"/><circle cx="9" cy="9" r="1.6"/><circle cx="3" cy="15" r="1.6"/><circle cx="9" cy="15" r="1.6"/></svg>',
    caret: '<svg viewBox="0 0 16 16" width="16" height="16"><path d="M6 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  const handle = (label) => h("span", { class: "handle", title: "Drag to reorder", "aria-label": label || "Drag to reorder", html: ICON.handle });

  let toastTimer;
  function toast(msg, actionLabel, action) {
    const t = document.getElementById("toast");
    t.replaceChildren(h("span", null, msg));
    if (actionLabel) t.append(h("button", { onclick: () => { action(); t.classList.remove("show"); } }, actionLabel));
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), actionLabel ? 5000 : 2500);
  }

  /* ── Actions ───────────────────────────────────────── */
  function setDone(id, on) {
    if (on) state.done[id] = new Date().toISOString(); else delete state.done[id];
    save(); render();
  }
  function toggleStar(id) {
    if (state.starred[id]) delete state.starred[id]; else state.starred[id] = true;
    save(); render();
    toast(state.starred[id] ? "Pinned to Today" : "Unpinned");
  }
  function moveTo(id, ymd, msg) {
    const prev = state.dates[id];
    const t = byId[id].task;
    if (ymd === t.date) delete state.dates[id]; else state.dates[id] = ymd;
    delete state.starred[id];
    save(); render();
    toast(msg || `Moved to ${shortDay(ymd)}`, "Undo", () => { if (prev) state.dates[id] = prev; else delete state.dates[id]; save(); render(); });
  }
  function cycleDiff(ch) {
    const next = DIFFS[(DIFFS.indexOf(diffOf(ch)) + 1) % 3];
    if (next === ch.difficulty) delete state.difficulty[ch.id]; else state.difficulty[ch.id] = next;
    save(); render();
  }
  function addCustom(ch, type, text) {
    text = text.trim(); if (!text) return;
    const id = `custom-${ch.id}-${Date.now().toString(36)}`;
    (state.custom[ch.id] = state.custom[ch.id] || []).push({ id, type, text, date: todayStr() });
    state.ui.open[ch.id] = true;
    save(); buildIndex(); render();
    toast("Task added for today");
  }
  function removeCustom(id) {
    const { chapter } = byId[id];
    const list = state.custom[chapter.id] || [];
    const idx = list.findIndex(t => t.id === id);
    if (idx < 0) return;
    const [removed] = list.splice(idx, 1);
    save(); buildIndex(); render();
    toast("Task removed", "Undo", () => { list.splice(idx, 0, removed); state.custom[chapter.id] = list; save(); buildIndex(); render(); });
  }

  /* ── Task row ──────────────────────────────────────── */
  function taskRow(entry, opts) {
    const { task, chapter, course } = entry;
    const today = todayStr();
    const d = dateOf(task);
    const done = isDone(task.id);
    const late = !done && d && d < today;

    const check = h("input", { type: "checkbox", class: "check", "aria-label": "Mark done" });
    check.checked = done;
    check.addEventListener("change", () => {
      setDone(task.id, check.checked);
      if (check.checked) toast("Nice, ticked off", "Undo", () => setDone(task.id, false));
    });

    const meta = h("div", { class: "meta" });
    if (opts.showCourse) meta.append(h("span", { class: "chip ccode" }, course.code));
    meta.append(h("span", { class: `chip ${task.type}` }, TYPE_LABEL[task.type] || task.type));
    if (opts.showChapter) meta.append(h("span", null, chapter.title.replace(/^Ch [\d–-]+ · /, "")));
    if (late) meta.append(h("span", { class: "chip late" }, `late · ${shortDay(d)}`));
    if (task.guess) meta.append(h("span", { class: "chip guess", title: "Not confirmed by the slides or course spec yet" }, "guess"));
    if (task.custom) meta.append(h("span", { class: "chip custom" }, "added by you"));
    if (opts.dateInput) {
      const di = h("input", { type: "date", value: d || "", "aria-label": "Planned date" });
      di.addEventListener("change", () => { if (di.value) moveTo(task.id, di.value); });
      di.addEventListener("click", () => { try { di.showPicker(); } catch (e) {} });
      meta.append(h("label", { class: "date-pick" + (state.dates[task.id] ? " moved" : ""), title: state.dates[task.id] ? `Moved by you (plan said ${shortDay(task.date)}). Click to change.` : "Click to change the planned day" }, d ? shortDay(d) : "no date", di));
    }

    const actions = h("div", { class: "actions" });
    if (!done) {
      if (late || (d && d > today) || !d) {
        if (opts.view === "today" && late) actions.append(h("button", { class: "act", title: "Move to today", "aria-label": "Move to today", html: ICON.today, onclick: () => moveTo(task.id, today, "Moved to today") }));
      }
      if (opts.view === "today" && (d === today || late || state.starred[task.id])) {
        actions.append(h("button", { class: "act", title: "Push to tomorrow", "aria-label": "Push to tomorrow", html: ICON.next, onclick: () => moveTo(task.id, addDays(today, 1), "Pushed to tomorrow") }));
      }
      if (opts.view !== "today" || state.starred[task.id] || (d && d > today)) {
        const on = !!state.starred[task.id];
        actions.append(h("button", { class: "act" + (on ? " on" : ""), title: on ? "Unpin from Today" : "Pin to Today", "aria-label": on ? "Unpin from Today" : "Pin to Today", html: ICON.star, onclick: () => toggleStar(task.id) }));
      }
    }
    if (task.custom) actions.append(h("button", { class: "act", title: "Delete task", "aria-label": "Delete task", html: ICON.trash, onclick: () => removeCustom(task.id) }));

    return h("div", { class: "task" + (done ? " done" : ""), "data-id": task.id, style: `--c:${course.color}` },
      opts.draggable ? handle() : null,
      check,
      h("div", { class: "body" }, h("div", { class: "text" }, task.text), meta),
      actions
    );
  }

  /* ── Header: exam strip ────────────────────────────── */
  function courseProgress(course) {
    let total = 0, done = 0;
    course.chapters.forEach(ch => ch._tasks.forEach(t => { total++; if (isDone(t.id)) done++; }));
    return { total, done, pct: total ? Math.round(done / total * 100) : 0 };
  }
  function renderExams() {
    const wrap = document.getElementById("exams");
    wrap.replaceChildren(...PLAN.courses.slice().sort((a, b) => a.exam < b.exam ? -1 : 1).map(c => {
      const p = courseProgress(c);
      const cd = countdown(c.exam);
      return h("div", { class: "exam" + (cd === "done" ? " past" : ""), style: `--c:${c.color}`, title: `${c.code} · ${c.name}\n${p.done}/${p.total} tasks done` },
        h("div", { class: "ring", style: `--p:${p.pct}` }),
        h("div", null,
          h("div", { class: "code" }, c.code, " ", h("span", { class: "left" }, cd)),
          h("div", { class: "when" }, examLabel(c.exam))
        ));
    }));
    document.getElementById("todayLabel").textContent = longDay(todayStr()) + " · Bahrain time";
  }

  /* ── Today view ────────────────────────────────────── */
  function renderToday(main) {
    const today = todayStr();
    const all = Object.values(byId);
    const list = all.filter(e => {
      const d = dateOf(e.task);
      if (isDone(e.task.id)) return d === today || (doneDay(e.task.id) === today && ((d && d < today) || state.starred[e.task.id]));
      return (d && d <= today) || state.starred[e.task.id];
    });
    list.sort(naturalCompare);
    // overdue first by default, then the saved manual order wins
    list.sort((a, b) => {
      const la = dateOf(a.task) < today && !isDone(a.task.id), lb = dateOf(b.task) < today && !isDone(b.task.id);
      return la === lb ? 0 : la ? -1 : 1;
    });
    let ordered = orderBy(list, state.order.today, e => e.task.id);
    const doneCount = ordered.filter(e => isDone(e.task.id)).length;
    if (state.ui.hideDone) ordered = ordered.filter(e => !isDone(e.task.id));

    const nextExam = PLAN.courses.filter(c => new Date(c.exam) > Date.now()).sort((a, b) => a.exam < b.exam ? -1 : 1)[0];
    const pct = list.length ? Math.round(doneCount / list.length * 100) : 100;
    main.append(h("div", { class: "panel hero" },
      h("div", null, h("div", { class: "big" }, `${doneCount}/${list.length}`), h("div", { class: "label" }, "done today")),
      h("div", { class: "bar" }, h("i", { style: `width:${pct}%` })),
      nextExam ? h("div", { class: "label", style: "text-align:right" }, "Next exam", h("br"), h("b", { style: `color:${nextExam.color}` }, nextExam.code), " ", countdown(nextExam.exam)) : null
    ));

    main.append(h("div", { class: "section-title" }, h("h2", null, "Today"), h("span", { class: "count" }, list.length ? "drag ⠿ to reorder" : "")));
    const panel = h("div", { class: "panel", id: "todayList" });
    if (!ordered.length) panel.append(h("div", { class: "empty" }, list.length ? "All done for today. Great work! 🎉" : "Nothing planned today. Pin tasks from Courses with ☆ or take a breather."));
    ordered.forEach(e => panel.append(taskRow(e, { view: "today", showCourse: true, showChapter: true, draggable: true })));
    main.append(panel);
    makeSortable(panel, ".task", ".handle", ids => {
      // keep ids of tasks not currently visible, put the visible ones in their new order
      const rest = state.order.today.filter(id => !ids.includes(id) && byId[id]);
      state.order.today = ids.concat(rest).slice(0, 400);
      save();
    });

    // Coming up: next 3 days
    const upcoming = [];
    for (let i = 1; i <= 3; i++) {
      const day = addDays(today, i);
      const items = all.filter(e => dateOf(e.task) === day && !isDone(e.task.id) && !state.starred[e.task.id]).sort(naturalCompare);
      if (items.length) upcoming.push([day, items]);
    }
    if (upcoming.length) {
      const n = upcoming.reduce((s, [, it]) => s + it.length, 0);
      const det = h("details", { class: "more" }, h("summary", null, `Coming up · next 3 days (${n})`));
      const p = h("div", { class: "panel" });
      upcoming.forEach(([day, items]) => {
        p.append(h("div", { class: "day-label" }, shortDay(day)));
        items.forEach(e => p.append(taskRow(e, { view: "upcoming", showCourse: true, showChapter: true })));
      });
      det.append(p);
      det.open = !!state.ui.upcomingOpen;
      det.addEventListener("toggle", () => { state.ui.upcomingOpen = det.open; save(); });
      main.append(det);
    }
  }

  /* ── Courses view ──────────────────────────────────── */
  function renderCourses(main) {
    main.append(h("div", { class: "toolbar" },
      h("span", { class: "hint" }, "Drag ⠿ to reorder courses and chapters. Tap a difficulty tag to change it."),
      h("span", null,
        h("button", { class: "link-btn", onclick: () => { PLAN.courses.forEach(c => c.chapters.forEach(ch => state.ui.open[ch.id] = true)); state.ui.collapsed = {}; save(); render(); } }, "Expand all"),
        h("button", { class: "link-btn", onclick: () => { state.ui.open = {}; save(); render(); } }, "Collapse all"))
    ));
    const grid = h("div", { class: "courses" });
    coursesOrdered().forEach(course => grid.append(courseCard(course)));
    main.append(grid);
    makeSortable(grid, ".course", ".course-head > .handle", ids => { state.order.courses = ids; save(); });
  }

  function courseCard(course) {
    const p = courseProgress(course);
    const collapsed = !!state.ui.collapsed[course.id];
    const card = h("section", { class: "course" + (collapsed ? " collapsed" : ""), "data-id": course.id, style: `--c:${course.color}` });
    card.append(h("div", { class: "course-head" },
      handle("Drag course"),
      h("div", { class: "titles" },
        h("h3", null, h("span", { class: "code" }, course.code), h("span", { class: "name" }, course.name)),
        h("div", { class: "exam-line" }, `Exam ${examLabel(course.exam)} · ${countdown(course.exam)}`),
        h("div", { class: "progress" }, h("div", { class: "bar" }, h("i", { style: `width:${p.pct}%` })), `${p.done}/${p.total}`)
      ),
      h("button", { class: "icon-btn collapse-btn", "aria-label": collapsed ? "Expand course" : "Collapse course", html: ICON.chevron, onclick: () => { state.ui.collapsed[course.id] = !collapsed; save(); render(); } })
    ));
    const body = h("div", { class: "course-body" });
    if (course.focus) body.append(h("div", { class: "focus" }, course.focus));
    const list = h("div", { class: "chapters" });
    chaptersOrdered(course).forEach(ch => list.append(chapterBlock(ch, course)));
    body.append(list);
    card.append(body);
    makeSortable(list, ".chapter", ".chapter-head > .handle", ids => { state.order.chapters[course.id] = ids; save(); });
    return card;
  }

  function chapterBlock(ch, course) {
    const tasks = ch._tasks;
    const doneN = tasks.filter(t => isDone(t.id)).length;
    const complete = tasks.length && doneN === tasks.length;
    const open = !!state.ui.open[ch.id];
    const diff = diffOf(ch);
    const block = h("div", { class: "chapter" + (open ? " open" : "") + (complete ? " complete" : ""), "data-id": ch.id });

    const head = h("div", { class: "chapter-head", role: "button", tabindex: "0", "aria-expanded": String(open) },
      handle("Drag chapter"),
      h("span", { class: "caret", html: ICON.caret }),
      h("span", { class: "title" }, ch.title),
      h("button", { class: `chip diff ${diff}`, title: "Tap to change difficulty", onclick: (e) => { e.stopPropagation(); cycleDiff(ch); } }, diff),
      h("span", { class: "mini", "aria-hidden": "true" }, tasks.slice(0, 8).map(t => h("i", { class: isDone(t.id) ? "on" : "" }))),
      h("span", { class: "frac" }, `${doneN}/${tasks.length}`)
    );
    const toggle = (e) => { if (e.target.closest(".handle, .diff")) return; state.ui.open[ch.id] = !open; if (!state.ui.open[ch.id]) delete state.ui.open[ch.id]; save(); render(); };
    head.addEventListener("click", toggle);
    head.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(e); } });
    block.append(head);

    const body = h("div", { class: "chapter-body" });
    if (open) {
      TYPES.forEach(type => {
        let items = tasks.filter(t => t.type === type);
        if (state.ui.hideDone) items = items.filter(t => !isDone(t.id));
        if (!items.length) return;
        body.append(h("div", { class: "group-label" }, TYPE_LABEL[type]));
        items.forEach(t => body.append(taskRow(byId[t.id], { view: "course", dateInput: true })));
      });
      const input = h("input", { type: "text", placeholder: "Add your own task…", "aria-label": "New task" });
      const sel = h("select", { "aria-label": "Task type" }, TYPES.map(t => h("option", { value: t }, TYPE_LABEL[t])));
      sel.value = "practice";
      const add = () => addCustom(ch, sel.value, input.value);
      input.addEventListener("keydown", e => { if (e.key === "Enter") add(); });
      body.append(h("div", { class: "add-row" }, input, sel, h("button", { onclick: add }, "Add")));
    }
    block.append(body);
    return block;
  }

  /* ── Drag to reorder (pointer events: mouse + touch) ─ */
  function makeSortable(container, itemSel, handleSel, onEnd) {
    container.addEventListener("pointerdown", (e) => {
      const hd = e.target.closest(handleSel);
      if (!hd) return;
      const item = hd.closest(itemSel);
      if (!item || item.parentElement !== container) return;
      e.preventDefault();
      e.stopPropagation();
      const startOrder = [...container.children].map(c => c.dataset.id).join();
      item.classList.add("dragging");
      document.body.classList.add("is-dragging");
      let scrollV = 0, raf = null, lastX = e.clientX, lastY = e.clientY;

      const place = (x, y) => {
        const under = document.elementFromPoint(x, y);
        const target = under && under.closest(itemSel);
        if (!target || target === item || target.parentElement !== container) return;
        const kids = [...container.children];
        if (kids.indexOf(item) < kids.indexOf(target)) target.after(item); else target.before(item);
      };
      const tick = () => {
        if (scrollV) { window.scrollBy(0, scrollV); place(lastX, lastY); raf = requestAnimationFrame(tick); } else raf = null;
      };
      const move = (ev) => {
        lastX = ev.clientX; lastY = ev.clientY;
        place(lastX, lastY);
        const top = 150, bottom = innerHeight - 60;
        scrollV = lastY < top ? -Math.ceil((top - lastY) / 8) : lastY > bottom ? Math.ceil((lastY - bottom) / 8) : 0;
        if (scrollV && !raf) raf = requestAnimationFrame(tick);
      };
      const up = () => {
        scrollV = 0;
        item.classList.remove("dragging");
        document.body.classList.remove("is-dragging");
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", up);
        const ids = [...container.children].filter(c => c.matches(itemSel)).map(c => c.dataset.id);
        if (ids.join() !== startOrder) { onEnd(ids); render(); }
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      window.addEventListener("pointercancel", up);
    });
  }

  /* ── Render ────────────────────────────────────────── */
  let lastDay = todayStr();
  function render() {
    renderExams();
    document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.dataset.view === state.ui.view));
    document.getElementById("hideDone").checked = !!state.ui.hideDone;
    const main = document.getElementById("main");
    const y = window.scrollY;
    main.replaceChildren();
    if (state.ui.view === "courses") renderCourses(main); else renderToday(main);
    window.scrollTo(0, y);
  }

  /* ── Menu, export, import ──────────────────────────── */
  function setupChrome() {
    document.querySelectorAll(".tab").forEach(t => t.addEventListener("click", () => { state.ui.view = t.dataset.view; save(); window.scrollTo(0, 0); render(); }));
    const menu = document.getElementById("menu"), btn = document.getElementById("menuBtn");
    btn.addEventListener("click", (e) => { e.stopPropagation(); menu.hidden = !menu.hidden; });
    document.addEventListener("click", (e) => { if (!menu.hidden && !menu.contains(e.target)) menu.hidden = true; });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") menu.hidden = true; });

    document.getElementById("hideDone").addEventListener("change", (e) => { state.ui.hideDone = e.target.checked; save(); render(); });

    document.getElementById("exportBtn").addEventListener("click", () => {
      const payload = { app: "study-planner", exportedAt: new Date().toISOString(), planVersion: PLAN.version, state };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const a = h("a", { href: URL.createObjectURL(blob), download: `study-progress-${todayStr()}.json` });
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      menu.hidden = true;
      toast("Progress exported");
    });
    const file = document.getElementById("importFile");
    document.getElementById("importBtn").addEventListener("click", () => file.click());
    file.addEventListener("change", async () => {
      const f = file.files[0]; if (!f) return;
      try {
        const data = JSON.parse(await f.text());
        const raw = data && data.state ? data.state : data;
        if (!raw || typeof raw.done !== "object") throw new Error("not a progress file");
        const prev = JSON.stringify(state);
        state = merge(raw); save(); buildIndex(); render();
        toast(`Imported ${Object.keys(state.done).length} ticks`, "Undo", () => { state = merge(JSON.parse(prev)); save(); buildIndex(); render(); });
      } catch (err) { toast("That file isn't a planner export"); }
      file.value = ""; menu.hidden = true;
    });
    document.getElementById("resetOrderBtn").addEventListener("click", () => {
      const prev = JSON.stringify(state.order);
      state.order = { courses: [], chapters: {}, today: [] }; save(); render(); menu.hidden = true;
      toast("Ordering reset", "Undo", () => { state.order = JSON.parse(prev); save(); render(); });
    });
    document.getElementById("resetBtn").addEventListener("click", () => {
      menu.hidden = true;
      if (!confirm("Clear all ticks, pins, moved dates, custom tasks and ordering on this device?")) return;
      const prev = JSON.stringify(state);
      state = blank(); save(); buildIndex(); render();
      toast("Progress cleared", "Undo", () => { state = merge(JSON.parse(prev)); save(); buildIndex(); render(); });
    });

    const info = document.getElementById("planInfo");
    info.append(h("div", null, `Plan v${PLAN.version} · updated ${shortDay(PLAN.updated)}`));
    if (PLAN.changelog && PLAN.changelog.length) info.append(h("ul", null, PLAN.changelog.slice(-3).reverse().map(c => h("li", null, c))));

    // keep countdowns fresh; re-render fully when the Bahrain day rolls over
    setInterval(() => {
      const d = todayStr();
      if (d !== lastDay) { lastDay = d; render(); } else renderExams();
    }, 30000);
    // sync if the planner is open in two tabs
    window.addEventListener("storage", (e) => { if (e.key === KEY) { state = load(); buildIndex(); render(); } });
  }

  buildIndex();
  setupChrome();
  render();
})();
