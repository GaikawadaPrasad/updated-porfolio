export interface JourneyPhase {
  phase: string;
  title: string;
  periodLabel: string;
  summary: string;
  milestones: string[];
  artifacts: string[];
}

export const JOURNEY_PHASES: JourneyPhase[] = [
  {
    phase: 'Stage 01',
    title: 'Foundations: Web Markup, Java, Python & Embedded Labs',
    periodLabel: 'College Labs & Core Languages',
    summary:
      'Started with foundational HTML/CSS pages, Java algorithmic problem solving (CRT & CodeVita), Python automation scripts, and wiring my first Arduino microcontrollers to physical sensors and I2C LCD displays.',
    milestones: [
      'Built early semantic pages, interactive forms, and vanilla JS calculators & mini-games (Sudoku, Snake, Dino Runner, Memory Card)',
      'Practiced Data Structures & OOP in Java (Linked Lists, banking applications, competitive problem sets)',
      'Programmed Arduino C++ circuits for Ultrasonic distance, Smart Parking servo gates, RFID card access, and Water Level alerts bridged to Python Flask over Serial',
    ],
    artifacts: ['GPCET Web Labs', 'Java DSA & CodeVita', 'Arduino + Flask Serial Bridges'],
  },
  {
    phase: 'Stage 02',
    title: 'Interactive React, Real-Time Sockets & Browser Security',
    periodLabel: 'Frontend State & Client Persistence',
    summary:
      'Transitioned from vanilla DOM scripts into component-driven React applications backed by Firebase, Socket.io WebSockets, HTML5 Canvas drawing engines, and Manifest V3 Chrome extensions.',
    milestones: [
      'Shipped live Vercel/Netlify web apps including FitTrack (BMI/TDEE + Chart.js), Habit Tracker Pro, Password Strength Checker, and VDP Gaming Hub',
      'Built bidirectional real-time experiences with Socket.io in Chat Karo and phone-to-desktop GamingPad',
      'Authored RoughJS Sketch WhiteBoard and Chrome MV3 Profile/Website Lockers using Web Crypto salted SHA-256 hashing',
    ],
    artifacts: ['FitTrack (Live)', 'Chat Karo', 'Chrome MV3 Lockers', 'WhiteBoard'],
  },
  {
    phase: 'Stage 03',
    title: 'Full-Stack Production & Native Mobile Systems',
    periodLabel: 'Commercial Web, Flutter & Kotlin Android',
    summary:
      'Expanded into end-to-end commercial systems and mobile platforms—delivering retail POS tools with RBAC and PDF invoices, cross-platform Flutter + async FastAPI apps, Capacitor audio apps, and native Kotlin Android.',
    milestones: [
      'Engineered retail POS & billing software (Sri Mens Street Wear & Muscle UP Café) with React 19, MongoDB, Chart.js analytics, and jsPDF AutoTable invoices',
      'Built Library Management System combining a Flutter client with async FastAPI + PostgreSQL (asyncpg + Alembic)',
      'Shipped Melodix offline audio player via Capacitor Android bridges and PulsePath native Kotlin Step Counter with linear-acceleration SensorFusionValidator',
    ],
    artifacts: ['Sri Mens & MuscleUP POS', 'PulsePath Kotlin', 'Library Management', 'Melodix'],
  },
  {
    phase: 'Stage 04',
    title: '3D WebGL, AI Agents & Cyber-Physical IoT',
    periodLabel: 'Systems Integration & Creative Engineering',
    summary:
      'Combined hardware telemetry, 3D rendering, and AI tooling into cohesive software systems—building procedural Three.js worlds, SSRF-hardened search agents, PyTorch transformers from scratch, and ESP32 predictive monitoring.',
    milestones: [
      'Created Ben 10 Ultimatrix 3D (Three.js + Blender Python + Web Audio synth + Vitest FSM) and NovaOS desktop environment (Zustand + react-rnd)',
      'Architected ThinkSearch AI with FastAPI SSE streaming, SSRF IP guards, anti-hallucination citation validation, SQLite memory, and JSONL training exports',
      'Engineered IntelliSense ESP32 appliance monitoring hardware & dashboard plus Mini-LLM in PyTorch and API Tester CLI',
    ],
    artifacts: ['ThinkSearch AI', 'Ben 10 Ultimatrix 3D', 'NovaOS', 'IntelliSense IoT'],
  },
];
