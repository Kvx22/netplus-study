/* =====================================================================
   data-core.js  —  Global content container + exam metadata
   Domain content files (data-d1.js ... data-d5.js) push into sections.
   Loaded as a classic script so it is available to later scripts.
   ===================================================================== */

window.APP_DATA = {
  meta: {
    examCode: "N10-009",
    examName: "CompTIA Network+",
    // Real exam: 90 questions max, 90 minutes, scored 100-900, pass = 720.
    passScaled: 720,
    maxScaled: 900,
    passPercent: 80, // 720/900 ≈ 80% — the readiness bar we hold you to.
    domains: [
      { num: 1, title: "Networking Concepts", weight: 23 },
      { num: 2, title: "Network Implementation", weight: 20 },
      { num: 3, title: "Network Operations", weight: 19 },
      { num: 4, title: "Network Security", weight: 14 },
      { num: 5, title: "Network Troubleshooting", weight: 24 }
    ],
    // Pace presets. The tracker uses these to tell you if you are on track.
    plans: {
      "1": { label: "1 week (intense)", daysPerDomain: 1, hoursPerDay: 4 },
      "2": { label: "2 weeks (recommended)", daysPerDomain: 2, hoursPerDay: 2.5 },
      "3": { label: "3 weeks (steady)", daysPerDomain: 3, hoursPerDay: 1.5 },
      "4": { label: "4 weeks (relaxed)", daysPerDomain: 4, hoursPerDay: 1 }
    }
  },
  sections: []
};
