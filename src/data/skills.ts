export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  items: {
    name: string;
    evidence: string;
  }[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    summary: 'Core languages written across production apps, algorithms, and firmware.',
    items: [
      { name: 'TypeScript & JavaScript (ESNext)', evidence: 'NovaOS, Ben 10 Ultimatrix 3D, ThinkSearch AI, MERN apps' },
      { name: 'Python', evidence: 'FastAPI backends, ThinkSearch AI, PyTorch Mini-LLM, API Tester CLI' },
      { name: 'Kotlin', evidence: 'PulsePath native Android Step Counter (Clean Architecture)' },
      { name: 'Dart', evidence: 'Library Management System cross-platform Flutter app' },
      { name: 'Java', evidence: 'TCS CodeVita DSA, OOP banking & full-stack training modules' },
      { name: 'C / C++ (Arduino & ESP32)', evidence: 'ESP-NOW Collision Mesh, Smart Parking, AQI & RFID firmware' },
      { name: 'SQL & HTML5 / CSS3', evidence: 'PostgreSQL/SQLite schemas, responsive & accessible web UIs' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    summary: 'Component architecture, interactive 3D rendering, and responsive design systems.',
    items: [
      { name: 'React 18 / 19', evidence: 'NovaOS, Sri Mens POS, WorkoutMate, InterviewMate, ThinkSearch UI' },
      { name: 'Three.js / WebGL & GLSL', evidence: 'Ben 10 Ultimatrix 3D, procedural geometries, bloom & shaders' },
      { name: 'Tailwind CSS (v3 / v4)', evidence: 'Design tokens, dark/light system themes, 320px+ mobile layouts' },
      { name: 'Framer Motion & GSAP', evidence: 'Motion physics, reduced-motion orchestration, scroll reveals' },
      { name: 'Chart.js & Recharts', evidence: 'Live retail revenue analytics, FitTrack BMI/TDEE, WorkoutMate trends' },
      { name: 'HTML5 Canvas & RoughJS', evidence: 'Sketch WhiteBoard, particle samplers, procedural dial textures' },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    summary: 'Native Android sensor engineering, Flutter cross-platform, and hybrid bridges.',
    items: [
      { name: 'Jetpack Compose & Material 3', evidence: 'PulsePath onboarding, live dashboard & charts screens' },
      { name: 'Android Sensors & Foreground Services', evidence: 'TYPE_STEP_COUNTER + linear acceleration SensorFusionValidator' },
      { name: 'Flutter & Provider', evidence: 'Library Management System multi-role catalog & borrowing client' },
      { name: 'Capacitor (Android Native Bridge)', evidence: 'Melodix offline audio player with native filesystem & haptics' },
      { name: 'React Native / Expo', evidence: 'StepCounter cross-platform navigation & Reanimated prototype' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    summary: 'RESTful APIs, async Python services, real-time sockets, and AI orchestration.',
    items: [
      { name: 'Node.js & Express.js', evidence: 'Sri Mens POS, WorkoutMate, InterviewMate, Chat Karo, Clash Proxy' },
      { name: 'FastAPI & Uvicorn', evidence: 'ThinkSearch AI (SSE), Library Management async API, Hiring API' },
      { name: 'Flask', evidence: 'NavOS blueprints, Arduino serial telemetry bridge, yt-dlp runner' },
      { name: 'Socket.io & SSE Streaming', evidence: 'Chat Karo rooms, GamingPad mobile controller, ThinkSearch traces' },
      { name: 'JWT, bcrypt & RBAC Auth', evidence: 'Multi-role access control across MERN and FastAPI services' },
      { name: 'Gemini API, CrewAI & PyTorch', evidence: 'WorkoutMate/InterviewMate AI, Agentic Hiring, scratch GPT model' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Persistence',
    summary: 'Relational, document, cloud-realtime, and client-side offline stores.',
    items: [
      { name: 'MongoDB & Mongoose', evidence: 'Sales, inventory, users, workouts, and real-time message schemas' },
      { name: 'PostgreSQL (asyncpg / SQLAlchemy)', evidence: 'Library Management System async engine & Alembic migrations' },
      { name: 'SQLite & Room DB', evidence: 'ThinkSearch AI memory store, PulsePath local step & streak entities' },
      { name: 'Firebase Auth & Realtime DB', evidence: 'FitTrack & Habit Tracker Pro cloud synchronization' },
      { name: 'IndexedDB (idb) & DataStore', evidence: 'Melodix offline audio metadata, PulsePath Android preferences' },
      { name: 'Redis (Docker Stacks)', evidence: 'Containerized caching setup in ThinkSearch AI compose stack' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    summary: 'State management, validation, editors, mapping, and document generation.',
    items: [
      { name: 'Zustand & Context API', evidence: 'NovaOS isolated window state, Melodix queue, InterviewMate auth' },
      { name: 'Hilt DI & WorkManager', evidence: 'PulsePath dependency injection and background summary scheduling' },
      { name: 'Pydantic & Zod', evidence: 'Strict API & request validation in FastAPI and Express backends' },
      { name: 'Monaco Editor & react-markdown', evidence: 'InterviewMate code runner, NovaOS live Markdown Notepad' },
      { name: 'MapLibre GL JS & Matter.js', evidence: 'NavOS mapping UI and physics-backed web interfaces' },
      { name: 'jsPDF AutoTable & OpenPyXL', evidence: 'Automated commercial POS invoices and 5-sheet API audit Excel files' },
    ],
  },
  {
    id: 'hardware',
    title: 'Hardware & Embedded Systems',
    summary: 'Microcontrollers, wireless mesh protocols, sensors, and serial-to-web bridges.',
    items: [
      { name: 'ESP32 (Wi-Fi, ESP-NOW, 12-bit ADC)', evidence: 'IntelliSense appliance bench, ESP-NOW Collision Mesh, AQI ThingSpeak' },
      { name: 'Arduino Uno / Nano', evidence: 'Smart Parking servo gate, RFID attendance, Water Level LCD monitor' },
      { name: 'Sensors & Actuators', evidence: 'HC-SR04 ultrasonic, MQ-135 gas, DHT11/22, RC522 RFID, 4-ch relays, servos' },
      { name: 'Python pyserial & Web Telemetry', evidence: 'Streaming 9600/115200 baud microcontroller readings to Flask & React' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools & Testing',
    summary: 'Automated testing, containerization, browser APIs, and 3D authoring.',
    items: [
      { name: 'Git & GitHub', evidence: 'Multi-repo version control, feature branches, and GitHub Pages deploys' },
      { name: 'Vite & Gradle / Kotlin KSP', evidence: 'Fast frontend bundling, manual chunking, Android Jetpack builds' },
      { name: 'Vitest, Pytest & MockK/Turbine', evidence: 'Ultimatrix FSM tests, NovaOS token checks, API Tester & FastAPI suites' },
      { name: 'Docker, Docker Compose & Nginx', evidence: 'Multi-stage builds and SSE proxy config for ThinkSearch AI' },
      { name: 'Chrome Extensions (Manifest V3)', evidence: 'Profile & Website Lockers using native Web Crypto API' },
      { name: 'Blender Python (bpy) & Web Audio', evidence: 'Procedural 3D asset scripts and zero-file browser sound synthesis' },
    ],
  },
];
