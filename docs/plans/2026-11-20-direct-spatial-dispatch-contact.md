# Direct Spatial Dispatch (/hire & /contact) Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Completely replace the 2D modal pop-up card with **The Direct Spatial Dispatch**—a full-viewport, museum-grade architectural dispatch room (inspired by Aristide Benoist, Studio Freight, and Jesper Landberg) with zero form fields, zero browser autofill glitches, massive `Instrument Serif` typography, an interactive magnetic clipboard dispatch pill, direct founder communication channels, and a live atelier status ledger over the fully visible 3D flacon.

**Architecture:**
1. **3D WebGL Camera Waypoint (`spatialState.ts`):** Configure the `DRAWER` waypoint into an unoccluded spatial stage (`camOffsetX: 0.0`, `camOffsetY: -0.06`, `camOffsetZ: -1.05`, `fovDegrees: 50.0`, `spatialBlur: 0.20`, `vignetteStrength: 0.22`, `atmosphereDim: 0.0`, `interactiveCylinder: true`). The 3D cylinder remains front, center, illuminated, and fully interactive.
2. **Direct Spatial Dispatch DOM (`src/views/hireView.ts`):** Eradicate all `<input>`, `<textarea>`, and form elements. Render a full-viewport architectural layer consisting of:
   - **Top Monospace Header:** `[ 02 // DIRECT ATELIER DISPATCH · SHOWCASE-3D ]` and `RETURN [ ESC ]`.
   - **Monumental Centerpiece:** 52px italic `Instrument Serif` statement (*"Let’s build something monumental."*) framing the illuminated 3D flacon.
   - **Magnetic Dispatch Pill:** Prominent `atelier@showcase3d.cloud` dispatch action with one-click clipboard copy, tactile pulse feedback (`✓ COPIED TO CLIPBOARD`), and mailto fallback.
   - **Direct Atelier Channels Trio:** Clean hairline cards for `[ TELEGRAM DIRECT ]` (`@showcase3d`), `[ 15-MIN INTAKE CALL ]` (Cal.com / Meet), and `[ BRIEF TEMPLATE ]` (one-click copy of project brief scaffold).
   - **Pinned Bottom Colophon Ledger:** Live studio status bar displaying `COMMISSIONS: Q1 2027 (2/4 SLOTS OPEN) · 24H RESPONSE SLA · PARIS 17:45 CET · 60 FPS PERFORMANCE LOCK`.
3. **Motion Choreography (`animaxxing` lifecycle):** Masked split-line text reveals on entrance (`yPercent: 105 → 0`, `power3.out`), magnetic hover physics on the dispatch pill, tactile pulse on copy, and smooth camera glides on exit.
4. **Router Hygiene (`src/main.ts`):** Ensure `studioView.exit()` is cleanly triggered whenever transitioning into `/hire` so no background text debris bleeds through.
5. **Styles & Responsive Layout (`src/style/main.css`):** Full-bleed fixed spatial overlay with zero document scrolling, hairline borders (`1px solid rgba(255, 255, 255, 0.12)`), dark glass channel cards, and mobile-friendly stacking.

**Tech Stack:** TypeScript, WebGL 2.0 (Custom GLSL Shaders), GSAP 3.12+, Vanilla CSS (Swiss Design Tokens), Google Fonts (`Instrument Serif`, `Plus Jakarta Sans`, `JetBrains Mono`).

---

## Governing Skills & Technical Standards

