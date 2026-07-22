import { useEffect, useRef, useState } from 'react';
import {
  FileText,
  Search,
  Sparkles,
  BarChart3,
  Briefcase,
  Check,
  Send,
  MapPin,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useReveal } from '@/lib/useReveal';

/* ------------------------------------------------------------------ */
/*  Tabbed product showcase                                           */
/*  On tab change the whole app "page" flies in from off the left of  */
/*  the browser frame (clipped by overflow) — a left→right reveal.    */
/* ------------------------------------------------------------------ */

type TabKey = 'cv' | 'jobs' | 'assistant' | 'results' | 'tracking';

const TABS: { key: TabKey; label: string; icon: LucideIcon; url: string; nav: string }[] = [
  { key: 'cv', label: 'Your CV', icon: FileText, url: 'app.tabashir.ai / resume', nav: 'Resume' },
  { key: 'jobs', label: 'Matched Jobs', icon: Search, url: 'app.tabashir.ai / jobs', nav: 'Jobs' },
  { key: 'assistant', label: 'Assistant', icon: Sparkles, url: 'app.tabashir.ai / assistant', nav: 'Assistant' },
  { key: 'results', label: 'Results', icon: BarChart3, url: 'app.tabashir.ai / analytics', nav: 'Analytics' },
  { key: 'tracking', label: 'Application Tracking', icon: Briefcase, url: 'app.tabashir.ai / tracking', nav: 'Tracking' },
];

const AUTOPLAY_MS = 3000;

