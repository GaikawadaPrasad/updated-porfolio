import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, RotateCcw, Send } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../data/profile';

export const TOPIC_PRESETS = [
  'Full-Stack Web Engineering',
  'Native Kotlin / Flutter App',
  'Three.js / WebGL Experience',
  'ESP32 / IoT Prototype',
] as const;

export interface ContactInquirySeed {
  id: number;
  topic: (typeof TOPIC_PRESETS)[number];
  note: string;
}

interface ContactSectionProps {
  inquirySeed?: ContactInquirySeed | null;
}

const DRAFT_STORAGE_KEY = 'pg_contact_draft_v1';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizeEmailInput(value: string): string {
  return value.trim().replace(/^mailto:/i, '').replace(/\s+/g, '');
}

function readStoredDraft(): Partial<{
  name: string;
  email: string;
  topic: string;
  message: string;
}> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.sessionStorage.getItem(DRAFT_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

export function ContactSection({ inquirySeed }: ContactSectionProps) {
  const [name, setName] = useState(() => readStoredDraft().name ?? '');
  const [email, setEmail] = useState(() => readStoredDraft().email ?? '');
  const [topic, setTopic] = useState<string>(() => {
    const saved = readStoredDraft().topic;
    return saved && (TOPIC_PRESETS as readonly string[]).includes(saved)
      ? saved
      : TOPIC_PRESETS[0];
  });
  const [message, setMessage] = useState(() => readStoredDraft().message ?? '');

  const [touched, setTouched] = useState({ name: false, email: false, message: false });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [copyBlockedNotice, setCopyBlockedNotice] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  // Sync optional build inquiry prefill from ProjectModal ("Ask about this build")
  useEffect(() => {
    if (!inquirySeed) return;
    setTopic(inquirySeed.topic);
    setMessage((prev) => {
      const trimmed = prev.trim();
      if (!trimmed) return inquirySeed.note;
      if (trimmed.includes(inquirySeed.note)) return prev;
      return `${inquirySeed.note}\n\n${prev}`;
    });
    setCopyBlockedNotice(false);
  }, [inquirySeed]);

  // Persist composer draft in sessionStorage to protect against accidental reload
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      if (!name && !email && !message && topic === TOPIC_PRESETS[0]) {
        window.sessionStorage.removeItem(DRAFT_STORAGE_KEY);
      } else {
        window.sessionStorage.setItem(
          DRAFT_STORAGE_KEY,
          JSON.stringify({ name, email, topic, message })
        );
      }
    } catch {
      // Ignore private-mode storage quota errors
    }
  }, [name, email, topic, message]);

  const normalizedEmail = normalizeEmailInput(email);
  const nameValid = name.trim().length >= 2;
  const emailValid = EMAIL_REGEX.test(normalizedEmail);
  const messageValid = message.trim().length >= 10;
  const isValid = nameValid && emailValid && messageValid;
  const readyCount = [nameValid, emailValid, messageValid].filter(Boolean).length;
  const hasDraft = Boolean(name.trim() || email.trim() || message.trim());

  const nameError = touched.name && !nameValid ? 'Enter your name (2+ characters).' : '';
  const emailError =
    touched.email && !emailValid ? 'Enter a valid reply email address.' : '';
  const messageError =
    touched.message && !messageValid
      ? 'Share a short project or role note (10+ characters).'
      : '';

  const copyDirectEmail = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER_PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2600);
    } catch {
      window.location.href = `mailto:${DEVELOPER_PROFILE.email}`;
    }
  };

  const buildMailtoHref = () => {
    const cleanName = name.trim().replace(/\s+/g, ' ');
    const cleanMessage = message.trim();
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] ${topic} — ${cleanName || 'Collaboration'}`
    );
    const body = encodeURIComponent(
      `Name: ${cleanName}\nReply Email: ${normalizedEmail}\nTopic: ${topic}\n\n${cleanMessage}`
    );
    return `mailto:${DEVELOPER_PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (email !== normalizedEmail) setEmail(normalizedEmail);
    setCopyBlockedNotice(false);
    if (!isValid) return;

    setSubmittedNotice(true);
    window.location.href = buildMailtoHref();
  };

  const handleCopyBrief = async () => {
    setTouched({ name: true, email: true, message: true });
    if (email !== normalizedEmail) setEmail(normalizedEmail);
    if (!isValid) {
      setCopiedBrief(false);
      setCopyBlockedNotice(true);
      return;
    }

    setCopyBlockedNotice(false);
    const formatted = `To: ${DEVELOPER_PROFILE.email}\nTopic: ${topic}\nFrom: ${name.trim()} <${normalizedEmail}>\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2600);
    } catch {
      setCopiedBrief(false);
    }
  };

  const handleClearDraft = () => {
    setName('');
    setEmail('');
    setTopic(TOPIC_PRESETS[0]);
    setMessage('');
    setTouched({ name: false, email: false, message: false });
    setCopiedBrief(false);
    setCopyBlockedNotice(false);
    setSubmittedNotice(false);
  };

  return (
    <section
      id="contact"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
            Contact &amp; Collaboration
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            Open to engineering roles, full-stack systems work, mobile development, and hardware-software collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Verified Channels */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
              <p className="text-xs font-medium text-[var(--text-muted)]">Direct Email</p>
              <a
                href={`mailto:${DEVELOPER_PROFILE.email}`}
                className="mt-2 block break-all text-base font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-ink)]"
              >
                {DEVELOPER_PROFILE.email}
              </a>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={copyDirectEmail}
                  className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-raised)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--status-ok)]" aria-hidden="true" />
                      <span>Copied email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
                      <span>Copy address</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${DEVELOPER_PROFILE.email}`}
                  className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-[var(--accent)] px-3.5 text-xs font-semibold text-[var(--accent-on)]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open mail client</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <p className="visually-hidden" aria-live="polite">
                {copiedEmail ? 'Email address copied to clipboard.' : ''}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
              <p className="text-xs font-medium text-[var(--text-muted)]">Verified Profiles</p>
              <ul className="mt-4 space-y-2">
                {DEVELOPER_PROFILE.socials
                  .filter((s) => s.id !== 'email')
                  .map((social) => (
                    <li key={social.id}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-[44px] items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 text-sm transition-colors hover:border-[var(--border-hover)]"
                      >
                        <span className="font-medium text-[var(--text-primary)]">{social.label}</span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                          <span>{social.handle}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          </div>

          {/* Interactive Dispatch Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                <span className="font-mono-tech tabular-nums text-xs text-[var(--text-muted)]">
                  Composer ·{' '}
                  <span className={readyCount === 3 ? 'text-[var(--status-ok)]' : 'text-[var(--text-secondary)]'}>
                    {readyCount}/3 fields ready
                  </span>
                </span>

                {hasDraft && (
                  <button
                    type="button"
                    onClick={handleClearDraft}
                    className="inline-flex min-h-[30px] items-center gap-1 rounded px-2 text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Clear draft</span>
                  </button>
                )}
              </div>

              <div>
                <span className="block text-xs font-medium text-[var(--text-secondary)]">
                  Topic
                </span>
                <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Inquiry topic">
                  {TOPIC_PRESETS.map((preset) => {
                    const selected = topic === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setTopic(preset)}
                        aria-pressed={selected}
                        className={`min-h-[36px] rounded-lg border px-3 text-xs font-medium transition-colors ${
                          selected
                            ? 'border-[var(--accent)] bg-[var(--bg-raised)] text-[var(--text-primary)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {preset}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[var(--text-secondary)]">
                      Your name
                    </label>
                    {nameValid && (
                      <Check className="h-3.5 w-3.5 text-[var(--status-ok)]" aria-hidden="true" />
                    )}
                  </div>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setCopyBlockedNotice(false);
                    }}
                    onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                    aria-invalid={Boolean(nameError)}
                    aria-describedby={nameError ? 'contact-name-error' : undefined}
                    placeholder="Ravi Kumar"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none sm:text-sm"
                  />
                  <p id="contact-name-error" className="mt-1 min-h-[16px] text-xs text-[var(--accent-ink)]">
                    {nameError}
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[var(--text-secondary)]">
                      Email address
                    </label>
                    {emailValid && (
                      <Check className="h-3.5 w-3.5 text-[var(--status-ok)]" aria-hidden="true" />
                    )}
                  </div>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setCopyBlockedNotice(false);
                    }}
                    onBlur={(e) => {
                      setTouched((t) => ({ ...t, email: true }));
                      const clean = normalizeEmailInput(e.target.value);
                      if (clean !== e.target.value) setEmail(clean);
                    }}
                    aria-invalid={Boolean(emailError)}
                    aria-describedby={emailError ? 'contact-email-error' : undefined}
                    placeholder="you@company.com"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none sm:text-sm"
                  />
                  <p id="contact-email-error" className="mt-1 min-h-[16px] text-xs text-[var(--accent-ink)]">
                    {emailError}
                  </p>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[var(--text-secondary)]">
                    Project or collaboration details
                  </label>
                  <span className="font-mono-tech tabular-nums text-[11px] text-[var(--text-muted)]">
                    {messageValid ? (
                      <span className="inline-flex items-center gap-1 text-[var(--status-ok)]">
                        <Check className="h-3 w-3" aria-hidden="true" />
                        <span>Ready</span>
                      </span>
                    ) : (
                      <span>{Math.max(0, 10 - message.trim().length)} chars to go</span>
                    )}
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setCopyBlockedNotice(false);
                  }}
                  onBlur={() => setTouched((t) => ({ ...t, message: true }))}
                  aria-invalid={Boolean(messageError)}
                  aria-describedby={messageError ? 'contact-message-error' : undefined}
                  placeholder="Share timeline, technical stack, or role details…"
                  className="mt-1.5 w-full resize-y rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3.5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none sm:text-sm"
                />
                <p id="contact-message-error" className="mt-1 min-h-[16px] text-xs text-[var(--accent-ink)]">
                  {messageError}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-on)] transition-transform duration-150 active:scale-[0.97]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Compose in email client</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-raised)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)]"
                >
                  {copiedBrief ? (
                    <>
                      <Check className="h-4 w-4 text-[var(--status-ok)]" aria-hidden="true" />
                      <span>Message copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
                      <span>Copy message text</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-xs text-[var(--text-muted)]" aria-live="polite">
                {copyBlockedNotice
                  ? 'Complete your name, valid email address, and project brief before copying formatted text.'
                  : submittedNotice
                    ? `Draft opened for ${DEVELOPER_PROFILE.email}. If no mail client launched, use "Copy message text" or "Copy address".`
                    : 'Static site notice: this form opens your local email client directly—no third-party tracker or unverified server relays.'}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
