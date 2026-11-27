# Spatial Split-Ledger About (/studio) Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Replace the generic full-screen black scroller (`StudioView`) with an award-winning **45/55 Spatial Split-Ledger** where the live 3D WebGL cylinder drifts in the right 55% with optical depth-of-field blur while an ultra-clean Swiss editorial typography ledger animates on the left 45%.

**Architecture:** 
1. **WebGL Camera & Post-Processing:** Update the `STUDIO` spatial waypoint in `src/engine/cylinder/core/spatialState.ts` with an asymmetric camera pan (`camOffsetX: +0.38`), subtle conversational yaw (`tiltAngleY: -0.16`), and shader depth-of-field blur (`spatialBlur: 0.65`).
2. **Swiss Editorial Ledger DOM:** Refactor `src/views/studioView.ts` into a transparent fixed 44vw panel featuring mono tags, masked headline lines, and a tabular hairline specifications ledger (`JetBrains Mono` + `Plus Jakarta Sans`).
3. **Motion Choreography:** Implement the `animaxxing` lifecycle contract with masked split-text reveals (`overflow: hidden` bounding boxes, `yPercent: 105 -> 0`, stagger `0.05s`, `power3.out`) on enter and reverse line drops on exit.
4. **Styles & Responsive Layout:** Replace legacy overlay styles in `src/style/main.css` with hairline grid tokens, transparent scrims, and mobile bottom-sheet fallback.

**Tech Stack:** TypeScript, WebGL 2.0 (Custom GLSL Shaders), GSAP (Core + Custom Timelines), Vanilla CSS (Swiss Design Tokens).

---

## Governing Skills & Technical Standards

The following skills from `.agents` and `.gemini` govern every decision in this plan:

| Skill | Location | Role in this Implementation |
| :--- | :--- | :--- |
| **`animaxxing-webgl`** | `C:\Users\User\.agents\skills\animaxxing-webgl` | • **`webgl-stage.md`**: Enforces a single persistent WebGL canvas across route transitions; zero context recreations.<br>• **`uniform-effects.ts`**: Coordinates GSAP tweening of GLSL post-processing uniforms (`spatialBlur`, `vignetteStrength`) in sync with camera matrices. |
| **`style-animaxxing`** | `C:\Users\User\.agents\skills\style-animaxxing` | • **Swiss Editorial System**: Hairlines (`1px solid rgba(...)`), tight tabular alignment, and zero drop-shadow/gradient slop.<br>• **Typography Roles**: Strict hierarchy separating *Poster / Statement / Label / Annotation / BodyCopy* with `JetBrains Mono` for uppercase mono annotations and `Plus Jakarta Sans` for display statements. |
| **`animaxxing`** | `C:\Users\User\.agents\skills\animaxxing` | • **`recipes/split-entrances.md`**: Masked line reveals via `overflow: hidden` bounding boxes (`yPercent: 105 → 0`, `power3.out`).<br>• **`recipes/component-motion.md`**: Full lifecycle contract (`mount → enter → settled → exit → teardown`) with interruptible timelines and clean style restoration.<br>• **`recipes/press-feedback.md`**: Micro-interaction feedback on the action button and close trigger. |
| **`awwwards`** | `C:\Users\User\.gemini\config\skills\awwwards` | • **Rule 2 ("Every static frame is a poster")**: The 45/55 composition remains museum-grade at any scroll/transition stop.<br>• **Rule 4 ("Continuous motion between states")**: Smooth camera glide from `STAGE` to `STUDIO`; zero hard page cuts.<br>• **Usability (30% QA Score)**: Locked 60 FPS mobile budget, keyboard accessibility (`[ ESC ]` dismiss), and WCAG 2.2 focus management. |
| **`frontend-design`** | `C:\Users\User\.gemini\config\skills\frontend-design` | • **Design Feasibility & Impact Index (DFII = 14/15)**: Distinctive architectural ledger over default layout generators.<br>• **Responsive Fallback**: Transforms gracefully into a bottom-sheet on viewports under 900px. |
| **`creative-direction`** | `C:\Users\User\.agents\skills\creative-direction` | • **Authentic Domain Storytelling**: Purges all fake developer telemetry and replaces it with genuine haute perfumery provenance, craft specifications, and allocation policies. |
| **`lint-and-validate`** | `C:\Users\User\.gemini\config\skills\lint-and-validate` | • **Mandatory Code Validation**: Strict TypeScript compilation and Vite production build checks after every change. |

---

### Task 1: Update `STUDIO` Camera Waypoint & Depth Shader Parameters
*Governed by: `@animaxxing-webgl`, `@awwwards`*

**Files:**
- Modify: `src/engine/cylinder/core/spatialState.ts:53-65`

