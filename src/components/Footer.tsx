import Logo from './Logo';

const COLUMNS = [
  { title: 'Product', links: ['How it works', 'Services', 'The app', 'Pricing'] },
  { title: 'Company', links: ['About', 'Careers', 'Contact', 'Blog'] },
  { title: 'Legal', links: ['Privacy', 'Terms', 'Cookies'] },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-line px-5 sm:px-8 pt-16 pb-10">
      <div className="mx-auto max-w-content grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <a href="#top" className="inline-flex items-start" aria-label="Tabashir home">
            <Logo size={24} />
          </a>
          <p className="mt-5 text-sm text-muted max-w-xs">
            You don't search. You don't apply. We represent you across the UAE — from CV to offer.
          </p>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-semibold text-ink">{col.title}</h4>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-muted hover:text-ink transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-content mt-14 pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
        <span>© {new Date().getFullYear()} Tabashir. All rights reserved.</span>
        <span>Made for the UAE · Arabic &amp; English</span>
      </div>
    </footer>
  );
}