| Skill | Location | Role in this Implementation |
| :--- | :--- | :--- |
| **`awwwards`** | `C:\Users\User\.gemini\config\skills\awwwards` | • **Rule 1 ("A point of view")**: Eliminates generic SaaS form templates; treats clients like luxury brand patrons.<br>• **Rule 2 ("Every static frame is a poster")**: Flacon is 100% visible, framed by museum-grade typography.<br>• **Rule 3 ("One signature moment")**: The magnetic, tactile one-click dispatch pill with haptic clipboard copy.<br>• **Rule 4 ("Continuous motion")**: Seamless camera glide between `STAGE`, `STUDIO`, and `DISPATCH`.<br>• **Avoid Defaults #4 & #5**: No SaaS pop-up card kits, no generic form fields. |
| **`animaxxing-webgl`** | `C:\Users\User\.agents\skills\animaxxing-webgl` | • **`webgl-stage.md`**: Persistent single WebGL canvas; zero context recreation.<br>• **`uniform-effects.ts`**: Coordinates GSAP tweening of camera matrix, FOV (`50.0`), and ambient vignette (`0.22`) while keeping the 3D cylinder interactive (`interactiveCylinder: true`). |
| **`style-animaxxing`** | `C:\Users\User\.agents\skills\style-animaxxing` | • **Swiss Editorial Typography**: Strict hierarchy (`Instrument Serif` italic 52px for display statement, `JetBrains Mono` for metadata tags and ledger, `Plus Jakarta Sans` for labels).<br>• **Hairline Architecture**: Subtle borders (`1px solid rgba(255, 255, 255, 0.12)`), zero drop-shadow slop. |
| **`animaxxing`** | `C:\Users\User\.agents\skills\animaxxing` | • **`recipes/split-entrances.md`**: Masked line reveals via `overflow: hidden` bounding boxes (`yPercent: 105 → 0`, `power3.out`).<br>• **`recipes/press-feedback.md`**: Instant tactile pulse and color-flood on clipboard copy.<br>• **`recipes/component-motion.md`**: Strict lifecycle contract (`enter`, `exit`, `destroy`). |
| **`frontend-design`** | `C:\Users\User\.gemini\config\skills\frontend-design` | • **High DFII Index (15/15)**: Completely eliminates browser autofill white boxes, text selection bugs, and scrollbar overflows.<br>• **Zero Document Scroll**: Locks the 100vh spatial viewport. |
| **`lint-and-validate`** | `C:\Users\User\.gemini\config\skills\lint-and-validate` | • **Mandatory Validation**: Strict TypeScript compilation and Vite production build check after every task. |

---

## Visual Architecture & Wireframe

```
+-------------------------------------------------------------------------+
| [ 02 // DIRECT ATELIER DISPATCH · SHOWCASE-3D ]         RETURN [ ESC ]  |
|                                                                         |
|                                                                         |
|                    COMMISSIONS & SPATIAL WEB PARTNERSHIPS               |
|                                                                         |
|                    "Let's build something monumental."                  |
|                                                                         |
|                    +------------------------------------+               |
|                    | ✉  atelier@showcase3d.cloud [ COPY]|               |
|                    +------------------------------------+               |
|                                                                         |
|              ( 3D Cylinder / Flacon Centered, Fully Visible,             |
|                  Illuminated Under Spotlight, Interactive )              |
|                                                                         |
|                                                                         |
|   +-----------------------+ +--------------------+ +-----------------+  |
|   | TELEGRAM DIRECT       | | 15-MIN INTAKE CALL | | BRIEF TEMPLATE  |  |
|   | @showcase3d           | | Book Architecture  | | Copy Outline ⎘  |  |
|   +-----------------------+ +--------------------+ +-----------------+  |
|                                                                         |
| ----------------------------------------------------------------------- |
| INTAKE: Q1 2027 (2/4 OPEN)  |  SLA: <24H RESPONSE  |  PARIS 17:45 CET   |
+-------------------------------------------------------------------------+
```

---

### Task 1: Update Camera Waypoint for Direct Spatial Stage
*Governed by: `@animaxxing-webgl`, `@awwwards`*

**Files:**
- Modify: `src/engine/cylinder/core/spatialState.ts:67-80`