export default function ProductShowcase() {
  const head = useReveal<HTMLDivElement>();
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<TabKey>('cv');
  const [leaving, setLeaving] = useState<TabKey | null>(null);
  // Defaults to true: autoplay works even if IntersectionObserver never
  // reports (e.g. background tab at load). The observer only pauses it.
  const [inView, setInView] = useState(true);
  const [paused, setPaused] = useState(false);
  const tab = TABS.find((t) => t.key === active)!;

  const goTo = (key: TabKey) => {
    setActive((cur) => {
      if (cur === key) return cur;
      setLeaving(cur);
      return key;
    });
  };

  // Retire the outgoing layer once its slide finishes, so it can park left
  // again ready for its next entrance.
  useEffect(() => {
    if (!leaving) return;
    const id = setTimeout(() => setLeaving(null), 650);
    return () => clearTimeout(id);
  }, [leaving, active]);

  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Only autoplay while the showcase is actually on screen.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Advance every 5s. Keyed on `active`, so a manual click restarts the timer.
  useEffect(() => {
    if (!inView || paused || reduced) return;
    const id = setTimeout(() => {
      const i = TABS.findIndex((t) => t.key === active);
      goTo(TABS[(i + 1) % TABS.length].key);
    }, AUTOPLAY_MS);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, inView, paused, reduced]);

  return (
    <section id="platform" className="relative px-5 sm:px-8 py-24 sm:py-32 border-t border-line">
      <div className="mx-auto max-w-content">
        <div ref={head} className="reveal text-center max-w-2xl mx-auto">
          <p className="text-xs tracking-[0.3em] text-ember uppercase">One platform</p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight mt-4">
            Your whole job search, <span className="text-dawn">in one place.</span>
          </h2>
          <p className="mt-5 text-lg text-muted font-light">
            See your CV, matched jobs, the AI assistant, results, and application tracking — all
            connected.
          </p>
        </div>

        {/* stage — hovering anywhere here pauses the autoplay so the
            viewer can actually read the screen they're looking at. */}
        <div
          ref={stageRef}
          className={paused ? 'autoplay-paused' : undefined}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* tab pills */}
          <div className="mt-12 flex flex-wrap justify-center gap-2.5">
            {TABS.map((t) => {
              const Icon = t.icon;
              const on = t.key === active;
              return (
                <button
                  key={t.key}
                  onClick={() => goTo(t.key)}
                  aria-current={on}
                  className={
                    on
                      ? 'btn-primary relative overflow-hidden inline-flex items-center gap-2 rounded-full text-sm px-4 py-2.5'
                      : 'btn-ghost inline-flex items-center gap-2 rounded-full text-sm text-ink px-4 py-2.5'
                  }
                >
                  <Icon size={15} />
                  {t.label}
                  {on && !reduced && (
                    <span
                      key={active}
                      className="autoplay-bar"
                      style={{ ['--autoplay-duration' as string]: `${AUTOPLAY_MS}ms` }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* browser frame */}
          <div className="mt-8 card overflow-hidden">
          {/* chrome */}
          <div className="flex items-center gap-4 px-4 h-11 border-b border-line bg-black/[0.015]">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
              <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
              <span className="w-3 h-3 rounded-full bg-[#28C840]" />
            </div>
            <div className="flex-1 flex justify-center">
              <div className="chip rounded-md px-3 py-1 text-[11px] text-muted">{tab.url}</div>
            </div>
            <div className="w-14" />
          </div>

          {/* body — fixed height (no layout jump between tabs) and every
              screen stays mounted, so switching is a pure transform. */}
          <div className="relative overflow-hidden bg-black/[0.01] h-[660px] sm:h-[640px] lg:h-[660px]">
            {TABS.map((t) => {
              const state =
                t.key === active ? 'active' : t.key === leaving ? 'leaving' : 'parked';
              return (
                <div
                  key={t.key}
                  className={`screen-layer screen-${state}`}
                  aria-hidden={state !== 'active'}
                >
                  <div className="flex h-full">
                    <Sidebar activeNav={t.nav} />
                    <div className="flex-1 min-w-0 p-4 sm:p-5 overflow-hidden">
                      {t.key === 'cv' && <CVScreen />}
                      {t.key === 'jobs' && <JobsScreen />}
                      {t.key === 'assistant' && <AssistantScreen />}
                      {t.key === 'results' && <ResultsScreen />}
                      {t.key === 'tracking' && <TrackingScreen />}
                    </div>
                  </div>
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

/* ---- Sidebar ---- */

const NAV: { label: string; icon: LucideIcon }[] = [
  { label: 'Resume', icon: FileText },
  { label: 'Jobs', icon: Search },
  { label: 'Assistant', icon: Sparkles },
  { label: 'Analytics', icon: BarChart3 },
  { label: 'Tracking', icon: Briefcase },
];

function Sidebar({ activeNav }: { activeNav: string }) {
  return (
    <aside className="hidden sm:flex w-48 shrink-0 flex-col gap-1 border-r border-line p-4">
      <div className="flex items-center gap-2 px-2 pb-4">
        <span className="grid place-items-center w-7 h-7 rounded-lg bg-gradient-to-br from-amber to-coral text-white font-display font-bold text-xs">
          T
        </span>
        <span className="font-display font-semibold text-ink text-sm">Tabashir</span>
      </div>
      {NAV.map((n) => {
        const on = n.label === activeNav;
        const Icon = n.icon;
        return (
          <div
            key={n.label}
            className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm ${
              on ? 'bg-sky/10 text-sky font-medium' : 'text-muted'
            }`}
          >
            <Icon size={15} />
            {n.label}
          </div>
        );
      })}
      <div className="mt-auto card p-3">
        <p className="text-xs font-semibold text-ink">Pro plan</p>
        <p className="text-[11px] text-muted mt-1 leading-snug">
          Unlock unlimited cover letters &amp; interview prep.
        </p>
        <button className="btn-primary mt-3 w-full rounded-lg text-[12px] py-2">Upgrade</button>
      </div>
    </aside>
  );
}

/* ---- Screen 1 · CV ---- */

const CV_SECTIONS = [
  { label: 'Summary', status: 'Optimized' },
  { label: 'Experience', status: 'Optimized' },
  { label: 'Skills', status: 'Optimized' },
  { label: 'Education', status: 'Optimized' },
  { label: 'Certifications', status: 'Review' },
];

function CVScreen() {
  return (
    <div className="grid lg:grid-cols-[1.4fr_1fr] gap-4">
      {/* preview */}
      <div className="card p-4">
        <div className="flex items-center justify-between">
          <p className="font-semibold text-ink text-sm">Resume preview</p>
          <span className="rounded-md bg-emerald-500/12 text-emerald-700 text-[11px] font-semibold px-2 py-0.5">
            ATS 94
          </span>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <span className="w-12 h-12 rounded-full bg-sky/20" />
          <div className="flex-1 space-y-1.5">
            <Bar w="60%" />
            <Bar w="40%" />
          </div>
        </div>
        <div className="mt-5 space-y-2">
          <Bar w="35%" />
          <Bar w="92%" />
          <Bar w="88%" />
          <Bar w="30%" className="mt-3" />
          <Bar w="90%" />
          <Bar w="70%" />
        </div>
      </div>

      {/* right rail */}
      <div className="space-y-4">
        <div className="rounded-xl border border-sky/25 bg-sky/[0.06] p-4">
          <p className="flex items-center gap-1.5 text-sky text-sm font-semibold">
            <Sparkles size={14} /> AI suggestion
          </p>
          <p className="mt-2 text-[13px] text-ink/80 leading-relaxed">
            Quantify your impact: “Increased conversion by 32% in Q3.”
          </p>
          <div className="mt-3 flex gap-2">
            <button className="btn-primary rounded-lg text-[12px] px-3 py-1.5">Apply</button>
            <button className="btn-ghost rounded-lg text-[12px] text-ink px-3 py-1.5">Dismiss</button>
          </div>
        </div>

        <div className="card p-4">
          <p className="text-sm font-semibold text-ink">Sections</p>
          <ul className="mt-3 space-y-2.5">
            {CV_SECTIONS.map((s) => (
              <li key={s.label} className="flex items-center gap-2 text-[13px]">
                <Check size={14} className="text-emerald-700 shrink-0" />
                <span className="text-ink">{s.label}</span>
                <span
                  className={`ml-auto rounded-md text-[11px] font-medium px-2 py-0.5 ${
                    s.status === 'Optimized'
                      ? 'bg-emerald-500/12 text-emerald-700'
                      : 'bg-ember/10 text-ember'
                  }`}
                >
                  {s.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ---- Screen 2 · Jobs ---- */

const JOBS = [
  { init: 'Mu', role: 'Senior Product Designer', company: 'Mubadala', city: 'Abu Dhabi', type: 'Full-time', mode: 'Remote', match: 94 },
  { init: 'Ca', role: 'Frontend Engineer', company: 'Careem', city: 'Dubai', type: 'Full-time', mode: 'Hybrid', match: 91 },
  { init: 'Et', role: 'Data Analyst', company: 'Etisalat', city: 'Dubai', type: 'Contract', mode: 'Onsite', match: 88 },
  { init: 'No', role: 'Marketing Lead', company: 'Noon', city: 'Riyadh', type: 'Full-time', mode: 'Remote', match: 86 },
];

function JobsScreen() {
  return (
    <div className="grid lg:grid-cols-[1fr_1.3fr] gap-4">
      {/* filters */}
      <div className="space-y-3">
        <div className="card flex items-center gap-2 px-3 py-2.5">
          <Search size={15} className="text-muted" />
          <Bar w="70%" />
        </div>
        <div className="flex flex-wrap gap-2">
          {['Remote', 'Dubai', 'Full-time', 'AI/ML'].map((c) => (
            <span key={c} className="chip rounded-full px-3 py-1 text-[12px] text-ink">
              {c}
            </span>
          ))}
        </div>
        <div className="card p-4">
          <p className="text-sm font-semibold text-ink">Smart filters</p>
          <div className="mt-3 space-y-3">
            {[
              ['Salary range', 62],
              ['Experience', 78],
              ['Industry', 45],
            ].map(([label, val]) => (
              <div key={label as string}>
                <p className="text-[12px] text-muted mb-1">{label}</p>
                <Track pct={val as number} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* results */}
      <div className="space-y-2.5">
        {JOBS.map((j) => (
          <div key={j.role} className="card card-hover p-3 flex items-center gap-3">
            <span className="grid place-items-center w-10 h-10 rounded-xl bg-gradient-to-br from-sky/80 to-sky text-white font-semibold text-[13px]">
              {j.init}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold text-ink truncate">{j.role}</p>
              <p className="flex items-center gap-1 text-[11px] text-muted truncate">
                {j.company} · <MapPin size={10} /> {j.city} · {j.type}
              </p>
            </div>
            <span className="chip rounded-full text-[11px] text-ink px-2.5 py-1 hidden sm:inline">
              {j.mode}
            </span>
            <span className="rounded-md bg-emerald-500/12 text-emerald-700 text-[12px] font-semibold px-2 py-1">
              {j.match}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---- Screen 3 · Assistant ---- */

function AssistantScreen() {
  return (
    <div className="flex flex-col h-full max-w-2xl mx-auto">
      <div className="card flex items-center gap-3 p-3">
        <span className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-sky/80 to-sky text-white">
          <Sparkles size={16} />
        </span>
        <div>
          <p className="text-sm font-semibold text-ink">AI Career Assistant</p>
          <p className="text-[11px] text-muted">Personalized to your profile</p>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {/* user */}
        <div className="flex justify-end">
          <div className="btn-primary rounded-2xl rounded-br-sm text-[13px] px-4 py-2.5 max-w-[80%]">
            How can I improve my chances for a Senior PM role?
          </div>
        </div>
        {/* ai */}
        <div className="flex justify-start">
          <div className="card rounded-2xl rounded-bl-sm px-4 py-3 max-w-[85%]">
            <p className="text-[13px] text-ink/85 leading-relaxed">
              Based on your profile, I recommend: (1) lead a cross-functional initiative, (2) add 2
              quantified outcomes to your last role, and (3) target companies with active PM hiring
              in Dubai.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {['Draft outcomes', 'Find PM jobs', 'Prep interview'].map((c) => (
                <span key={c} className="rounded-full bg-sky/10 text-sky text-[12px] font-medium px-3 py-1">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* input */}
      <div className="mt-auto pt-4">
        <div className="card flex items-center gap-2 px-3 py-2.5">
          <Bar w="60%" />
          <button className="ml-auto grid place-items-center w-8 h-8 rounded-lg bg-gradient-to-br from-amber to-coral text-white shrink-0">
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---- Screen 4 · Results ---- */

const RESULTS_STATS = [
  { label: 'Applications', value: '128', trend: '+18' },
  { label: 'Interviews', value: '14', trend: '+4' },
  { label: 'Offers', value: '3', trend: '+1' },
  { label: 'Response rate', value: '42%', trend: '+6%' },
];
const BARS = [45, 62, 50, 78, 66, 90, 72, 84];

function ResultsScreen() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {RESULTS_STATS.map((s) => (
          <div key={s.label} className="card p-3.5">
            <p className="text-[11px] text-muted uppercase tracking-wide">{s.label}</p>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="font-display text-2xl font-semibold text-ink">{s.value}</span>
              <span className="text-[11px] font-medium text-emerald-700">{s.trend}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-3">
        <div className="card p-4">
          <p className="text-sm font-semibold text-ink">Applications over time</p>
          <div className="mt-4 flex items-end gap-2 h-24">
            {BARS.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-md bg-gradient-to-t from-sky/40 to-sky"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
        <div className="card p-4">
          <p className="text-sm font-semibold text-ink">Conversion</p>
          <div className="mt-4 space-y-3">
            {[
              ['Applied', 100],
              ['Reviewed', 68],
              ['Interview', 34],
              ['Offer', 12],
            ].map(([label, pct]) => (
              <div key={label as string}>
                <div className="flex justify-between text-[12px] mb-1">
                  <span className="text-ink">{label}</span>
                  <span className="text-muted">{pct}%</span>
                </div>
                <Track pct={pct as number} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---- Screen 5 · Tracking ---- */

const STAGES = ['Sent', 'Reviewed', 'Interview', 'Offer'];
const APPS = [
  { init: 'EN', role: 'Senior Analyst', company: 'Emirates NBD', stage: 2, date: 'Today' },
  { init: 'G4', role: 'Software Engineer', company: 'G42', stage: 3, date: 'Yesterday' },
  { init: 'Em', role: 'Project Manager', company: 'Emaar', stage: 1, date: '2 days ago' },
  { init: 'Ad', role: 'Marketing Lead', company: 'Air Arabia', stage: 0, date: '3 days ago' },
];

function TrackingScreen() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-[11px] text-muted uppercase tracking-wide px-1">
        <TrendingUp size={13} className="text-ember" />
        Live application pipeline
      </div>
      {APPS.map((a) => (
        <div key={a.role} className="card p-3.5">
          <div className="flex items-center gap-3">
            <span className="grid place-items-center w-9 h-9 rounded-xl bg-black/[0.05] text-ink font-semibold text-[12px]">
              {a.init}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold text-ink truncate">{a.role}</p>
              <p className="text-[11px] text-muted truncate">{a.company}</p>
            </div>
            <span className="text-[11px] text-muted">{a.date}</span>
            <ChevronRight size={15} className="text-muted/50" />
          </div>
          {/* stage progress */}
          <div className="mt-3 flex items-center gap-1.5">
            {STAGES.map((s, i) => (
              <div key={s} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full h-1 rounded-full overflow-hidden bg-black/[0.06]">
                  <div
                    className={`h-full rounded-full ${
                      i <= a.stage ? 'bg-gradient-to-r from-amber to-coral' : ''
                    }`}
                    style={{ width: i <= a.stage ? '100%' : '0%' }}
                  />
                </div>
                <span className={`text-[10px] ${i <= a.stage ? 'text-ink' : 'text-muted/60'}`}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---- Small primitives ---- */

function Bar({ w, className = '' }: { w: string; className?: string }) {
  return <span className={`block h-2 rounded-full bg-black/[0.07] ${className}`} style={{ width: w }} />;
}

function Track({ pct }: { pct: number }) {
  return (
    <div className="h-1.5 rounded-full bg-black/[0.06] overflow-hidden">
      <div className="h-full rounded-full bg-gradient-to-r from-sky/70 to-sky" style={{ width: `${pct}%` }} />
    </div>
  );
}
