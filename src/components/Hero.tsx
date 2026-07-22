import { ArrowRight, Play, Sparkles } from 'lucide-react';
import HeroOrbit from './HeroOrbit';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-center pt-28 pb-16 px-5 sm:px-8"
    >
      <div className="mx-auto max-w-content w-full grid lg:grid-cols-12 gap-12 items-center">
        {/* Left — copy */}
        <div className="lg:col-span-7">
          <span className="chip inline-flex items-center gap-2 rounded-full pl-2.5 pr-4 py-1.5 text-xs tracking-wider text-muted">
            <span className="grid place-items-center w-5 h-5 rounded-full bg-amber/15 text-amber">
              <Sparkles size={11} />
            </span>
            UAE&nbsp;·&nbsp;AI RECRUITMENT&nbsp;·&nbsp;2026
          </span>

          <h1 className="font-display font-medium leading-[0.95] tracking-tight mt-7 text-balance text-[clamp(2.5rem,7vw,5.5rem)]">
            <span className="block text-ink">You don't apply.</span>
            <span className="block text-dawn">Our AI does.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg sm:text-xl text-muted font-light leading-relaxed">
            An artificial intelligence company with one job: getting you hired. Our AI writes your
            CV, matches and applies across every UAE job board, and rehearses your interviews —
            with specialists verifying every step.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="btn-primary group inline-flex items-center gap-2.5 rounded-full text-sm px-7 py-4"
            >
              Start my journey
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="#journey"
              className="btn-ghost group inline-flex items-center gap-2.5 rounded-full text-ink text-sm px-6 py-4"
            >
              <span className="grid place-items-center w-6 h-6 rounded-full bg-black/[0.04] group-hover:bg-amber/15 transition-colors">
                <Play size={11} className="ml-0.5" />
              </span>
              See how it works
            </a>
          </div>

          {/* trust stats */}
          <div className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
            <Metric value="98%" label="AI match accuracy" />
            <Metric value="877" label="Applications this week" />
            <Metric value="318" label="Hiring companies" />
          </div>
        </div>

        {/* Right — orbit */}
        <div className="lg:col-span-5">
          <HeroOrbit />
        </div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted/70">
        <span className="text-[10px] tracking-[0.3em]">SCROLL</span>
        <span className="w-px h-9 bg-gradient-to-b from-muted/50 to-transparent" />
      </div>
    </section>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-semibold text-ink">{value}</div>
      <div className="text-xs text-muted mt-0.5">{label}</div>
    </div>
  );
}