**Step 1: Update `DRAWER` waypoint in `src/engine/cylinder/core/spatialState.ts`**
Set:
```typescript
  DRAWER: {
    camOffsetX: 0.0,          // Centered flacon framing
    camOffsetY: -0.06,        // Slightly lowered to give majestic headroom for headline
    camOffsetZ: -1.05,        // Intimate wide-angle distance (flacon is clear and majestic)
    tiltAngleX: 0.0,
    tiltAngleY: 0.0,          // Direct frontal symmetry
    fovDegrees: 50.0,         // Crisp wide-angle perspective
    spatialBlur: 0.20,        // Very subtle depth softening (flacon stays razor-sharp)
    vignetteStrength: 0.22,   // Ambient spotlight vignette
    atmosphereDim: 0.0,       // Pure gallery illumination, zero blackout
    targetFps: 60,            // Locked 60 FPS
    hudVisible: false,
    interactiveCylinder: true // Flacon remains interactive (drag & hover active!)
  }
```

**Step 2: Run build check**
Run: `npm run build`
Expected: 0 errors.

---

### Task 2: Refactor `HireView` into Direct Spatial Dispatch Stage
*Governed by: `@animaxxing`, `@style-animaxxing`, `@awwwards`*

**Files:**
- Modify: `src/views/hireView.ts:1-433`
- Modify: `src/main.ts:103-112`

**Step 1: Replace DOM markup in `src/views/hireView.ts`**
Replace the card/form DOM with:
- Root container: `.ma-dispatch-stage` (`position: fixed; inset: 0; pointer-events: none;`)
- Background subtle scrim: `.ma-dispatch-scrim` (transparent gradient, pointer-events auto for tap dismiss)
- Four-corners content wrapper: `.ma-dispatch-container` (`pointer-events: auto;`)
- **Top Header:**
  - Mono badge: `[ 02 // DIRECT ATELIER DISPATCH · SHOWCASE-3D ]`
  - Close button: `RETURN [ ESC ]`
- **Center Hero Area:**
  - Kicker: `COMMISSIONS & SPATIAL WEB PARTNERSHIPS`
  - Headline: `Let’s build something monumental.` (in `Instrument Serif` italic)
  - Subhead: `Direct atelier communication. We accept four commissions per quarter to preserve uncompromising visual fidelity and 60 FPS performance.`
  - Central Dispatch Pill:
    - Button: `atelier@showcase3d.cloud` with icon `✉` and status `[ CLICK TO COPY ]`
    - On click: copies to clipboard, transitions badge to `✓ COPIED TO CLIPBOARD`, and opens pre-filled mailto fallback.
- **Direct Atelier Channels Trio:**
  - Card 1: `TELEGRAM DIRECT` → opens `@showcase3d` for instant technical dialogue.
  - Card 2: `15-MIN INTAKE CALL` → opens direct calendar link (Cal.com / Google Meet).
  - Card 3: `PROJECT BRIEF TEMPLATE` → one-click copies structured 4-point brief scaffold to clipboard.
- **Bottom Status Ledger:**
  - Grid: `INTAKE: Q1 2027 (2/4 SLOTS OPEN) · 24H DIRECT FOUNDER RESPONSE SLA · PARIS 17:45 CET · 60 FPS PERFORMANCE LOCK`.

**Step 2: Implement GSAP Motion Lifecycle & Split-Line Reveals**
- `enter()`:
  - Masked line animation on kicker, headline, and subhead (`yPercent: 105 → 0`, `duration: 0.85s`, `ease: 'power3.out'`).
  - Staggered emergence of dispatch pill and channels trio (`opacity: 0 → 1, y: 15 → 0`, `stagger: 0.08s`).
  - Fade-in bottom ledger.
  - Attach `[ ESC ]` keydown listener.
- `exit()`:
  - Reverse fade and slide down (`opacity: 0, y: 10, duration: 0.35s`).
  - Resolve on completion.
- Background tap:
  - Tapping empty background triggers `onCloseCallback?.()`.

**Step 3: Update `src/main.ts` Router Hygiene**
In `src/main.ts`:
Ensure `studioView.exit()` is always called when entering `hire` or `contact-alias` so the About text never bleeds through the background.

**Step 4: Run build check**
Run: `npm run build`
Expected: 0 errors.

---

