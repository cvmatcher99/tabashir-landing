import { Sunrise, Building2, User, CheckCircle2 } from 'lucide-react';

/**
 * Hero visual — a matching "engine".
 *
 * Performance: the only continuous animations are (a) two dashed rings
 * rotating via `transform: rotate` and (b) chips gently floating via
 * `transform: translateY`. Both are transform-only, so they run on the
 * GPU compositor with zero layout/paint and no JS loop. Rings are circles,
 * so rotating them needs no counter-rotation. Chips are statically placed
 * and never rotate, so they always stay upright.
 */

const CHIPS = [
  { icon: User, label: 'Aisha M.', sub: '96% match', tone: 'amber', pos: 'left-[1%] top-[16%]', delay: '0s' },
  { icon: User, label: 'Omar K.', sub: '94% match', tone: 'sky', pos: 'left-[-2%] top-[60%]', delay: '1.4s' },
  { icon: Building2, label: 'G42', sub: '28 roles', tone: 'sky', pos: 'right-[-2%] top-[12%]', delay: '0.7s' },
  { icon: Building2, label: 'Emirates NBD', sub: '12 roles', tone: 'amber', pos: 'right-[-4%] top-[54%]', delay: '2.1s' },
];

const toneRing: Record<string, string> = {
  amber: 'text-amber',
  sky: 'text-sky',
  coral: 'text-coral',
};

export default function HeroOrbit() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[440px]">
      {/* glow */}
      <div className="absolute inset-[30%] rounded-full bg-amber/20 blur-3xl" />

      {/* rotating dashed rings (circles → no orientation concerns) */}
      <div
        className="absolute inset-[8%] rounded-full border border-dashed border-black/10 animate-spin-slow"
        aria-hidden
      />
      <div
        className="absolute inset-[24%] rounded-full border border-dashed border-amber/20 animate-spin-slower"
        aria-hidden
      />
      <div className="orbit-ring inset-[41%]" aria-hidden />

      {/* connection lines core -> chips */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" aria-hidden>
        <line x1="50" y1="50" x2="15" y2="24" stroke="rgba(255,180,84,0.28)" strokeWidth="0.4" />
        <line x1="50" y1="50" x2="12" y2="66" stroke="rgba(90,200,255,0.24)" strokeWidth="0.4" />
        <line x1="50" y1="50" x2="86" y2="20" stroke="rgba(90,200,255,0.24)" strokeWidth="0.4" />
        <line x1="50" y1="50" x2="88" y2="60" stroke="rgba(255,180,84,0.28)" strokeWidth="0.4" />
      </svg>

      {/* pulse rings from the core */}
      <div className="absolute inset-[41%] rounded-full border border-amber/30 pulse-ring" aria-hidden />

      {/* core */}
      <div className="absolute inset-[38%] grid place-items-center">
        <div className="card w-full h-full rounded-full grid place-items-center bg-panel/90 animate-float">
          <div className="text-center">
            <div className="mx-auto grid place-items-center w-11 h-11 rounded-2xl bg-gradient-to-br from-amber to-coral text-white">
              <Sunrise size={20} strokeWidth={2.3} />
            </div>
            <div className="mt-2 font-display text-sm font-semibold text-ink">AI Core</div>
            <div className="text-[10px] tracking-[0.15em] text-muted">MATCHING</div>
          </div>
        </div>
      </div>

      {/* floating chips */}
      {CHIPS.map((c) => {
        const Icon = c.icon;
        return (
          <div
            key={c.label}
            className={`absolute ${c.pos} animate-float`}
            style={{ animationDelay: c.delay }}
          >
            <div className="card flex items-center gap-2.5 rounded-2xl px-3 py-2 bg-panel/95 shadow-xl shadow-black/30">
              <span className={`grid place-items-center w-7 h-7 rounded-lg bg-black/[0.04] ${toneRing[c.tone]}`}>
                <Icon size={14} />
              </span>
              <div className="min-w-0">
                <div className="text-[12px] font-semibold text-ink leading-tight">{c.label}</div>
                <div className="flex items-center gap-1 text-[10px] text-muted">
                  <CheckCircle2 size={9} className="text-amber" />
                  {c.sub}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
