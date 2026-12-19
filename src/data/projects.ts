// All site content lives here. Add a project by adding an object to `projects`; layout code reads it.
// Media paths point at /public/media. A missing file renders as a labelled placeholder box.

export type Tag = 'Embedded & IoT' | 'AI / ML' | 'Software' | 'Audio Electronics'
export const filters = ['All', 'Embedded & IoT', 'AI / ML', 'Software', 'Audio Electronics'] as const

export type Stat = { value: number; decimals?: number; prefix?: string; suffix?: string; label: string }

export type Project = {
  slug: string
  title: string
  oneLiner: string
  role: string
  team?: string
  date: string
  tags: Tag[]
  tech: string[]
  featured?: boolean
  side?: boolean
  board?: boolean // hardware project: dark PCB-coloured sections
  thumb: string
  video?: string
  links: { github?: string; demo?: string }
  credit?: { text: string; href: string } // e.g. a tutorial the build followed
  problem?: string
  built?: string[]
  myPart?: string
  architecture?: string[]
  architectureNote?: string
  results?: Stat[]
  resultsNote?: string
  challenges?: string[]
  gallery?: { src: string; alt: string }[]
}

export const profile = {
  name: 'Dewey Raven Cabahug',
  title: 'Embedded Systems & AI Engineer',
  pitch: 'I build hardware that thinks: from sensor PCBs and ESP32 firmware to on-device ML and the apps that use it.',
  meta: 'BS Computer Engineering, CIT-U · Cebu, Philippines · Open to junior roles',
  heroMedia: '/media/talkhimik-hero.png',
  resume: '/resume.pdf',
  email: 'cabahugdewey@gmail.com',
  github: 'https://github.com/Dew-afk',
  linkedin: 'https://www.linkedin.com/in/dewey-raven-cabahug-3905263a6',
  about: [
    "I'm a Computer Engineering graduate from Cebu who likes building things that leave the screen: gloves that talk, scales that report to dashboards, pedals that make guitars louder.",
    'My favorite work sits where circuits, firmware and machine learning meet.',
    'Outside of engineering I play guitar, which is why I build my own pedals.',
  ],
  photo: '/media/dewey.jpg',
}

export const highlights: Stat[] = [
  { value: 87.1, decimals: 1, suffix: '%', label: 'Live sign-recognition accuracy (thesis)' },
  { value: 4.73, decimals: 2, suffix: ' / 5', label: 'User acceptance from Deaf and hearing users' },
  { value: 4, label: 'Shipped systems across hardware, AI and IoT' },
  { value: 240, suffix: ' hrs', label: 'OJT at Cubeworks (IIoT & AI), hardware and software teams' },
]

