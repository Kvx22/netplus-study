/* =====================================================================
   tracker.js  —  Adaptive progress + readiness engine ("AI tracker")
   ---------------------------------------------------------------------
   This is a rule-based analytics engine (runs fully offline, no API key).
   It models mastery per domain, weights it the way the real exam does,
   predicts your likely outcome, finds your weakest areas, checks whether
   your pace matches your target timeline, and decides eligibility.
   All state persists in localStorage so progress survives reloads.
   ===================================================================== */

const Tracker = (function () {
  const KEY = "netplus_prep_v1";

  const DEFAULT = {
    startedAt: null,
    lastActive: null,
    targetWeeks: "2",
    name: "",
    lessonsDone: {},   // lessonId -> ISO timestamp
    quizzes: {},       // quizId   -> [{score,total,at}]
    exams: {}          // examId   -> [{score,total,at}]
  };

  // Thresholds the engine holds you to.
  const QUIZ_PASS = 0.70;   // a quiz is "passed" at 70%
  const EXAM_PASS = 0.80;   // a domain exam is "passed" at 80% (mirrors 720/900)
  const READY_BAR = 0.80;   // overall weighted readiness bar

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return structuredCloneSafe(DEFAULT);
      const data = JSON.parse(raw);
      return Object.assign(structuredCloneSafe(DEFAULT), data);
    } catch (e) {
      return structuredCloneSafe(DEFAULT);
    }
  }

  function structuredCloneSafe(o) { return JSON.parse(JSON.stringify(o)); }

  function save(state) {
    state.lastActive = new Date().toISOString();
    if (!state.startedAt) state.startedAt = state.lastActive;
    localStorage.setItem(KEY, JSON.stringify(state));
  }

  let state = load();

  /* ---------- mutations ---------- */

  function setProfile(name, targetWeeks) {
    if (typeof name === "string") state.name = name.trim();
    if (targetWeeks) state.targetWeeks = String(targetWeeks);
    save(state);
  }

  function markLesson(lessonId) {
    if (!state.lessonsDone[lessonId]) {
      state.lessonsDone[lessonId] = new Date().toISOString();
      save(state);
    }
  }

  function unmarkLesson(lessonId) {
    delete state.lessonsDone[lessonId];
    save(state);
  }

  function recordQuiz(quizId, score, total) {
    (state.quizzes[quizId] = state.quizzes[quizId] || []).push({
      score, total, at: new Date().toISOString()
    });
    save(state);
  }

  function recordExam(examId, score, total) {
    (state.exams[examId] = state.exams[examId] || []).push({
      score, total, at: new Date().toISOString()
    });
    save(state);
  }

  function reset() {
    state = structuredCloneSafe(DEFAULT);
    localStorage.removeItem(KEY);
  }

  /* ---------- helpers ---------- */

  function bestRatio(attempts) {
    if (!attempts || !attempts.length) return null;
    return attempts.reduce((m, a) => Math.max(m, a.score / a.total), 0);
  }

  function lastRatio(attempts) {
    if (!attempts || !attempts.length) return null;
    const a = attempts[attempts.length - 1];
    return a.score / a.total;
  }

  function section(id) {
    return APP_DATA.sections.find(s => s.id === id);
  }

  /* ---------- per-section status ---------- */

  function sectionStatus(sec) {
    const totalLessons = sec.lessons.length;
    const doneLessons = sec.lessons.filter(l => state.lessonsDone[l.id]).length;
    const lessonsComplete = doneLessons === totalLessons;

    const quizBest = sec.quizzes.map(q => bestRatio(state.quizzes[q.id]));
    const quizzesTaken = quizBest.filter(r => r !== null).length;
    const quizzesPassed = quizBest.filter(r => r !== null && r >= QUIZ_PASS).length;
    const quizAvg = quizBest.some(r => r !== null)
      ? avg(quizBest.filter(r => r !== null))
      : null;
    const quizzesComplete = quizzesPassed === sec.quizzes.length;

    const examBestVal = bestRatio(state.exams[sec.exam.id]);
    const examTaken = examBestVal !== null;
    const examPassed = examTaken && examBestVal >= EXAM_PASS;

    // Mastery blends study completion, quiz performance, and exam performance.
    let mastery = 0;
    mastery += (doneLessons / totalLessons) * 0.25;
    mastery += (quizAvg !== null ? quizAvg : 0) * 0.35;
    mastery += (examBestVal !== null ? examBestVal : 0) * 0.40;

    return {
      id: sec.id, number: sec.number, title: sec.title, weight: sec.weight,
      totalLessons, doneLessons, lessonsComplete,
      quizzesTotal: sec.quizzes.length, quizzesTaken, quizzesPassed, quizzesComplete,
      quizAvg, quizBest,
      examTaken, examPassed, examBest: examBestVal,
      mastery: clamp01(mastery),
      // a section's *study* is complete once lessons + all quizzes are passed
      studyComplete: lessonsComplete && quizzesComplete
    };
  }

  function allStatuses() { return APP_DATA.sections.map(sectionStatus); }

  /* ---------- gating ---------- */

  // Quizzes for a section unlock once all its lessons are read.
  function quizzesUnlocked(secId) {
    const st = sectionStatus(section(secId));
    return st.lessonsComplete;
  }

  // Final exams unlock only after ALL sections' study (lessons + quizzes) is done.
  function examsUnlocked() {
    return allStatuses().every(s => s.studyComplete);
  }

  /* ---------- readiness (the headline number) ---------- */

  function readiness() {
    const statuses = allStatuses();
    const totalWeight = statuses.reduce((s, x) => s + x.weight, 0);

    // Weighted mastery across domains == predicted scaled performance.
    let weighted = 0;
    statuses.forEach(s => { weighted += s.mastery * (s.weight / totalWeight); });

    // Predicted scaled score on the real 100–900 scale.
    const predictedScaled = Math.round(100 + weighted * 800);

    // Weakest domains by mastery (these get top billing in recommendations).
    const ranked = [...statuses].sort((a, b) => a.mastery - b.mastery);
    const weakest = ranked.filter(s => s.mastery < 0.8).slice(0, 3);

    const studyDone = statuses.filter(s => s.studyComplete).length;
    const examsDone = statuses.filter(s => s.examTaken).length;

    return {
      statuses,
      weighted,                         // 0..1
      percent: Math.round(weighted * 100),
      predictedScaled,
      predictedPass: predictedScaled >= APP_DATA.meta.passScaled,
      weakest,
      studyDone, sectionsTotal: statuses.length,
      examsDone,
      bar: READY_BAR
    };
  }

  /* ---------- pace coaching ---------- */

  function pace() {
    const plan = APP_DATA.meta.plans[state.targetWeeks] || APP_DATA.meta.plans["2"];
    const weeks = Number(state.targetWeeks);
    const start = state.startedAt ? new Date(state.startedAt) : new Date();
    const now = new Date();
    const daysElapsed = Math.max(0, (now - start) / 86400000);
    const totalDays = weeks * 7;
    const expectedFrac = clamp01(totalDays ? daysElapsed / totalDays : 0);

    const statuses = allStatuses();
    const actualFrac = statuses.reduce((s, x) => s + x.mastery, 0) / statuses.length;

    let verdict, tone;
    if (daysElapsed < 0.5) { verdict = "Just getting started — follow the plan below."; tone = "neutral"; }
    else if (actualFrac >= expectedFrac + 0.05) { verdict = "Ahead of schedule. Nice pace."; tone = "good"; }
    else if (actualFrac >= expectedFrac - 0.08) { verdict = "On track for your target."; tone = "good"; }
    else { verdict = "Behind your target pace — tighten the schedule or extend your window."; tone = "warn"; }

    return {
      plan, weeks, daysElapsed: Math.round(daysElapsed * 10) / 10, totalDays,
      expectedPercent: Math.round(expectedFrac * 100),
      actualPercent: Math.round(actualFrac * 100),
      verdict, tone
    };
  }

  /* ---------- the next best action (adaptive recommendation) ---------- */

  function recommendation() {
    const statuses = allStatuses();

    // 1) Unread lessons come first, weakest/earliest domain leads.
    for (const sec of APP_DATA.sections) {
      const st = statuses.find(s => s.id === sec.id);
      if (!st.lessonsComplete) {
        const next = sec.lessons.find(l => !state.lessonsDone[l.id]);
        return { kind: "lesson", secId: sec.id, lessonId: next.id,
          text: `Study “${next.title}” in Domain ${sec.number}: ${sec.title}.` };
      }
    }
    // 2) Then unpassed quizzes.
    for (const sec of APP_DATA.sections) {
      const st = statuses.find(s => s.id === sec.id);
      if (!st.quizzesComplete) {
        const q = sec.quizzes.find(q => {
          const b = bestRatio(state.quizzes[q.id]);
          return b === null || b < QUIZ_PASS;
        });
        return { kind: "quiz", secId: sec.id, quizId: q.id,
          text: `Take ${q.title} in Domain ${sec.number} (need 70% to pass).` };
      }
    }
    // 3) Then domain exams.
    for (const sec of APP_DATA.sections) {
      const st = statuses.find(s => s.id === sec.id);
      if (!st.examPassed) {
        return { kind: "exam", secId: sec.id,
          text: `Sit the Domain ${sec.number} final exam: ${sec.title}.` };
      }
    }
    return { kind: "done", text: "All study, quizzes, and exams complete — check your readiness verdict." };
  }

  /* ---------- eligibility verdict ---------- */

  function eligibility() {
    const statuses = allStatuses();
    const r = readiness();

    const reasons = [];
    const lessonsOk = statuses.every(s => s.lessonsComplete);
    const quizzesOk = statuses.every(s => s.quizzesComplete);
    const examsTakenOk = statuses.every(s => s.examTaken);
    const examsPassedOk = statuses.every(s => s.examPassed);
    const readyOk = r.weighted >= READY_BAR;

    if (!lessonsOk) reasons.push("Finish every study lesson in all five domains.");
    if (!quizzesOk) reasons.push("Pass all 5 quizzes (≥70%) in each domain.");
    if (!examsTakenOk) reasons.push("Sit the final exam for every domain.");
    if (examsTakenOk && !examsPassedOk) {
      const failing = statuses.filter(s => s.examTaken && !s.examPassed)
        .map(s => `D${s.number}`).join(", ");
      reasons.push(`Raise your domain exam score to ≥80% in: ${failing}.`);
    }
    if (!readyOk) reasons.push(`Lift overall weighted readiness to ≥${Math.round(READY_BAR*100)}% (currently ${r.percent}%).`);

    const eligible = lessonsOk && quizzesOk && examsTakenOk && examsPassedOk && readyOk;

    let verdict;
    if (eligible && r.percent >= 90) verdict = "READY — strong. Book the exam with confidence.";
    else if (eligible) verdict = "READY — you meet every bar. Schedule the CompTIA Network+ exam.";
    else if (r.examsDone === r.sectionsTotal && r.percent >= 72) verdict = "ALMOST — close the gaps below, then you're cleared.";
    else verdict = "NOT YET — keep working the plan; you're not exam-ready.";

    return { eligible, verdict, reasons, readiness: r };
  }

  /* ---------- small math ---------- */
  function avg(a) { return a.reduce((x, y) => x + y, 0) / a.length; }
  function clamp01(x) { return Math.max(0, Math.min(1, x)); }

  /* ---------- public ---------- */
  return {
    get state() { return state; },
    QUIZ_PASS, EXAM_PASS, READY_BAR,
    setProfile, markLesson, unmarkLesson, recordQuiz, recordExam, reset,
    sectionStatus, allStatuses, quizzesUnlocked, examsUnlocked,
    readiness, pace, recommendation, eligibility,
    bestRatio, lastRatio
  };
})();