### Task 3: Implement Direct Spatial Dispatch Styles
*Governed by: `@style-animaxxing`, `@frontend-design`*

**Files:**
- Modify: `src/style/main.css:1123-1450`

**Step 1: Replace `.ma-dossier-*` styles with `.ma-dispatch-*`**
- `.ma-dispatch-stage`: `position: fixed; inset: 0; z-index: 80; pointer-events: none; display: flex; flex-direction: column; justify-content: space-between; padding: clamp(24px, 4vw, 48px);`
- `.ma-dispatch-scrim`: `position: absolute; inset: 0; background: radial-gradient(circle at center, rgba(8,8,8,0.3) 0%, rgba(8,8,8,0.75) 100%); pointer-events: auto;`
- `.ma-dispatch-center`: `display: flex; flex-direction: column; align-items: center; text-align: center; max-width: 760px; margin: 0 auto; gap: 16px; pointer-events: auto;`
- `.ma-dispatch-headline`: `font-family: var(--font-serif); font-size: clamp(38px, 5.5vw, 68px); font-weight: 400; font-style: italic; color: #ffffff; line-height: 1.05; letter-spacing: -0.02em;`
- `.ma-dispatch-pill-large`:
  - `background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.16); border-radius: 999px; padding: 14px 28px; font-family: var(--font-mono); font-size: clamp(14px, 1.8vw, 18px); color: #ffffff; display: inline-flex; align-items: center; gap: 16px; cursor: pointer; transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); backdrop-filter: blur(20px);`
  - Hover: `background: rgba(255, 255, 255, 0.12); border-color: rgba(255, 255, 255, 0.35); transform: translateY(-2px); box-shadow: 0 12px 36px rgba(0, 0, 0, 0.6), 0 0 24px rgba(255, 255, 255, 0.15);`
  - Active/Copied: `background: rgba(34, 197, 94, 0.20); border-color: #22c55e;`
- `.ma-channels-trio`:
  - `display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; max-width: 820px; width: 100%; margin: 0 auto; pointer-events: auto;`
  - Cards: `background: rgba(14, 14, 18, 0.60); border: 1px solid rgba(255, 255, 255, 0.10); border-radius: 12px; padding: 16px 20px; backdrop-filter: blur(16px); transition: all 0.2s ease; cursor: pointer;`
  - Hover: `border-color: rgba(255, 255, 255, 0.25); background: rgba(20, 20, 26, 0.75); transform: translateY(-2px);`
- `.ma-dispatch-bottom-ledger`:
  - `display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(255, 255, 255, 0.10); padding-top: 16px; font-family: var(--font-mono); font-size: 10.5px; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255, 255, 255, 0.50); pointer-events: auto; flex-wrap: wrap; gap: 12px;`
- Mobile adaptations (`@media (max-width: 768px)`):
  - Stack channels trio vertically.
  - Headline font clamp: `32px`.
  - Bottom ledger items wrapped.

**Step 2: Run build check**
Run: `npm run build`
Expected: 0 errors.

---

### Task 4: End-to-End Visual & Interaction Verification
*Governed by: `@awwwards`, `@lint-and-validate`*

**Step 1: Test user flows**
1. Navigate from `/` (Stage) to `/hire`:
   - 3D camera glides back smoothly into wide-angle framing; flacon remains in spotlight, unblocked.
   - Text reveals with masked lines; zero modal box, zero scrollbars.
2. Click `atelier@showcase3d.cloud`:
   - Pill updates instantly to `✓ COPIED TO CLIPBOARD`.
   - Mailto link fallback triggers.
3. Test Channels:
   - Telegram link opens telegram channel.
   - Brief template button copies formatted project intake brief.
4. Dismissal:
   - Press `[ ESC ]` or click `RETURN TO WORK`.
   - Camera glides seamlessly back to `STAGE`.
5. Run production build: `npm run build` to verify 0 errors.

---

## Execution Handoff

Once approved, implementation proceeds task-by-task without committing until explicitly instructed by the user.