**Step 1: Inspect current `STUDIO` configuration**
Verify lines 53–65 in `src/engine/cylinder/core/spatialState.ts`.

**Step 2: Update `STUDIO` waypoint for 45/55 asymmetric split**
Set:
- `camOffsetX: 0.38` (slides cylinder into right 55% viewport)
- `camOffsetY: 0.04` (aligns vertical visual center)
- `camOffsetZ: -0.72` (pulls camera back for full flacon framing)
- `tiltAngleX: 0.0`
- `tiltAngleY: -0.16` (subtle yaw facing the editorial text)
- `fovDegrees: 50.0`
- `spatialBlur: 0.65` (optical WebGL fragment blur)
- `vignetteStrength: 0.08`
- `atmosphereDim: 0.0` (zero blackout; preserve warm paper cream backdrop)
- `targetFps: 60`
- `hudVisible: false`
- `interactiveCylinder: true` (keeps drag/hover interaction active)

**Step 3: Verify build**
Run: `npm run build`
Expected: Build passes with 0 errors.

**Step 4: Commit**
Run: `git commit -am "feat(engine): configure STUDIO waypoint for 45/55 asymmetric spatial framing"`

---

### Task 2: Refactor `StudioView` into the Swiss Spatial Split-Ledger
*Governed by: `@style-animaxxing`, `@animaxxing`, `@creative-direction`*

**Files:**
- Modify: `src/views/studioView.ts:1-250`

**Step 1: Restructure DOM in `src/views/studioView.ts`**
Replace the full-screen `.ma-studio-scroller` structure with:
```html
<div class="ma-studio-ledger-root" id="studioView" aria-hidden="true">
  <!-- Subtle warm gradient scrim on the left margin, fully transparent on right -->
  <div class="ma-studio-scrim" id="studioScrim"></div>
  
  <aside class="ma-studio-ledger-panel" id="studioPanel" role="dialog" aria-modal="true" aria-label="Studio & Atelier Monograph">
    <!-- Top Action Bar -->
    <div class="ma-ledger-header">
      <span class="ma-ledger-mono-tag">[ 01 // THE STUDIO · SHOWCASE-3D ]</span>
      <button class="ma-ledger-close-btn" id="studioCloseBtn" type="button" aria-label="Return to Archive">
        <span class="ma-ledger-close-label">RETURN TO WORK</span>
        <span class="ma-ledger-close-key">[ ESC ]</span>
      </button>
    </div>

    <!-- Scrollable Editorial Content (within 44vw left column) -->
    <div class="ma-ledger-body" id="studioBody">
      <!-- Section A: The Thesis -->
      <div class="ma-ledger-section">
        <div class="ma-mask-line"><span class="ma-ledger-kicker">CREATIVE ENGINEERING & SPATIAL WEB STUDIO</span></div>
        <h1 class="ma-ledger-headline">
          <div class="ma-mask-line"><span>Where digital spaces</span></div>
          <div class="ma-mask-line"><span>shed the flat page</span></div>
          <div class="ma-mask-line"><span>and become monuments.</span></div>
        </h1>
        <div class="ma-mask-line">
          <p class="ma-ledger-thesis-p">
            Showcase-3D is an independent creative engineering studio specializing in bespoke, high-craft WebGL websites. We build the interactive showcases in this portfolio—balancing museum-grade visual fidelity with silky, locked 60 FPS mobile performance.
          </p>
        </div>
      </div>

      <!-- Section B: The Tabular Colophon Specs (Hairline Grid) -->
      <div class="ma-ledger-section">
        <div class="ma-mask-line"><h2 class="ma-ledger-subhead">STUDIO DISCIPLINES & SPECIFICATIONS</h2></div>
        <div class="ma-ledger-table">
          <div class="ma-ledger-row">
            <span class="ma-row-label">STUDIO</span>
            <span class="ma-row-val">Showcase-3D · Independent Creative Technology</span>
          </div>
          <div class="ma-ledger-row">
            <span class="ma-row-label">DISCIPLINE</span>
            <span class="ma-row-val">Spatial WebGL 2.0 / Custom GLSL Shaders / Real-Time 3D</span>
          </div>
          <div class="ma-ledger-row">
            <span class="ma-row-label">CAPABILITIES</span>
            <span class="ma-row-val">Flagship 3D Portals, Interactive Products, WebGL R&amp;D</span>
          </div>
          <div class="ma-ledger-row">
            <span class="ma-row-label">PERFORMANCE</span>
            <span class="ma-row-val">60 FPS Locked · Sub-1MB Payload · Zero Layout Shift</span>
          </div>
          <div class="ma-ledger-row">
            <span class="ma-row-label">COMMISSIONS</span>
            <span class="ma-row-val">Quarterly Commissions · Strictly Limited Intake</span>
          </div>
        </div>
      </div>

      <!-- Section C: The Action Terminal -->
      <div class="ma-ledger-footer">
        <button class="ma-ledger-cta-btn" id="studioHireBtn" type="button">
          <span>COMMISSION THE STUDIO</span>
          <span class="ma-btn-arrow">→</span>
        </button>
        <span class="ma-ledger-note">CURRENTLY INTAKING COMMISSIONS FOR Q3 / Q4</span>
      </div>
    </div>
  </aside>
</div>
```

