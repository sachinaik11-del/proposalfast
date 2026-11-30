import { FileText, ArrowRight } from 'lucide-react';
import { useEffect } from 'react';

interface LegalPageProps {
  title: string;
  lastUpdated: string;
  intro: string;
  children: React.ReactNode;
}

export function LegalPage({ title, lastUpdated, intro, children }: LegalPageProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white text-navy-900 flex flex-col">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-navy-100">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-navy-900 flex items-center justify-center">
              <FileText className="w-5 h-5 text-emerald-400" strokeWidth={2.5} />
            </div>
            <span className="font-display font-extrabold text-lg tracking-tight">
              Proposal<span className="text-emerald-600">Fast</span>
            </span>
          </a>
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 hover:text-navy-900 transition-colors"
          >
            Back to home
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </header>

      <main className="flex-1">
        <div className="max-w-3xl mx-auto px-5 py-14 md:py-20">
          <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-navy-900">
            {title}
          </h1>
          <p className="mt-3 text-sm text-navy-500">Last updated: {lastUpdated}</p>
          <p className="mt-6 text-lg text-navy-600 leading-relaxed">{intro}</p>
          <div className="mt-10 space-y-10">{children}</div>
        </div>
      </main>

      <footer className="border-t border-navy-100 bg-navy-50/40">
        <div className="max-w-6xl mx-auto px-5 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-navy-500">
            © {new Date().getFullYear()} ProposalFast. Built for freelancers and agencies.
          </p>
          <nav className="flex items-center gap-6 text-sm font-medium text-navy-600">
            <a href="/terms" className="hover:text-navy-900 transition-colors">Terms of Service</a>
            <a href="/privacy" className="hover:text-navy-900 transition-colors">Privacy Policy</a>
            <a href="/refunds" className="hover:text-navy-900 transition-colors">Refund Policy</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

export function LegalSection({ title, children }: SectionProps) {
  return (
    <section>
      <h2 className="font-display text-xl font-bold text-navy-900 mb-3">{title}</h2>
      <div className="space-y-3 text-navy-600 leading-relaxed">{children}</div>
    </section>
  );
}