export const projects: Project[] = [
  {
    slug: 'talkhimik',
    title: 'Talkhimik',
    oneLiner: 'Wearable sensor gloves that turn Filipino Sign Language into spoken Filipino in real time.',
    role: 'Team Leader, Hardware Engineer & Lead Developer',
    team: 'Team SAGBOTICS · 4 members · Undergraduate thesis, CIT-U',
    date: '2026',
    tags: ['Embedded & IoT', 'AI / ML', 'Software'],
    tech: ['ESP32-S3', 'MPU-6050', 'BLE', 'C++', 'Flutter', 'Riverpod', 'Hive', 'MLP', 'TTS', 'KiCad'],
    featured: true,
    board: true,
    thumb: '/media/talkhimik-hero.png',
    video: '/media/talkhimik-demo.mp4',
    links: { github: 'https://github.com/Dew-afk/talkhimik-fsl-smart-gloves' },
    problem:
      "Most hearing Filipinos can't understand FSL, the national sign language under RA 11106. Certified interpreters are scarce, and camera-based tools need good lighting and are mostly trained on ASL.",
    built: [
      'Two gloves, each with 5 flex sensors and an MPU-6050/6500 IMU, read by a Seeed XIAO ESP32-S3 on a custom single-sided PCB, powered by a 1000 mAh LiPo with a TP4056 charger.',
      'Firmware samples the sensors, applies stored calibration and a complementary filter for tilt, and streams a 29-byte packet at 20 Hz over Bluetooth Low Energy.',
      'A Flutter Android app (Riverpod, Hive) with a 10-step calibration wizard, dataset recording, and an on-phone neural network (MLP) that recognizes signs offline and speaks them in Filipino or English with text-to-speech.',
    ],
    myPart: 'I led the team, designed the glove hardware and PCB, and was lead developer on the firmware and app.',
    architecture: ['Sense · flex + IMU', 'Stream · BLE 20 Hz', 'Recognize · MLP on phone', 'Speak · Filipino / English TTS'],
    architectureNote:
      'Each glove is its own BLE peripheral. The phone fuses both streams, normalises them with the user’s calibration, and runs the classifier on-device, so it works offline.',
    results: [
      { value: 87.1, decimals: 1, suffix: '%', label: 'Live accuracy, enrolled users (target 85%)' },
      { value: 4.73, decimals: 2, suffix: ' / 5', label: 'User acceptance (Strongly Agree)' },
      { value: 0.6, decimals: 1, suffix: ' ms', label: 'App latency' },
      { value: 2, suffix: ' hrs', label: 'Continuous streaming, zero packet loss' },
      { value: 9884, prefix: '₱', label: 'Parts cost for both gloves' },
    ],
    resultsNote: 'Field-tested with Deaf and hearing signers at the CSWS office, Mandaue City.',
    challenges: [
      'Recognizes 24 of 28 FSL letters plus selected phrases; the rest need motion features the current model does not capture.',
      "Accuracy drops for signers who haven't enrolled, so per-user calibration matters more than model size.",
      'Next steps: more signers in the dataset, better glove fit, and saved calibration profiles.',
    ],
    gallery: [
      { src: '/media/talkhimik-field-1.jpg', alt: 'Field test at the CSWS office: a Deaf signer tries the glove while the team records results' },
      { src: '/media/talkhimik-field-2.jpg', alt: 'Field test with staff of the Mandaue City Persons with Disability Affairs Office' },
      { src: '/media/talkhimik-circuit.png', alt: 'KiCad schematic: XIAO ESP32-S3, five flex sensors with 10k dividers, MPU-6050 and TP4056 charger' },
      { src: '/media/talkhimik-pitch.mp4', alt: 'Pitch video from the thesis defense' },
    ],
  },
  {
    slug: 'invigil',
    title: 'Invigil',
    oneLiner: 'A remote-exam proctoring platform where AI flags suspicious behavior and a human proctor makes every decision.',
    role: 'AI / Data & ML Lead',
    team: 'Team AIsmering · 4 members · Capstone',
    date: '2026',
    tags: ['AI / ML', 'Software'],
    tech: ['Python', 'YOLO', 'MediaPipe', 'FastAPI', 'WebSocket', 'React', 'Vite', 'PostgreSQL', 'Gemini', 'pytest', 'Vitest'],
    featured: true,
    thumb: '/media/aidopas-monitoring-framed.jpg', // square framed copy so the wide screenshot fits every frame uncropped
    // video: '/media/aidopas-demo.mp4', // uncomment once the demo exists
    links: { github: 'https://github.com/Dew-afk/project-esmiringhoy' },
    problem:
      'Remote exams are easy to game and hard to watch. Fully automated proctoring makes unfair calls; fully manual proctoring does not scale.',
    built: [
      'Head-pose and gaze tracking (MediaPipe), phone and second-person detection (YOLO).',
      'Real-time event flags with severity, streamed to a proctor review dashboard.',
      'AI session summaries tied to each flagged event, session recording, and role-based accounts.',
      'Responsible AI: human in the loop, consent before monitoring, scheduled data deletion, and no biometric data sent to the LLM (structured event data only).',
    ],
    myPart: 'I built the computer-vision pipeline and was responsible for the models, datasets and evaluation.',
    architecture: ['Webcam', 'MediaPipe + YOLO', 'Event flags · FastAPI', 'WebSocket', 'Proctor dashboard', 'Gemini summary'],
    architectureNote: 'The LLM only ever sees structured event data (type, time, severity), never video or audio.',
    gallery: [
      { src: '/media/aidopas-monitoring.jpg', alt: 'Student exam view with live monitoring: YOLO flags a phone in frame while the exam runs' },
      { src: '/media/aidopas-live-feed.jpg', alt: 'Live monitoring panel with the MediaPipe gaze ray and the flagged-event notices' },
      { src: '/media/aidopas-flagged-events.jpg', alt: 'Proctor review table of flagged events with severity, time window, detector and peak deviation' },
      { src: '/media/aidopas-ai-summary.jpg', alt: 'AI session summary tied to each flagged event, next to the session recording' },
      { src: '/media/aidopas-reports.jpg', alt: 'Reports page: sessions, flags awaiting review, and flags by severity and event type' },
    ],
  },
  {
    slug: 'pinyabangan',
    title: 'Pinyabangan',
    oneLiner: 'An industrial IoT dashboard for a pineapple grading facility, with live scale data, device control and OCR label reading.',
    role: 'Machine Learning & OCR Developer',
    team: 'Cubeworks internal IIoT hackathon team · built during OJT',
    date: 'Aug 2026',
    tags: ['Embedded & IoT', 'AI / ML', 'Software'],
    tech: ['Python', 'YOLOv8', 'CVAT', 'OpenCV', 'EasyOCR', 'FastAPI', 'WebSocket', 'React 19', 'Express.js', 'PostgreSQL', 'MQTT', 'Node-RED', 'ESP32-P4'],
    featured: true,
    thumb: '/media/pinyabangan-dashboard-framed.jpg', // square framed copy so the wide screenshot fits every frame uncropped
    video: '/media/pinyabangan-demo.mp4',
    links: { github: 'https://github.com/DaRealDB/Pineapple-hub-web' },
    problem:
      'Crates on a grading line are weighed, graded and logged by hand. The facility needed live scale data, remote device control and automatic reading of batch-ID labels.',
    built: [
      'Live weight and grade feed from an ESP32-P4 scale; HMI control (power, tare, mode) over MQTT.',
      'OCR label reading, analytics with CSV reports, an audit log, and Admin/Supervisor/Employee roles.',
    ],
    myPart:
      'I owned the vision pipeline. Custom dataset: my own webcam frames of the grading area, annotated in CVAT with two classes (hands, crate), converted from CVAT XML to YOLO with an 80/20 split (251 train / 63 val). Training: YOLOv8n fine-tuned in two rounds (200 epochs, then a 100-epoch resume with mixed precision and RandAugment), plus a confidence report that flags the weakest images for re-annotation. Integration: merged the detector into the FastAPI OCR backend. The OCR thread crops to the detected crate and reads its label with EasyOCR; if hands are in frame, OCR is suppressed as a safety rule; fuzzy deduplication stops double logging; results stream to the dashboard over WebSocket.',
    architecture: ['Webcam', 'YOLOv8 · hands / crate', 'Hands? suppress : crop', 'EasyOCR', 'Dedupe', 'WebSocket → dashboard'],
    architectureNote:
      'Whole system: ESP32-P4 scale + AI camera → MQTT broker (Aedes) → Express API + PostgreSQL / Python FastAPI OCR service → React dashboard (MQTT over WebSocket). Pitched to Cubeworks engineers.',
    results: [
      { value: 99.5, decimals: 1, suffix: '%', label: 'mAP@50 (validation)' },
      { value: 99.1, decimals: 1, suffix: '%', label: 'Precision' },
      { value: 100, suffix: '%', label: 'Recall' },
      { value: 314, label: 'Hand-annotated images' },
    ],
    gallery: [
      { src: '/media/pineapple-hub-dashboard.png', alt: 'Live Grading: camera feed, OCR results, crate log and current crate weight' },
      { src: '/media/pinyabangan-station.jpg', alt: 'Weighing station: controller box with LCD and keypad next to the live dashboard' },
      { src: '/media/pinyabangan-ops-log.png', alt: 'Operations Log: every weighing with batch ID, grade, OCR confidence and trigger' },
      { src: '/media/pinyabangan-devices.png', alt: 'Device Management: ESP32 scales with status, signal strength and reboot control' },
      { src: '/media/pinyabangan-reports.png', alt: 'Reports: daily audit summary, grade quality export and downtime log' },
      { src: '/media/pinyabangan-scale.jpg', alt: 'Scale platform opened up, wired to the controller enclosure' },
      { src: '/media/pinyabangan-bench.jpg', alt: 'LCD reading 141 g, grade Light, matching the Node-RED weighing station view' },
    ],
  },
  {
    slug: 'lpb1-booster',
    title: 'LPB-1 Booster Pedal',
    oneLiner: 'A single-transistor clean-boost guitar pedal, prototyped on a breadboard and tested with a real guitar and amp.',
    role: 'Personal learning project',
    date: '2025–2026',
    tags: ['Audio Electronics'],
    tech: ['2N5088', 'Analog circuits', 'Breadboard prototyping', 'Perfboard soldering'],
    board: true,
    thumb: '/media/lpb1-perfboard.jpg',
    video: '/media/lpb1-demo.mp4',
    links: {},
    credit: {
      text: "Built following Coda Effects' breadboard tutorial.",
      href: 'https://www.coda-effects.com/2019/05/tutoriel-how-to-prototype-with.html',
    },
    myPart:
      'I read the schematic, mapped it onto the breadboard, wired the jacks and power, tested it with my guitar and amp, then soldered the circuit onto perfboard.',
    built: [
      'What it is: the LPB-1 is a classic one-transistor boost that makes the guitar signal louder without much added distortion.',
      'Parts: 2N5088 transistor; 430k, 43k, 10k and 390Ω resistors; two 0.1µF film capacitors; 100k log potentiometer; input/output jacks; 9V power.',
    ],
    architecture: [
      'Input cap · blocks DC and noise',
      '430k / 43k divider · biases the 2N5088',
      '2N5088 · amplifies the signal',
      '100k pot · sets the boost',
      'Output cap · blocks DC',
    ],
    challenges: [
      'Reading schematics.',
      'Transistor biasing.',
      'Why loose breadboard connections cause noise.',
      'How swapping component values changes the sound.',
    ],
    gallery: [
      { src: '/media/lpb1-breadboard.jpg', alt: 'LPB-1 breadboard prototype with the 2N5088, resistors and boost pot wired to the jacks' },
      { src: '/media/lpb1-perfboard.jpg', alt: 'LPB-1 circuit soldered onto perfboard' },
      { src: '/media/lpb1-schematic.svg', alt: 'LPB-1 booster schematic: 2N5088 with 430k/43k bias divider, 100k boost pot and input/output coupling caps' },
    ],
  },
  {
    slug: 'cheque-writer',
    title: 'PH Cheque Writer',
    oneLiner: 'A free, browser-based cheque writer that prints your details exactly where Philippine bank cheques expect them.',
    role: 'Solo developer',
    team: 'Personal project',
    date: '2026',
    tags: ['Software'],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'pdf-lib', 'Zod', 'Vitest', 'IndexedDB'],
    thumb: '/media/cheque-writer-studio-framed.jpg', // square framed copy so the wide screenshot fits every frame uncropped
    links: { github: 'https://github.com/Dew-afk/check-writer-system' }, // add demo: '<vercel url>' once deployed
    problem:
      'Businesses that write many cheques usually pay for desktop cheque-writing software. I built a free web version with the same workflow.',
    built: [
      'Supports six banks: BDO, Metrobank, Landbank, PNB, Security Bank and AUB.',
      'A "Cheque Studio" where you click or drag fields (date, payee, amount, crossing, custom labels) onto a scan of your own cheque.',
      'Amount-in-words that shrinks and wraps to fit the printed line, and per-bank date digit spacing so each digit lands in its box.',
      'Print setup with paper presets, rotation and anchors, plus printer calibration with a mm ruler test print.',
      'Payee manager and JSON backup/restore.',
      "Privacy & safety: no backend. Data stays on the device (localStorage/IndexedDB). It never prints or stores account numbers or MICR data, and it isn't affiliated with any bank.",
    ],
    architecture: ['Cheque Studio · editor', 'mm coordinate model', 'Preview', 'pdf-lib · print'],
    architectureNote:
      'One millimetre-based coordinate model is shared by the on-screen editor, the preview and the pdf-lib print pipeline, so what you see is exactly what prints at any zoom or printer.',
    results: [
      { value: 6, label: 'Banks supported' },
      { value: 146, label: 'Unit tests' },
      { value: 0, label: 'Servers (runs fully in the browser)' },
    ],
    gallery: [
      { src: '/media/cheque-writer-studio.png', alt: 'Cheque Studio: amount and words placed on a scanned AUB cheque' },
      { src: '/media/cheque-writer-home.png', alt: 'Home screen: supported banks, visual editor, printer calibration, local and private' },
      { src: '/media/cheque-writer-print.png', alt: 'Print preview: only the fields print, never the cheque scan' },
    ],
  },
]

