import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useReveal } from '@/lib/useReveal';

const PROMISES = [
  'No job searching',
  'No applications to fill',
  'No repeated forms',
  'Human review on every step',
];

export default function Contact() {
  const ref = useReveal<HTMLDivElement>();
  const [form, setForm] = useState({ name: '', email: '', role: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    try {
      // TODO: point this at your real endpoint (Formspree, a Supabase
      // function, /api/lead, etc.). Until then it simulates a submit so the
      // UI flow is complete and testable.
      await new Promise((r) => setTimeout(r, 700));
      // Example real call:
      // await fetch('/api/lead', { method: 'POST', body: JSON.stringify(form) });
      setStatus('done');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="relative px-5 sm:px-8 py-24 sm:py-32 border-t border-line">
      <div ref={ref} className="reveal mx-auto max-w-content">
        <div className="card overflow-hidden relative">
          <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-amber/15 blur-3xl" aria-hidden />
          <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-sky/10 blur-3xl" aria-hidden />

          <div className="grid lg:grid-cols-2 relative">
            {/* invitation */}
            <div className="p-8 sm:p-12">
              <p className="text-xs tracking-[0.3em] text-ember uppercase">Begin</p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight mt-4">
                Your career is <span className="text-dawn">already in motion.</span>
              </h2>
              <p className="mt-4 text-muted text-lg font-light max-w-md">
                Share your information once. Tabashir's specialists and AI will represent you across
                the UAE — from CV to offer.
              </p>
              <ul className="mt-8 space-y-3">
                {PROMISES.map((p) => (
                  <li key={p} className="flex items-center gap-3">
                    <span className="grid place-items-center w-5 h-5 rounded-full bg-amber/15">
                      <Check size={12} className="text-amber" />
                    </span>
                    <span className="text-sm text-ink/90">{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* form */}
            <div className="p-8 sm:p-12 bg-black/[0.015] border-t lg:border-t-0 lg:border-l border-line">
              {status === 'done' ? (
                <div className="h-full min-h-[280px] flex flex-col items-center justify-center text-center">
                  <span className="grid place-items-center w-16 h-16 rounded-full bg-amber/15 mb-6">
                    <Check size={28} className="text-amber" />
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-ink">You're represented.</h3>
                  <p className="mt-3 text-muted font-light max-w-sm">
                    A Tabashir specialist will reach out shortly to begin your journey.
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-5">
                  <Field
                    label="Full name"
                    value={form.name}
                    onChange={(v) => setForm({ ...form, name: v })}
                    placeholder="Your name"
                    required
                  />
                  <Field
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={(v) => setForm({ ...form, email: v })}
                    placeholder="you@email.com"
                    required
                  />
                  <Field
                    label="Target role"
                    value={form.role}
                    onChange={(v) => setForm({ ...form, role: v })}
                    placeholder="e.g. Senior Analyst"
                  />

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-primary group w-full inline-flex items-center justify-center gap-2.5 rounded-full text-sm px-7 py-4 disabled:opacity-70"
                  >
                    {status === 'sending' ? 'Sending…' : 'Start my journey'}
                    {status !== 'sending' && (
                      <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                    )}
                  </button>
                  {status === 'error' && (
                    <p className="text-[12px] text-[#C0392B] text-center">
                      Something went wrong. Please try again.
                    </p>
                  )}
                  <p className="text-[11px] text-muted text-center">
                    By starting, you agree to be represented by Tabashir.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-[11px] tracking-wide uppercase text-muted font-medium">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="mt-2 w-full rounded-xl bg-black/[0.02] border border-line px-4 py-3 text-ink placeholder:text-muted/50 outline-none focus:border-amber/50 focus:ring-2 focus:ring-amber/15 transition"
      />
    </label>
  );
}
