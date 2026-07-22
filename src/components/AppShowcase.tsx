import { Bell, CheckCircle2, TrendingUp, Apple, Play, Sunrise } from 'lucide-react';
import { useReveal } from '@/lib/useReveal';

export default function AppShowcase() {
  const left = useReveal<HTMLDivElement>();
  const right = useReveal<HTMLDivElement>();

  return (
    <section id="app" className="relative px-5 sm:px-8 py-24 sm:py-32 border-t border-line">
      <div className="mx-auto max-w-content grid lg:grid-cols-2 gap-16 items-center">
        {/* copy */}
        <div ref={left} className="reveal">
          <p className="text-xs tracking-[0.3em] text-ember uppercase">The app</p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight mt-4">
            Your career, <span className="text-dawn">always with you.</span>
          </h2>
          <p className="mt-5 text-lg text-muted font-light max-w-md">
            Monitor every application, get instant updates, and stay connected with your
            recruitment journey — wherever you are.
          </p>

          <ul className="mt-8 space-y-4">
            {[
              ['Live status', 'Sent → Reviewed → Interview → Offer, in real time.'],
              ['Instant alerts', 'Know the moment a company responds.'],
              ['Human-reviewed', 'Every application checked by a specialist.'],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-3">
                <CheckCircle2 size={20} className="text-amber shrink-0 mt-0.5" />
                <span>
                  <span className="text-ink font-medium">{t}. </span>
                  <span className="text-muted">{d}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <StoreButton icon={Apple} top="Download on the" bottom="App Store" />
            <StoreButton icon={Play} top="Get it on" bottom="Google Play" />
          </div>
        </div>

        {/* phone */}
        <div ref={right} className="reveal flex justify-center">
          <Phone />
        </div>
      </div>
    </section>
  );
}

function Phone() {
  return (
    <div className="relative w-[280px] animate-float">
      <div className="absolute -inset-6 rounded-[3rem] bg-amber/15 blur-3xl" aria-hidden />
      <div className="relative rounded-[2.5rem] border border-black/10 bg-panel p-3 shadow-2xl shadow-black/60">
        <div className="rounded-[2rem] overflow-hidden bg-base">
          {/* status bar */}
          <div className="flex items-center justify-between px-5 pt-4 pb-2 text-[11px] text-muted">
            <span>9:41</span>
            <span className="flex items-center gap-1.5 text-ink font-medium">
              <Sunrise size={12} className="text-amber" /> Tabashir
            </span>
            <span>5G</span>
          </div>

          {/* hero card */}
          <div className="px-4 pb-4">
            <div className="card p-4 bg-gradient-to-br from-amber/15 to-coral/5">
              <p className="text-[11px] tracking-wide text-ember uppercase">This week</p>
              <div className="mt-1 flex items-end gap-2">
                <span className="font-display text-3xl font-semibold text-ink">12</span>
                <span className="text-xs text-muted mb-1.5">applications sent</span>
              </div>
            </div>

            {/* notifications */}
            <div className="mt-3 space-y-2.5">
              <NotifRow icon={Send2} tone="text-sky" title="Application Sent" sub="Emirates NBD · Dubai" />
              <NotifRow icon={CheckCircle2} tone="text-amber" title="CV Approved" sub="ATS score: 98" />
              <NotifRow icon={TrendingUp} tone="text-coral" title="AI Match Found" sub="Software Engineer · 96%" />
              <NotifRow icon={Bell} tone="text-sky" title="Interview Invite" sub="G42 · Abu Dhabi" />
            </div>

            {/* progress pipeline */}
            <div className="mt-4 card p-3">
              <div className="flex items-center justify-between text-[10px] text-muted">
                {['Sent', 'Reviewed', 'Interview', 'Offer'].map((s, i) => (
                  <div key={s} className="flex flex-col items-center gap-1">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        i <= 2 ? 'bg-amber' : 'bg-black/10'
                      }`}
                    />
                    {s}
                  </div>
                ))}
              </div>
              <div className="mt-2 h-1 rounded-full bg-black/10 overflow-hidden">
                <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-amber to-coral" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// small inline "send" glyph to vary icons
function Send2({ size = 16, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function NotifRow({
  icon: Icon,
  tone,
  title,
  sub,
}: {
  icon: React.ElementType;
  tone: string;
  title: string;
  sub: string;
}) {
  return (
    <div className="card flex items-center gap-3 p-2.5">
      <span className={`grid place-items-center w-8 h-8 rounded-lg bg-black/[0.04] ${tone}`}>
        <Icon size={15} />
      </span>
      <div className="min-w-0">
        <div className="text-[12px] font-semibold text-ink truncate">{title}</div>
        <div className="text-[10px] text-muted truncate">{sub}</div>
      </div>
    </div>
  );
}

function StoreButton({
  icon: Icon,
  top,
  bottom,
}: {
  icon: React.ElementType;
  top: string;
  bottom: string;
}) {
  return (
    <a
      href="#"
      className="btn-ghost inline-flex items-center gap-3 rounded-xl px-4 py-2.5 text-ink"
      onClick={(e) => e.preventDefault()}
    >
      <Icon size={22} />
      <span className="text-left leading-tight">
        <span className="block text-[10px] text-muted">{top}</span>
        <span className="block text-sm font-semibold">{bottom}</span>
      </span>
    </a>
  );
}
