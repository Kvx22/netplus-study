# 🛰️ NetPlus Prep — CompTIA Network+ (N10-009) Trainer

A self-contained study app that takes you from zero to **exam-ready for the CompTIA Network+ (N10‑009)** in **1–4 weeks**. Direct, exam-focused lessons across all five domains, reshuffling quizzes, hinted final exams, and an adaptive tracker that tells you — honestly — when you're ready.

No installs, no accounts, no internet required. Runs entirely in your browser; your progress is saved locally on your machine.

---

## How to run it

### Option A — Local server (recommended)
Keeps your saved progress rock-solid. From a terminal in the `netplus-prep` folder:

```powershell
python -m http.server 8080
```

Then open **http://localhost:8080** in your browser.

### Option B — Just open the file
Double-click **`index.html`**. It opens in your default browser and works immediately. (Progress still saves, but stick with one browser so your data stays in one place.)

> Tip: Chrome, Edge, or Firefox all work. Use the same browser each session so your tracked progress is there when you return.

---

## 📱 Install on Android (recommended)

This app is a **PWA** — once it's on an HTTPS link, Chrome on Android lets you **install it to your home screen**, where it runs **full-screen and fully offline**, just like a native app. You need to host it once (free, ~2 minutes), then install on the phone.

### Step 1 — Put it online (free, no account needed)
**Easiest: Netlify Drop**
1. On your computer, open **https://app.netlify.com/drop** in any browser.
2. Drag the whole **`netplus-prep`** folder onto the page (or upload **`netplus-prep.zip`** on a host that accepts zips, e.g. https://tiiny.host).
3. Wait a few seconds — you get an HTTPS link like `https://something-random.netlify.app`.
   *(Optional: sign up free to keep the link permanently and give it a nicer name.)*

**Alternative: GitHub Pages** (permanent, custom URL)
1. Create a new **public** repo on github.com and upload the contents of the `netplus-prep` folder (so `index.html` is at the repo root).
2. Repo **Settings → Pages → Build from branch → `main` / root → Save**.
3. Your link appears at `https://<your-username>.github.io/<repo>/` (paths are relative, so the subfolder URL works fine).

### Step 2 — Install it on the phone
1. Open that link in **Chrome on Android**.
2. Tap the **⋮ menu → "Add to Home screen"** (or an **"Install app"** banner/button appears — I added one).
3. Confirm. The 🛰️ icon lands on your home screen.
4. Open it from the home screen — no address bar, runs offline.

### Step 3 — Confirm offline works
Open the installed app once (so it caches), then turn on **Airplane mode** and open it again. It should load and work with no connection. Your progress is saved on the device.

> **Want a real `.apk` instead?** Once it's hosted (Step 1), paste the link into **https://www.pwabuilder.com**, choose **Android**, and download a signed APK to sideload — no Android Studio required.

---

## How it's structured (and the flow it enforces)

Five domains, weighted exactly like the real exam:

| # | Domain | Exam weight |
|---|--------|-------------|
| 1 | Networking Concepts | 23% |
| 2 | Network Implementation | 20% |
| 3 | Network Operations | 19% |
| 4 | Network Security | 14% |
| 5 | Network Troubleshooting | 24% |

The app makes you work in the right order:

1. **Study** the lessons in a domain (concise, exam-focused, with tables and "exam tip" call-outs).
2. **Pass all 5 quizzes** for that domain. You need **70%**. **Answers reshuffle on every attempt**, so you can't memorize positions — retake as often as you like; your best score counts.
3. Quizzes unlock only after you've read the lessons. **Final exams stay locked until you've finished the study (every lesson + all quizzes) across all five domains** — the exam comes *after* the studying, by design.
4. **Sit a hinted final exam per domain.** Each question has a *vague* hint you can reveal — enough to nudge your thinking, never the answer. You need **80%** to clear a domain.
5. Get your **readiness verdict**: a weighted score, a predicted scaled score (the real exam is 100–900, **720 to pass**), your weakest areas, and a clear **eligible / not-yet** decision.

---

## The adaptive tracker ("AI tracking system")

Runs fully offline. It continuously models your **mastery per domain** (blending study completion, quiz performance, and exam scores), then:

- **Weights** each domain the way CompTIA does and predicts your **scaled score (/900)**.
- **Pace check** — compares where you *are* against where you should be for your chosen 1–4 week timeline, and tells you if you're on track, ahead, or behind.
- **"Do this next"** — always points you to the single most useful next action.
- **Weak-area spotlight** — surfaces the domains dragging your score down.
- **Eligibility verdict** — holds you to real bars (all lessons read, all quizzes ≥70%, every domain exam ≥80%, overall weighted readiness ≥80%) before it clears you to book the exam.

Set your **name** and **target timeline** on the dashboard to calibrate the pace coaching.

---

## Honest disclaimer

The readiness verdict reflects your performance **inside this app** — a strong predictor, not a guarantee. Always confirm against the official [CompTIA N10‑009 exam objectives](https://www.comptia.org/certifications/network) and a full-length timed practice test before booking. The official exam is scored 100–900 (720 to pass) and administered via Pearson VUE.

---

## Files

```
netplus-prep/
├─ index.html            # app shell
├─ css/styles.css        # UI
└─ js/
   ├─ data-core.js       # exam metadata + content container
   ├─ data-d1..d5.js     # the five domains: lessons, quizzes, exams
   ├─ tracker.js         # adaptive mastery + readiness engine
   └─ app.js             # UI controller / rendering
```

To reset everything and start over, use **↺ Reset progress** in the sidebar.
