export interface SocialLink {
  id: 'github' | 'github-legacy' | 'linkedin' | 'instagram' | 'email';
  label: string;
  handle: string;
  url: string;
}

export const DEVELOPER_PROFILE = {
  name: 'Prasad Gaikawada',
  shortName: 'Prasad',
  brandMark: 'prasad.gaikawada',
  headline: 'Software from silicon pins to interactive WebGL.',
  roleSummary:
    'Full-stack developer, native Android & Flutter builder, and embedded hardware engineer.',
  heroDescription:
    'I design and ship complete systems across the stack: React and Three.js interfaces, FastAPI and Node.js services, Kotlin and Flutter mobile apps, and ESP32 sensor hardware.',
  scopeStrip: 'React · TypeScript · Three.js · FastAPI · Kotlin · Flutter · ESP32',
  portraitSrc: `${import.meta.env.BASE_URL}images/prasad-portrait.jpg`,
  portraitAlt: 'Monochrome studio portrait of Prasad Gaikawada',
  email: 'venkatadurgaprasad755@gmail.com',
  about: {
    intro:
      'I prefer building systems where software connects directly to real constraints: point-of-sale billing counters that must check out in seconds, mobile step trackers that filter out vehicle vibration, search agents that reject fabricated citations, and microcontrollers streaming live electrical telemetry.',
    problemSolving:
      'My workflow starts with the failure modes. In Android sensor pipelines that meant separating genuine walking cadence from vehicle engine vibration; in search agents, blocking SSRF private IP ranges and verifying source IDs; in retail billing, calculating exact itemized discounts and printable PDFs reliably on 320px screens.',
    interests:
      'Outside day-to-day full-stack work, I spend time building procedural 3D gadgets and Web Audio synthesizers from scratch, implementing miniature transformer language models in PyTorch to understand attention mechanics firsthand, and wiring ESP32/Arduino hardware prototypes.',
  },
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@GaikawadaPrasad',
      url: 'https://github.com/GaikawadaPrasad',
    },
    {
      id: 'github-legacy',
      label: 'GitHub Archive',
      handle: '@princeprasad24',
      url: 'https://github.com/princeprasad24',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/prasadgaikawada',
      url: 'https://www.linkedin.com/in/prasadgaikawada/',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@princeprasad_1',
      url: 'https://www.instagram.com/princeprasad_1/profilecard/',
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'venkatadurgaprasad755@gmail.com',
      url: 'mailto:venkatadurgaprasad755@gmail.com',
    },
  ] satisfies SocialLink[],
};
