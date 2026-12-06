const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export type ProjectCategory =
  | 'All'
  | 'Full-Stack Web'
  | 'AI & Python'
  | 'Mobile & Native'
  | '3D & Creative'
  | 'Hardware & IoT';

export type ProjectStatus = 'Complete' | 'Academic Flagship';

export interface ProjectVisual {
  kind: 'screenshot';
  src: string;
  alt: string;
  accentLabel: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All'>;
  status: ProjectStatus;
  featured: boolean;
  summary: string;
  description: string;
  stack: string[];
  features: string[];
  architecture: string[];
  challengesSolved: string;
  visual: ProjectVisual;
  gallery?: { src: string; caption: string }[];
  githubUrl?: string;
  liveUrl?: string;
  codeReference?: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Full-Stack Web',
  'AI & Python',
  'Mobile & Native',
  '3D & Creative',
  'Hardware & IoT',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'thinksearch-ai',
    title: 'ThinkSearch AI',
    tagline: 'Self-thinking reasoning & cited search engine',
    category: 'AI & Python',
    status: 'Complete',
    featured: true,
    summary:
      'Autonomous research agent combining concurrent MediaWiki/DuckDuckGo/Tavily retrieval, SSRF URL guards, anti-hallucination citation filtering, SQLite long-term memory, and JSONL fine-tuning export.',
    description:
      'Built an end-to-end research assistant powered by FastAPI and React (Vite + Tailwind v4) with Docker Compose orchestration (Nginx SSE reverse proxy, MongoDB, Redis). Every query streams real-time thinking phases over SSE while validating external links and source citations.',
    stack: ['FastAPI', 'Python', 'React', 'TypeScript', 'Tailwind v4', 'SQLite', 'Docker'],
    features: [
      'Real-time SSE reasoning trace (<thought> stages: analyzing, memory_check, searching, critique)',
      'Concurrent asyncio.gather retrieval across Wikipedia REST API and web search providers',
      'Persistent SQLite memory recall avoiding redundant web queries on repeat questions',
      'Human feedback loop exporting structured JSONL fine-tuning records',
    ],
    architecture: [
      'Query Analyzer -> MemoryService -> Concurrent Retriever -> SSRF & Robots.txt Filter',
      'Authority Ranker boosts primary framework documentation over generic pages',
      'CitationValidator strips any LLM reference IDs absent from retrieved sources',
    ],
    challengesSolved:
      'Prevented SSRF attacks against private/loopback IP ranges and eliminated fabricated LLM citations by cross-checking every emitted citation tag against retrieved document IDs before streaming.',
    visual: {
      kind: 'screenshot',
      src: asset('images/projects/thinksearch-preview.png'),
      alt: 'ThinkSearch AI Agent Studio split interface showing reasoning workspace, SQLite memory hub, and evidence inspector',
      accentLabel: 'FastAPI · SSE · SQLite Memory',
    },
    codeReference: 'ai-search-assistant/backend/app/services/agent/orchestrator.py',
  },
  {
    id: 'ben10-ultimatrix-3d',
    title: 'Ben 10 Ultimatrix 3D',
    tagline: 'Interactive WebGL gadget with procedural Web Audio synth',
    category: '3D & Creative',
    status: 'Complete',
    featured: true,
    summary:
      'Interactive Three.js Ultimatrix simulator modeled with Blender Python scripts and procedural WebGL geometry, volumetric alien holograms, UnrealBloomPass, and zero-file Web Audio synthesis.',
    description:
      'Engineered an interactive 3D gadget where users pop up the physical dial, spin through 6 aliens with mouse wheel raycasting, slam to transform with timed state-machine lockouts, and trigger crimson Ultimate evolutions.',
    stack: ['Three.js', 'TypeScript', 'Vite', 'Web Audio API', 'Blender Python', 'Vitest'],
    features: [
      'Finite state machine (STANDBY -> ACTIVE_SELECTION -> TRANSFORMED <-> ULTIMATE_MODE -> COOLDOWN)',
      '6s standard form timer, 4s Ultimate timer, and 2s red recharge lockout tested in Vitest',
      'Zero external MP3s: SoundEngine synthesizes mechanical chirps, bass impacts, and alarms in-browser',
      'Accompanying Blender Python scripts (generate_ultimatrix_blender.py) for 3D mesh authoring',
    ],
    architecture: [
      'src/core/UltimatrixState.ts decouples deterministic timers from WebGL rendering',
      'src/three/SceneManager.ts coordinates camera lerps, raycasting, and UnrealBloomPass',
      'src/audio/SoundEngine.ts builds oscillator + gain envelopes cleanly on user gesture',
    ],
    challengesSolved:
      'Kept the 3D scene completely decoupled from timer state so Vitest unit tests verify every transformation and cooldown edge case without needing a browser WebGL context.',
    visual: {
      kind: 'screenshot',
      src: asset('images/projects/ben10-ultimatrix-studio.jpg'),
      alt: 'Studio-lit 3D metallic Ultimatrix gauntlet centerpiece with glowing emerald core segments',
      accentLabel: 'Three.js · Blender · Web Audio API',
    },
    gallery: [
      {
        src: asset('images/projects/ben10-ultimatrix-studio.jpg'),
        caption: 'Studio hardware aesthetic showcase render',
      },
      {
        src: asset('images/projects/ben10-ultimatrix.png'),
        caption: 'Blender Python Ultimatrix mesh with four evolution spikes',
      },
      {
        src: asset('images/projects/ben10-omnitrix.png'),
        caption: 'Omnitrix core dial housing detail render',
      },
    ],
    githubUrl: 'https://github.com/GaikawadaPrasad/ben10-3d',
    codeReference: 'Ben10 Watch/src/core/UltimatrixState.ts',
  },
  {
    id: 'novaos-browseros',
    title: 'NovaOS (BrowserOS)',
    tagline: 'In-browser desktop OS workstation with virtual filesystem',
    category: 'Full-Stack Web',
    status: 'Complete',
    featured: true,
    summary:
      'Windows 11-inspired browser desktop featuring draggable/resizable windows via react-rnd, z-index focus promotion, an in-memory Virtual File System, Markdown Notepad, and a working PowerShell CLI.',
    description:
      'Built to avoid sluggish multi-window portfolio OS clones by isolating window drag, resize, and active focus states in Zustand so moving one window never triggers full-desktop re-renders.',
    stack: ['React 19', 'TypeScript', 'Tailwind v4', 'Zustand', 'react-rnd', 'Framer Motion', 'Vitest'],
    features: [
      'Simulated PowerShell v7.4 CLI (help, dir, ls, cat, winfetch, theme switcher, arrow history)',
      'Virtual File System Explorer supporting grid/list modes, breadcrumbs, and folder creation',
      'Markdown Notepad with live remark-gfm preview and localStorage auto-save',
      'Custom Windows 11 Fluent vector SVG icon suite & Vitest design-token test suites',
    ],
    architecture: [
      'src/store/useNovaStore.ts isolates per-window coordinates, z-index, and VFS nodes',
      'src/apps/registry.ts decouples built-in applications (Terminal, Files, Notes, Calc, Edge, Settings)',
      'src/test/ validates palette constraints and SVG icon integrity via Vitest',
    ],
    challengesSolved:
      'Prevented window dragging from causing desktop-wide re-renders by subscribing each OSWindow shell to narrow Zustand selectors and isolating boundary clamping inside react-rnd.',
    visual: {
      kind: 'screenshot',
      src: asset('images/projects/novaos-preview.png'),
      alt: 'NovaOS desktop workspace showing File Explorer, desktop app icons, and taskbar shell',
      accentLabel: 'React 19 · Zustand · react-rnd',
    },
    codeReference: 'BrowserOS/src/store/useNovaStore.ts',
  },
  {
    id: 'pulsepath-step-counter',
    title: 'PulsePath Step Counter',
    tagline: 'Native Kotlin Android pedometer with sensor-fusion filtering',
    category: 'Mobile & Native',
    status: 'Complete',
    featured: true,
    summary:
      'Clean Architecture native Android fitness tracker built with Kotlin, Jetpack Compose, Material 3, Hilt DI, Room DB, WorkManager, and a custom linear-acceleration gait validator.',
    description:
      'Engineered an offline-first Android activity tracker that pairs hardware TYPE_STEP_COUNTER events with Play Services Activity Recognition and a custom SensorFusionValidator to suppress false steps during vehicle travel.',
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Hilt', 'Room DB', 'WorkManager', 'Coroutines'],
    features: [
      'Custom SensorFusionValidator sampling TYPE_LINEAR_ACCELERATION over 40-sample (~2s) windows',
      'Rejects low-amplitude uniform vehicle engine vibration and erratic phone shaking (<0.65 confidence)',
      'Foreground StepTrackingService with Android 10/13 runtime permission handling',
      'Clean Architecture layers (domain use cases, Room DAOs, Hilt DI modules, MockK/Turbine tests)',
    ],
    architecture: [
      'data/sensor/SensorFusionValidator.kt -> StepSensorManager -> StepRepositoryImpl',
      'domain/usecase/* (CalculateCalories, CalculateDistance, GetStreak, GetTodaySteps)',
      'presentation/* built with Jetpack Compose, StateFlow, and dynamic Material You theming',
    ],
    challengesSolved:
      'Hardware step sensors often register false counts on bumpy bus or bike rides; implemented a rolling mean and standard deviation envelope check on linear acceleration to distinguish genuine 0.8–2.5 Hz walking cadence from mechanical vibration.',
    visual: {
      kind: 'screenshot',
      src: asset('images/projects/pulsepath-preview.png'),
      alt: 'PulsePath Android Material 3 step ring interface paired with SensorFusionValidator acceleration waveform',
      accentLabel: 'Kotlin · Compose · Hilt · Room',
    },
    codeReference: 'Step Counter/app/src/main/java/com/pulsepath/stepcounter/data/sensor/SensorFusionValidator.kt',
  },
  {
    id: 'sri-mens-pos-muscleup',
    title: 'Sri Mens & MuscleUP POS',
    tagline: 'Commercial retail & café billing, RBAC & PDF reporting',
    category: 'Full-Stack Web',
    status: 'Complete',
    featured: true,
    summary:
      'Production MERN point-of-sale and store operations suite built for retail garment and fitness café counters, featuring sub-10s billing sheets, JWT RBAC, Chart.js analytics, and jsPDF reports.',
    description:
      'Built for real counter workflows where store staff need rapid itemized entry (Sno, Item, Price, Discount, Total), strict negative/overflow discount validation, printable receipts, expense tracking, and mobile responsiveness down to 320px.',
    stack: ['React 19', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Chart.js', 'jsPDF'],
    features: [
      'Real-time billing table with auto-renumbering, fixed discount math, and live grand totals',
      '7-day sales revenue line chart, payment mode doughnut (Cash/UPI/Card), and top-seller metrics',
      'Automated date-ranged PDF exports via jsPDF + autoTable with store header branding',
      'Admin/staff JWT RBAC and store expense tracking across rent, stock, utilities, and wages',
    ],
    architecture: [
      'MVC Express backend with Mongoose schemas: Sale, Product, Expense, User',
      'React Router v7 client tested across 320px–1440px viewports with zero horizontal overflow',
      'Accessible keyboard-dismissible mobile drawer navigation (Escape support)',
    ],
    challengesSolved:
      'Replaced desktop-only table assumptions with mobile-friendly counter billing flows tested at 320px, 360px, and 390px while preserving itemized invoice printing and PDF export fidelity.',
    visual: {
      kind: 'screenshot',
      src: asset('images/projects/muscleup-dashboard.png'),
      alt: 'Muscle UP Café POS analytics dashboard showing daily sales and revenue trend chart',
      accentLabel: 'React 19 · Express · MongoDB · jsPDF',
    },
    gallery: [
      {
        src: asset('images/projects/muscleup-dashboard.png'),
        caption: 'Sales revenue trend and payment mode analytics',
      },
      {
        src: asset('images/projects/muscleup-billing.png'),
        caption: 'Quick-tap menu and real-time billing cart',
      },
    ],
    githubUrl: 'https://github.com/GaikawadaPrasad/Sri-Mens-Street-Wear',
    codeReference: 'Sri Mens Street wear/README.md',
  },
  {
    id: 'intellisense-iot',
    title: 'IntelliSense IoT Monitor',
    tagline: 'ESP32 electrical appliance telemetry & anomaly dashboard',
    category: 'Hardware & IoT',
    status: 'Academic Flagship',
    featured: true,
    summary:
      'Final-year hardware-software platform connecting dual ESP32 microcontrollers, relay banks, water pump, fan, and voltage/current/flow sensors to a predictive health and fault alert web dashboard.',
    description:
      'Wired physical appliance testbeds driven by ESP32 modules and Li-ion power packs, streaming live load current, line voltage, and vibration signals into a React dashboard computing System Health Index and anomaly probabilities.',
    stack: ['ESP32', 'Arduino C++', 'Python', 'React', 'Chart.js', 'Relays', 'Sensors'],
    features: [
      'Physical multi-appliance hardware testbed (DC fan, submersible water pump, flow sensor, 4-ch relay)',
      'Real-time telemetry cards tracking Load Current (A), Vibration (G), and Line Voltage (V)',
      'Maintenance Forecast gauge computing System Health Index & Reliability Threshold alerts',
      'Timestamped System Alerts log and remote appliance status toggle',
    ],
    architecture: [
      'Dual ESP32 edge nodes sample analog current/voltage and digital vibration/flow sensors',
      'Relay control board isolates high-load appliance switching safely',
      'Web frontend plots live telemetry streams and flags out-of-envelope drift',
    ],
    challengesSolved:
      'Bridged noisy real-world inductive loads (pump and fan) with microcontroller ADC readings and clean status thresholds on a live web monitoring dashboard.',
    visual: {
      kind: 'screenshot',
      src: asset('images/projects/intellisense-hardware.webp'),
      alt: 'Physical ESP32 hardware testbed with dual breadboards, 4-channel relay, battery packs, fan, and water pump',
      accentLabel: 'ESP32 · Relays · Telemetry UI',
    },
    gallery: [
      {
        src: asset('images/projects/intellisense-hardware.webp'),
        caption: 'Assembled physical ESP32 + relay + pump/fan prototype',
      },
      {
        src: asset('images/projects/intellisense-ui-1.png'),
        caption: 'IntelliSense DC Fan Analysis & Maintenance Forecast UI',
      },
      {
        src: asset('images/projects/intellisense-ui-2.png'),
        caption: 'System Alerts log & live appliance voltage readings',
      },
    ],
    codeReference: 'final_year_project1.webp / UI1.png',
  },

  // --- Curated Specialized Systems ---
  {
    id: 'library-management-lms',
    title: 'Library Management System',
    tagline: 'Cross-platform Flutter client with async FastAPI backend',
    category: 'Mobile & Native',
    status: 'Complete',
    featured: false,
    summary:
      'Full-stack library operations system combining a multi-role Flutter app (Provider state, custom theme, admin & member flows) with an asynchronous FastAPI + PostgreSQL backend.',
    description:
      'Built cleanly separated layers in both Flutter (models, providers, core network client, role-based screens) and Python FastAPI (asyncpg, SQLAlchemy asyncio, Alembic migrations, Cloudinary cover uploads, JWT auth).',
    stack: ['Flutter', 'Dart', 'Provider', 'FastAPI', 'PostgreSQL', 'SQLAlchemy Async', 'Alembic'],
    features: [
      'Admin screens for book CRUD, category management, user management, and borrowing approvals',
      'Member catalog browsing, book detail views, active borrowings, and notifications',
      'Async SQLAlchemy + asyncpg connection pooling with Pydantic schemas and bcrypt password hashing',
      'Configured for deployment via Procfile and render.yaml',
    ],
    architecture: [
      'APP/library_app/lib: core/network/api_client.dart -> providers/* -> screens/*',
      'Backend/app: routers/* -> services/* -> models/* -> async PostgreSQL via asyncpg',
    ],
    challengesSolved:
      'Aligned asynchronous FastAPI SQLAlchemy sessions and PostgreSQL connection URLs (verified with dedicated connectivity diagnostics scripts) to power mobile catalog and borrowing workflows reliably.',
    visual: {
      kind: 'screenshot',
      src: asset('images/projects/library-lms-preview.png'),
      alt: 'Flutter Library Hub mobile client paired with FastAPI router and PostgreSQL schema overview',
      accentLabel: 'Flutter · FastAPI · Async PostgreSQL',
    },
    githubUrl: 'https://github.com/GaikawadaPrasad/Library_Management_System',
    codeReference: 'D:\\Flutter\\Library Management System',
  },
  {
    id: 'chat-karo',
    title: 'Chat Karo',
    tagline: 'Real-time MERN + Socket.io messaging application',
    category: 'Full-Stack Web',
    status: 'Complete',
    featured: false,
    summary:
      'Bidirectional real-time chat platform built with React, Node.js, Express, MongoDB, and Socket.io featuring user search, active rooms, and instant toast notifications.',
    description:
      'Implements authenticated private and group conversations with numeric/unique ID lookup, persistent chat history, and real-time socket events.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
    features: [
      'Instant bidirectional messaging via Socket.io event streams',
      'User search, Add Chat flow, and persistent conversation list',
      'JWT-authenticated login, registration, and password reset screens',
    ],
    architecture: [
      'Client AuthContext & ChatContext paired with Express REST + Socket.io backend',
    ],
    challengesSolved:
      'Synchronized Socket.io live room events with React state updates so incoming messages appear immediately without manual refreshes.',
    visual: {
      kind: 'screenshot',
      src: asset('images/projects/chatkaro-chat.png'),
      alt: 'Chat Karo dark split-pane real-time messaging interface',
      accentLabel: 'MERN · Socket.io · Real-Time',
    },
    gallery: [
      { src: asset('images/projects/chatkaro-chat.png'), caption: 'Main split-pane chat workspace' },
      {
        src: asset('images/projects/chatkaro-login.png'),
        caption: 'Chat Karo unique ID authentication screen',
      },
    ],
    githubUrl: 'https://github.com/princeprasad24/chat-frontend',
    codeReference: 'chat Kara 2.o/client',
  },
  {
    id: 'mini-llm-pytorch',
    title: 'Mini-LLM from Scratch',
    tagline: 'Decoder-only GPT Transformer implemented in PyTorch',
    category: 'AI & Python',
    status: 'Complete',
    featured: false,
    summary:
      'Educational GPT-style decoder-only Transformer implemented from scratch in PyTorch with character tokenizer, lower-triangular causal attention masks, GELU MLP blocks, and AdamW training.',
    description:
      'Built without external LLM APIs or pretrained weights to study attention scaling, causal masking, residual skip connections, and temperature-sampled autoregressive text generation.',
    stack: ['Python', 'PyTorch', 'Transformers', 'Unit Tests'],
    features: [
      'Custom character-level Tokenizer (tokenizer.py) with JSON vocabulary serialization',
      'Causal multi-head self-attention using lower-triangular mask (tril) & LayerNorm',
      'Training loop with validation loss estimation, checkpoint saving (.pt), and CLI text generation',
      'Unit test suite (test_llm.py) verifying tensor shapes, causality, and training step convergence',
    ],
    architecture: [
      'data/prepare.py -> tokenizer.py -> model.py (GPT) -> train.py -> generate.py',
    ],
    challengesSolved:
      'Verified strict causal masking in self-attention through dedicated shape and future-token leakage tests before running multi-iteration CPU/GPU training.',
    visual: {
      kind: 'screenshot',
      src: asset('images/projects/minillm-preview.png'),
      alt: 'PyTorch Mini-LLM lower-triangular causal attention heatmap and training loss convergence curve',
      accentLabel: 'PyTorch · Causal Attention · AdamW',
    },
    codeReference: 'D:\\Languages\\python\\LLM\\firs_LLM\\README.md',
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = PROJECTS.filter((p) => p.featured);
