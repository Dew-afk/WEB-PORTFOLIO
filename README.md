# Dewey Raven Cabahug — Portfolio

My personal portfolio: a Computer Engineering graduate from Cebu building where circuits, firmware and machine learning meet. This repo is the website itself, a fast static React site with scroll-driven motion and a case study for every project.

**Design concept, "Signal":** one thin orange line runs down the left edge of the page. It draws itself as you scroll and morphs its shape (flat, sine, circuit, pulse) to match the section you're reading, like a signal passing through a circuit.

---

## What's inside

| Project | What it is | Built with |
|---|---|---|
| **Talkhimik** (thesis) | Sensor gloves that turn Filipino Sign Language into spoken Filipino in real time | ESP32-S3, MPU-6050, BLE, C++, Flutter, MLP |
| **Invigil** (capstone) | Remote-exam proctoring: AI flags suspicious behavior, a human proctor decides | YOLO, MediaPipe, FastAPI, React, PostgreSQL, Gemini |
| **Pinyabangan** (OJT hackathon) | IIoT dashboard for a pineapple grading line: live scale data, device control, OCR label reading | YOLOv8, EasyOCR, FastAPI, React, MQTT, ESP32-P4 |
| **LPB-1 Booster Pedal** | A single-transistor clean-boost guitar pedal, breadboard to perfboard | 2N5088, analog circuits, soldering |
| **PH Cheque Writer** | Browser-based cheque writer that prints exactly where Philippine bank cheques expect it | Next.js, TypeScript, pdf-lib, IndexedDB |

Each project has its own page at `/projects/<slug>` with the problem, what I built, my part, an architecture diagram, results, a demo video and a gallery.

---

## Tech stack

| Concern | Choice | Why |
|---|---|---|
| UI | **React 19 + TypeScript** | Components plus type-checked content |
| Build | **Vite 8** | Instant dev server, small static output |
| Styling | **Tailwind CSS v4** | Design tokens live in one `@theme` block |
| Routing | **React Router** (data router) | Client-side case-study pages with View Transitions |
| Motion | **GSAP 3** (ScrollTrigger, SplitText) + **Lenis** | Scroll-synced reveals, pinning and smooth scrolling |
| Fonts | **Fontsource** (Instrument Serif, Geist, Geist Mono) | Self-hosted, no third-party requests |
| Hosting | **Vercel** | Static deploy with an SPA rewrite (`vercel.json`) |

No backend, database, analytics or tracking. Everything is static files.

---

## Architecture

```
main.tsx
 └─ RouterProvider
     └─ App (layout shell)
         ├─ Preloader     first visit only: line draws → becomes a sine → screen wipes up
         ├─ Cursor        custom cursor with labels (desktop only)
         ├─ Navbar        sticky nav, skip link, résumé download
         ├─ <main>
         │    ├─ "/"               → Home      (all home sections)
         │    └─ "/projects/:slug" → Project   (case-study template)
         ├─ SignalLine    the fixed, morphing SVG line
         └─ Footer
```

**Content is data.** Every word, number, image and video lives in one file, `src/data/projects.ts`. Pages read from it, and nothing else holds content. To add a project, I append one object: it shows up in the grid, gets its own case-study page and joins the filters. Case-study sections with no data are skipped, so short projects still look complete.

```ts
Project {
  slug, title, oneLiner, role, team?, date,
  tags, tech[], featured?, board?,
  thumb, video?, links { github?, demo? },
  problem?, built?[], myPart?, architecture?[],
  results?: Stat[], challenges?[], gallery?[{ src, alt }]
}
```

**Folder layout**

```
src/
├── main.tsx            router setup
├── App.tsx             layout + global scroll wiring
├── index.css           design tokens, fonts, film grain, view-transition CSS
├── data/projects.ts    ALL content
├── lib/
│   ├── motion.ts       GSAP/Lenis setup, motion tokens, declarative reveals
│   ├── signal.ts       signal-line shape math (pure functions)
│   └── signal.check.ts self-check for the shape math
├── components/         Media, SignalLine, Featured, ProjectCard, Stat, Flow,
│                       Marquee, Cursor, Preloader, Navbar, Footer
└── pages/              Home.tsx, Project.tsx
public/media/           every image and video on the site
```

---

## How the motion works

**Declarative reveals.** Markup opts in with a data attribute, and one function (`revealAll`) wires everything up inside a `useGSAP` scope, so animations clean themselves up on every route change.

| Attribute | Effect |
|---|---|
| `data-split` | Headline lines slide up from behind a mask (SplitText) |
| `data-fade` | Fade up |
| `data-clip` | Image wipes in with a clip-path while zooming out |
| `data-count` | Number counts up (the final value is already in the HTML) |
| `data-signal` | Sets the signal-line shape for that section |
| `data-board` | Page turns dark "circuit board" green while in view |

**The signal line.** Every shape is sampled at the same 240 points, so morphing between shapes is a simple point-by-point blend, with no morph plugin needed. The path uses `pathLength=1`, so "draw on scroll" is just `stroke-dashoffset` going from 1 to 0. `npm run check` asserts the math stays correct.

**Other details**
- **Pinned horizontal showcase** for the 3 featured projects, with inner image parallax.
- **Page transitions** use the View Transitions API: the project image you click expands into the case-study header.
- **Smooth scrolling** with Lenis, driven by GSAP's ticker so ScrollTrigger stays in sync.
- **Velocity marquee**: the tech ticker speeds up and skews with your scroll speed.
- Only `transform`, `opacity` and `clip-path` are animated, which keeps it smooth on mid-range phones.

**Accessibility.** Under `prefers-reduced-motion`, there is no smooth scroll, pinning, parallax, custom cursor or preloader, just simple fades. There's a skip link, visible focus rings and alt text on every image, and videos are muted with controls and never autoplay.

---

## Design tokens

| Token | Value | Use |
|---|---|---|
| Paper | `#F1EEE7` | Background |
| Ink | `#111111` | Text |
| Muted | `#6B6860` | Secondary text |
| Signal | `#FF4F1F` | The line, accents, buttons |
| Board | `#0E1411` | Dark hardware sections |

Type pairs **Instrument Serif** for display headlines with **Geist** for body text and **Geist Mono** for labels and tags. A subtle SVG film grain sits over the whole page.

---

## Run it locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run check     # signal-line math self-check
npm run build     # type-check + production build → dist/
npm run preview   # serve the production build
```

## Deploy

Import the repo on Vercel. The defaults (Framework **Vite**, build `npm run build`, output `dist`) work as they are, and `vercel.json` rewrites deep links like `/projects/talkhimik` to the app.

---

Built by **Dewey Raven Cabahug** · [GitHub](https://github.com/Dew-afk) · [LinkedIn](https://www.linkedin.com/in/dewey-raven-cabahug-3905263a6)