export const experience = [
  {
    title: 'Hardware & Software Intern (OJT)',
    org: 'Cubeworks Technology Consulting and Solutions Inc.',
    where: 'Cebu',
    when: 'Jul – Aug 2026 · 240 hours',
    note: 'An IIoT, automation and AI company.',
    bullets: [
      'Rotated between the hardware and software teams.',
      'Soldered and assembled manufactured components for client orders and assisted with laser engraving.',
      'Helped senior developers build a chatbot feature for a company system, and ran QA testing on a system before its release.',
      'In the internal IIoT hackathon, led the ML and OCR side of Pinyabangan: built a custom CVAT-annotated dataset, trained a YOLOv8 crate/hand detector (99.5% mAP@50), and merged it into the OpenCV + EasyOCR scanner.',
    ],
    link: '/projects/pinyabangan',
    photos: ['/media/ojt-1.jpg', '/media/ojt-2.jpg', '/media/ojt-3.jpg', '/media/ojt-4.jpg', '/media/ojt-5.jpg'],
  },
  { title: 'Team Leader', org: 'Talkhimik thesis, Team SAGBOTICS', when: '2026', link: '/projects/talkhimik' },
  { title: 'AI / ML Lead', org: 'Invigil capstone, Team AIsmering', when: '2026', link: '/projects/invigil' },
  { title: 'Member, Sports Committee', org: 'ICPEP (4th Administration)', when: '' },
] as const

