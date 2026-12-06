import { Cpu, Code2, Smartphone, Workflow } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../data/profile';
import { ParticlePortrait } from './ParticlePortrait';

interface AboutSectionProps {
  shouldAnimate: boolean;
}

const ENGINEERING_DISCIPLINES = [
  {
    icon: Code2,
    title: 'Full-Stack Web',
    detail: 'React 19, TypeScript, Express, FastAPI, MongoDB, PostgreSQL, and real-time Socket.io/SSE.',
  },
  {
    icon: Smartphone,
    title: 'Mobile & Native',
    detail: 'Native Kotlin Jetpack Compose with Hilt & Room, cross-platform Flutter, and Capacitor Android.',
  },
  {
    icon: Workflow,
    title: '3D & AI Tooling',
    detail: 'Procedural Three.js scenes, Web Audio synths, PyTorch transformers, and SSRF-safe search agents.',
  },
  {
    icon: Cpu,
    title: 'Embedded Hardware',
    detail: 'ESP32 Wi-Fi/ESP-NOW nodes, Arduino sensor loops, relay control, and Flask serial bridges.',
  },
];

export function AboutSection({ shouldAnimate }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
            About
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            How I approach engineering across web applications, mobile hardware sensors, and microcontrollers.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ParticlePortrait shouldAnimate={shouldAnimate} />
          </div>

          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8">
              <p className="text-base leading-relaxed text-[var(--text-primary)]">
                {DEVELOPER_PROFILE.about.intro}
              </p>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {DEVELOPER_PROFILE.about.problemSolving}
              </p>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {DEVELOPER_PROFILE.about.interests}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ENGINEERING_DISCIPLINES.map((discipline) => {
                const Icon = discipline.icon;
                return (
                  <div
                    key={discipline.title}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 text-[var(--accent-ink)]" strokeWidth={1.75} aria-hidden="true" />
                      <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                        {discipline.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {discipline.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
