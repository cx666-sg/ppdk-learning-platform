# PPDK USM Digital Learning Platform (Group 1)

**Course:** CKS221/CSE341 — Software Architecture and Design (Semester 1, 2026/2027)  
**Assignment:** Assignment 2 — Quality-Driven Software Prototype  
**Case Study:** Digital Learning Platform for Special Needs Children in PPDK USM  

## Group 1 Members & Contributions
| Name | Matric No | Role | Key Modules & Quality Attributes |
|---|---|---|---|
| **CHEN XING (Leader)** | USM202504166 | Architecture, Auth & Offline Sync | `index.html`, `js/auth-offline.js` (Security RBAC, Offline Resilience / Fault Tolerance) |
| **Li Jianzheng** | USM202504353 | Accessible UI & Audio Engine | `css/style.css`, `js/audio-ui.js` (Usability/Accessibility, Performance <100ms) |
| **Ma yifei** | USM202504455 | Plugin Core & Literacy/Numeracy | `js/activity-core.js`, `js/modules/literacy.js`, `js/modules/numeracy.js` (Modularity/Extensibility) |
| **YANG JINKE** | USM202504688 | Extended Learning Modules | `js/modules/cognitive.js`, `js/modules/communication.js`, `js/modules/basic-living.js`, `js/modules/social-skills.js` (Extensibility) |
| **CHENG ZIANG** | USM202504184 | Teacher Dashboard & QA Evidence | `js/dashboard.js` (Progress Tracking, Rewards, Reports, QA Metrics) |

## How to Run (Zero Installation)
1. Download or clone this repository.
2. Double-click `index.html` to open directly in any modern browser (Chrome, Edge, Safari, Firefox), or open via GitHub Pages.
3. **Child Mode:** Tap any student avatar (no password required for accessibility).
4. **Teacher Mode:** Click **Teacher Login** -> Username: `teacher`, Password: `ppdk2026`.

## Quality Attributes Demonstrated with Live Evidence
1. **Usability & Accessibility:** Calm low-stimulation colors, oversized touch targets, minimal clutter, Web Speech API voice prompts, and optional High-Contrast mode.
2. **Performance (<100ms):** Pre-initialized Web Audio API feedback + DOM highlight measured via `performance.now()`, displayed live in the status bar and logged in the Teacher QA Panel.
3. **Modularity & Extensibility:** Decoupled `PPDK.ActivityRegistry` plugin architecture. All 6 learning domains live in independent files under `js/modules/`. Adding a new module requires zero changes to core logic (demonstrable live in Teacher Dashboard).
4. **Basic Fault Tolerance / Offline Resilience:** Activity progress and stars are persisted in `localStorage` with a pending sync queue. Works when browser DevTools Network is set to **Offline** (or via the in-app **Simulate Offline** switch) and automatically syncs upon reconnection.
5. **Security (RBAC):** Role-Based Access Control separates Child Learner views from Teacher Dashboard & Reports.
