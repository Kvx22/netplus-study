/* =====================================================================
   app.js  —  UI controller, routing, rendering
   Depends on: data-core.js + data-d1..d5.js (APP_DATA), tracker.js
   ===================================================================== */

(function () {
  "use strict";

  const $ = sel => document.querySelector(sel);
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  const esc = s => String(s).replace(/[&<>"]/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const view = $("#view");
  const sidebar = $("#sidebar-nav");

  let route = { name: "dashboard" };

  /* ---------------- routing ---------------- */
  function go(r) { route = r; window.scrollTo(0, 0); render(); }

  /* ---------------- sidebar ---------------- */
  function renderSidebar() {
    sidebar.innerHTML = "";
    const dash = el("button", "nav-item" + (route.name === "dashboard" ? " active" : ""),
      `<span class="nav-ico">🏠</span> Dashboard`);
    dash.onclick = () => go({ name: "dashboard" });
    sidebar.appendChild(dash);

    APP_DATA.sections.forEach(sec => {
      const st = Tracker.sectionStatus(sec);
      const active = route.name === "section" && route.secId === sec.id;
      const item = el("button", "nav-item" + (active ? " active" : ""),
        `<span class="nav-ico">${st.studyComplete ? "✅" : (st.lessonsComplete ? "📝" : "📘")}</span>
         <span class="nav-txt">D${sec.number} · ${esc(sec.title)}</span>
         <span class="nav-pct">${Math.round(st.mastery * 100)}%</span>`);
      item.onclick = () => go({ name: "section", secId: sec.id });
      sidebar.appendChild(item);
    });

    const examsReady = Tracker.examsUnlocked();
    const fin = el("button", "nav-item" + (route.name === "readiness" ? " active" : "") + (examsReady ? "" : " locked"),
      `<span class="nav-ico">${examsReady ? "🎯" : "🔒"}</span> Final Exams &amp; Verdict`);
    fin.onclick = () => go({ name: "readiness" });
    sidebar.appendChild(fin);

    const reset = el("button", "nav-item subtle", `<span class="nav-ico">↺</span> Reset progress`);
    reset.onclick = () => {
      if (confirm("Erase all progress, quiz scores and exam results? This cannot be undone.")) {
        Tracker.reset(); go({ name: "dashboard" });
      }
    };
    sidebar.appendChild(reset);
  }

  /* ---------------- render dispatch ---------------- */
  function render() {
    renderSidebar();
    view.innerHTML = "";
    switch (route.name) {
      case "dashboard": return renderDashboard();
      case "section": return renderSection(route.secId);
      case "lesson": return renderLesson(route.secId, route.lessonId);
      case "quiz": return renderQuiz(route.secId, route.quizId);
      case "exam": return renderExam(route.secId);
      case "readiness": return renderReadiness();
    }
  }

  /* ---------------- dashboard ---------------- */
  function renderDashboard() {
    const s = Tracker.state;
    const r = Tracker.readiness();
    const pace = Tracker.pace();
    const rec = Tracker.recommendation();

    const wrap = el("div", "page");

    // Hero
    const hero = el("section", "card hero");
    hero.appendChild(el("div", "eyebrow", `${APP_DATA.meta.examName} · ${APP_DATA.meta.examCode}`));
    hero.appendChild(el("h1", null, s.name ? `Let's get you certified, ${esc(s.name)}.` : "Your path to CompTIA Network+"));
    hero.appendChild(el("p", "muted",
      "Direct, exam-focused study across all five domains. Read a domain, pass its five quizzes, then sit a hinted final exam. The tracker watches your mastery and tells you — honestly — when you're ready."));

    // Setup row (name + timeline)
    const setup = el("div", "setup-row");
    const nameWrap = el("label", "field", `<span>Your name (optional)</span>`);
    const nameIn = el("input", "input"); nameIn.type = "text"; nameIn.value = s.name || ""; nameIn.placeholder = "e.g. Alex";
    nameWrap.appendChild(nameIn);

    const planWrap = el("label", "field", `<span>Target timeline</span>`);
    const sel = el("select", "input");
    Object.entries(APP_DATA.meta.plans).forEach(([k, v]) => {
      const o = el("option", null, v.label); o.value = k;
      if (k === s.targetWeeks) o.selected = true;
      sel.appendChild(o);
    });
    planWrap.appendChild(sel);

    const saveBtn = el("button", "btn", "Save");
    saveBtn.onclick = () => { Tracker.setProfile(nameIn.value, sel.value); flash(saveBtn, "Saved ✓"); render(); };

    setup.append(nameWrap, planWrap, saveBtn);
    hero.appendChild(setup);
    wrap.appendChild(hero);

    // Stats grid
    const grid = el("div", "stat-grid");
    grid.appendChild(ring("Overall readiness", r.percent, r.percent >= 80 ? "good" : r.percent >= 60 ? "mid" : "low"));
    grid.appendChild(statCard("Predicted scaled score",
      `${r.predictedScaled}<span class="unit"> / 900</span>`,
      r.predictedPass ? `Above the ${APP_DATA.meta.passScaled} pass line` : `Pass line is ${APP_DATA.meta.passScaled}`,
      r.predictedPass ? "good" : "low"));
    grid.appendChild(statCard("Domains studied", `${r.studyDone}<span class="unit"> / ${r.sectionsTotal}</span>`,
      "Lessons + all quizzes passed", r.studyDone === r.sectionsTotal ? "good" : "mid"));
    grid.appendChild(statCard("Final exams sat", `${r.examsDone}<span class="unit"> / ${r.sectionsTotal}</span>`,
      Tracker.examsUnlocked() ? "Unlocked" : "Locked until study is done", "mid"));
    wrap.appendChild(grid);

    // Pace + next action
    const cols = el("div", "two-col");

    const paceCard = el("section", "card");
    paceCard.appendChild(el("h2", null, "📅 Pace check"));
    paceCard.appendChild(el("p", `pace-verdict ${pace.tone}`, esc(pace.verdict)));
    paceCard.appendChild(bar2("Where you'd expect to be", pace.expectedPercent, "Where you are", pace.actualPercent));
    paceCard.appendChild(el("p", "muted small",
      `Target: ${esc(pace.plan.label)} · day ${pace.daysElapsed} of ${pace.totalDays}.`));
    cols.appendChild(paceCard);

    const recCard = el("section", "card accent");
    recCard.appendChild(el("h2", null, "👉 Do this next"));
    recCard.appendChild(el("p", "rec-text", esc(rec.text)));
    const goBtn = el("button", "btn", "Take me there →");
    goBtn.onclick = () => routeFromRec(rec);
    recCard.appendChild(goBtn);
    cols.appendChild(recCard);

    wrap.appendChild(cols);

    // Weak areas
    if (r.weakest.length) {
      const weak = el("section", "card");
      weak.appendChild(el("h2", null, "🔎 Where the tracker says to focus"));
      const list = el("div", "weak-list");
      r.weakest.forEach(w => {
        const row = el("button", "weak-row");
        row.innerHTML = `<span class="weak-name">D${w.number} · ${esc(w.title)}</span>
          <span class="weak-bar"><span style="width:${Math.round(w.mastery*100)}%"></span></span>
          <span class="weak-pct">${Math.round(w.mastery*100)}%</span>`;
        row.onclick = () => go({ name: "section", secId: w.id });
        list.appendChild(row);
      });
      weak.appendChild(list);
      wrap.appendChild(weak);
    }

    // Domain map
    const map = el("section", "card");
    map.appendChild(el("h2", null, "🗺️ Study map"));
    const dm = el("div", "domain-map");
    APP_DATA.sections.forEach(sec => {
      const st = Tracker.sectionStatus(sec);
      const c = el("button", "domain-card");
      c.innerHTML = `
        <div class="dc-top"><span class="dc-num">Domain ${sec.number}</span><span class="dc-weight">${sec.weight}%</span></div>
        <div class="dc-title">${esc(sec.title)}</div>
        <div class="dc-meta">${st.doneLessons}/${st.totalLessons} lessons · ${st.quizzesPassed}/${st.quizzesTotal} quizzes</div>
        <div class="dc-bar"><span style="width:${Math.round(st.mastery*100)}%"></span></div>`;
      c.onclick = () => go({ name: "section", secId: sec.id });
      dm.appendChild(c);
    });
    map.appendChild(dm);
    wrap.appendChild(map);

    view.appendChild(wrap);
  }

  function routeFromRec(rec) {
    if (rec.kind === "lesson") go({ name: "lesson", secId: rec.secId, lessonId: rec.lessonId });
    else if (rec.kind === "quiz") go({ name: "quiz", secId: rec.secId, quizId: rec.quizId });
    else if (rec.kind === "exam") go({ name: "exam", secId: rec.secId });
    else go({ name: "readiness" });
  }

  /* ---------------- section overview ---------------- */
  function renderSection(secId) {
    const sec = APP_DATA.sections.find(s => s.id === secId);
    const st = Tracker.sectionStatus(sec);
    const wrap = el("div", "page");

    const head = el("section", "card");
    head.appendChild(el("div", "eyebrow", `Domain ${sec.number} · ${sec.weight}% of the exam`));
    head.appendChild(el("h1", null, esc(sec.title)));
    head.appendChild(el("p", "muted", esc(sec.blurb)));
    head.appendChild(progressLine("Lessons", st.doneLessons, st.totalLessons));
    head.appendChild(progressLine("Quizzes passed (≥70%)", st.quizzesPassed, st.quizzesTotal));
    wrap.appendChild(head);

    // Lessons
    const lcard = el("section", "card");
    lcard.appendChild(el("h2", null, "📘 Study lessons"));
    sec.lessons.forEach((l, i) => {
      const done = !!Tracker.state.lessonsDone[l.id];
      const row = el("div", "list-row");
      row.innerHTML = `<span class="lr-ico">${done ? "✅" : (i+1)}</span>
        <span class="lr-main"><b>${esc(l.title)}</b><span class="lr-sub">${l.minutes} min read</span></span>`;
      const b = el("button", "btn ghost", done ? "Review" : "Study");
      b.onclick = () => go({ name: "lesson", secId: sec.id, lessonId: l.id });
      row.appendChild(b);
      lcard.appendChild(row);
    });
    wrap.appendChild(lcard);

    // Quizzes
    const qcard = el("section", "card");
    qcard.appendChild(el("h2", null, "🧪 Quizzes <span class='hint-pill'>answers reshuffle every attempt</span>"));
    const unlocked = Tracker.quizzesUnlocked(sec.id);
    if (!unlocked) qcard.appendChild(el("p", "lock-note", "🔒 Finish all lessons above to unlock the quizzes."));
    sec.quizzes.forEach((q, i) => {
      const best = Tracker.bestRatio(Tracker.state.quizzes[q.id]);
      const passed = best !== null && best >= Tracker.QUIZ_PASS;
      const row = el("div", "list-row" + (unlocked ? "" : " disabled"));
      row.innerHTML = `<span class="lr-ico">${passed ? "✅" : (best !== null ? "↻" : (i+1))}</span>
        <span class="lr-main"><b>${esc(q.title)}</b>
        <span class="lr-sub">${best === null ? `${q.questions.length} questions` : `best ${Math.round(best*100)}% · ${passed ? "passed" : "needs 70%"}`}</span></span>`;
      const b = el("button", "btn ghost", best === null ? "Start" : "Retake");
      b.disabled = !unlocked;
      b.onclick = () => go({ name: "quiz", secId: sec.id, quizId: q.id });
      row.appendChild(b);
      qcard.appendChild(row);
    });
    wrap.appendChild(qcard);

    // Domain exam
    const ecard = el("section", "card");
    ecard.appendChild(el("h2", null, "🎯 Domain final exam <span class='hint-pill'>hinted</span>"));
    const examOk = Tracker.examsUnlocked();
    if (!examOk) {
      ecard.appendChild(el("p", "lock-note",
        "🔒 Final exams unlock only after you've finished the study (all lessons + all quizzes) across every domain. That's by design — the exam comes after the studying."));
    } else {
      const eBest = Tracker.bestRatio(Tracker.state.exams[sec.exam.id]);
      ecard.appendChild(el("p", "muted",
        `${sec.exam.questions.length} questions with vague hints — enough to nudge you, not carry you. ` +
        (eBest === null ? "Not attempted yet." : `Best score: <b>${Math.round(eBest*100)}%</b> ${eBest >= Tracker.EXAM_PASS ? "✅ passed" : "(need 80%)"}.`)));
      const b = el("button", "btn", eBest === null ? "Begin domain exam" : "Resit exam");
      b.onclick = () => go({ name: "exam", secId: sec.id });
      ecard.appendChild(b);
    }
    wrap.appendChild(ecard);

    view.appendChild(wrap);
  }

  /* ---------------- lesson reader ---------------- */
  function renderLesson(secId, lessonId) {
    const sec = APP_DATA.sections.find(s => s.id === secId);
    const idx = sec.lessons.findIndex(l => l.id === lessonId);
    const l = sec.lessons[idx];
    const wrap = el("div", "page reader");

    const crumb = el("button", "crumb", `← Domain ${sec.number}: ${esc(sec.title)}`);
    crumb.onclick = () => go({ name: "section", secId: sec.id });
    wrap.appendChild(crumb);

    const art = el("article", "card lesson");
    art.appendChild(el("div", "eyebrow", `Lesson ${idx + 1} of ${sec.lessons.length} · ${l.minutes} min`));
    art.appendChild(el("h1", null, esc(l.title)));
    l.content.forEach(block => art.appendChild(renderBlock(block)));

    // footer: mark complete + next
    const foot = el("div", "lesson-foot");
    const done = !!Tracker.state.lessonsDone[l.id];
    const mark = el("button", "btn", done ? "✓ Completed (click to unmark)" : "Mark lesson complete");
    if (done) mark.classList.add("done");
    mark.onclick = () => {
      if (Tracker.state.lessonsDone[l.id]) Tracker.unmarkLesson(l.id);
      else Tracker.markLesson(l.id);
      render();
    };
    foot.appendChild(mark);

    if (idx + 1 < sec.lessons.length) {
      const nx = el("button", "btn ghost", "Next lesson →");
      nx.onclick = () => { Tracker.markLesson(l.id); go({ name: "lesson", secId: sec.id, lessonId: sec.lessons[idx + 1].id }); };
      foot.appendChild(nx);
    } else {
      const nx = el("button", "btn ghost", "Back to domain →");
      nx.onclick = () => { Tracker.markLesson(l.id); go({ name: "section", secId: sec.id }); };
      foot.appendChild(nx);
    }
    art.appendChild(foot);
    wrap.appendChild(art);
    view.appendChild(wrap);
  }

  function renderBlock(b) {
    switch (b.type) {
      case "h": return el("h2", "lh", esc(b.text));
      case "p": return el("p", null, inline(b.text));
      case "list": {
        const ul = el("ul", "bullets");
        b.items.forEach(it => ul.appendChild(el("li", null, inline(it))));
        return ul;
      }
      case "key": {
        const d = el("div", "keybox");
        d.innerHTML = `<span class="key-tag">EXAM TIP</span> ${inline(b.text)}`;
        return d;
      }
      case "table": {
        const t = el("table", "ltable");
        const thead = el("thead");
        const htr = el("tr");
        b.headers.forEach(h => htr.appendChild(el("th", null, esc(h))));
        thead.appendChild(htr); t.appendChild(thead);
        const tb = el("tbody");
        b.rows.forEach(r => {
          const tr = el("tr");
          r.forEach(c => tr.appendChild(el("td", null, inline(c))));
          tb.appendChild(tr);
        });
        t.appendChild(tb);
        const scroll = el("div", "table-scroll"); scroll.appendChild(t);
        return scroll;
      }
      default: return el("p", null, esc(b.text || ""));
    }
  }
  // allow **bold** and `code` inside content strings
  function inline(s) {
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/`(.+?)`/g, "<code>$1</code>");
  }

  /* ---------------- quiz ---------------- */
  function shuffle(a) {
    const x = a.slice();
    for (let i = x.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [x[i], x[j]] = [x[j], x[i]];
    }
    return x;
  }
  // Build a reshuffled view of a question: options reordered, correct index remapped.
  function shuffledQuestion(q) {
    const order = shuffle(q.options.map((_, i) => i));
    return {
      q: q.q,
      options: order.map(i => q.options[i]),
      answer: order.indexOf(q.answer),
      explanation: q.explanation,
      hint: q.hint
    };
  }

  function renderQuiz(secId, quizId) {
    const sec = APP_DATA.sections.find(s => s.id === secId);
    const quiz = sec.quizzes.find(q => q.id === quizId);
    // Reshuffle options on every entry to this screen.
    const questions = quiz.questions.map(shuffledQuestion);
    const picks = new Array(questions.length).fill(null);

    const wrap = el("div", "page");
    const crumb = el("button", "crumb", `← Domain ${sec.number}: ${esc(sec.title)}`);
    crumb.onclick = () => go({ name: "section", secId: sec.id });
    wrap.appendChild(crumb);

    const card = el("section", "card");
    card.appendChild(el("div", "eyebrow", `Domain ${sec.number} · Quiz`));
    card.appendChild(el("h1", null, esc(quiz.title)));
    card.appendChild(el("p", "muted", "Answers are shuffled fresh for this attempt. Pick the best answer for each; you'll be graded at the end."));

    const form = el("div", "quiz-form");
    questions.forEach((q, qi) => {
      const qd = el("div", "q-block");
      qd.appendChild(el("div", "q-text", `<span class="q-num">${qi + 1}</span> ${inline(q.q)}`));
      const opts = el("div", "opts");
      q.options.forEach((opt, oi) => {
        const id = `${quizId}-${qi}-${oi}`;
        const lab = el("label", "opt");
        lab.innerHTML = `<input type="radio" name="q${qi}" value="${oi}"><span class="opt-letter">${"ABCD"[oi]}</span><span>${inline(opt)}</span>`;
        lab.querySelector("input").onchange = () => { picks[qi] = oi; };
        opts.appendChild(lab);
      });
      qd.appendChild(opts);
      qd.appendChild(el("div", "q-feedback", ""));
      form.appendChild(qd);
    });
    card.appendChild(form);

    const submit = el("button", "btn", "Submit & grade");
    const result = el("div", "quiz-result");
    submit.onclick = () => {
      if (picks.includes(null) && !confirm("Some questions are unanswered (they'll be marked wrong). Submit anyway?")) return;
      let score = 0;
      questions.forEach((q, qi) => {
        const block = form.children[qi];
        const fb = block.querySelector(".q-feedback");
        const correct = picks[qi] === q.answer;
        if (correct) score++;
        block.querySelectorAll(".opt").forEach((lab, oi) => {
          lab.classList.remove("correct", "wrong");
          if (oi === q.answer) lab.classList.add("correct");
          else if (oi === picks[qi]) lab.classList.add("wrong");
          lab.querySelector("input").disabled = true;
        });
        fb.innerHTML = `<b>${correct ? "✓ Correct." : "✗ Not quite."}</b> ${inline(q.explanation)}`;
        fb.className = "q-feedback show " + (correct ? "ok" : "no");
      });
      const ratio = score / questions.length;
      Tracker.recordQuiz(quiz.id, score, questions.length);
      result.className = "quiz-result show " + (ratio >= Tracker.QUIZ_PASS ? "pass" : "fail");
      result.innerHTML = `<div class="qr-score">${score} / ${questions.length} · ${Math.round(ratio*100)}%</div>
        <div class="qr-msg">${ratio >= Tracker.QUIZ_PASS
          ? "Passed ✅ — the tracker logged your best score. Reshuffle and retake any time to lock it in."
          : "Below the 70% pass mark. Review the explanations, revisit the lesson, then retake — answers will reshuffle."}</div>`;
      submit.textContent = "Retake (reshuffles answers)";
      submit.onclick = () => go({ name: "quiz", secId: sec.id, quizId: quiz.id });
      renderSidebar();
      result.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    card.appendChild(submit);
    card.appendChild(result);
    wrap.appendChild(card);
    view.appendChild(wrap);
  }

  /* ---------------- domain exam (hinted) ---------------- */
  function renderExam(secId) {
    const sec = APP_DATA.sections.find(s => s.id === secId);
    if (!Tracker.examsUnlocked()) { go({ name: "section", secId }); return; }
    const questions = sec.exam.questions.map(shuffledQuestion);
    const picks = new Array(questions.length).fill(null);

    const wrap = el("div", "page");
    const crumb = el("button", "crumb", `← Domain ${sec.number}: ${esc(sec.title)}`);
    crumb.onclick = () => go({ name: "section", secId: sec.id });
    wrap.appendChild(crumb);

    const card = el("section", "card");
    card.appendChild(el("div", "eyebrow", `Domain ${sec.number} · Final exam`));
    card.appendChild(el("h1", null, `${esc(sec.title)} — Final Exam`));
    card.appendChild(el("p", "muted",
      "Exam conditions. Each question has a vague hint you can reveal if you're stuck — it points you toward the idea without naming the answer. You need 80% to pass this domain."));

    const form = el("div", "quiz-form");
    questions.forEach((q, qi) => {
      const qd = el("div", "q-block");
      qd.appendChild(el("div", "q-text", `<span class="q-num">${qi + 1}</span> ${inline(q.q)}`));
      const opts = el("div", "opts");
      q.options.forEach((opt, oi) => {
        const lab = el("label", "opt");
        lab.innerHTML = `<input type="radio" name="e${qi}" value="${oi}"><span class="opt-letter">${"ABCD"[oi]}</span><span>${inline(opt)}</span>`;
        lab.querySelector("input").onchange = () => { picks[qi] = oi; };
        opts.appendChild(lab);
      });
      qd.appendChild(opts);
      // hint toggle
      if (q.hint) {
        const hintBtn = el("button", "hint-btn", "💡 Reveal vague hint");
        const hintBox = el("div", "hint-box", inline(q.hint));
        hintBox.style.display = "none";
        hintBtn.onclick = () => {
          const open = hintBox.style.display === "none";
          hintBox.style.display = open ? "block" : "none";
          hintBtn.textContent = open ? "💡 Hide hint" : "💡 Reveal vague hint";
        };
        qd.appendChild(hintBtn); qd.appendChild(hintBox);
      }
      qd.appendChild(el("div", "q-feedback", ""));
      form.appendChild(qd);
    });
    card.appendChild(form);

    const submit = el("button", "btn", "Submit exam for grading");
    const result = el("div", "quiz-result");
    submit.onclick = () => {
      if (picks.includes(null) && !confirm("Unanswered questions will be marked wrong. Submit your exam?")) return;
      let score = 0;
      questions.forEach((q, qi) => {
        const block = form.children[qi];
        const fb = block.querySelector(".q-feedback");
        const correct = picks[qi] === q.answer;
        if (correct) score++;
        block.querySelectorAll(".opt").forEach((lab, oi) => {
          if (oi === q.answer) lab.classList.add("correct");
          else if (oi === picks[qi]) lab.classList.add("wrong");
          lab.querySelector("input").disabled = true;
        });
        fb.innerHTML = `<b>${correct ? "✓ Correct." : "✗ Incorrect."}</b> ${inline(q.explanation)}`;
        fb.className = "q-feedback show " + (correct ? "ok" : "no");
      });
      const ratio = score / questions.length;
      Tracker.recordExam(sec.exam.id, score, questions.length);
      const passed = ratio >= Tracker.EXAM_PASS;
      result.className = "quiz-result show " + (passed ? "pass" : "fail");
      result.innerHTML = `<div class="qr-score">${score} / ${questions.length} · ${Math.round(ratio*100)}%</div>
        <div class="qr-msg">${passed
          ? "Domain passed ✅ (≥80%). Head to <b>Final Exams &amp; Verdict</b> once you've cleared every domain."
          : "Below 80% for this domain. The tracker keeps your best score — review and resit."}</div>`;
      const toFinal = el("button", "btn ghost", "Go to readiness verdict →");
      toFinal.onclick = () => go({ name: "readiness" });
      result.appendChild(toFinal);
      submit.disabled = true;
      renderSidebar();
      result.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    card.appendChild(submit);
    card.appendChild(result);
    wrap.appendChild(card);
    view.appendChild(wrap);
  }

  /* ---------------- readiness verdict ---------------- */
  function renderReadiness() {
    const e = Tracker.eligibility();
    const r = e.readiness;
    const wrap = el("div", "page");

    const head = el("section", `card verdict ${e.eligible ? "good" : (r.percent >= 72 ? "mid" : "low")}`);
    head.appendChild(el("div", "eyebrow", "Final readiness verdict"));
    head.appendChild(el("h1", null, esc(e.verdict)));
    const big = el("div", "verdict-grid");
    big.appendChild(ring("Weighted readiness", r.percent, r.percent >= 80 ? "good" : r.percent >= 60 ? "mid" : "low"));
    big.appendChild(statCard("Predicted scaled score", `${r.predictedScaled}<span class="unit"> / 900</span>`,
      `Pass line ${APP_DATA.meta.passScaled}`, r.predictedPass ? "good" : "low"));
    big.appendChild(statCard("Eligibility", e.eligible ? "CLEARED" : "HOLD",
      e.eligible ? "You meet every bar" : "Gaps remain", e.eligible ? "good" : "low"));
    head.appendChild(big);
    wrap.appendChild(head);

    if (!Tracker.examsUnlocked()) {
      const note = el("section", "card");
      note.appendChild(el("h2", null, "🔒 Final exams are still locked"));
      note.appendChild(el("p", "muted", "Finish the study first — every lesson read and all five quizzes passed in each of the five domains. Then the hinted final exams open here and per domain."));
      const b = el("button", "btn", "See what's left →");
      b.onclick = () => { const rec = Tracker.recommendation(); routeFromRec(rec); };
      note.appendChild(b);
      wrap.appendChild(note);
    }

    // Per-domain exam table
    const tcard = el("section", "card");
    tcard.appendChild(el("h2", null, "🎯 Domain exams"));
    const examsOk = Tracker.examsUnlocked();
    r.statuses.forEach(st => {
      const sec = APP_DATA.sections.find(s => s.id === st.id);
      const row = el("div", "list-row");
      const status = !st.examTaken ? "Not sat" :
        (st.examPassed ? `Passed · ${Math.round(st.examBest*100)}%` : `Below 80% · ${Math.round(st.examBest*100)}%`);
      row.innerHTML = `<span class="lr-ico">${st.examPassed ? "✅" : (st.examTaken ? "↻" : "•")}</span>
        <span class="lr-main"><b>D${st.number} · ${esc(st.title)}</b><span class="lr-sub">Weight ${st.weight}% · ${status}</span></span>`;
      const b = el("button", "btn ghost", st.examTaken ? "Resit" : "Sit exam");
      b.disabled = !examsOk;
      b.onclick = () => go({ name: "exam", secId: st.id });
      row.appendChild(b);
      tcard.appendChild(row);
    });
    wrap.appendChild(tcard);

    // Checklist / gaps
    const gaps = el("section", "card");
    gaps.appendChild(el("h2", null, e.eligible ? "✅ You're cleared — final checks" : "📋 Close these gaps to qualify"));
    if (e.eligible) {
      gaps.appendChild(el("p", "muted", "You've met every internal bar this app holds you to. Recommended last steps before the real exam:"));
      const ul = el("ul", "bullets");
      ["Skim the official CompTIA N10-009 objectives once more for any unfamiliar term.",
       "Do a timed full-length practice test under exam conditions (90 questions, 90 minutes).",
       "Schedule via Pearson VUE; bring two forms of ID; arrive early."].forEach(t => ul.appendChild(el("li", null, t)));
      gaps.appendChild(ul);
    } else {
      const ul = el("ul", "bullets");
      e.reasons.forEach(t => ul.appendChild(el("li", null, esc(t))));
      gaps.appendChild(ul);
    }
    wrap.appendChild(gaps);

    // Honesty footer
    const disc = el("p", "disclaimer",
      "This verdict reflects your performance inside this app — a strong predictor, not a guarantee. The official exam is scored 100–900 (720 to pass) by CompTIA.");
    wrap.appendChild(disc);

    view.appendChild(wrap);
  }

  /* ---------------- small UI builders ---------------- */
  function ring(label, pct, tone) {
    const c = el("div", `stat-card ring ${tone}`);
    const deg = Math.round(pct * 3.6);
    c.innerHTML = `<div class="ring-vis" style="background:conic-gradient(var(--ring) ${deg}deg, var(--ring-bg) 0)">
        <div class="ring-hole"><span>${pct}%</span></div></div>
      <div class="stat-label">${esc(label)}</div>`;
    return c;
  }
  function statCard(label, value, sub, tone) {
    const c = el("div", `stat-card ${tone || ""}`);
    c.innerHTML = `<div class="stat-value">${value}</div>
      <div class="stat-label">${esc(label)}</div>
      <div class="stat-sub">${esc(sub || "")}</div>`;
    return c;
  }
  function progressLine(label, done, total) {
    const pct = total ? Math.round((done / total) * 100) : 0;
    const d = el("div", "prog-line");
    d.innerHTML = `<div class="pl-top"><span>${esc(label)}</span><span>${done}/${total}</span></div>
      <div class="pl-bar"><span style="width:${pct}%"></span></div>`;
    return d;
  }
  function bar2(l1, p1, l2, p2) {
    const d = el("div", "bar2");
    d.innerHTML = `
      <div class="b2-row"><span>${esc(l1)}</span><div class="b2-bar ghost"><span style="width:${p1}%"></span></div><b>${p1}%</b></div>
      <div class="b2-row"><span>${esc(l2)}</span><div class="b2-bar"><span style="width:${p2}%"></span></div><b>${p2}%</b></div>`;
    return d;
  }
  function flash(btn, txt) {
    const old = btn.textContent; btn.textContent = txt;
    setTimeout(() => { btn.textContent = old; }, 1200);
  }

  /* ---------------- boot ---------------- */
  function boot() {
    if (!window.APP_DATA || !APP_DATA.sections.length) {
      view.innerHTML = `<div class="card"><h1>Content failed to load</h1>
        <p class="muted">The domain data files didn't load. Make sure the whole <code>netplus-prep</code> folder is intact and open <code>index.html</code> from inside it.</p></div>`;
      return;
    }
    render();
  }
  window.addEventListener("DOMContentLoaded", boot);
})();
