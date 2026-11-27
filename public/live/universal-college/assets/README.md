# Universal College Patran — Static Media & Asset Inventory

This directory hosts all static media assets organized into four dedicated, semantic categories for clear tracking and high-performance delivery.

---

## Directory Hierarchy

```
public/assets/
├── brand/           # College seal, emblem, identity crest, and organograms
├── videos/          # High-efficiency MP4 & WebM video walkthroughs
├── leadership/      # Governing body & executive management portraits (WebP)
├── faculty/         # Departmental faculty and teaching staff portraits (WebP)
└── campus/          # Facilities, labs, classrooms, sports, grounds, and optimized WebPs
```

---

## 1. Brand (`/assets/brand/`)
Official institutional identity assets:
| File Name | Format | Description / Usage |
| :--- | :--- | :--- |
| `college-logo-transparent.png` | PNG | Official Universal College Patran crest & emblem with transparent alpha |
| `organogram.png` | PNG | Institutional hierarchy & governance administrative chart |
| `organogram-upscaled.png` | PNG | High-resolution publication version for the About Us organogram viewer |

---

## 2. Videos (`/assets/videos/`)
Cinematic video walkthroughs provided in dual format (`.webm` for modern low-bandwidth browsers + `.mp4` for legacy fallbacks):
| Video Track | WebM (`libvpx-vp9`) | MP4 (`H.264`) | Duration | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Walkthrough** | `hero-walkthrough-29s.webm` | `hero-walkthrough-29s.mp4` | 29.0s | Landing page hero background video |
| **Campus Scrub Tour** | `campus-walkthrough-scrub.webm` | `campus-walkthrough-scrub.mp4` | ~1m 45s | Interactive 360° virtual tour scrub engine |

---

## 3. Leadership (`/assets/leadership/`)
Normalized portrait photographs for the Governing Body, Apex Trustees, and Executive Leadership (Single Source of Truth across Leadership, Governance, and Faculty datasets):
| File Name | Format | Officer / Role |
| :--- | :--- | :--- |
| `baljit-singh.webp` | WebP | S. Baljeet Singh (Chairman & Founder, Dashmesh Charitable Trust) |
| `veerinder-singh.webp` | WebP | S. Veerinder Singh Dhaliwal (Vice-Chairman & Strategic Trustee) |
| `amrish-dhawan.webp` | WebP | Dr. Amrish Dhawan (Director / Academic Head) |
| `yadwinder-singh.webp` | WebP | Er. Yadwinder Singh (Principal / Member Secretary) |
| `lt-suman.webp` | WebP | Lt. Suman (Vice-Principal & Associate NCC Officer) |

---

## 4. Campus & Facilities (`/assets/campus/`)
All architectural, academic, practical laboratory, and community spaces on the Patran campus. High-traffic showcase images also include paired WebP editions:

### Academic Commons & Laboratories
- `classroom.jpg` — Air-Conditioned Classrooms & Academic Blocks (100% AC)
- `computer-lab.jpg` — Primary Computer Laboratory
- `computer-lab-2.jpg`, `computer-lab-3.jpg` — Secondary & Advanced Programming Labs
- `college-lab-students.jpg` + `college-lab-students.webp` — Students working in Computing Lab / IIC
- `college-computer-lab.jpg`, `college-lab-wide2.jpg` — Panoramic lab perspectives
- `medical-lab.jpg` — Medical Diagnostic & Laboratory Technology Lab
- `fashion-lab.jpg` — B.Sc. Fashion Technology Garment Construction Lab
- `beauty-salon.jpg`, `care-beauty-salon.jpg` + `care-beauty-salon.webp` — Cosmetology & Wellness Salon
- `care-linen.jpg`, `care-salon-close.jpg` — Clinical salon equipment & details
- `library.jpg` + `library.webp` — College Library & DELNET E-Resource Commons

### Vocational & ITI Practical Trades
- `iti-diesel.jpg` + `iti-diesel.webp` — Mechanic Diesel Automobile Workshop
- `iti-electrical.jpg` — Electrician Trade Heavy Motor Workshop
- `iti-fashion.jpg` — Fashion Design & Technology Workshop
- `iti-plumbing.jpg` — Plumbing & Hydraulic Testing Workshop
- `iti-welding.jpg` — Welding (Arc, MIG, TIG) Workshop

### Campus Infrastructure, Administration & Amenities
- `admission-cell.jpg` — Central Admission Cell & Counseling Center
- `staffroom.jpg` — Faculty Departmental Academic Workspaces
- `canteen.jpg` — College Canteen & Dining Hall
- `guest-house.jpg` — Executive On-Campus Guest Suite
- `ramp.jpg`, `stairs.jpg` — Accessible Ramps (1:12 slope) & Corridors
- `corridor.jpg` (landscape crop), `corridor-original.jpg` (portrait master) — Academic Wing Corridors

### Sports, Outdoors & Student Life
- `playground.jpg` — Outdoor Sports Ground & Playing Field
- `stadium.jpg` — Open-Air Theatre Arena & Running Track
- `ncc.jpg` — 3 Punjab Air Squadron NCC Cadet Room
- `nss.jpg` — National Service Scheme (NSS) Outreach
- `garden.jpg` — Green Campus Lawns & Eco Grounds
- `people-courtyard.jpg` + `people-courtyard.webp` — Central Campus Courtyard
- `visit-glass-porch.jpg` + `visit-glass-porch.webp` — Main Glass Entrance Porch
- `visit-path-bridge.jpg`, `fork-path.jpg` + `fork-path.webp` — Campus walkways & paths
- `gate-poster.jpg` — Main Gate Campus Arch

---

## Standards & Contribution Rules
1. **Naming**: Use kebab-case with lowercase letters only (e.g., `feature-name.jpg`). Never use spaces or uppercase letters.
2. **Video Encoding**: For web video, encode WebM using `libvpx-vp9 -deadline realtime -cpu-used 4 -crf 28` alongside standard H.264 MP4.
3. **WebP Optimization**: High-visibility images should have a `.webp` counterpart for modern browsers.