export const skills = [
  { group: 'Embedded & Hardware', items: ['ESP32-S3 / ESP32-P4', 'Arduino', 'BLE', 'MQTT', 'I²C', 'ADC / sensor interfacing', 'PCB design', 'Circuit simulation', 'Analog audio circuits', 'AutoCAD'] },
  { group: 'AI / ML', items: ['Python', 'PyTorch / MLP', 'YOLO', 'MediaPipe', 'OpenCV', 'Tesseract OCR', 'Dataset collection & evaluation', 'LLM integration'] },
  { group: 'Software', items: ['Flutter / Dart', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'FastAPI', 'Express.js', 'PostgreSQL', 'REST & WebSocket', 'Unity / C#'] },
  { group: 'Tools', items: ['Git / GitHub', 'Node-RED', 'Linux', 'VS Code'] },
]

export const training = [
  { what: 'OJT Readiness Program', who: 'OpenLearning' },
  { what: 'R&D Process for Makers; Introduction to n8n', who: 'CIT-U AI FabLab · 2026' },
  { what: 'IoT: Building Smarter Connected Systems with AI Tools; Database 101; Deploy Your Website; Cybersecurity & Penetration Testing Tools; Tech Interview Tactics', who: 'UpskillTechPH and others · Aug 2026' },
  { what: 'Company visits: Alliance Software Inc., Cubeworks', who: '2026' },
]

export const marquee = ['ESP32-S3', 'BLE', 'MQTT', 'Flutter', 'YOLOv8', 'MediaPipe', 'OpenCV', 'FastAPI', 'React', 'PostgreSQL', 'KiCad', 'Analog audio', 'Python', 'C++']
