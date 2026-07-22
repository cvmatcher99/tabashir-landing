import { useReveal, useCountUp } from '@/lib/useReveal';

const STATS = [
  { target: 5000, suffix: '+', label: 'Applications sent' },
  { target: 500, suffix: '+', label: 'Live jobs' },
  { target: 2000, suffix: '+', label: 'Professional CVs built' },
  { target: 318, suffix: '', label: 'Hiring companies' },
];

export default function Stats() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="relative px-5 sm:px-8 py-16 sm:py-20 border-y border-line">
      <div ref={ref} className="reveal mx-auto max-w-content">
        <p className="text-center text-xs tracking-[0.3em] text-ember uppercase">
          A recruitment engine, already running
        </p>
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Stat({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const { value, ref } = useCountUp(target);
  const display = value >= 1000 ? `${(value / 1000).toFixed(value >= target ? 0 : 1)}K` : value;
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="text-center">
      <div className="font-display text-4xl sm:text-5xl font-semibold text-dawn">
        {display}
        {suffix}
      </div>
      <div className="mt-2 text-sm text-muted">{label}</div>
    </div>
  );
}
