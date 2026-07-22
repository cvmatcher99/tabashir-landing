import { MessageSquare, Cpu, Send, ShieldCheck, MessagesSquare, Trophy } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useReveal } from '@/lib/useReveal';

interface Step {
  n: string;
  icon: LucideIcon;
  title: string;
  body: string;
}

const STEPS: Step[] = [
  {
    n: '01',
    icon: MessageSquare,
    title: 'You share your information',
    body: 'One calm conversation. You provide your background once — in Arabic or English. Nothing else is asked of you.',
  },
  {
    n: '02',
    icon: Cpu,
    title: 'AI builds your representation',
    body: 'We draft your ATS-optimized CV, match you across UAE job boards, and tailor a cover letter for every opportunity.',
  },
  {
    n: '03',
    icon: Send,
    title: 'We apply for you',
    body: 'Every application is submitted by Tabashir — not by you. Your profile reaches each company automatically.',
  },
  {
    n: '04',
    icon: ShieldCheck,
    title: 'Human review, then live tracking',
    body: 'A specialist verifies each application before it goes. You watch every status update on a live dashboard.',
  },
  {
    n: '05',
    icon: MessagesSquare,
    title: 'AI prepares you for interviews',
    body: 'When invitations arrive, our AI runs realistic mock interviews for the exact role and gives you instant feedback — so you walk in ready.',
  },
  {
    n: '06',
    icon: Trophy,
    title: 'You receive the outcome',
    body: 'Interviews and offers arrive. You were represented — professionally, intelligently, completely.',
  },
];

export default function Journey() {
  const head = useReveal<HTMLDivElement>();
  return (
    <section id="journey" className="relative px-5 sm:px-8 py-24 sm:py-32 border-t border-line">
      <div className="mx-auto max-w-content">
        <div ref={head} className="reveal max-w-2xl">
          <p className="text-xs tracking-[0.3em] text-ember uppercase">The journey</p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight mt-4">
            How Tabashir <span className="text-dawn">represents you</span>
          </h2>
        </div>

        <div className="mt-16 relative max-w-3xl">
          {/* vertical rail */}
          <div className="absolute left-7 top-3 bottom-3 w-px bg-gradient-to-b from-amber/50 via-line to-transparent" />
          <ol className="space-y-8">
            {STEPS.map((s, i) => (
              <StepRow key={s.n} step={s} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function StepRow({ step, index }: { step: Step; index: number }) {
  const ref = useReveal<HTMLLIElement>();
  const Icon = step.icon;
  return (
    <li
      ref={ref}
      className="reveal relative flex gap-6"
      style={{ ['--reveal-delay' as string]: `${index * 70}ms` }}
    >
      {/* node */}
      <div className="relative z-10 shrink-0">
        <span className="grid place-items-center w-14 h-14 rounded-2xl card bg-panel text-amber shadow-lg shadow-black/40">
          <Icon size={22} strokeWidth={2} />
        </span>
      </div>

      <div className="card card-hover flex-1 p-6">
        <div className="flex items-center gap-3">
          <span className="font-display text-sm text-ember">{step.n}</span>
          <h3 className="font-display text-lg font-semibold text-ink">{step.title}</h3>
        </div>
        <p className="mt-2 text-[15px] text-muted leading-relaxed">{step.body}</p>
      </div>
    </li>
  );
}