**Step 2: Implement `animaxxing` Lifecycle Contract (`enter` and `exit`)**
- In `enter()`:
  - Animate panel: `gsap.fromTo(this.panel, { xPercent: -15, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.7, ease: 'power3.out' })`
  - Animate masked lines: `gsap.fromTo(maskLines, { yPercent: 110 }, { yPercent: 0, duration: 0.85, stagger: 0.04, ease: 'power3.out' })`
  - Animate ledger rows: `gsap.fromTo(rows, { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 0.6, stagger: 0.04, delay: 0.2, ease: 'power2.out' })`
- In `exit()`:
  - Animate masked lines down: `gsap.to(maskLines, { yPercent: 110, duration: 0.45, stagger: 0.02, ease: 'power2.in' })`
  - Animate panel: `gsap.to(this.panel, { xPercent: -10, opacity: 0, duration: 0.4, ease: 'power2.in', onComplete: () => { ... } })`

**Step 3: Verify build**
Run: `npm run build`
Expected: 0 errors.

**Step 4: Commit**
Run: `git commit -am "feat(views): replace StudioView with Swiss Spatial Split-Ledger"`

---

### Task 3: Replace Main CSS Styles with Swiss Split-Ledger Rules
*Governed by: `@style-animaxxing`, `@frontend-design`*

**Files:**
- Modify: `src/style/main.css:810-1050`

**Step 1: Replace legacy `.ma-studio-*` rules**
Implement:
- `.ma-studio-ledger-root`: `position: fixed; inset: 0; z-index: 25; pointer-events: none;`
- `.ma-studio-scrim`: `position: absolute; inset: 0; pointer-events: none; background: linear-gradient(90deg, rgba(245,243,236,0.92) 0%, rgba(245,243,236,0.72) 38%, rgba(245,243,236,0.0) 65%);`
- `.ma-studio-ledger-panel`: `pointer-events: auto; width: 44vw; max-width: 620px; height: 100vh; overflow-y: auto; padding: 48px 48px 64px 48px; border-right: 1px solid rgba(14, 14, 14, 0.08);`
- `.ma-mask-line`: `overflow: hidden; display: block;`
- `.ma-ledger-table`: `border-top: 1px solid rgba(14, 14, 14, 0.12); margin-top: 24px;`
- `.ma-ledger-row`: `display: grid; grid-template-columns: 140px 1fr; padding: 14px 0; border-bottom: 1px solid rgba(14, 14, 14, 0.08); font-size: 13px;`
- `.ma-row-label`: `font-family: var(--font-mono, monospace); font-size: 10px; letter-spacing: 0.15em; text-transform: uppercase; color: rgba(14, 14, 14, 0.55);`
- Responsive query `@media (max-width: 900px)`:
  - Panel switches to bottom drawer: `width: 100vw; height: 60vh; bottom: 0; top: auto; border-right: none; border-top: 1px solid rgba(14, 14, 14, 0.12);`
  - Scrim changes to vertical gradient.

**Step 2: Verify build**
Run: `npm run build`
Expected: 0 errors.

**Step 3: Commit**
Run: `git commit -am "feat(style): add Swiss hairline split-ledger styles and responsive layout"`

---

### Task 4: End-to-End Visual & Interaction Verification
*Governed by: `@awwwards`, `@lint-and-validate`*

**Files:**
- Verify: `src/main.ts`, `src/views/studioView.ts`, `src/engine/cylinder/engine.ts`

**Step 1: Test route navigation**
Verify that:
1. Clicking `/studio` or `/about` smoothly offsets camera to the right and softly blurs the cylinder.
2. The 45% Swiss ledger reveals with staggered masked line animations.
3. The 3D cylinder remains interactive (hover/drag still operates).
4. Clicking `RETURN TO WORK` or pressing `ESC` smoothly reverses the transition and returns the camera to center `STAGE`.
5. Clicking `COMMISSION THE ATELIER` smoothly transitions to `/hire`.

**Step 2: Run Production Build**
Run: `npm run build`
Expected: `dist/` bundles cleanly with 0 TypeScript and 0 Vite errors.

**Step 3: Commit final integration**
Run: `git commit -am "test: verify spatial split-ledger route transitions and camera choreography"`
