import {
  FileText,
  FileSearch,
  Target,
  Radar,
  Send,
  UserCheck,
  PenLine,
  MessagesSquare,
  GraduationCap,
  ShieldCheck,
  LayoutDashboard,
  Sparkles,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useReveal } from '@/lib/useReveal';

interface Service {
  n: string;
  icon: LucideIcon;
  title: string;
  meta: string;
  body: string;
  tone: string;
  ai?: boolean;
  wide?: boolean;
}

const SERVICES: Service[] = [
  {
    n: '01',
    icon: FileText,
    title: 'AI CV Builder',
    meta: 'Created from scratch · ATS-ready',
    body: 'Our AI drafts a polished, recruiter-ready CV from your background — structured to clear applicant tracking systems, in Arabic and English.',
    tone: 'amber',
    ai: true,
  },
  {
    n: '02',
    icon: FileSearch,
    title: 'CV Analysis & Scoring',
    meta: 'Deep ATS diagnostics',
    body: 'Upload any CV and the AI scores it against real ATS criteria, flags every weak point, and rewrites it for maximum impact.',
    tone: 'sky',
    ai: true,
  },
  {
    n: '03',
    icon: Target,
    title: 'Job-Title Optimization',
    meta: 'Positioned for the right roles',
    body: 'The AI refines your target titles and keywords so you are matched to the roles you truly deserve — never filtered out by wording.',
    tone: 'coral',
    ai: true,
  },
  {
    n: '04',
    icon: Radar,
    title: 'Smart Matching',
    meta: 'Across every UAE job board',
    body: 'The AI scans hundreds of live openings across the UAE and surfaces only the roles that fit your skills, seniority, and intent.',
    tone: 'sky',
    ai: true,
  },
  {
    n: '05',
    icon: Send,
    title: 'AI Auto-Apply',
    meta: 'We apply for you, automatically',
    body: 'The AI completes and submits applications on your behalf — no forms, no repetition, zero effort on your side.',
    tone: 'amber',
    ai: true,
  },
  {
    n: '06',
    icon: UserCheck,
    title: 'AI-Assisted Manual Apply',
    meta: 'Human-in-the-loop, AI-guided',
    body: 'For portals that need a human touch, the AI fills every field and prepares the application — a specialist just reviews and submits.',
    tone: 'coral',
    ai: true,
  },
  {
    n: '07',
    icon: MessagesSquare,
    title: 'AI Interview Simulation',
    meta: 'Practice before it counts',
    body: 'Rehearse realistic, role-specific interviews with the AI, get instant feedback on every answer, and walk in genuinely prepared.',
    tone: 'amber',
    ai: true,
    wide: true,
  },
  {
    n: '08',
    icon: PenLine,
    title: 'Tailored Cover Letters',
    meta: 'Unique for every job',
    body: 'A distinct, on-brand cover letter written by AI for each opportunity — matched to the role and the company.',
    tone: 'sky',
    ai: true,
  },
  {
    n: '09',
    icon: GraduationCap,
    title: 'Career Courses',
    meta: 'Upskill & stand out',
    body: 'Curated courses and micro-lessons to close skill gaps and strengthen your profile for the roles you want next.',
    tone: 'coral',
  },
  {
    n: '10',
    icon: ShieldCheck,
    title: 'Human Review',
    meta: 'A specialist checks every step',
    body: 'Before anything goes out, a human specialist verifies it. AI speed, human judgment — on every single application.',
    tone: 'amber',
  },
  {
    n: '11',
    icon: LayoutDashboard,
    title: 'Live Tracking Dashboard',
    meta: 'Real-time status',
    body: 'Watch every application move from Sent → Reviewed → Interview → Offer, with instant updates the moment anything changes.',
    tone: 'sky',
  },
];

const toneText: Record<string, string> = {
  amber: 'text-amber',
  sky: 'text-sky',
  coral: 'text-coral',
};
const toneBg: Record<string, string> = {
  amber: 'bg-amber/12',
  sky: 'bg-sky/12',
  coral: 'bg-coral/12',
};

export default function Services() {
  const head = useReveal<HTMLDivElement>();
  return (
    <section id="services" className="relative px-5 sm:px-8 py-24 sm:py-32">
      <div className="mx-auto max-w-content">
        <div ref={head} className="reveal max-w-2xl">
          <p className="text-xs tracking-[0.3em] text-ember uppercase">AI-powered services</p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight mt-4">
            Your entire job search, <span className="text-dawn">run by AI.</span>
          </h2>
          <p className="mt-5 text-lg text-muted font-light">
            Eleven capabilities working as one intelligent system — from building your CV and
            optimizing your titles, to applying, rehearsing interviews, and tracking every offer.
            Every step is driven by AI and verified by humans.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => (
            <Card key={s.n} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Card({ service, index }: { service: Service; index: number }) {
  const ref = useReveal<HTMLDivElement>();
  const Icon = service.icon;
  return (
    <div
      ref={ref}
      className={`reveal card card-hover p-7 flex flex-col ${service.wide ? 'lg:col-span-2' : ''}`}
      style={{ ['--reveal-delay' as string]: `${(index % 3) * 80}ms` }}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`grid place-items-center w-12 h-12 rounded-2xl ${toneBg[service.tone]} ${toneText[service.tone]}`}
        >
          <Icon size={22} strokeWidth={2} />
        </span>
        <div className="flex items-center gap-2">
          {service.ai && (
            <span className="inline-flex items-center gap-1 rounded-full bg-ember/10 text-ember text-[10px] font-semibold tracking-wide px-2 py-1">
              <Sparkles size={10} />
              AI
            </span>
          )}
          <span className="font-display text-sm text-muted/70">{service.n}</span>
        </div>
      </div>
      <h3 className="mt-6 font-display text-xl font-semibold text-ink">{service.title}</h3>
      <p className="mt-1 text-[11px] tracking-wide uppercase text-muted">{service.meta}</p>
      <p className="mt-4 text-[15px] text-muted leading-relaxed">{service.body}</p>
    </div>
  );
}
